"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Buatkan script untuk extract file dengan Huffman Encoding
// format input file:
// FILENAME:  "example.txt"
// BITLEN:    73            ← panjang bit asli
// CODES:     01A01C         ← daftar kode Huffman
// DATA:      (encoded bits dipad ke byte)
var fs = require("fs");
var HuffmanDecode_1 = require("./HuffmanDecode");
var filePath = '/Users/suteki-macmini/Documents/exercises/Compression/encoded.aulia'; // Replace with actual file path
// read the file as a buffer
var inputBuffer = fs.readFileSync(filePath);
// parse the header
var headerEndIndex = inputBuffer.indexOf('\nDATA: ');
var header = inputBuffer.slice(0, headerEndIndex).toString('utf8');
var filenameMatch = header.match(/FILENAME:\s*"([^"]+)"/);
var bitlenMatch = header.match(/BITLEN:\s*(\d+)/);
var codesMatch = header.match(/CODES:\s*([\s\S]*)/);
var filename = filenameMatch ? filenameMatch[1] : '';
var bitlen = bitlenMatch ? parseInt(bitlenMatch[1], 10) : 0;
var codesString = codesMatch ? codesMatch[1].trim() : '';
var dataBuffer = inputBuffer.slice(headerEndIndex + 7); // 7 is the length of 'DATA: '
// convert data buffer to binary string
// convert data buffer to binary string, then take only the first 'bitlen' bits
var fullBits = Array.from(dataBuffer)
    .map(function (byte) { return byte.toString(2).padStart(8, '0'); })
    .join('');
var dataBits = fullBits.slice(0, bitlen);
// console.log('Header:', header);
// console.log('Filename:', filename);
// console.log('Bit Length:', bitlen);
console.log('Codes:', dataBits);
console.log('Data Bits Length:', dataBits.length, '| BITLEN from file:', bitlen);
if (dataBits.length !== bitlen) {
    console.warn("Warning: Extracted data bits length (".concat(dataBits.length, ") does not match BITLEN from file (").concat(bitlen, ")"));
}
// create huffman decode instance
var huffman = new HuffmanDecode_1.default(dataBits, codesString);
// decode the input string
var decodedString = huffman.decode();
console.log('Decoded string:', decodedString);
// write the decoded string to a file
var outputFilePath = "/Users/suteki-macmini/Documents/exercises/Compression/decoded_".concat(filename); // Replace with actual output file path
fs.writeFileSync(outputFilePath, decodedString);
console.log("File decompressed successfully to ".concat(outputFilePath));
