export default class BinaryTree {
  value: string
  freq: number

  constructor(value: string, freq: number) {
    this.value = value
    this.freq = freq
  }

  left: BinaryTree
  right: BinaryTree


  /**
   * Print the huffman tree
   * @param node 
   * @param indent 
   */
  static printTree(node: BinaryTree, indent: string, position: string) {
    if (node) {
      console.log(`${indent}${position}|__(${node.value}, ${node.freq})`)
      indent += '   '
      this.printTree(node.left, indent, 'L')
      this.printTree(node.right, indent, 'R')
    }
  }
}