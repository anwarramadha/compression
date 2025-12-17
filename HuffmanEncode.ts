import BinaryTree from './BinaryTree'
import PriorityQueue from './PriorityQueue'

export default class HuffmanEncode {
  inputString: string
  codes: Record<string, string>
  huffmanTree: BinaryTree

  constructor(inputString: string) {
    this.inputString = inputString
    this.codes = {}
    const charFreqs = this.calculateCharFrequency()
    const charQueue = this.createCharQueue(charFreqs)
    this.huffmanTree = this.buildBinaryTree(charQueue)
    this.codes = this.buildCodes(this.huffmanTree, '', this.codes)
  }

  /**
   * Encode the input string using Huffman encoding
   * @return string
   */
  encode() {
    return this.getInputCodes()
  }

  huffmanTree2Dfs(): string {
    return this.huffmanTree2DfsRecursive(this.huffmanTree)
  }

  /**
   * Convert huffman tree into a string that represent huffman tree
   * 0 = is not a leaf
   * 1 = is a leaf followed by a char
   * e.g. 01A01C
   *    (*, 0)
   *     /  \
   *  (1,A) (*,0)
   *         /
   *       (1,C)
   * @param node 
   * @returns 
   */
  huffmanTree2DfsRecursive(node: BinaryTree): string {
    if (!node) {
      return ''
    }
    if (node.value) {
      return `1${node.value}`
    }
    
    return `0${this.huffmanTree2DfsRecursive(node.left)}${this.huffmanTree2DfsRecursive(node.right)}`
  }

  /**
   * Calculte the char frequency from given input string
   * @returns freqs Record<string, number>
   */
  private calculateCharFrequency(): Record<string, number> {
    const freqs: Record<string, number> = {}

    for (let i = 0; i < this.inputString.length; i += 1) {
      const element = this.inputString[i]
      if (freqs[element]) {
        freqs[element] += 1
        continue
      }
      freqs[element] = 1
    }

    return freqs
  }

  /**
   * Create char frequecy priority queue
   * @param charFreqs Record<string, number>
   * @returns queue PriorityQueue
   */
  private createCharQueue(charFreqs: Record<string, number>): PriorityQueue {
    const result = new PriorityQueue()
    Object.keys(charFreqs).forEach((key) => {
      const res = new BinaryTree(key, charFreqs[key])
      result.enqueue(res)
    })

    return result
  }

  /**
   * Create huffman binary tree
   * @param charQueue PriorityQueue
   * @returns huffmanTree BinaryTree
   */
  private buildBinaryTree(charQueue: PriorityQueue): BinaryTree {
    while(charQueue.size() > 1) {
      // ambil 2 element dari queue
      const leftNode = charQueue.dequeue()
      const rightNode = charQueue.dequeue()

      const root = new BinaryTree('', leftNode.freq + rightNode.freq)
      root.left = leftNode
      root.right = rightNode

      charQueue.enqueue(root)
    }

    return charQueue.dequeue()
  }

  /**
   * Build the record of string that included encoded char
   * @param node 
   * @param path 
   * @param codes 
   * @returns codes
   */
  private buildCodes(node: BinaryTree, path: string, codes: Record<string, string>): Record<string, string> {
    if (!node) {
      return codes
    }

    if (node.value) {
      codes[node.value] = path
    }

    this.buildCodes(node.left, `${path}0`, codes)
    this.buildCodes(node.right, `${path}1`, codes)

    return codes
  }

  getInputCodes(): string {
    let result = ''
    for (let i = 0; i < this.inputString.length; i += 1) {
      const element = this.inputString[i]
      result += this.codes[element] || ''
    }
    return result
  }
}

// TODO: Rapihin code
// TODO: Implementasi untuk compress