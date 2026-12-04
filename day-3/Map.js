export class Map {
  #trees
  #values

  constructor (text) {
    this.#trees = text
      .split('\n')
      .reduce((trees, row, i) => ([
        ...trees,
        ...Array.from(row)
          .reduce((trees, c, j) =>
            c === '#' ? [...trees, new Tree(i, j, row.length)] : trees,
            [])]),
              [])
    
    this.#values = this.#trees.map(tree => tree.valueOf())
  }
  
  findSquareCount () {
    return this.#findSquareCountByPredicate((tree, other) => tree.i === other.i && other.j > tree.j)
  }
  
  #findSquareCountByPredicate (predicate) {
    return this.#trees.reduce((count, tree, i) =>
      count + this.#trees.slice(i + 1).reduce((count, other) =>
        count + Number(predicate(tree, other) && this.#isValidSquare(tree, other)), 0), 0)
  }
  
  #isValidSquare (tree, other) {
    const delta = tree.makeDeltaFrom(other)
    const square = this.#makeSquareFrom(tree, delta)
    return square.every(tree => tree.isValid() && this.#values.includes(tree.valueOf()))
  }
  
  #makeSquareFrom (tree, delta) {
    return [tree, tree.add(delta), tree.add(delta.transpose()), tree.add(delta.extend())]
  }

  findRotatableSquareCount () {
    return this.#findSquareCountByPredicate((tree, other) => other.j > tree.j)
  }
}
