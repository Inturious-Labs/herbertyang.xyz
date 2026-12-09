// @ts-check
// Note: type annotations allow type checking and IDEs autocompletion

const lightCodeTheme = require('prism-react-renderer/themes/github');
const darkCodeTheme = require('prism-react-renderer/themes/dracula');
const {GlobExcludeDefault} = require('@docusaurus/utils');

// Enable draft mode when running npm run start
const isDraftMode = process.env.DOCUSAURUS_DRAFT_MODE === 'true';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Herbert Yang - writer, builder, investor',
  tagline: '',
  favicon: 'img/favicon.ico',

  // Set the production url of your site here
  url: 'https://herbertyang.xyz',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/',

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  // organizationName: 'facebook', // Usually your GitHub org/user name.
  // projectName: 'docusaurus', // Usually your repo name.

  onBrokenLinks: 'warn',
  onBrokenMarkdownLinks: 'warn',

  // Ensure trailing slashes for Google Search Console
  trailingSlash: true,

  // Even if you don't use internalization, you can use this field to set useful
  // metadata like html lang. For example, if your site is Chinese, you may want
  // to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        sitemap: {
          changefreq: 'weekly',
          priority: 0.5,
          ignorePatterns: [],
          filename: 'sitemap.xml',
        },
        gtag: {
          trackingID: `G-XKPZ7NCGQN`,
          anonymizeIP: true,
        },
        blog: {
          showReadingTime: true,
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          // editUrl:
          //  'https://github.com/facebook/docusaurus/tree/main/packages/create-docusaurus/templates/shared/',

          blogTitle: "Herbert Yang's blog",
          blogDescription: 'the good, the bad, the curious',
          postsPerPage: 10,
          blogSidebarCount: 'ALL',
          blogSidebarTitle: 'All Posts',
          // Include drafts when running npm run start
          include: isDraftMode
            ? ['**/*.{md,mdx}']  // Include all posts including drafts in dev mode
            : ['**/*.{md,mdx}'], // Default behavior in production
          exclude: isDraftMode
            ? ['**/_*.{js,jsx,ts,tsx,md,mdx}', '**/_*/**'] // Exclude only underscore files in dev mode
            : ['**/_*.{js,jsx,ts,tsx,md,mdx}', '**/_*/**', '**/draft:true/**'], // Exclude drafts in production
        },

        docs: { 
          sidebarPath: require.resolve('./sidebars.js'),
          exclude: isDraftMode
            ? GlobExcludeDefault // Dev mode keeps internal archive pages visible
            : [...GlobExcludeDefault, '**/archive/**'], // Production excludes internal archive pages
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          // editUrl:
          //  'https://github.com/facebook/docusaurus/tree/main/packages/create-docusaurus/templates/shared/',
        },
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/types').ThemeConfig} */
    ({
      // Replace with your project's social card
      image: 'img/wuhan_moshan_social.jpg',
      metadata: [
        {name: 'twitter:card', content: 'summary_large_image'},
        {name: 'twitter:creator', content: '@herbertyang'},
        {name: 'twitter:site', content: '@herbertyang'},
      ],
      docs: {
        sidebar: {
          hideable: true,
          autoCollapseCategories: true,
        },
      },
      navbar: {
        title: 'Herbert Yang',
        logo: {
          alt: 'Herbert Yang Logo',
          src: 'img/herbert_avatar.jpg',
        },
        items: [
          {to: '/blog', label: 'Blog', position: 'left'},
          {to: '/public', label: 'Public', position: 'left'},
          {
            to: '/docs/gallery/',
            position: 'left',
            label: 'Photo Gallery',
          },
          // {
          //   type: 'docSidebar',
          //   sidebarId: 'recordingSidebar',
          //   position: 'left',
          //   label: 'Cover Songs',
          // },
          {
            to: '/docs/cookbook/',
            position: 'left',
            label: 'Cook Book',
          },
          {
            type: 'docSidebar',
            sidebarId: 'aboutSidebar',
            position: 'left',
            label: 'About',
          },
          /**
          {
            href: 'https://github.com/facebook/docusaurus',
            label: 'GitHub',
            position: 'right',
          },
          */
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Writing',
            items: [
              {
                label: 'Blog',
                to: '/blog',
              },
              {
                label: 'Tags',
                to: '/blog/tags',
              },
              {
                label: 'Newsletter',
                href: 'https://buttondown.com/herbertyang-blog',
              },
            ],
          },
          {
            title: 'Social',
            items: [
              {
                label: 'Twitter',
                href: 'https://twitter.com/herbertyang',
              },
              {
                label: 'Linkedin',
                href: 'https://www.linkedin.com/in/herbertyang',
              },
              {
                label: 'OpenChat',
                href: 'https://oc.app/?ref=inda5-hyaaa-aaaaf-aaioq-cai',
              },
            ],
          },
          {
            title: 'Creation',
            items: [
              {
                label: 'Youtube',
                to: 'https://www.youtube.com/c/HerbertYang',
              },
              {
                label: 'GitHub',
                href: 'https://github.com/zire',
              },
              {
                label: 'Instagram',
                href: 'https://www.instagram.com/zire',
              },
            ],
          },
        ],
        copyright: `© ${new Date().getFullYear()} <a href="https://inturious.com" style="color: inherit; text-decoration: none;">Inturious Labs</a>`,
      },
      prism: {
        theme: lightCodeTheme,
        darkTheme: darkCodeTheme,
      },
    }),

  markdown: {
    mermaid: true,
  },
  themes: ['@docusaurus/theme-mermaid'],

  plugins: [
    [
      '@docusaurus/plugin-content-blog',
      {
        id: 'public',
        routeBasePath: 'public',
        path: './public',
        postsPerPage: 10,
        blogSidebarCount: 'ALL',
        blogSidebarTitle: 'All Events',
      },
    ],
  ],

  // Load synchronously so window.gtag exists before the client bundle runs
  scripts: [
    {
      src: '/js/gtag-fix.js',
    },
  ],

};

module.exports = config;
