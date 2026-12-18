export type MediaType = 'anime' | 'book' | 'movie' | 'series' | 'game' | 'song'

export interface MediaRecord {
  name: string
  creator?: string
  note?: string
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
  ],
  book: [
    { name: 'Are You Afraid of the Dark?', creator: 'Sidney Sheldon' },
    { name: 'The Best Laid Plans', creator: 'Sidney Sheldon' },
    { name: 'Not a Penny More, Not a Penny Less', creator: 'Jeffrey Archer' },
    { name: 'Kane and Abel', creator: 'Jeffrey Archer' },
    { name: 'Around the World in 80 Days', creator: 'Jules Verne' },
  ],
  movie: [],
  series: [
    { name: 'From', creator: 'John Griffin', note: 'Watching' },
    { name: 'iZombie', creator: 'Rob Thomas, Diane Ruggiero-Wright', note: 'Want to rewatch' },
  ],
  game: [
    { name: 'Genshin Impact', creator: 'HoYoverse' },
    { name: 'Beach Buggy Racing', creator: 'Vector Unit' },
    { name: 'FIFA', creator: 'EA Sports' },
  ],
  song: [],
}
