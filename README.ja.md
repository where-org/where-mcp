<p align="right">
  <a href="https://github.com/where-org/where-mcp/blob/main/README.md">EN</a> | JA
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

where-mcpは、where-serverのMCPサーバーです。
AIエージェントがwhere-serverへ問い合わせを行います。

## はじめかた

```sh
claude mcp add --transport stdio where-mcp -- npx -y @where-org/where-mcp [WHERE_SERVER_URL]
```

## 設定

```sh
npx -y @where-org/where-mcp [WHERE_SERVER_URL] [WHERE_SERVER_API_KEY] [--no-readonly] [--transport=stdio|http]
```

| 引数 | 環境変数 | 説明 | 既定 |
|---|---|---|---|
| `WHERE_SERVER_URL` | `WHERE_SERVER_URL` | where-server の app の URL（例: `http://localhost:5570/where/v2/example`） | *(必須)* |
| `WHERE_SERVER_API_KEY` | `WHERE_SERVER_API_KEY` | API キー。`X-API-Key` ヘッダーで送ります | なし |
| `--no-readonly` | | post・put・delete を許します | 読み取りだけ |
| `--transport` | | `stdio` か `http`（ポート 5590 の `POST /mcp`） | `stdio` |

引数は環境変数より優先されます。

### Claude Code

```sh
claude mcp add --transport stdio --env WHERE_SERVER_URL=[WHERE_SERVER_URL] --env WHERE_SERVER_API_KEY=[WHERE_SERVER_API_KEY] where-mcp -- npx -y @where-org/where-mcp
```

### JSON

`.mcp.json`（Claude Code）や `claude_desktop_config.json`（Claude Desktop）に書きます。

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

post・put・delete を許すときは、`args` に `"--no-readonly"` を足します。
