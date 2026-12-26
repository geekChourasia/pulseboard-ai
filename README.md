# PulseBoard AI

Experiment: how much does a Web Worker improve responsiveness
when calculating percentiles over 1,000,000 values?

| Run | INP (median of 3) |
|---|---|
| Main thread | 196 ms |
| Web Worker | 62 ms |

Measured on a MacBook Air in Chrome, production build.
The first click of each run includes generating the data.

## Run locally

    npm install
    npx turbo build --filter=web && npm run start -w web