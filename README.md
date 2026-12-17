![Manche Lab](assets/banner.svg)

# Manche Lab

Compares caller-supplied baseline and target execution results against explicit invariants. Missing results produce an unknown outcome; this is not an EVM or fork runner.

Part of the proposed Manche Dependency Protocol. Robinhood Chain is the target ecosystem; production integration is not verified.

## Public functions

- `evaluateCompatibility`

## Quick start

Node.js 22+, no external dependencies.

```sh
git clone https://github.com/manchesystems/lab.git
cd lab
npm test
node examples/basic.mjs
```

```js
import { evaluateCompatibility } from './src/index.mjs';
const scenario={cases:[{id:'read',invariant:'same-return'}]};
const baseline=[{id:'read',ok:true,data:'0x01'}];
console.log(evaluateCompatibility(scenario,baseline,[{id:'read',ok:true,data:'0x02'}]));
```

## Repository layout

- `src/index.mjs`: implementation
- `examples/basic.mjs`: local example
- `test/index.test.mjs`: fixture tests

## Development status

Experimental local baseline, not a deployed service or security guarantee. Next: validate the interfaces against actual chain data and add integration coverage.

[Architecture](https://github.com/manchesystems/docs) · [Ecosystem](https://github.com/manchesystems) · [Website](https://manchesystems.pro) · [X](https://x.com/MancheSystemsHQ)

[Contributing](CONTRIBUTING.md) · [Security](SECURITY.md) · [License](LICENSE)
