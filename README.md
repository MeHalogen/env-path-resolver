# env-path-resolver

Cross-platform home-directory and environment variable path expander.

## Usage

```ts
import { resolveEnvPath } from 'env-path-resolver';

const absPath = resolveEnvPath('~/project/$APP_ENV/config.json');
console.log(absPath);
```
