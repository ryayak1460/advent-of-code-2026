const digits = num => Array.from((num || 0).toString())
const number = digits => parseInt(digits.join(''))

class Button {
  #context

  constructor () {
    this.context = 0
  }

  get context () {
    return this.#context
  }

  set context (value) {
    this.#context = value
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
