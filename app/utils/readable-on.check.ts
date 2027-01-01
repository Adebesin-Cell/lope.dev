import assert from 'node:assert/strict'
import { contrastOn, readableOn } from './readable-on'

assert.equal(readableOn([246, 228, 88]), '#000')
assert.equal(readableOn([255, 255, 255]), '#000')
assert.equal(readableOn([0, 0, 0]), '#fff')
assert.equal(readableOn([0, 0, 255]), '#fff')
assert.equal(readableOn([119, 85, 255]), '#fff')
assert.equal(readableOn([255, 107, 74]), '#000')
assert.equal(readableOn([62, 207, 142]), '#000')
assert.equal(contrastOn([0, 0, 0]), 21)
assert.equal(contrastOn([255, 255, 255]), 21)
assert.equal(contrastOn([119, 85, 255]).toFixed(1), '4.6')

for (let r = 0; r < 256; r += 15)
  for (let g = 0; g < 256; g += 15)
    for (let b = 0; b < 256; b += 15) assert.ok(contrastOn([r, g, b]) >= 4.5, `${r},${g},${b}`)

console.log('readable-on: ok')
