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
import { ButtonFactory } from './buttons'

export class FancyMicrowave {
  #buttons
  #number = 0

  constructor (spec) {
    const factory = new ButtonFactory()
    this.#buttons = spec.split(/\s+/).map(factory.make)
  }

  get buttons () {
    return this.#buttons
  }

  get number () {
    return this.#number
  }

  press (index) {
    const button = this.#buttons[index]
    button.context = this.#number
    button.press()
    this.#number = button.context
  }

  get numbersInThree () {
    return this.#findAllNumbersInNumberOfButtonPresses(3)
  }

  #findAllNumbersInNumberOfButtonPresses (number = this.#buttons.length) {
    let numbers = {}
    this.#recurse(numbers, number, 0, '')
    return numbers
  }

  #recurse (results, levels, context, history) {
    if (levels <= 0) {
      return
    }

    this.#buttons.forEach((button, i) => {
      const newHistory = `${history}${button}`
      this.#number = context
      this.press(i)
      this.#includeIn(results, newHistory)
      this.#recurse(results, levels - 1, this.#number, newHistory)
    })
  }

  #includeIn (numbers, history) {
    const existing = numbers[this.#number] || []
    numbers[this.#number] = [...existing, history]
  }

  get sumInThrees () {
    return this.#sum(this.numbersInThree)
  }

  #sum (value) {
    return Object.keys(value).reduce((total, num) => total + parseInt(num), 0)
  }

  get allNumbers () {
    return this.#findAllNumbersInNumberOfButtonPresses()
  }

  get sum () {
    return this.#sum(this.allNumbers)
  }
}
