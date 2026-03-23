import chalk from 'chalk';
import fs from 'fs';
import inquirer from 'inquirer';
import path from 'path';
import type { DeployConfig } from '../../config';

export async function runInit(): Promise<void> {
  try {
    const answers = await inquirer.prompt<DeployConfig & { env: string }>([
      {
        type: 'input',
        name: 'host',
        message: 'Enter your server IP address',
      },
      {
        type: 'number',
        name: 'port',
        message: 'Enter SSH port',
        default: 22,
      },
      {
        type: 'input',
        name: 'user',
        message: 'Enter SSH username',
        default: 'ubuntu',
      },
      {
        type: 'input',
        name: 'sshKey',
        message: 'Enter path to SSH private key',
        default: '~/.ssh/id_rsa',
      },
      {
        type: 'input',
        name: 'domain',
        message: 'Enter your domain name',
      },
      {
        type: 'input',
        name: 'buildCmd',
        message: 'Enter build command',
        default: 'npm run build',
      },
      {
        type: 'input',
        name: 'localPath',
        message: 'Enter local build folder',
        default: './dist',
      },
      {
        type: 'input',
        name: 'remotePath',
        message: 'Enter remote folder path',
      },
      {
        type: 'input',
        name: 'appName',
        message: 'Enter app name for pm2',
      },
      {
        type: 'input',
        name: 'env',
        message: 'Enter environment name',
        default: 'production',
      },
    ]);

    const configPath = path.join(process.cwd(), 'deploy.config.json');

    let existingConfig: Record<string, DeployConfig> = {};
    if (fs.existsSync(configPath)) {
      const raw = fs.readFileSync(configPath, 'utf8');
      existingConfig = JSON.parse(raw) as Record<string, DeployConfig>;
    }

    const config: DeployConfig = {
      host: answers.host,
      port: Number(answers.port),
      user: answers.user,
      sshKey: answers.sshKey,
      domain: answers.domain,
      buildCmd: answers.buildCmd,
      localPath: answers.localPath,
      remotePath: answers.remotePath,
      appName: answers.appName,
    };

    existingConfig[answers.env] = config;
    fs.writeFileSync(configPath, `${JSON.stringify(existingConfig, null, 2)}\n`, 'utf8');

    console.log(chalk.green(`Config saved! Run: deploy run ${answers.env}`));
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.error(chalk.red(message));
  }
}
