import { readFile } from 'node:fs/promises';
import { parsePDF } from '../src/index';

const pdfPath = process.argv[2];
if (!pdfPath) {
  throw new Error('Usage: tsx examples/parse-local.ts ./paper.pdf');
}

const buffer = await readFile(pdfPath);
const result = await parsePDF({ providerId: 'unpdf' }, buffer);

console.log({
  pages: result.metadata?.pageCount,
  images: result.images.length,
  preview: result.text.slice(0, 500),
});
