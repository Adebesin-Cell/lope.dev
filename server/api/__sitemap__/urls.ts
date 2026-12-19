import { queryCollection } from '@nuxt/content/server'
import { seriesPath } from '../../../app/utils/series'
import { isListed } from '#shared/utils/published'

export default defineSitemapEventHandler(async (event) => {
  const posts = await queryCollection(event, 'blog').all()
  const original = posts.filter((p) => isListed(p) && !p.canonical)
  const series = [...new Set(posts.filter((p) => isListed(p) && p.series).map((p) => seriesPath(p.series!)))]

  return [
    { loc: '/' },
    { loc: '/projects' },
    { loc: '/talks' },
    { loc: '/giving-talks' },
    { loc: '/play' },
    { loc: '/blog' },
    { loc: '/notes' },
    { loc: '/releases' },
    { loc: '/media' },
    ...series.map((loc) => ({ loc })),
    ...original.map((p) => {
      const lastmod = p.date
      return lastmod ? { loc: p.path, lastmod } : { loc: p.path }
    }),
  ]
})
