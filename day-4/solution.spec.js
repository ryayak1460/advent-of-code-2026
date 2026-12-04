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

describe('The barcode instruction minifier', () => {
  tests.forEach(({ barcode, instructions }) => it(`will properly reduce for barcode ${barcode}`, () => {
    expect(minify(barcode)).toBe(instructions)
  }))

  it('will accurately get the total instruction count for every barcode', () => {
    const barcodes = tests.map(({ barcode }) => barcode)
    expect(totalInstructions(barcodes)).toBe(16)
  })
})
