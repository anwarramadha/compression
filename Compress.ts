// Buatkan script untuk compress file dengan Huffman Encoding
// format output file:
// FILENAME:  "example.txt"
// BITLEN:    73            ← panjang bit asli
// CODES:     01A01C         ← daftar kode Huffman
// DATA:      (encoded bits dipad ke byte)

import * as fs from 'fs';
import HuffmanEncode from './HuffmanEncode';

const filePath = '/Users/suteki-macmini/Documents/exercises/Compression/Maulana Irfan Firdian - Business Profile Whatsapp Suteki_Ver (2).png'; // Replace with actual file path
const outputFilePath = '/Users/suteki-macmini/Documents/exercises/Compression/encoded.aulia'; // Replace with actual output file path
// read the file as a string
const inputString = fs.readFileSync(filePath);
const bitstring = Array.from(inputString)
  .map(byte => byte.toString(2).padStart(8, '0'))
  .join('');

console.log('Input string:', inputString);
// create huffman encode instance
const huffman = new HuffmanEncode(bitstring);
// encode the input string
const encodedString = huffman.getInputCodes();
console.log('Encoded string:', encodedString);
// create header
const header = `FILENAME: "${filePath.split('/').pop()}"\nBITLEN: ${encodedString.length}\nCODES: ${huffman.huffmanTree2Dfs()}\nDATA: `;

// convert encoded string (bit string) to buffer
const encodedBuffer = binaryStringToBuffer(encodedString);

// write the header and encoded data to a file
const headerBuffer = Buffer.from(header, 'utf8');
const outputBuffer = Buffer.concat([headerBuffer, encodedBuffer]);
fs.writeFileSync(outputFilePath, outputBuffer);
console.log(`File compressed successfully to ${outputFilePath}`);
// Output the header and encoded data

function binaryStringToBuffer(binStr) {
  const bytes = [];
  for (let i = 0; i < binStr.length; i += 8) {
    const byte = binStr.slice(i, i + 8).padEnd(8, '0');
    bytes.push(parseInt(byte, 2));
  }
  return Buffer.from(bytes);
}
