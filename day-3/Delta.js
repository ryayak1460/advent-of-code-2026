export class Delta {
  #dx
  #dy
  
  constructor (dx, dy) {
    this.#dx = dx
    this.#dy = dy
  }
  
  get dx () {
    return this.#dx
  }
  
  get dy () {
    return this.#dy
  }
  
  transpose () {
    return new Delta(this.dy, -this.dx)
  }
  
  #add (delta) {
    return new Delta(this.dx + delta.dx, this.dy + delta.dy)
  }
  
  extend () {
    return this.#add(this.transpose())
  }
}
