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
const original = numbersText => {
  const [[a], [b], [c]] = Object.entries(numbersText.split('\n').map(x => parseInt(x)).reduce((a, x) => ({...a, [x]: (x in a ? a[x] : 0) + 1}), {})).sort(([k1, v1], [k2, v2]) => v2 > v1)
  return a * b * c
}

// cleaned up
var getMostAnswer = puzzleInput => getAnswer(puzzleInput, (a, b) => b > a)
var getLeastAnswer = puzzleInput => getAnswer(puzzleInput, (a, b) => a > b)

var getAnswer = (puzzleInput, comparator) =>
  getFactors(getFrequencies(puzzleInput), comparator).reduce((a, x) => a * x, 1)

var getFactors = (frequencies, comparator) => {
  const [[first], [second], [third]] =
    Object.entries(frequencies)
      .sort(([, first], [, second]) => comparator(first, second))
  
  return [first, second, third]
}

var getFrequencies = puzzleInput => puzzleInput
    .split('\n')
    .filter(text => text)
    .map(numberText => parseInt(numberText))
    .reduce((frequencies, number) => ({
      ...frequencies,
      [number]: 1 + (number in frequencies ? frequencies[number] : 0)
    }), {})
