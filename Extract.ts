// Buatkan script untuk extract file dengan Huffman Encoding
// format input file:
// FILENAME:  "example.txt"
// BITLEN:    73            ← panjang bit asli
// CODES:     01A01C         ← daftar kode Huffman
// DATA:      (encoded bits dipad ke byte)
import * as fs from 'fs';
import HuffmanDecode from './HuffmanDecode';

const filePath = '/Users/suteki-macmini/Documents/exercises/Compression/encoded.aulia'; // Replace with actual file path
// read the file as a buffer
const inputBuffer = fs.readFileSync(filePath);
// parse the header
const headerEndIndex = inputBuffer.indexOf('\nDATA: ');
const header = inputBuffer.slice(0, headerEndIndex).toString('utf8');
const filenameMatch = header.match(/FILENAME:\s*"([^"]+)"/);
const bitlenMatch = header.match(/BITLEN:\s*(\d+)/);
const codesMatch = header.match(/CODES:\s*([\s\S]*)/);

const filename = filenameMatch ? filenameMatch[1] : '';
const bitlen = bitlenMatch ? parseInt(bitlenMatch[1], 10) : 0;
const codesString = codesMatch ? codesMatch[1].trim() : '';

const dataBuffer = inputBuffer.slice(headerEndIndex + 7); // 7 is the length of 'DATA: '
// convert data buffer to binary string
// convert data buffer to binary string, then take only the first 'bitlen' bits
const fullBits = Array.from(dataBuffer)
  .map(byte => byte.toString(2).padStart(8, '0'))
  .join('');
  
const dataBits = fullBits.slice(0, bitlen);

// console.log('Header:', header);
// console.log('Filename:', filename);
// console.log('Bit Length:', bitlen);
console.log('Codes:', dataBits);
console.log('Data Bits Length:', dataBits.length, '| BITLEN from file:', bitlen);
if (dataBits.length !== bitlen) {
  console.warn(`Warning: Extracted data bits length (${dataBits.length}) does not match BITLEN from file (${bitlen})`);
}
// create huffman decode instance
const huffman = new HuffmanDecode(dataBits, codesString);
// decode the input string
const decodedString = huffman.decode();
console.log('Decoded string:', decodedString);
// write the decoded string to a file
const outputFilePath = `/Users/suteki-macmini/Documents/exercises/Compression/decoded_${filename}`; // Replace with actual output file path
fs.writeFileSync(outputFilePath, decodedString);
console.log(`File decompressed successfully to ${outputFilePath}`);
