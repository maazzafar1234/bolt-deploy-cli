import chalk from 'chalk';
import ora from 'ora';
import { loadConfig } from '../../config';
import { runRemoteCommand } from '../../deployer/ssh';

function shellQuote(value: string): string {
  return `'${value.replace(/'/g, `'\\''`)}'`;
}

export async function runRollback(): Promise<void> {
  try {
    const config = loadConfig('production');
    const spinner = ora('Rolling back to previous version...').start();

    const remotePath = shellQuote(config.remotePath);
    const backupPath = shellQuote(`${config.remotePath}_backup`);
    const appName = shellQuote(config.appName);

    const command =
      `cd ${remotePath} && ` +
      `pm2 stop ${appName} && ` +
      `rm -rf ${remotePath} && ` +
      `mv ${backupPath} ${remotePath} && ` +
      `pm2 restart ${appName}`;

    await runRemoteCommand(config, command);
    spinner.succeed('Rollback complete!');
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.error(chalk.red(message));
  }
}
