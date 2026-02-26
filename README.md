# tree-sitter-eon

A [Tree-sitter](https://tree-sitter.github.io/tree-sitter/) grammar for the [Eon](https://github.com/emilk/eon) configuration format.

Eon is a simple and friendly config format designed for human editing, created by [Emil Ernerfeldt](https://github.com/emilk). See the [Eon repository](https://github.com/emilk/eon) for the full language specification and reference implementation.

## Features

- Full parsing of Eon documents (maps, lists, variants, all four string flavors, numbers, comments)
- Special number handling (`+inf`, `-inf`, `+nan`)
- Corpus tests for valid and malformed input

## Usage

```sh
npm install
npm run generate
npm run test
```

## License

Licensed under either of [MIT](LICENSE-MIT) or [Apache-2.0](LICENSE-APACHE) at your option.
