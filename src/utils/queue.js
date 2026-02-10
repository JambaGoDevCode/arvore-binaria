export default class Queue {
  constructor() {
    this.items = [];
    this.head = 0;
  }

  enqueue(item) {
    this.items.push(item);
  }

  dequeue() {
    if (this.isEmpty()) return null;
    return this.items[this.head++];
  }

  isEmpty() {
    return this.head >= this.items.length;
  }
}
