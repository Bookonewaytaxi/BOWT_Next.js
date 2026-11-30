/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  async rewrites() {
    return [
      {
        source: '/sitemap-routes-:page.xml',
        destination: '/api/sitemap-routes/:page',
      },
    ];
  },

  async redirects() {
    return [
      { source: '/booking', destination: '/booking/route-selection', permanent: false },
      // Legacy/short-lived paths from the old React Router setup
      { source: '/route-selection', destination: '/booking/route-selection', permanent: true },
      { source: '/vehicle-selection', destination: '/booking/vehicle-selection', permanent: true },
      { source: '/confirmation', destination: '/booking/confirm', permanent: true },
      { source: '/admin/routes/new', destination: '/admin/routes/create', permanent: true },
      // Retired public paths from the previous site structure.
      { source: '/outstation-taxi', destination: '/services', permanent: true },
      { source: '/corporate-travel', destination: '/contact', permanent: true },
      { source: '/airport-transfer', destination: '/airports', permanent: true },
      { source: '/popular-routes', destination: '/routes', permanent: true },
      { source: '/faqs', destination: '/contact', permanent: true },
      { source: '/fleet', destination: '/services', permanent: true },
      { source: '/city/chennai', destination: '/routes', permanent: true },
    ];
  },
};

module.exports = nextConfig;
