import { NodeSSH, type SSHExecCommandOptions } from 'node-ssh';
import type { DeployConfig } from '../config';

function shellSingleQuote(s: string): string {
  return `'${s.replace(/'/g, `'\\''`)}'`;
}

async function execAndLog(
  ssh: NodeSSH,
  command: string,
  options?: SSHExecCommandOptions,
): Promise<void> {
  const result = await ssh.execCommand(command, options ?? {});
  console.log(result.stdout);
  if (result.stderr) {
    console.log(result.stderr);
  }
  if (result.code !== 0) {
    throw new Error(`Remote command failed: ${command}`);
  }
}

export async function restartServer(config: DeployConfig): Promise<void> {
  const ssh = new NodeSSH();
  try {
    await ssh.connect({
      host: config.host,
      port: config.port,
      username: config.user,
      privateKeyPath: config.sshKey,
    });

    const remotePathQuoted = shellSingleQuote(config.remotePath);
    const appNameQuoted = shellSingleQuote(config.appName);

    await execAndLog(ssh, `cd ${remotePathQuoted}`);
    await execAndLog(ssh, 'npm install --omit=dev', {
      cwd: config.remotePath,
    });
    await execAndLog(
      ssh,
      `pm2 restart ${appNameQuoted} || pm2 start npm --name ${appNameQuoted} -- start`,
      { cwd: config.remotePath },
    );
  } catch (err) {
    if (err instanceof Error) {
      throw err;
    }
    throw new Error(String(err));
  } finally {
    ssh.dispose();
  }
}
