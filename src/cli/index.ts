#!/usr/bin/env node
import { Command } from 'commander';
import { runDeploy } from './commands/deploy';
import { runInit } from './commands/init';
import { runRollback } from './commands/rollback';
import { runStatus } from './commands/status';

const program = new Command();

program
  .name('deploy')
  .version('1.0.0')
  .description('Deploy any app to your own server');

program
  .command('run [env]')
  .option('--skip-build', 'Skip build step')
  .action(function (this: Command, env: string | undefined, options: { skipBuild?: boolean }) {
    if (!env) {
      this.error('Environment is required');
      return;
    }
    void runDeploy({ env, skipBuild: Boolean(options.skipBuild) });
  });

program.command('init').action(() => {
  void runInit();
});

program.command('rollback').action(() => {
  void runRollback();
});

program.command('status [env]').action((env: string | undefined) => {
  void runStatus({ env });
});

program.parse(process.argv);
