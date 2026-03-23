import execa from 'execa';
import type { DeployConfig } from '../config';

export async function buildProject(config: DeployConfig): Promise<void> {
  console.log(`Running build command: ${config.buildCmd}`);

  const trimmed = config.buildCmd.trim();
  const parts = trimmed.split(/\s+/).filter(Boolean);
  const command = parts[0];
  const args = parts.slice(1);

  if (!command) {
    throw new Error('Build failed. Check errors above.');
  }

  try {
    await execa(command, args, { stdio: 'inherit' });
  } catch {
    throw new Error('Build failed. Check errors above.');
  }
}
