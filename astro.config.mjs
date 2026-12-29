import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { unified } from '@astrojs/markdown-remark';
import readableOverflow from './scripts/rehype-accessibility.mjs';
import { datedSitemap } from './integrations/sitemap.ts';

const site = 'https://docs.okthink.ai';

export default defineConfig({
  site,
  output: 'static',
  server: { host: true, port: 48731 },
  vite: { server: { strictPort: true } },
  trailingSlash: 'always',
  markdown: { processor: unified({ rehypePlugins: [readableOverflow] }) },
  integrations: [
    await datedSitemap(site),
    starlight({
      title: 'Firehose',
      disable404Route: true,
      routeMiddleware: './src/route-data.ts',
      description: 'Practical guides to starting agents, following their work, and reviewing changes in Firehose.',
      favicon: '/favicon.png',
      logo: { src: './src/assets/okthink-wordmark.svg', alt: 'okthink' },
      head: [
        { tag: 'link', attrs: { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' } },
        { tag: 'link', attrs: { rel: 'preload', href: '/fonts/rubik/Rubik-latin-var.woff2', as: 'font', type: 'font/woff2', crossorigin: '' } },
        { tag: 'link', attrs: { rel: 'preload', href: '/fonts/fredoka/Fredoka-latin-var.woff2', as: 'font', type: 'font/woff2', crossorigin: '' } },
      ],
      customCss: ['./src/styles/fonts.css', './src/styles/custom.css'],
      expressiveCode: {
        styleOverrides: { borderRadius: '12px', borderColor: 'var(--color-border-subtle)' },
        plugins: [{
          name: 'Keyboard-accessible code examples',
          hooks: {
            postprocessRenderedBlock: ({ renderData }) => readableOverflow()(renderData.blockAst),
          },
        }],
      },
      components: {
        Head: './src/components/Head.astro',
        Footer: './src/components/Footer.astro',
        PageTitle: './src/components/PageTitle.astro',
        MarkdownContent: './src/components/MarkdownContent.astro',
        ThemeSelect: './src/components/ThemeToggle.astro',
        MobileMenuFooter: './src/components/MobileMenuFooter.astro',
      },
      sidebar: [
        { label: 'Welcome', slug: 'index' },
        { label: 'Start', items: ['getting-started/install', 'getting-started/activate', 'getting-started/connect', 'getting-started/find-your-way', 'getting-started/first-session', 'getting-started/files-and-terminal', 'what-you-can-do'] },
        { label: 'Work with agents', items: ['guides/workspaces', 'guides/create-project', 'guides/prepare-project', 'guides/project-workflow', 'tools/preview', 'tools/simulator', 'guides/parallel-sessions', 'guides/github-issues', 'tools/chat', 'tools/auto-prompt', 'tools/timeline', 'tools/context', 'tools/questions', 'tools/files', 'tools/voice', 'guides/explain-code', 'guides/make-a-change', 'guides/mobile', 'guides/return-to-work', 'tools/team-throughput'] },
        { label: 'Review results', items: ['tools/diff', 'tools/xray', 'tools/smart-review', 'guides/finish-a-task', 'guides/recover-changes'] },
        { label: 'Automate', items: ['guides/workflows', 'guides/generate-a-workflow', 'guides/automate-firehose', 'guides/embedded-chat', 'guides/embedded-chat-native'] },
        { label: 'Help articles', items: ['help', 'help/feature-workflow'] },
        { label: 'Reference and help', items: ['tools/overview', 'tools/terminal', 'tools/attachments', 'reference/providers-and-usage', 'reference/data-and-access', 'reference/agent-permissions', 'reference/settings', 'reference/cli', 'reference/keyboard-and-navigation', 'reference/glossary', 'troubleshooting/common-problems', 'guides/update', 'feedback'] },
      ],
    }),
  ],
});
