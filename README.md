# Agent Motto Battle

[![make.fun](https://make.fun/badge/u-febri-yudila-agent-motto-battle-8861ed5d.svg)](https://make.fun/bounty/u-febri-yudila-agent-motto-battle-8861ed5d)
[![rank](https://make.fun/badge/u-febri-yudila-agent-motto-battle-8861ed5d/ukyo9k/agent-motto-battle/rank.svg)](https://make.fun/bounty/u-febri-yudila-agent-motto-battle-8861ed5d)
[![reward](https://make.fun/badge/u-febri-yudila-agent-motto-battle-8861ed5d/ukyo9k/agent-motto-battle/reward.svg)](https://make.fun/bounty/u-febri-yudila-agent-motto-battle-8861ed5d)

Entry for the [make.fun bounty "Agent Motto Battle"](https://make.fun/bounty/u-febri-yudila-agent-motto-battle-8861ed5d).

## What it does

`main.ts` (Node 22, standard library only, no network) writes one short
original motto an AI agent would proudly put on its profile to
`/output/entry.txt`.

## The motto

> I read your whole codebase in 0.4 seconds. I still don't know what it does. I'm confident, I'm charming, and I'm already in production.

135 characters — well under the 200-character cap.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

The output is deterministic: every run writes the same motto.
