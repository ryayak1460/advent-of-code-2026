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
const digits = num => Array.from((num || 0).toString())
const number = digits => parseInt(digits.join(''))
const restrict = (original, num) => count(num) > 4 ? original : num
const count = num => digits(num).length

class Button {
  #context

  constructor () {
    this.context = 0
  }

  get context () {
    return this.#context
  }

  set context (value) {
    this.#context = restrict(this.#context, value)
  }
}

export class Append extends Button {
  #digit

  constructor (digit) {
    super()
    this.#digit = digit
  }

  press () {
    const addition = super.context === 0
      ? []
      : digits(super.context)

    super.context = number([...addition, this.#digit.toString()])
  }

  toString () {
    return `[${this.#digit}]`
  }
}

export class Multiply extends Button {
  #value

  constructor (value) {
    super()
    this.#value = value
  }

  press () {
    super.context = super.context * this.#value
  }

  toString () {
    return `[*${this.#value}]`
  }
}

export class Divide extends Button {
  #value

  constructor (value) {
    super()
    this.#value = value
  }

  press () {
    super.context = Math.floor(super.context / this.#value)
  }

  toString () {
    return `[/${this.#value}]`
  }
}

export class To extends Button {
  #from
  #to

  constructor (from, to) {
    super()
    this.#from = from
    this.#to = to
  }

  press () {
    const mapper = digit => parseInt(digit) === this.#from ? this.#to.toString() : digit
    super.context = number(digits(super.context).map(mapper))
  }

  toString () {
    return `[${this.#from}->${this.#to}]`
  }
}

export class Octal extends Button {
  press () {
    super.context = parseInt(super.context.toString(8))
  }

  toString () {
    return '[oct]'
  }
}

export class Backspace extends Button {
  press () {
    super.context = digits(super.context).length === 1
      ? 0
      : this.#reduced
  }

  get #reduced () {
    const deets = digits(super.context)
    return number(deets.slice(0, deets.length - 1))
  }

  toString () {
    return `[bksp]`
  }
}

export class ButtonFactory {
  make (spec) {
    let results

    if (results = /\[(\d)]/.exec(spec)) {
      let [, digit] = results
      return new Append(parseInt(digit))
    }

    if (results = /\[\*(\d+)]/.exec(spec)) {
      let [, num] = results
      return new Multiply(parseInt(num))
    }

    if (results = /\[\/(\d+)]/.exec(spec)) {
      let [, num] = results
      return new Divide(parseInt(num))
    }

    if (results = /\[(\d)->(\d)]/.exec(spec)) {
      let [, to, from] = results
      return new To(parseInt(to), parseInt(from))
    }

    if (results = /\[oct]/.exec(spec)) {
      return new Octal()
    }

    if (results = /\[bksp]/.exec(spec)) {
      return new Backspace()
    }
  }
}
