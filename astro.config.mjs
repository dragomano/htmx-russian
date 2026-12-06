import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightLinksValidator from 'starlight-links-validator';
import { rehypeHeadingIds } from '@astrojs/markdown-remark';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import starlightThemeNova from 'starlight-theme-nova';
import starlightSidebarTopics from 'starlight-sidebar-topics';

// https://astro.build/config
export default defineConfig({
  site: 'https://htmx.dragomano.ru',
  integrations: [
    starlight({
      plugins: [
        starlightLinksValidator({
          errorOnRelativeLinks: false,
        }),
        starlightThemeNova({
          nav: [
            {
              label: 'Документация',
              href: '/introduction',
            },
            {
              label: 'Справочник',
              href: '/reference',
            },
            {
              label: 'Примеры',
              href: '/patterns',
            },
            {
              label: 'Расширения',
              href: '/extensions',
            },
          ]
        }),
        starlightSidebarTopics(
          [
            {
              label: 'Основы',
              link: '/introduction',
              icon: 'open-book',
              items: [
                {
                  label: 'Введение',
                  link: 'introduction',
                },
                {
                  label: 'Установка',
                  link: 'installing',
                },
                {
                  label: 'Переход с htmx 2 на 4',
                  link: 'migration',
                },
                {
                  label: 'Конфигурация',
                  link: 'config',
                },
                {
                  label: 'Наследование атрибутов',
                  link: 'inheritance',
                },
                {
                  label: 'Запросы и ответы',
                  link: 'requests',
                },
                {
                  label: 'Усиление ссылок и форм',
                  link: 'boosting',
                },
                {
                  label: 'История браузера',
                  link: 'history',
                },
                {
                  label: 'Анимации',
                  link: 'animations',
                },
                {
                  label: 'Валидация',
                  link: 'validation',
                },
                {
                  label: 'Потоковый HTML',
                  link: 'streaming',
                },
                {
                  label: 'События и логирование',
                  link: 'events',
                },
                {
                  label: 'Отладка',
                  link: 'debugging',
                },
                {
                  label: 'Клиентский JavaScript',
                  link: 'scripting',
                },
                {
                  label: 'Сторонний JavaScript',
                  link: '3rd-party',
                },
                {
                  label: 'Веб-компоненты',
                  link: 'web-components',
                },
                {
                  label: 'Кэширование',
                  link: 'caching',
                },
                {
                  label: 'Безопасность',
                  link: 'security',
                },
                {
                  label: 'Обучающие статьи и ролики',
                  link: 'learning',
                },
                {
                  label: 'Руководства',
                  items: [
                    { label: 'Морфинг DOM', link: 'guides/morphing-swaps-guide' },
                    { label: 'События', link: 'guides/htmx-events-guide' },
                    { label: 'hx-live', link: 'guides/hx-live-guide' },
                    { label: 'Создание расширений', link: 'guides/extension-authoring-guide' },
                    { label: 'Миграция расширений', link: 'guides/extension-htmx-4-migration-guide' },
                    { label: 'HCON', link: 'guides/hcon-guide' },
                    { label: 'htmax', link: 'guides/htmax' },
                    { label: 'Поддержка редакторов', link: 'guides/editor-support' },
                  ],
                },
              ],
            },
            {
              id: 'ajax',
              label: 'AJAX',
              link: '/ajax',
              icon: 'seti:css',
              items: [
                {
                  label: 'AJAX',
                  items: [{ autogenerate: { directory: 'ajax' } }],
                },
              ],
            },
            {
              id: 'attributes',
              label: 'Атрибуты',
              link: '/reference/attributes',
              icon: 'seti:vala',
              items: [
                { label: 'Обзор атрибутов', link: 'reference/attributes' },
                {
                  label: 'Список',
                  items: [{ autogenerate: { directory: 'attributes' } }],
                },
              ],
            },
            {
              id: 'api',
              label: 'API',
              link: '/api',
              icon: 'seti:config',
              items: [
                {
                  label: 'Методы',
                  items: [{ autogenerate: { directory: 'api' } }],
                },
              ],
            },
            {
              id: 'reference',
              label: 'Справочник',
              link: '/reference',
              icon: 'list-format',
              items: [
                { label: 'Справочник htmx 4', link: 'reference' },
                { label: 'Атрибуты', link: 'reference/attributes' },
                { label: 'JavaScript API', link: 'api' },
                { label: 'Заголовки', items: [{ autogenerate: { directory: 'reference/headers' } }] },
                { label: 'События', items: [{ autogenerate: { directory: 'reference/events' } }] },
                { label: 'Конфигурация', items: [{ autogenerate: { directory: 'reference/config' } }] },
                { label: 'Теги', items: [{ autogenerate: { directory: 'reference/tags' } }] },
              ],
            },
            {
              id: 'patterns',
              label: 'Примеры',
              link: '/patterns',
              icon: 'puzzle',
              items: [{ autogenerate: { directory: 'patterns' } }],
            },
            {
              id: 'extensions',
              label: 'Расширения',
              link: '/extensions',
              icon: 'add-document',
              items: [
                { label: 'Каталог расширений', link: 'extensions' },
                {
                  label: 'Список',
                  items: [{ autogenerate: { directory: 'extensions' } }],
                },
              ],
            },
          ],
          {
            exclude: ['/404'],
          },
        ),
      ],
      title: 'htmx по-русски',
      description: 'Документация htmx 4 на русском языке.',
      head: [
        {
          tag: 'meta',
          attrs: {
            name: 'google-site-verification',
            content: 'fq1A8llkn1XRVaPfBInN-TPoDtGsEUQmvEr3QVrEsyI',
          },
        },
        {
          tag: 'script',
          content: `(function(c,l,a,r,i,t,y){
            c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
            t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
            y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
          })(window, document, "clarity", "script", "s5m0d6cnjz");`,
        },
      ],
      defaultLocale: 'root',
      locales: {
        root: {
          label: 'Русский',
          lang: 'ru',
        },
      },
      components: {
        LastUpdated: './src/components/LastUpdated.astro',
        SocialIcons: './src/components/SocialIcons.astro',
      },
      customCss: ['./src/styles/custom.css'],
      expressiveCode: {
        themes: ['dracula', 'slack-ochin'],
        styleOverrides: {
          borderRadius: '0.5rem',
          frames: {
            shadowColor: '#124',
          },
        },
      },
      logo: {
        dark: './src/assets/dark_logo.svg',
        light: './src/assets/logo.svg',
        replacesTitle: true,
        alt: 'Логотип htmx',
      },
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/dragomano/htmx-russian' },
      ],
      editLink: {
        baseUrl: 'https://github.com/dragomano/htmx-russian/edit/main/',
      },
    }),
  ],
  markdown: {
    rehypePlugins: [
      rehypeHeadingIds,
      [
        rehypeAutolinkHeadings,
        {
          // Wrap the heading text in a link.
          behavior: 'wrap',
        },
      ],
    ],
  },
});
