# Kitchen State Lab

An illustrative browser simulation of a four-station kitchen. It shows how four simple rules can read the same activity differently.

> **Origin:** created in December 2026 as a demonstration. It is not historical source code, an archived experiment, or evidence of work done in an earlier period. All output is simulated.

## Run it

Open `index.html` in a browser. There is no build step, server or dependency.

## Test it

Requires Node.js 18 or later.

```bash
node --test
```

## Contents

- `index.html`: the complete demo
- `docs/SPEC.md`: functional specification, written from the finished code in December 2026
- `test/`: checks of the simulation engine

## Limits

The station times, capacity factors and thresholds are hand-picked, not measured or calibrated. Do not use the output for operational decisions.
