const repo = process.env.GITHUB_REPOSITORY?.split('/');
const isUserSite = repo && repo[1].toLowerCase() === `${repo[0].toLowerCase()}.github.io`;

module.exports = {
  title: 'JobSearch Docs',
  tagline: 'Documentation for the JobSearch team project',
  url: repo ? `https://${repo[0].toLowerCase()}.github.io` : 'http://localhost:3000',
  baseUrl: repo && !isUserSite ? `/${repo[1]}/` : '/',
  onBrokenLinks: 'throw',
  trailingSlash: true,
  presets: [['classic', {
    docs: {
      routeBasePath: '/',
      sidebarPath: require.resolve('./sidebars.cjs'),
    },
    blog: false,
    theme: {customCss: require.resolve('./src/custom.css')},
  }]],
  themeConfig: {
    navbar: {
      title: 'JobSearch Docs',
      items: [
        {to: '/getting-started/', label: 'Getting started', position: 'left'},
        {to: '/release-notes/', label: 'Release notes', position: 'left'},
        {href: 'https://github.com/AryanTitoria/JobHunt/tree/jobsearch-v2.0.0',
          label: 'Application source', position: 'right'},
      ],
    },
    colorMode: {respectPrefersColorScheme: true},
    footer: {copyright: 'Documentation companion for the JobSearch final-year team project.'},
  },
};
