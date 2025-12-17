"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var BinaryTree_1 = require("./BinaryTree");
var PriorityQueue_1 = require("./PriorityQueue");
var HuffmanEncode = /** @class */ (function () {
    function HuffmanEncode(inputString) {
        this.inputString = inputString;
        this.codes = {};
        var charFreqs = this.calculateCharFrequency();
        var charQueue = this.createCharQueue(charFreqs);
        this.huffmanTree = this.buildBinaryTree(charQueue);
        this.codes = this.buildCodes(this.huffmanTree, '', this.codes);
    }
    /**
     * Encode the input string using Huffman encoding
     * @return string
     */
    HuffmanEncode.prototype.encode = function () {
        return this.getInputCodes();
    };
    HuffmanEncode.prototype.huffmanTree2Dfs = function () {
        return this.huffmanTree2DfsRecursive(this.huffmanTree);
    };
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
    HuffmanEncode.prototype.huffmanTree2DfsRecursive = function (node) {
        if (!node) {
            return '';
        }
        if (node.value) {
            return "1".concat(node.value);
        }
        return "0".concat(this.huffmanTree2DfsRecursive(node.left)).concat(this.huffmanTree2DfsRecursive(node.right));
    };
    /**
     * Calculte the char frequency from given input string
     * @returns freqs Record<string, number>
     */
    HuffmanEncode.prototype.calculateCharFrequency = function () {
        var freqs = {};
        for (var i = 0; i < this.inputString.length; i += 1) {
            var element = this.inputString[i];
            if (freqs[element]) {
                freqs[element] += 1;
                continue;
            }
            freqs[element] = 1;
        }
        return freqs;
    };
    /**
     * Create char frequecy priority queue
     * @param charFreqs Record<string, number>
     * @returns queue PriorityQueue
     */
    HuffmanEncode.prototype.createCharQueue = function (charFreqs) {
        var result = new PriorityQueue_1.default();
        Object.keys(charFreqs).forEach(function (key) {
            var res = new BinaryTree_1.default(key, charFreqs[key]);
            result.enqueue(res);
        });
        return result;
    };
    /**
     * Create huffman binary tree
     * @param charQueue PriorityQueue
     * @returns huffmanTree BinaryTree
     */
    HuffmanEncode.prototype.buildBinaryTree = function (charQueue) {
        while (charQueue.size() > 1) {
            // ambil 2 element dari queue
            var leftNode = charQueue.dequeue();
            var rightNode = charQueue.dequeue();
            var root = new BinaryTree_1.default('', leftNode.freq + rightNode.freq);
            root.left = leftNode;
            root.right = rightNode;
            charQueue.enqueue(root);
        }
        return charQueue.dequeue();
    };
    /**
     * Build the record of string that included encoded char
     * @param node
     * @param path
     * @param codes
     * @returns codes
     */
    HuffmanEncode.prototype.buildCodes = function (node, path, codes) {
        if (!node) {
            return codes;
        }
        if (node.value) {
            codes[node.value] = path;
        }
        this.buildCodes(node.left, "".concat(path, "0"), codes);
        this.buildCodes(node.right, "".concat(path, "1"), codes);
        return codes;
    };
    HuffmanEncode.prototype.getInputCodes = function () {
        var result = '';
        for (var i = 0; i < this.inputString.length; i += 1) {
            var element = this.inputString[i];
            result += this.codes[element] || '';
        }
        return result;
    };
    return HuffmanEncode;
}());
exports.default = HuffmanEncode;
// TODO: Rapihin code
// TODO: Implementasi untuk compress
