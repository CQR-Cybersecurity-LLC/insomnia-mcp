# Contributing to Insomnia MCP

Thank you for your interest in improving the Insomnia MCP bridge, client integration presets, and agent skills!

## Areas for Contribution

- Additional IDE / MCP client setup guides and one-click configs
- Improvements to the stdio-to-Streamable-HTTP bridge (`src/index.js`)
- New Agent Skills and security workflow prompts under `skills/`
- Bug reports and feature requests via GitHub Issues

## Development & Testing

```bash
node src/index.js --version
node src/index.js --help
```

Ensure zero non-JSON-RPC output is ever written to `stdout` (send all diagnostic logs to `stderr`).

## License

By contributing, you agree that your contributions to this bridge repository will be licensed under the MIT License.
