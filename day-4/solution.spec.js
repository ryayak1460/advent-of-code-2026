/**
 * Copyright 2026 Ryan Y.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
import { describe, it, expect } from 'vitest'
import { minify, totalInstructions } from './minify'

const tests = [{
  barcode: 'rgbrgbrgbr',
  instructions: 'rgb'
}, {
  barcode: '?rv',
  instructions: 'vr'
}, {
  barcode: 'o??v???y',
  instructions: 'o?yv?'
}, {
  barcode: '??bg?v??',
  instructions: '?vbg'
}, {
  barcode: '??b?????',
  instructions: 'b'
}, {
  barcode: '???',
  instructions: '?'
}]

const bigBarcode = (`rro??
?g
?g???
??r?????
??g?
??
yy?v?o
???v
b?g??
?y??v?or
????r?o
??
?????
?r??v?r
`).split('\n').filter(v => v).join('')

describe('The barcode instruction minifier', () => {
  tests.forEach(({ barcode, instructions }) => it(`will properly reduce for barcode ${barcode}`, () => {
    expect(minify(barcode)).toBe(instructions)
  }))

  it('will accurately get the total instruction count for every barcode', () => {
    const barcodes = tests.map(({ barcode }) => barcode)
    expect(totalInstructions(barcodes)).toBe(16)
  })

  it('will accurately get the total instruction count for the big barcode too', () => {
    expect(minify(bigBarcode).length).toBe(16)
  })
})
