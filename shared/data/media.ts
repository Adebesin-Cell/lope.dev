export const musicRanges = { lately: 'short_term', months: 'medium_term', always: 'long_term' } as const
export type MusicRange = keyof typeof musicRanges
export type Music = Record<MusicRange, { tracks: MediaRecord[]; artists: MediaRecord[] }>

export type MediaType = 'anime' | 'book' | 'movie' | 'series' | 'game' | 'song'

export interface MediaRecord {
  name: string
  creator?: string
  note?: string
  url?: string
  image?: string
}

export const media: Record<MediaType, MediaRecord[]> = {
  anime: [
    { name: 'The Rising of the Shield Hero', creator: 'Kinema Citrus' },
    { name: 'Food Wars! Shokugeki no Soma', creator: 'J.C.Staff' },
    { name: 'Black Clover', creator: 'Pierrot' },
    { name: 'Naruto', creator: 'Pierrot' },
    { name: 'Demon Slayer', creator: 'ufotable' },
    { name: 'Attack on Titan', creator: 'Wit Studio, MAPPA' },
    { name: 'Jujutsu Kaisen', creator: 'MAPPA' },
    { name: "Kuroko's Basketball", creator: 'Production I.G' },
  ],
  book: [
    { name: 'Are You Afraid of the Dark?', creator: 'Sidney Sheldon' },
    { name: 'The Best Laid Plans', creator: 'Sidney Sheldon' },
    { name: 'Not a Penny More, Not a Penny Less', creator: 'Jeffrey Archer' },
    { name: 'Kane and Abel', creator: 'Jeffrey Archer' },
    { name: 'Around the World in 80 Days', creator: 'Jules Verne' },
    { name: 'Thirteen', creator: 'Steve Cavanagh' },
    { name: 'The Silent Patient', creator: 'Alex Michaelides' },
    { name: 'Saving Noah', creator: 'Lucinda Berry', note: 'Reading' },
  ],
  movie: [],
  series: [
    { name: 'From', creator: 'John Griffin', note: 'Watching' },
    { name: 'Reacher', creator: 'Nick Santora' },
    { name: 'Neagley', creator: 'Prime Video', note: 'Reacher spin-off' },
    { name: 'The Night Agent', creator: 'Shawn Ryan' },
    { name: 'iZombie', creator: 'Rob Thomas, Diane Ruggiero-Wright', note: 'Want to rewatch' },
  ],
  game: [
    { name: 'Genshin Impact', creator: 'HoYoverse' },
    { name: 'Beach Buggy Racing', creator: 'Vector Unit' },
    { name: 'FIFA', creator: 'EA Sports' },
  ],
  song: [],
}
