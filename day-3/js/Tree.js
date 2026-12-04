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
import { Delta } from './Delta'

export class Tree {
  #i
  #j
  #n
  
  constructor (i, j, n) {
    this.#i = i
    this.#j = j
    this.#n = n
  }
  
  get i () {
    return this.#i
  }
  
  get j () {
    return this.#j
  }
  
  isValid () {
    return this.#i > -1 && this.#j > -1
  }
  
  add (delta) {
    return new Tree(this.#i + delta.dx, this.#j + delta.dy, this.#n)
  }
  
  makeDeltaFrom (other) {
    return new Delta(other.i - this.#i, other.j - this.#j)
  }
  
  valueOf () {
    return this.#i * this.#n + this.#j
  }
}
