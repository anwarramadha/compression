"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var PriorityQueue = /** @class */ (function () {
    function PriorityQueue() {
        this.nodes = [];
    }
    PriorityQueue.prototype.enqueue = function (node) {
        this.nodes.push(node);
        this.nodes.sort(function (a, b) { return a.freq - b.freq; }); // O(n log n)
    };
    PriorityQueue.prototype.dequeue = function () {
        return this.nodes.shift(); // O(1)
    };
    PriorityQueue.prototype.size = function () {
        return this.nodes.length;
    };
    return PriorityQueue;
}());
exports.default = PriorityQueue;
