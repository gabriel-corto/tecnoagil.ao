export default defineEventHandler(event => {
  const { public: config } = useRuntimeConfig(event)
  setResponseHeader(event, 'Content-Type', 'text/plain; charset=utf-8')
  const sitemap = new URL('/sitemap_index.xml', config.siteUrl)
  return `User-agent: *\nAllow: /\nSitemap: ${sitemap.href}\n`
})
