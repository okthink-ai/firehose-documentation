/*
 * The timing of the change between light and dark, with no page in it. From the
 * okthink-dot-co repository, which also has its tests. The nudge is much smaller here:
 * these pages are for reading, and their text shouldn't jiggle.
 *
 * Seven bars, the Firehose stripes grown to fill the screen, shoot across it.
 * Each carries the new colors into its own lane: ahead of a bar the page is
 * still old, behind it the page is new. Whatever a bar covers changes while it
 * is covered, and is nudged when the bar lets go of it.
 *
 * Going dark runs left to right and going light runs back.
 */
import { clamp, LANES, SLOPE } from './stripes';

/** Seconds between two bars, and how long one is on its way. */
export const STAGGER = 0.075;
export const TRAVEL = 1.05;
/** What the last thing needs to settle after its bar has passed. */
export const SETTLE = 0.75;
export const SWEEP = STAGGER * (LANES.length - 1) + TRAVEL;
export const TOTAL = SWEEP + SETTLE;

const COS = Math.cos(SLOPE);
const SIN = Math.sin(SLOPE);

export interface Rect {
	x: number;
	y: number;
	width: number;
	height: number;
}

export interface Sweep {
	width: number;
	height: number;
	/** 1 runs left to right, -1 right to left. */
	direction: 1 | -1;
	/** Half the way across the screen, along the bars and across them. */
	reach: number;
	spread: number;
	/** Thickness and length of one bar. */
	lane: number;
	length: number;
}

export function planSweep(width: number, height: number, direction: 1 | -1): Sweep {
	const reach = (width * COS + height * Math.abs(SIN)) / 2;
	const spread = (width * Math.abs(SIN) + height * COS) / 2;
	return { width, height, direction, reach, spread, lane: (spread * 2) / LANES.length, length: Math.max(width * 0.72, 460) };
}

/** A bar hesitates a little, runs, and slows down at the far side. */
const ease = (p: number) => (1 - Math.cos(Math.PI * clamp(p))) / 2;
const easeBack = (e: number) => Math.acos(1 - 2 * clamp(e)) / Math.PI;

/** Where a bar's front is at a time, counted in the direction it runs. */
export const headAt = (sweep: Sweep, lane: number, time: number) =>
	-sweep.reach + ease((time - STAGGER * lane) / TRAVEL) * (sweep.reach * 2 + sweep.length);

/** The time at which a bar's front reaches a place. */
export const reachedAt = (sweep: Sweep, lane: number, along: number) =>
	STAGGER * lane + TRAVEL * easeBack((along + sweep.reach) / (sweep.reach * 2 + sweep.length));

/** A point on the screen as a place along the bars and the lane it lies in. */
export function locate(sweep: Sweep, x: number, y: number) {
	const dx = x - sweep.width / 2;
	const dy = y - sweep.height / 2;
	const along = (dx * COS + dy * SIN) * sweep.direction;
	const across = -dx * SIN + dy * COS;
	return { along, lane: clamp(Math.floor((across + sweep.spread) / sweep.lane), 0, LANES.length - 1) };
}

/**
 * When something can change unseen: from the moment bars cover all of it until
 * the first of them lets go. Null if it is too large for that, in which case it
 * changes along the bars' edge, like the page behind it.
 */
export function coverOf(sweep: Sweep, box: Rect): { swap: number; released: number } | null {
	let covered = 0;
	let released = Infinity;
	for (const x of [box.x, box.x + box.width]) {
		for (const y of [box.y, box.y + box.height]) {
			const { along, lane } = locate(sweep, x, y);
			covered = Math.max(covered, reachedAt(sweep, lane, along));
			released = Math.min(released, reachedAt(sweep, lane, along + sweep.length));
		}
	}
	return covered < released ? { swap: (covered + released) / 2, released } : null;
}

/** The part of the screen that has the new colors, as a CSS polygon. */
export function revealedAt(sweep: Sweep, time: number) {
	const far = sweep.reach + 40;
	const points: string[] = [];
	const add = (along: number, across: number) => {
		const u = along * sweep.direction;
		const x = u * COS - across * SIN + sweep.width / 2;
		const y = u * SIN + across * COS + sweep.height / 2;
		points.push(`${x.toFixed(1)}px ${y.toFixed(1)}px`);
	};
	add(-far, -sweep.spread - 40);
	for (let lane = 0; lane < LANES.length; lane++) {
		const tail = Math.max(-far, headAt(sweep, lane, time) - sweep.length);
		/* Hidden under the bar, so no hairline of the old page shows at its end. */
		const edge = tail > -far ? tail + 6 : tail;
		const end = time >= STAGGER * lane + TRAVEL ? far : edge;
		add(end, lane === 0 ? -sweep.spread - 40 : -sweep.spread + lane * sweep.lane);
		add(end, lane === LANES.length - 1 ? sweep.spread + 40 : -sweep.spread + (lane + 1) * sweep.lane);
	}
	add(-far, sweep.spread + 40);
	return `polygon(${points.join(', ')})`;
}

export type Kind = 'word' | 'button' | 'logo' | 'other';

/** How far each thing is still from its rest, 1 right after the nudge and 0 at rest. It barely swings past. */
export const swing = (since: number) => (since <= 0 ? 1 : Math.exp(-9 * since) * Math.cos(8 * since));

/** What the nudge does to each kind of thing, `left` being what remains of it. */
export function knocked(kind: Kind, left: number, direction: 1 | -1) {
	const along = (distance: number) =>
		`${(distance * left * direction * COS).toFixed(2)}px ${(distance * left * direction * SIN).toFixed(2)}px`;
	switch (kind) {
		case 'word':
			return { translate: along(10), rotate: `${(-1.2 * left).toFixed(2)}deg`, scale: '1' };
		case 'button':
			return { translate: along(5), rotate: '0deg', scale: `${(1 + 0.03 * left).toFixed(3)}` };
		case 'logo':
			return { translate: along(4), rotate: `${(-20 * left * direction).toFixed(1)}deg`, scale: '1' };
		default:
			return { translate: along(6), rotate: '0deg', scale: '1' };
	}
}
