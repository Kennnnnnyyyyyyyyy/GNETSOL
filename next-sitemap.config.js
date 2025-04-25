/** @type {import('next-sitemap').IConfig} */
module.exports = {
    siteUrl: 'https://www.gnetsol.com', // your production URL
    generateRobotsTxt: true, // (optional)
    changefreq: 'weekly',
    priority: 0.7,
    sitemapSize: 5000,
    exclude: ['/404', '/500'],
  };
  