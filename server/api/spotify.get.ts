import type { MediaRecord } from '~~/shared/data/media'

interface SpotifyTrack {
  name: string
  artists: { name: string }[]
}

export default defineCachedEventHandler(
  async (event): Promise<MediaRecord[]> => {
    const { spotifyClientId: id, spotifyClientSecret: secret, spotifyRefreshToken: refresh } = useRuntimeConfig(event)
    if (!id || !secret || !refresh) return []

    const { access_token } = await $fetch<{ access_token: string }>('https://accounts.spotify.com/api/token', {
      method: 'POST',
      headers: { Authorization: `Basic ${btoa(`${id}:${secret}`)}` },
      body: new URLSearchParams({ grant_type: 'refresh_token', refresh_token: refresh }),
    })
    const { items } = await $fetch<{ items: SpotifyTrack[] }>(
      'https://api.spotify.com/v1/me/top/tracks?time_range=long_term&limit=30',
      { headers: { Authorization: `Bearer ${access_token}` } },
    )
    return items.map((t) => ({ name: t.name, creator: t.artists.map((a) => a.name).join(', ') }))
  },
  { maxAge: 60 * 60 * 24, name: 'spotify-top-tracks' },
)
