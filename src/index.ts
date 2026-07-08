import * as path from 'node:path';
import * as os from 'node:os';

export function resolveEnvPath(filePath: string, env: Record<string, string | undefined> = process.env): string {
  let resolved = filePath;

  // 1. Tilde Expansion (~/)
  if (resolved.startsWith('~/') || resolved === '~') {
    resolved = resolved.replace('~', os.homedir());
  }

  // 2. POSIX Environment Variables ($VAR and ${VAR})
  resolved = resolved.replace(/\$(\w+|\{(\w+)\})/g, (_, p1, p2) => {
    const key = p2 || p1;
    return env[key] ?? '';
  });

  // 3. Windows Environment Variables (%VAR%)
  resolved = resolved.replace(/%([^%]+)%/g, (_, key) => {
    return env[key] ?? '';
  });

  return path.resolve(resolved);
}
