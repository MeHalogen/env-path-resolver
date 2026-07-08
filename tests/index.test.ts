import { describe, it, expect } from 'vitest';
import { resolveEnvPath } from '../src/index.js';
import * as os from 'node:os';
import * as path from 'node:path';

describe('env-path-resolver', () => {
  it('should expand tildes and environment variables', () => {
    const customEnv = { MY_VAR: 'folder', SUB: 'file.txt' };
    const home = os.homedir();
    
    expect(resolveEnvPath('~/foo')).toBe(path.resolve(home, 'foo'));
    expect(resolveEnvPath('/path/$MY_VAR/${SUB}', customEnv)).toBe('/path/folder/file.txt');
    expect(resolveEnvPath('C:\\Users\\%MY_VAR%', customEnv)).toBe(path.resolve('C:\\Users\\folder'));
  });
});
