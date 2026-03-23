import fs from 'fs';
import path from 'path';

export interface DeployConfig {
  host: string;
  port: number;
  user: string;
  sshKey: string;
  domain: string;
  buildCmd: string;
  localPath: string;
  remotePath: string;
  appName: string;
}

export function loadConfig(env: string): DeployConfig {
  const configPath = path.join(process.cwd(), 'deploy.config.json');

  if (!fs.existsSync(configPath)) {
    throw new Error('No deploy.config.json found! Run: deploy init');
  }

  const raw = fs.readFileSync(configPath, 'utf8');
  const parsed = JSON.parse(raw) as Record<string, unknown>;

  const envConfig = parsed[env];
  if (envConfig === undefined) {
    throw new Error(`No config found for environment: ${env}`);
  }

  return envConfig as DeployConfig;
}
