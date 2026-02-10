export default class TreeRenderer {
  static render(node, prefix = "", isLeft = true) {
    if (!node) return "";

    let result = "";

    if (node.direita) {
      result += TreeRenderer.render(
        node.direita,
        prefix + (isLeft ? "│   " : "    "),
        false
      );
    }

    result += prefix + (isLeft ? "└── " : "┌── ") + node.valor + "\n";

    if (node.esquerda) {
      result += TreeRenderer.render(
        node.esquerda,
        prefix + (isLeft ? "    " : "│   "),
        true
      );
    }

    return result;
  }
}
