import { NodeSSH } from 'node-ssh';
import { DeployConfig } from '../config';
import fs from 'fs';
import os from 'os';

function shouldUploadPath(filePath: string): boolean {
  const segments = filePath.split(/[/\\]/).filter(Boolean);
  return !segments.some((seg) => seg === 'node_modules' || seg === '.git');
}

function getConnectOptions(config: DeployConfig):
  | { host: string; port: number; username: string; privateKey: string }
  | { host: string; port: number; username: string; privateKeyPath: string } {
  const keyPath = config.sshKey
    .replace(/^~/, os.homedir())
    .replace(/\\/g, '/');

  if (keyPath.endsWith('.pem')) {
    return {
      host: config.host,
      port: config.port,
      username: config.user,
      privateKey: fs.readFileSync(keyPath, 'utf8'),
    };
  }

  return {
    host: config.host,
    port: config.port,
    username: config.user,
    privateKeyPath: keyPath,
  };
}

export async function uploadToServer(config: DeployConfig): Promise<void> {
  const ssh = new NodeSSH();
  try {
    const connectOptions = getConnectOptions(config);
    await ssh.connect(connectOptions);

    const ok = await ssh.putDirectory(config.localPath, config.remotePath, {
      recursive: true,
      concurrency: 5,
      validate: shouldUploadPath,
      tick: (localFile, _remoteFile, error) => {
        if (error == null) {
          console.log(localFile);
        }
      },
    });

    if (!ok) {
      throw new Error('Directory upload completed with failures');
    }
  } catch (err) {
    if (err instanceof Error) {
      throw err;
    }
    throw new Error(String(err));
  } finally {
    ssh.dispose();
  }
}

export async function runRemoteCommand(
  config: DeployConfig,
  command: string,
): Promise<{ stdout: string; stderr: string; code: number | null; signal: string | null }> {
  const ssh = new NodeSSH();
  try {
    const connectOptions = getConnectOptions(config);
    await ssh.connect(connectOptions);

    const result = await ssh.execCommand(command);
    console.log(result.stdout);
    if (result.stderr) {
      console.log(result.stderr);
    }
    return result;
  } catch (err) {
    if (err instanceof Error) {
      throw err;
    }
    throw new Error(String(err));
  } finally {
    ssh.dispose();
  }
}
