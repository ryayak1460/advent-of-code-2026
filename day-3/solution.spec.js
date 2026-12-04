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
import { describe, expect, it } from 'vitest'
import { Map } from './Map'

const first = [{
  text: `#...#
.....
.....
.....
#...#`,
  value: 1
}, {
  text: `.#..#
.....
.....
.#..#
.....`,
  value: 1
}, {
  text: `.....
.....
.##..
.##..
.....`,
  value: 1
}, {
  text: `#.###
.##.#
##.##
.#.#.
.##.#`,
  value: 1
}, {
  text: `#..#
.##.
.##.
#..#`,
  value: 2
}, {
  text: `#...#
.....
..#.#
.....
#.#.#`,
  value: 2
}, {
  text: `#...#..
.......
..#...#
.......
#...#..
.......
..#...#`,
  value: 2
}, {
  text: `.##..
.##.#
.....
#.##.
..##.`,
  value: 2
}, {
  text: `#.#.#
.....
#.#.#
.....
#.#.#`,
  value: 5
}, {
  text: `#####
#####
#####
#####
#####`,
  value: 30
}]
const second = [{
  text: `#...#
.....
.....
.....
#...#
`,
  value: 1
}, {
  text: `.#...
....#
.....
#....
...#.
`,
  value: 1
}, {
  text: `..#..
.....
#...#
.....
..#..
`,
  value: 1
}, {
  text: `....#..
.......
#......
.......
......#
.......
..#....
`,
  value: 1
}, {
  text: `#..#..#
.......
.......
#..#..#
.......
.......
#..#..#
`,
  value: 6
}, {
  text: `..#....
....#..
.#....#
...#...
#....#.
..#....
....#..
`,
  value: 6
}, {
  text: `#.###
.##.#
##.##
.#.#.
.##.#
`,
  value: 5
}, {
  text: `#######
#######
#######
#######
#######
#######
#######
`,
  value: 196
}]

describe('The map class', () => {
    first.forEach(({ text, value }) => {
        it('will return the correct count for squares that are not rotating', () => {
            const map = new Map(text)
            expect(map.findSquareCount()).toBe(value)
        })
    })

    second.forEach(({ text, value }) => {
        it('will return the correct count for rotating squares', () => {
            const map = new Map(text)
            expect(map.findRotatableSquareCount()).toBe(value)
        })
    })
})
