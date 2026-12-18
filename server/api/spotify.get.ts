import { musicRanges, type Music, type MusicRange } from '~~/shared/data/media'

interface SpotifyImage {
  url: string
  width: number | null
}

interface SpotifyArtist {
  name: string
  external_urls: { spotify: string }
  images?: SpotifyImage[]
}

interface SpotifyTrack {
  name: string
  artists: SpotifyArtist[]
  external_urls: { spotify: string }
  album: { images: SpotifyImage[] }
}

const smallest = (images: SpotifyImage[] = []) =>
  images.toSorted((a, b) => (a.width ?? Infinity) - (b.width ?? Infinity))[0]?.url

export default defineCachedEventHandler(
  async (event): Promise<Music | null> => {
    const { spotifyClientId: id, spotifyClientSecret: secret, spotifyRefreshToken: refresh } = useRuntimeConfig(event)
    if (!id || !secret || !refresh) return null

    const { access_token } = await $fetch<{ access_token: string }>('https://accounts.spotify.com/api/token', {
      method: 'POST',
      headers: { Authorization: `Basic ${btoa(`${id}:${secret}`)}` },
      body: new URLSearchParams({ grant_type: 'refresh_token', refresh_token: refresh }),
    })
    const top = <T>(kind: 'tracks' | 'artists', range: string) =>
      $fetch<{ items: T[] }>(`https://api.spotify.com/v1/me/top/${kind}?time_range=${range}&limit=30`, {
        headers: { Authorization: `Bearer ${access_token}` },
      }).then((r) => r.items)

    const entries = await Promise.all(
      (Object.entries(musicRanges) as [MusicRange, string][]).map(async ([key, range]) => {
        const [tracks, artists] = await Promise.all([
          top<SpotifyTrack>('tracks', range),
          top<SpotifyArtist>('artists', range),
        ])
        return [
          key,
          {
            tracks: tracks.map((t) => ({
              name: t.name,
              creator: t.artists.map((a) => a.name).join(', '),
              url: t.external_urls.spotify,
              image: smallest(t.album.images),
            })),
            artists: artists.map((a) => ({ name: a.name, url: a.external_urls.spotify, image: smallest(a.images) })),
          },
        ] as const
      }),
    )
    return Object.fromEntries(entries) as Music
  },
  { maxAge: 60 * 60 * 24, name: 'spotify-top' },
)
