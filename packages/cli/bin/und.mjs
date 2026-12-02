#!/usr/bin/env node
// The `und` command. See `und --help` or packages/cli/README.md.
import { run } from '../lib/cli.mjs';

process.exitCode = await run(process.argv.slice(2));
