import chalk from 'chalk';
import { loadConfig } from '../../config';
import { runRemoteCommand } from '../../deployer/ssh';

export async function runStatus({ env }: { env?: string }): Promise<void> {
  const targetEnv = env ?? 'production';

  try {
    const config = loadConfig(targetEnv);
    console.log(chalk.cyan('Checking server status...'));

    const pm2Status = await runRemoteCommand(config, 'pm2 status');
    const diskUsage = await runRemoteCommand(config, 'df -h');
    const memoryUsage = await runRemoteCommand(config, 'free -m');

    console.log(chalk.yellow('\nPM2 Status:'));
    console.log(chalk.white(pm2Status.stdout || pm2Status.stderr || 'No output'));

    console.log(chalk.yellow('\nDisk Usage:'));
    console.log(chalk.white(diskUsage.stdout || diskUsage.stderr || 'No output'));

    console.log(chalk.yellow('\nMemory Usage:'));
    console.log(chalk.white(memoryUsage.stdout || memoryUsage.stderr || 'No output'));
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.error(chalk.red(message));
  }
}
