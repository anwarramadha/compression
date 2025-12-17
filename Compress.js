"use strict";
// Buatkan script untuk compress file dengan Huffman Encoding
// format output file:
// FILENAME:  "example.txt"
// BITLEN:    73            ← panjang bit asli
// CODES:     01A01C         ← daftar kode Huffman
// DATA:      (encoded bits dipad ke byte)
Object.defineProperty(exports, "__esModule", { value: true });
var fs = require("fs");
var HuffmanEncode_1 = require("./HuffmanEncode");
var filePath = '/Users/suteki-macmini/Documents/exercises/Compression/Maulana Irfan Firdian - Business Profile Whatsapp Suteki_Ver (2).png'; // Replace with actual file path
var outputFilePath = '/Users/suteki-macmini/Documents/exercises/Compression/encoded.aulia'; // Replace with actual output file path
// read the file as a string
var inputString = fs.readFileSync(filePath);
var bitstring = Array.from(inputString)
    .map(function (byte) { return byte.toString(2).padStart(8, '0'); })
    .join('');
console.log('Input string:', inputString);
// create huffman encode instance
var huffman = new HuffmanEncode_1.default(bitstring);
// encode the input string
var encodedString = huffman.getInputCodes();
console.log('Encoded string:', encodedString);
// create header
var header = "FILENAME: \"".concat(filePath.split('/').pop(), "\"\nBITLEN: ").concat(encodedString.length, "\nCODES: ").concat(huffman.huffmanTree2Dfs(), "\nDATA: ");
// convert encoded string (bit string) to buffer
var encodedBuffer = binaryStringToBuffer(encodedString);
// write the header and encoded data to a file
var headerBuffer = Buffer.from(header, 'utf8');
var outputBuffer = Buffer.concat([headerBuffer, encodedBuffer]);
fs.writeFileSync(outputFilePath, outputBuffer);
console.log("File compressed successfully to ".concat(outputFilePath));
// Output the header and encoded data
function binaryStringToBuffer(binStr) {
    var bytes = [];
    for (var i = 0; i < binStr.length; i += 8) {
        var byte = binStr.slice(i, i + 8).padEnd(8, '0');
        bytes.push(parseInt(byte, 2));
    }
    return Buffer.from(bytes);
}
