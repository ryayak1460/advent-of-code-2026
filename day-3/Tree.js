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
