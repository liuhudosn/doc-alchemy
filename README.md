# ✨ DocAlchemy

> Turn stubborn PDFs into **AI-ready knowledge** — Markdown, images, tables, formulas, layout metadata, and clean references that agents can actually use.

**DocAlchemy** is a provider-driven PDF parsing toolkit for apps that need more than “copy all text and hope for the best”. It distills dense documents into structured, generation-friendly ingredients: readable Markdown, extracted images, image IDs, page metadata, and advanced MinerU outputs for tables, formulas, OCR, and layout understanding.

```txt
PDF in  ──▶  DocAlchemy  ──▶  Markdown + Images + Tables + Formulas + Layout
              ▲      ▲
              │      └─ MinerU for high-fidelity document intelligence
              └──────── unpdf for fast local extraction
```

## Why this exists

Most AI workflows do not want a PDF. They want:

- **Text with structure**, not a flattened wall of characters.
- **Images with stable IDs**, not anonymous base64 blobs.
- **Page-aware metadata**, so generated content can cite, group, and reuse assets.
- **Tables, formulas, and layout signals**, especially for reports, papers, manuals, and courseware.
- **A swappable parser layer**, so you can start simple and upgrade accuracy later.

DocAlchemy is the small, sharp bridge between messy documents and document-aware AI products.

## Features

| Capability | unpdf | MinerU |
| --- | ---: | ---: |
| Text extraction | ✅ | ✅ Markdown-first |
| Image extraction | ✅ | ✅ with mapping |
| Page metadata | ✅ | ✅ |
| Tables | — | ✅ |
| Formulas / LaTeX | — | ✅ |
| Layout analysis | — | ✅ |
| Local/self-hosted flow | ✅ | ✅ |
| Unified return shape | ✅ | ✅ |

## Install

```bash
npm install doc-alchemy
```

> This repository is currently prepared as a standalone package. If you are cloning it directly, run `npm install` and `npm run build`.

## Quick start

```ts
import { readFile } from 'node:fs/promises';
import { parsePDF } from 'doc-alchemy';

const pdfBuffer = await readFile('./deck-source.pdf');

const result = await parsePDF(
  { providerId: 'unpdf' },
  pdfBuffer,
);

console.log(result.text);
console.log(result.metadata?.pdfImages);
```

## High-fidelity mode with MinerU

Use MinerU when the PDF contains scanned pages, complex layouts, tables, formulas, or presentation-ready visual assets.

```ts
const result = await parsePDF(
  {
    providerId: 'mineru',
    baseUrl: 'http://localhost:8080',
  },
  pdfBuffer,
);

console.log(result.text); // Markdown
console.log(result.metadata?.imageMapping); // { img_1: 'data:image/png;base64,...' }
```

## Output shape

```ts
interface ParsedPdfContent {
  text: string;
  images: string[];
  tables?: Array<{ page: number; data: string[][]; caption?: string }>;
  formulas?: Array<{ page: number; latex: string }>;
  layout?: Array<{ page: number; type: 'title' | 'text' | 'image' | 'table' | 'formula'; content: string }>;
  metadata?: {
    pageCount: number;
    parser?: string;
    processingTime?: number;
    imageMapping?: Record<string, string>;
    pdfImages?: Array<{
      id: string;
      src: string;
      pageNumber: number;
      description?: string;
      width?: number;
      height?: number;
    }>;
  };
}
```

## Designed for AI workflows

DocAlchemy is especially useful for:

- 🧠 **RAG ingestion** — turn PDFs into chunkable Markdown plus page-aware assets.
- 🎞️ **Slide/course generation** — preserve diagrams and map `img_1` references back to real images.
- 📊 **Research/report parsing** — extract tables, formulas, and layout hints with MinerU.
- 🔒 **Private document pipelines** — run locally with unpdf or a self-hosted MinerU service.
- 🧩 **Parser abstraction** — add new providers behind the same `parsePDF()` interface.

## Provider architecture

DocAlchemy uses a simple router pattern:

```ts
parsePDF(config, pdfBuffer)
  ├─ unpdf   → fast built-in extraction
  └─ MinerU  → advanced Markdown/OCR/layout/table/formula extraction
```

Adding a new provider means:

1. Add the provider ID in `src/provider-types.ts`.
2. Register capabilities in `src/constants.ts`.
3. Implement `parseWithYourProvider()` in `src/pdf-providers.ts`.
4. Add a switch case in `parsePDF()`.

## Example

```bash
npm run build
node dist/examples/parse-local.js ./sample.pdf
```

Or adapt `examples/parse-local.ts` for your runtime.

## Name philosophy

**DocAlchemy** because the goal is not merely to “process” a PDF. The goal is to transmute static pages into useful AI material: structured text, visual memory, formulas, tables, and layout clues.

## License

AGPL-3.0-only.
