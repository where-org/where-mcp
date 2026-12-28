<p align="right">
  EN | <a href="https://github.com/where-org/where-mcp/blob/main/README.ja.md">JA</a>
</p>

<p align="center">
  <img src="https://raw.githubusercontent.com/where-org/where-mcp/main/.github/assets/where-mcp-logo.svg" alt="where-mcp" width="640">
</p>

<hr>

<p align="center">
  <b>where-mcp</b> <i>An MCP server that gives AI agents access to where-server</i>
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/@where-org/where-mcp"><img src="https://img.shields.io/npm/v/@where-org/where-mcp?labelColor=222&color=fff" alt="npm"></a>
  <a href="https://www.npmjs.com/package/@where-org/where-mcp"><img src="https://img.shields.io/node/v/@where-org/where-mcp?labelColor=222&color=fff" alt="Node.js"></a>
  <a href="https://github.com/where-org/where-mcp/blob/main/LICENSE"><img src="https://img.shields.io/npm/l/@where-org/where-mcp?labelColor=222&color=fff" alt="License"></a>
</p>

<hr>

where-mcp is the MCP server for where-server.
AI agents send queries to where-server through it.

## Getting Started

```sh
claude mcp add --transport stdio where-mcp -- npx -y @where-org/where-mcp [WHERE_SERVER_URL]
```

## Configuration

```sh
npx -y @where-org/where-mcp [WHERE_SERVER_URL] [WHERE_SERVER_API_KEY] [--no-readonly] [--transport=stdio|http]
```

| Argument | Environment variable | Description | Default |
|---|---|---|---|
| `WHERE_SERVER_URL` | `WHERE_SERVER_URL` | URL of the where-server app (e.g. `http://localhost:5570/where/v2/example`) | *(required)* |
| `WHERE_SERVER_API_KEY` | `WHERE_SERVER_API_KEY` | API key, sent in the `X-API-Key` header | none |
| `--no-readonly` | | Allow post, put and delete | read-only |
| `--transport` | | `stdio`, or `http` (`POST /mcp` on port 5590) | `stdio` |

Arguments take precedence over environment variables.

### Claude Code

```sh
claude mcp add --transport stdio --env WHERE_SERVER_URL=[WHERE_SERVER_URL] --env WHERE_SERVER_API_KEY=[WHERE_SERVER_API_KEY] where-mcp -- npx -y @where-org/where-mcp
```

### JSON

For `.mcp.json` (Claude Code) or `claude_desktop_config.json` (Claude Desktop):

```json
{
  "mcpServers": {
    "where-mcp": {
      "command": "npx",
      "args": ["-y", "@where-org/where-mcp"],
      "env": {
        "WHERE_SERVER_URL": "[WHERE_SERVER_URL]",
        "WHERE_SERVER_API_KEY": "[WHERE_SERVER_API_KEY]"
      }
    }
  }
}
```

To allow post, put and delete, add `"--no-readonly"` to `args`.
