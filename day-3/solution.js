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
import Map from './Map'
import Tree from './Tree'
import Delta from './Delta'

var first = [{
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
}].map(test => ({ ...test, act: map => map.findSquareCount() }))

var second = [{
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
}].map(test => ({ ...test, act: map => map.findRotatableSquareCount() }))


const runTest = ({ text, value, act }) => new Promise((resolve, reject) => {
  const map = new Map(text)
  if (act(map) !== value) {
    reject(`
test failed for: ${text}
expected ${value} but got ${act(map)}
`)
  }

  resolve()
})

const runSuite = (suite, success) => Promise.all(suite.map(runTest))
  .then(() => console.log(success))
  .catch(error => console.error(error))

runSuite(first, 'FIRST PART PASSED')
runSuite(second, 'SECOND PART PASSED')

var map = new Map(text)
console.log('answer:', map.findRotatableSquareCount())
