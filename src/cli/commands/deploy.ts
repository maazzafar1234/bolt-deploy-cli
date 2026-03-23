import { loadConfig } from '../../config';
import chalk from 'chalk';
import ora from 'ora';
import execa from 'execa';
import { uploadToServer } from '../../deployer/ssh';
import { restartServer } from '../../deployer/server';

export async function runDeploy({
  env,
  skipBuild,
}: {
  env: string;
  skipBuild?: boolean;
}): Promise<void> {
  try {
    const config = loadConfig(env);

    console.log(chalk.cyan(`Deploying to ${env}...`));

    if (!skipBuild) {
      const buildSpinner = ora('Building project...').start();
      try {
        await execa('npm', ['run', 'build'], { stdio: 'inherit' });
        buildSpinner.succeed('Build complete');
      } catch (err) {
        buildSpinner.fail('Build failed');
        throw err;
      }
    }

    const uploadSpinner = ora('Uploading files to server...').start();
    try {
      await uploadToServer(config);
      uploadSpinner.succeed('Upload complete');
    } catch (err) {
      uploadSpinner.fail('Upload failed');
      throw err;
    }

    const restartSpinner = ora('Restarting server...').start();
    try {
      await restartServer(config);
      restartSpinner.succeed(`Server ready — ${config.domain}`);
    } catch (err) {
      restartSpinner.fail('Restart failed');
      throw err;
    }

    console.log(
      chalk.green(`Your app is live at https://${config.domain}`),
    );
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.error(chalk.red(message));
    process.exit(1);
  }
}
