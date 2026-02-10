import Queue from "../utils/Queue.js";

export default class TreeService {
  static countSingleChildNodes(tree) {
    if (!tree.raiz) return 0;

    let count = 0;
    const stack = [tree.raiz];

    while (stack.length > 0) {
      const node = stack.pop();

      const hasLeft = node.esquerda !== null;
      const hasRight = node.direita !== null;

      if (hasLeft ^ hasRight) count++;

      if (node.esquerda) stack.push(node.esquerda);
      if (node.direita) stack.push(node.direita);
    }

    return count;
  }

  static levelOrder(tree) {
    if (!tree.raiz) return [];

    const queue = new Queue();
    const result = [];

    queue.enqueue(tree.raiz);

    while (!queue.isEmpty()) {
      const node = queue.dequeue();
      result.push(node.valor);

      if (node.esquerda) queue.enqueue(node.esquerda);
      if (node.direita) queue.enqueue(node.direita);
    }

    return result;
  }
}
