import createNextIntlPlugin from 'next-intl/plugin';
 
const withNextIntl = createNextIntlPlugin();
 
/** @type {import('next').NextConfig} */
const nextConfig = {
  // Keep the CV out of search results: it holds a phone number and an address.
  // It can still be opened and downloaded from the site.
  async headers() {
    return [
      {
        source: "/CV.pdf",
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
    ];
  },
};
 
export default withNextIntl(nextConfig);