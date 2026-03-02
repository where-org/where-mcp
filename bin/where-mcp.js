#!/usr/bin/env node

import { parseArgs } from 'node:util';
import * as where from '../index.js';

// main
const main = async () => {

  const allowedTransports = ['stdio', 'http'];

  const { values, positionals } = parseArgs({

    options: {
      readonly: { type: 'boolean', default: true },
      transport: { type: 'string', default: 'stdio' },
    },

    allowNegative: true,
    allowPositionals: true,

  });

  const { readonly, transport } = values,
        [url = process.env.WHERE_SERVER_URL] = positionals;

  if (!allowedTransports.includes(transport)) {
    console.error(`Error: --transport must be one of: ${allowedTransports.join(', ')}`);
    process.exit(1);
  }

  // mcp
  const mcp = await where.createMcp({ url, readOnly: readonly, transport });
  await mcp.listen();

};

main();
