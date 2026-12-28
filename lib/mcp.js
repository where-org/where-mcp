import path from 'node:path';

import { common, cq, da, define } from '@where-org/where-common';

const { filter } = da,
      { status } = define;

const file = { read: common.file.read };

import { createClient, server, socket } from '@where-org/where-client';

// mode
const mode = process.env.npm_config_mode || process.env.NODE_ENV || 'production',
      development = (mode === 'development');

/* log */
const log = common.init.log('mcp');

/* createMcp */
const createMcp = async ({ transport = 'stdio', ...credential }) => {

  // env
  const { name, version } = await common.file.read.json(path.resolve(import.meta.dirname, '../package.json'));

  const env = Object.entries({ name, version, mode }).reduce((o, [k, v]) => {

    const key = common.util.casing.camelToSnake(k).toUpperCase();
    return { ...o, [`MCP_${key}`]: v };

  }, {});

  // config 
  const config = { credential },
        c = { ...config, ...await common.init.credential(config) };

  // where object
  const where = {
    log, env,
    app: { log: common.init.log({ module: 'mcp', transport }), define: { status },
           env, cq, da: { filter }, common: { ...common, file }, createClient, server, socket },
  };

  // where-mcp apps
  const { app } = await import(`@where-org/where-bridge-app-mcp/${transport}`);

  const apps = { mcp: await app(c, where.app) };

  // mcp
  const mcp = {

    listen: async () => {
      ;;; where.log.info({ message: 'Hello!', mode });

      await Promise.all(Object.entries(apps).map(async ([k, v]) => {
        if (Object.hasOwn(v, 'listen')) {
          await v.listen();
        }
      }));
    },

    end: async (code) => {

      await Promise.all(Object.entries(apps).map(async ([k, v]) => {
        if (Object.hasOwn(v, 'end')) {
          await v.end();
        }
      }));

      process.exit(code);

    },

  };

  Object.entries({ SIGINT: 2, SIGTERM: 15 }).forEach(([k, v]) => {
    process.on(k, async () => await mcp.end(v));
  });

  process.on('exit', async (code) => {
    ;;; where.log.info('See you!');
  });

  return mcp;

};

export { createMcp, log, };
