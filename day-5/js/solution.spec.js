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
import { describe, expect, it, beforeEach } from 'vitest'
import { FancyMicrowave } from './microwave'
import {
  Append,
  Multiply,
  Divide,
  To,
  Octal,
  Backspace,
  ButtonFactory
} from './buttons'

const puzzleInput = '[*9] [oct] [1->9] [bksp] [/2] [9] [0->6] [4] [*5]'

describe('The fancy microwave', () => {
  let microwave

  beforeEach(() => {
    microwave = new FancyMicrowave('[9] [*9] [/2] [1->9] [oct] [bksp]')
    expect.extend({
      toBeInstanceOf (received, type) {
        const { isNot } = this
        return {
          message: () => `expected ${received} is${isNot ? ' not' : ''} instance of ${type}`,
          pass: received instanceof type
        }
      }
    })
  })

  it('will hold a collection of buttons', () => {
    expect(microwave.buttons).toEqual([
      expect.toBeInstanceOf(Append),
      expect.toBeInstanceOf(Multiply),
      expect.toBeInstanceOf(Divide),
      expect.toBeInstanceOf(To),
      expect.toBeInstanceOf(Octal),
      expect.toBeInstanceOf(Backspace)
    ])
  })

  it('will press a button to change context', () => {
    microwave.press(0)
    expect(microwave.number).toEqual(9)
  })

  it('will return a list of all numbers attainable by less than three button presses', () => {
    expect(microwave.numbersInThree).toMatchObject({
      1: expect.arrayContaining(['[9][oct][bksp]']),
      2: expect.arrayContaining(['[9][/2][/2]']),
      4: expect.arrayContaining(['[9][/2]']),
      5: expect.arrayContaining(['[9][oct][/2]'])
    })
  })

  it('will correctly sum the values of all the numbers attainable in less than three button presses', () => {
    expect(microwave.sumInThrees).toEqual(4268)
  })

  it('will correctly handle the puzzle input', () => {
    const microwave = new FancyMicrowave(puzzleInput)
    expect(microwave.sumInThrees).toBe(24710)
  })

  it('will sum all numbers appropriately', () => {
    expect(microwave.sum).toBe(35332647)
  })

  describe('buttons', () => {
    let button

    describe('append', () => {
      beforeEach(() => {
        button = new Append(3)
      })

      it('will convert 0 to a single digit', () => {
        button.press()
        expect(button.context).toEqual(3)
      })

      it('will just keep adding digits', () => {
        button.press()
        button.press()
        expect(button.context).toEqual(33)
      })

      it('will not go past 4 digits', () => {
        button.press()
        button.press()
        button.press()
        button.press()
        button.press()
        expect(button.context).toEqual(3333)
      })
    })

    describe('multiply', () => {
      beforeEach(() => {
        button = new Multiply(11)
      })

      it('will leave 0 alone', () => {
        button.press()
        expect(button.context).toEqual(0)
      })

      it('will properly multiply existing digits', () => {
        button.context = 123
        button.press()
        expect(button.context).toEqual(1353)
      })

      it('will do nothing when the number of digits would exceed 4', () => {
        button = new Multiply(2)
        button.context = 8192
        button.press()
        expect(button.context).toEqual(8192)
      })
    })

    describe('divide', () => {
      beforeEach(() => {
        button = new Divide(7)
        button.context = 118
      })

      it('will properly divide down', () => {
        button.press()
        expect(button.context).toEqual(16)
      })

      it('will continuously divide down', () => {
        button.press()
        button.press()
        expect(button.context).toEqual(2)
      })
    })

    describe('to', () => {
      it('will properly convert digits to the new value', () => {
        button = new To(1, 8)
        button.context = 101
        button.press()
        expect(button.context).toEqual(808)
      })

      it('will even convert zeroes', () => {
        button = new To(0, 8)
        button.press()
        expect(button.context).toEqual(8)
      })
    })

    describe('octal', () => {
      beforeEach(() => {
        button = new Octal()
        button.context = 123
      })

      it('will convert numbers to octal', () => {
        button.press()
        expect(button.context).toEqual(173)
      })

      it('will continue to', () => {
        button.press()
        button.press()
        expect(button.context).toEqual(255)
      })
    })

    describe('backspace', () => {
      beforeEach(() => {
        button = new Backspace()
      })

      it('will return the value to 0 for a single digit', () => {
        button.context = 1
        button.press()
        expect(button.context).toEqual(0)
      })

      it('will remove digits from the end', () => {
        button.context = 26
        button.press()
        expect(button.context).toEqual(2)
      })
    })
  })

  describe('button factory', () => {
    let factory

    beforeEach(() => {
      factory = new ButtonFactory()
    })

    const tests = [
      {spec: '[3]', type: Append},
      {spec: '[9]', type: Append},
      {spec: '[*11]', type: Multiply},
      {spec: '[*9]', type: Multiply},
      {spec: '[/7]', type: Divide},
      {spec: '[/2]', type: Divide},
      {spec: '[1->8]', type: To},
      {spec: '[0->8]', type: To},
      {spec: '[1->9]', type: To},
      {spec: '[oct]', type: Octal}
    ]

    tests.forEach(({ spec, type }) => it(`will generate a button for ${spec}`, () => {
      expect(factory.make(spec)).toBeInstanceOf(type)
    }))
  })
})
