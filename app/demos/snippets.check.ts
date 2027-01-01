import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const read = (path: string) => readFileSync(new URL(path, import.meta.url), 'utf8')
const post = read('../../content/blog/building-for-the-web.md').replaceAll('../styled-system', 'styled-system')
const react = read('./AccentPicker.jsx')

assert.ok(post.includes(react), 'the React snippet in the post differs from AccentPicker.jsx')
assert.ok(post.includes(read('./AccentPicker.vue')), 'the Vue snippet in the post differs from AccentPicker.vue')

console.log('snippets: ok')
