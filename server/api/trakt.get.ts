import type { MediaRecord } from '~~/shared/data/media'

interface TraktItem {
  title: string
  year?: number
  network?: string
  genres?: string[]
}

interface Watched {
  last_watched_at: string
  show?: TraktItem
  movie?: TraktItem
}

export interface TraktMedia {
  anime: MediaRecord[]
  series: MediaRecord[]
  movie: MediaRecord[]
}

const toRecord = (i: TraktItem): MediaRecord => ({ name: i.title, creator: i.network ?? i.year?.toString() })

export default defineCachedEventHandler(
  async (event): Promise<TraktMedia> => {
    const { traktClientId: key, traktUsername: user } = useRuntimeConfig(event)
    const empty = { anime: [], series: [], movie: [] }
    if (!key || !user) return empty

    const get = (type: 'shows' | 'movies') =>
      $fetch<Watched[]>(`https://api.trakt.tv/users/${encodeURIComponent(user)}/watched/${type}?extended=full`, {
        headers: { 'trakt-api-version': '2', 'trakt-api-key': key, 'User-Agent': 'lope.adebesin.com' },
      }).then((items) => items.toSorted((a, b) => b.last_watched_at.localeCompare(a.last_watched_at)))

    const [shows, movies] = await Promise.all([get('shows'), get('movies')])
    const showItems = shows.flatMap((w) => (w.show ? [w.show] : []))

    return {
      anime: showItems.filter((s) => s.genres?.includes('anime')).map(toRecord),
      series: showItems.filter((s) => !s.genres?.includes('anime')).map(toRecord),
      movie: movies.flatMap((w) => (w.movie ? [toRecord(w.movie)] : [])),
    }
  },
  { maxAge: 60 * 60 * 24, name: 'trakt-watched' },
)
