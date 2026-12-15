// @ts-check
import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Frappe Guides',
  tagline: 'Install and run Frappe / ERPNext on Ubuntu',
  favicon: 'img/favicon.svg',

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
          showLastUpdateTime: true,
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
      image: 'img/social-card.png',
      metadata: [
        {
          name: 'keywords',
          content:
            'frappe, erpnext, installation guide, ubuntu, bench, mariadb, nginx, supervisor, multitenancy, lets encrypt',
        },
      ],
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
            to: '/frappe-16/development',
            label: 'Frappe 16',
            position: 'left',
            activeBaseRegex: '/frappe-16/',
          },
          {
            to: '/frappe-15/development',
            label: 'Frappe 15',
            position: 'left',
            activeBaseRegex: '/frappe-15/',
          },
          {
            to: '/frappe-14/development',
            label: 'Frappe 14',
            position: 'left',
            activeBaseRegex: '/frappe-14/',
          },
          {
            href: 'https://github.com/XCal1burGTR/frappe-guides',
            position: 'right',
            className: 'header-github-link',
            'aria-label': 'GitHub repository',
          },
        ],
      },
      docs: {
        sidebar: {
          hideable: false,
        },
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Guides',
            items: [
              {label: 'Frappe 16', to: '/frappe-16/development'},
              {label: 'Frappe 15', to: '/frappe-15/development'},
              {label: 'Frappe 14', to: '/frappe-14/development'},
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
            title: 'Project',
            items: [
              {
                label: 'Source on GitHub',
                href: 'https://github.com/XCal1burGTR/frappe-guides',
              },
              {
                label: 'Report an issue',
                href: 'https://github.com/XCal1burGTR/frappe-guides/issues',
              },
            ],
          },
        ],
        copyright: `Guides by XCal1burGTR. Not affiliated with Frappe Technologies. Built with Docusaurus.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
        additionalLanguages: ['bash', 'ini', 'json'],
      },
    }),
};

export default config;
