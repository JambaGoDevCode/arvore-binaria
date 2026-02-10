import Node from "./Node.js";

export default class BinarySearchTree {
  constructor() {
    this.raiz = null;
  }

  insert(valor) {
    if (typeof valor !== "number" || Number.isNaN(valor)) {
      throw new Error("Valor inválido. Apenas números são permitidos.");
    }

    const novoNo = new Node(valor);

    if (!this.raiz) {
      this.raiz = novoNo;
      return;
    }

    let atual = this.raiz;

    while (true) {
      if (valor === atual.valor) return; // evita duplicados

      if (valor < atual.valor) {
        if (!atual.esquerda) {
          atual.esquerda = novoNo;
          return;
        }
        atual = atual.esquerda;
      } else {
        if (!atual.direita) {
          atual.direita = novoNo;
          return;
        }
        atual = atual.direita;
      }
    }
  }
}
