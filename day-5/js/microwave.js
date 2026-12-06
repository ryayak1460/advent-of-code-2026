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
    let numbers = {}
    const count = this.#buttons.length

    for (let i = 0; i < count; ++i) {
      let first = `${this.#buttons[i]}`, firstContext
      this.#number = 0
      this.press(i)
      firstContext = this.#number
      this.#includeIn(numbers, first)

      for (let j = 0; j < count; ++j) {
        let second = `${first}${this.#buttons[j]}`, secondContext
        this.#number = firstContext
        this.press(j)
        secondContext = this.#number
        this.#includeIn(numbers, second)

        for (let k = 0; k < count; ++k) {
          let third = `${second}${this.#buttons[k]}`
          this.#number = secondContext
          this.press(k)
          this.#includeIn(numbers, third)
        }
      }
    }

    return numbers
  }

  #includeIn (numbers, value) {
    const keypresses = numbers[this.#number] || []
    numbers[this.#number] = [...keypresses, value]
  }

  get sum () {
    return Object.keys(this.numbersInThree).reduce((total, num) => total + parseInt(num), 0)
  }
}
