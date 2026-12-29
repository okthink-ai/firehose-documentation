/*
 * Changes the page between light and dark, with the sweep from theme-sweep.ts.
 *
 * It uses the browser's view transitions: the browser keeps a picture of the old
 * page and of each named thing on it, and shows them until we say otherwise. So
 * every word, logo and button can change at its own moment, while the real page
 * changes all at once underneath. A browser without them, or a person who asked
 * for less motion, gets the change without the show.
 *
 * From the okthink-dot-co repository, fitted to Starlight: its theme attribute, its
 * storage key, and the parts of its layout that stay in place.
 */
import { LANES, SLOPE } from './stripes';
import { coverOf, headAt, type Kind, knocked, planSweep, revealedAt, SETTLE, SWEEP, type Sweep, swing, TOTAL } from './theme-sweep';

/** Starlight's own key, so its script in the head puts the choice back before a page is drawn. */
const THEME_KEY = 'starlight-theme';
const CHANGED = 'okthink:theme';
/** Closed or covered, or not ours to touch. */
const STILL = 'dialog, [inert], details:not([open]) > :not(summary), [data-sweep-still]';
/** Plenty for one screen, and still smooth. */
const MOST = 90;

export const isDark = () => document.documentElement.dataset.theme === 'dark';

export function onModeChange(listener: () => void) {
	document.addEventListener(CHANGED, listener);
}

function apply(dark: boolean) {
	document.documentElement.dataset.theme = dark ? 'dark' : 'light';
	document.dispatchEvent(new Event(CHANGED));
}

/** Until the reader chooses, the page follows the device's setting. */
export function followDevice() {
	matchMedia('(prefers-color-scheme: dark)').addEventListener('change', ({ matches }) => {
		let chosen: string | null = null;
		try {
			chosen = localStorage.getItem(THEME_KEY);
		} catch {
			/* No storage here, so no choice either. */
		}
		if (!chosen) apply(matches);
	});
}

function remember(dark: boolean) {
	try {
		localStorage.setItem(THEME_KEY, dark ? 'dark' : 'light');
	} catch {
		/* No storage here. The choice lasts as long as the page. */
	}
}

interface Thing {
	element: HTMLElement | SVGElement;
	kind: Kind;
	swap: number;
	released: number;
}

/** Puts each word of the large headings in a box of its own. Returns how to undo it. */
function splitHeadings() {
	const undo: (() => void)[] = [];
	for (const heading of document.querySelectorAll('h1:not(.sr-only), h2')) {
		const { top, bottom } = heading.getBoundingClientRect();
		if (bottom < 0 || top > innerHeight || heading.closest(STILL)) continue;
		for (const text of [...heading.childNodes]) {
			if (text.nodeType !== Node.TEXT_NODE || !text.textContent?.trim()) continue;
			const pieces = text.textContent.split(/(\s+)/).map((piece) => {
				if (!piece.trim()) return document.createTextNode(piece);
				const word = document.createElement('span');
				word.dataset.word = '';
				word.style.display = 'inline-block';
				word.textContent = piece;
				return word;
			});
			(text as Text).replaceWith(...pieces);
			undo.push(() => {
				pieces[0].before(text);
				pieces.forEach((piece) => piece.remove());
			});
		}
	}
	return () => undo.forEach((step) => step());
}

function kindOf(element: Element): Kind {
	if (element.matches('[data-word]')) return 'word';
	if (element.matches('button, summary *, .docs-home p > a:only-child')) return 'button';
	if (element.matches('img, svg') && element.getBoundingClientRect().width < 60) return 'logo';
	return 'other';
}

/** The things on screen that change on their own: whatever has words of its own, and pictures. */
function findThings(sweep: Sweep) {
	const things: Thing[] = [];
	const header = document.querySelector('.page > .header');
	/* On narrow screens the page's contents are in a second bar under the header. */
	const bars = [header, document.querySelector('mobile-starlight-toc nav summary')];
	const below = Math.max(0, ...bars.map((bar) => bar?.getBoundingClientRect().bottom ?? 0));

	const visit = (parent: Element) => {
		for (const element of parent.children) {
			if (things.length >= MOST) return;
			if (!(element instanceof HTMLElement || element instanceof SVGElement)) continue;
			if (element.matches(`script, style, template, .sr-only, [data-theme-toggle], [data-sweep], ${STILL}`)) continue;
			const box = element.getBoundingClientRect();
			const style = getComputedStyle(element);
			if (style.display === 'none' || style.visibility === 'hidden') continue;
			/* Some elements have no box of their own. What is inside them does. */
			if (style.display !== 'contents') {
				if (box.bottom <= 0 || box.top >= innerHeight || box.right <= 0 || box.left >= innerWidth) continue;
			}
			const own = [...element.childNodes].some((node) => node.nodeType === Node.TEXT_NODE && node.textContent?.trim());
			const whole = own || element.matches('img, svg, button, .ec-line');
			if (!whole) {
				visit(element);
				continue;
			}
			/* The bars are painted over the page. A thing under them has to stay there. */
			if (box.top < below && !header?.contains(element)) continue;
			if (!box.width || !box.height || element.getClientRects().length !== 1) continue;
			const cover = coverOf(sweep, box);
			if (cover) things.push({ element, kind: kindOf(element), ...cover });
		}
	};
	visit(document.body);
	return things;
}

const steps = (count: number) => Array.from({ length: count + 1 }, (_, i) => i / count);

/** The seven bars. They only exist in the new page, so they play over both. */
function addBars(sweep: Sweep) {
	const screen = document.createElement('div');
	screen.dataset.sweep = '';
	screen.setAttribute('aria-hidden', 'true');
	const lanes = document.createElement('div');
	lanes.style.cssText = `position:absolute;left:50%;top:50%;transform:rotate(${SLOPE}rad)`;
	const bars = LANES.map((lane, i) => {
		const bar = document.createElement('div');
		bar.style.cssText = `position:absolute;overflow:hidden;left:${-sweep.length / 2}px;top:${-sweep.spread + i * sweep.lane}px;width:${sweep.length}px;height:${sweep.lane + 1}px;background:${lane.color}`;
		const light = document.createElement('div');
		light.style.cssText = `position:absolute;inset:0 auto 0 0;width:26%;background:rgba(255,252,244,.3)`;
		bar.append(light);
		lanes.append(bar);
		return { bar, light };
	});
	screen.append(lanes);
	document.body.append(screen);
	return { screen, bars };
}

function play(sweep: Sweep, things: Thing[], bars: ReturnType<typeof addBars>['bars']) {
	const root = document.documentElement;
	const sweeping = { duration: SWEEP * 1000, fill: 'both' } as const;
	const moments = steps(Math.round(SWEEP * 60));

	root.animate(
		{ clipPath: moments.map((at) => revealedAt(sweep, at * SWEEP)) },
		{ ...sweeping, pseudoElement: '::view-transition-new(root)' },
	);
	bars.forEach(({ bar, light }, lane) => {
		bar.animate(
			{
				transform: moments.map(
					(at) => `translateX(${((headAt(sweep, lane, at * SWEEP) - sweep.length / 2) * sweep.direction).toFixed(1)}px)`,
				),
			},
			sweeping,
		);
		const run = [`translateX(-110%)`, `translateX(${sweep.length * 1.1}px)`];
		light.animate({ transform: sweep.direction === 1 ? run : run.reverse() }, { ...sweeping, delay: lane * 60 });
	});

	const settling = steps(36);
	things.forEach((thing, i) => {
		const change = { duration: 1, delay: thing.swap * 1000, fill: 'both' } as const;
		root.animate({ opacity: [1, 0] }, { ...change, pseudoElement: `::view-transition-old(sweep-${i})` });
		root.animate({ opacity: [0, 1] }, { ...change, pseudoElement: `::view-transition-new(sweep-${i})` });
		const poses = settling.map((at) => knocked(thing.kind, at === 1 ? 0 : swing(at * SETTLE), sweep.direction));
		root.animate(poses, {
			duration: SETTLE * 1000,
			delay: thing.released * 1000,
			fill: 'both',
			pseudoElement: `::view-transition-new(sweep-${i})`,
		});
	});
}

let running: ViewTransition | null = null;

export async function switchMode() {
	if (running) {
		/* Pressed again in the middle: finish this one now, then go back. */
		running.skipTransition();
		await running.finished.catch(() => {});
	}
	const dark = !isDark();
	remember(dark);

	const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
	if (calm || !document.startViewTransition) {
		apply(dark);
		return;
	}

	const sweep = planSweep(innerWidth, innerHeight, dark ? 1 : -1);
	const join = splitHeadings();
	const things = findThings(sweep);
	things.forEach(({ element }, i) => element.style.setProperty('view-transition-name', `sweep-${i}`));
	document.documentElement.style.setProperty('--sweep', `${TOTAL}s`);
	document.documentElement.dataset.sweeping = '';

	let added: ReturnType<typeof addBars> | undefined;
	const transition = document.startViewTransition(() => {
		apply(dark);
		added = addBars(sweep);
	});
	running = transition;
	try {
		await transition.ready;
		if (added) play(sweep, things, added.bars);
	} catch {
		/* The browser skipped the show, in a hidden tab for example. The colors have changed anyway. */
	}
	await transition.finished.catch(() => {});
	added?.screen.remove();
	things.forEach(({ element }) => element.style.removeProperty('view-transition-name'));
	delete document.documentElement.dataset.sweeping;
	join();
	running = null;
}
