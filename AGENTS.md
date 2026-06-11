# DocAlchemy

## Commands
```bash
npm install
npm run build
npm run check
```

## Structure
```txt
src/
├── index.ts          # public exports
├── pdf-providers.ts  # parser router + provider implementations
├── constants.ts      # provider registry
├── provider-types.ts # provider configuration types
└── types.ts          # parsed PDF result types
```

## Style
- TypeScript strict mode
- 2 spaces for JSON, 2 spaces for Markdown code blocks, existing TS style otherwise
- Provider implementations should return `ParsedPdfContent`
- Keep provider-specific logic behind `parsePDF(config, buffer)`
- Prefer descriptive errors over silent failures
