// @ts-check
import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Frappe Guides',
  tagline: 'Install and configure Frappe / ERPNext on Ubuntu',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  url: 'https://xcal1burgtr.github.io',
  baseUrl: '/frappe-guides/',

  organizationName: 'XCal1burGTR',
  projectName: 'frappe-guides',
  trailingSlash: false,

  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          // Docs-only site: the guides are served from the site root.
          routeBasePath: '/',
          sidebarPath: './sidebars.js',
          editUrl: 'https://github.com/XCal1burGTR/frappe-guides/tree/main/',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: {
        respectPrefersColorScheme: true,
      },
      navbar: {
        title: 'Frappe Guides',
        logo: {
          alt: 'Frappe Guides',
          src: 'img/logo.svg',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'guidesSidebar',
            position: 'left',
            label: 'Guides',
          },
          {
            href: 'https://github.com/XCal1burGTR',
            label: 'Author',
            position: 'right',
          },
          {
            href: 'https://github.com/XCal1burGTR/frappe-guides',
            label: '★ Star on GitHub',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Guides',
            items: [
              {label: 'Frappe 14', to: '/frappe-14/development'},
              {label: 'Frappe 15', to: '/frappe-15/development'},
              {label: 'Frappe 16', to: '/frappe-16/development'},
            ],
          },
          {
            title: 'Author',
            items: [
              {label: 'XCal1burGTR on GitHub', href: 'https://github.com/XCal1burGTR'},
              {
                label: 'More projects',
                href: 'https://github.com/XCal1burGTR?tab=repositories',
              },
            ],
          },
          {
            title: 'Support the project',
            items: [
              {
                label: '★ Star this repo',
                href: 'https://github.com/XCal1burGTR/frappe-guides',
              },
              {
                label: 'Report a mistake',
                href: 'https://github.com/XCal1burGTR/frappe-guides/issues',
              },
            ],
          },
        ],
        copyright: `Guides by XCal1burGTR. Free to use. Built with Docusaurus.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
        additionalLanguages: ['bash', 'ini', 'json'],
      },
    }),
};

export default config;
