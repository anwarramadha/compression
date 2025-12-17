"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var BinaryTree = /** @class */ (function () {
    function BinaryTree(value, freq) {
        this.value = value;
        this.freq = freq;
    }
    /**
     * Print the huffman tree
     * @param node
     * @param indent
     */
    BinaryTree.printTree = function (node, indent, position) {
        if (node) {
            console.log("".concat(indent).concat(position, "|__(").concat(node.value, ", ").concat(node.freq, ")"));
            indent += '   ';
            this.printTree(node.left, indent, 'L');
            this.printTree(node.right, indent, 'R');
        }
    };
    return BinaryTree;
}());
exports.default = BinaryTree;
