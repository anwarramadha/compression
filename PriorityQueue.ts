export default class PriorityQueue {
  nodes: any
  constructor() {
    this.nodes = [];
  }

  enqueue(node) {
    this.nodes.push(node);
    this.nodes.sort((a, b) => a.freq - b.freq); // O(n log n)
  }

  dequeue() {
    return this.nodes.shift(); // O(1)
  }

  size() {
    return this.nodes.length;
  }
}