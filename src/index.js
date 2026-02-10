import BinarySearchTree from "./core/BinarySearchTree.js";
import TreeService from "./services/TreeService.js";
import TreeRenderer from "./visual/TreeRenderer.js";

const tree = new BinarySearchTree();

[10, 5, 15, 3, 7, 12].forEach(valor => tree.insert(valor));

console.log("🌳 Representação da Árvore:");
console.log(TreeRenderer.render(tree.raiz));

console.log("🔢 Nós com apenas um filho:",
  TreeService.countSingleChildNodes(tree)
);

console.log("🔄 Percurso em nível:",
  TreeService.levelOrder(tree)
);
