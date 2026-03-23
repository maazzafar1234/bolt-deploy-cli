import * as vscode from 'vscode';
import { runDeploy } from './cli/commands/deploy';
import { runRollback } from './cli/commands/rollback';
import { runStatus } from './cli/commands/status';

export function activate(context: vscode.ExtensionContext): void {
  const output = vscode.window.createOutputChannel('Deploy CLI');

  const deployCommand = vscode.commands.registerCommand('deploy.run', async () => {
    const env = await vscode.window.showQuickPick(['production', 'staging', 'dev'], {
      placeHolder: 'Select environment to deploy',
    });

    if (!env) {
      return;
    }

    output.show();
    output.appendLine(`Starting deploy to ${env}...`);

    const originalConsoleLog = console.log;
    console.log = (...args: unknown[]): void => {
      output.appendLine(args.map(String).join(' '));
    };

    try {
      await runDeploy({ env, skipBuild: false });
      void vscode.window.showInformationMessage('Deploy complete!');
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      void vscode.window.showErrorMessage(message);
    } finally {
      console.log = originalConsoleLog;
    }
  });

  const rollbackCommand = vscode.commands.registerCommand('deploy.rollback', async () => {
    output.show();
    output.appendLine('Starting rollback...');

    try {
      await runRollback();
      void vscode.window.showInformationMessage('Rollback complete!');
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      void vscode.window.showErrorMessage(message);
    }
  });

  const statusCommand = vscode.commands.registerCommand('deploy.status', async () => {
    const env = await vscode.window.showQuickPick(['production', 'staging'], {
      placeHolder: 'Select environment for status',
    });

    if (!env) {
      return;
    }

    try {
      await runStatus({ env });
      output.show();
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      void vscode.window.showErrorMessage(message);
    }
  });

  context.subscriptions.push(deployCommand, rollbackCommand, statusCommand, output);
}
