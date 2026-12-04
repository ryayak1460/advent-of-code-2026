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
export const totalInstructions = barcodes =>
  barcodes.reduce((total, barcode) => total + minify(barcode).length, 0)

export const minify = barcode => {
  const value = range(1, barcode.length).map(toMinima(barcode)).find(id)
  return value && value.join('')
}

const range = (a, b) => {
  let value = []
  for (let i = a; i < b; ++i) {
    value.push(i)
  }

  return value
}

const toMinima = barcode => length => sections(barcode, length).reduce(
  (minimum, section) => letters(section).reduce(unify, minimum),
  placeholder(length))

const sections = (barcode, length) => {
  let value = []

  for (let i = 0; i < barcode.length; i = i + length) {
    value.push(barcode.slice(i, i + length))
  }

  return value.filter(id)
}

const id = v => v
const letters = section => Array.from(section)
const unify = (minimum, c, i) => minimum && mutate(minimum, i, c)
const mutate = (minimum, i, c) => {
  const comparison = compare(minimum[i], c)
  if (comparison) {
    minimum[i] = comparison
    return minimum
  }
}

const compare = (c1, c2) => c1 === '?' ? c2 : ['?', c1].indexOf(c2) > -1 && c1
const placeholder = length => new Array(length).fill('?')
