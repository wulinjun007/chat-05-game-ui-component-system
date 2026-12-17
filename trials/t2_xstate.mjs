import { createMachine, createActor } from 'xstate';
import fs from 'node:fs';
// 奖励领取卡：已拥有 与 可领取 互斥；加载 与 禁用 互斥；超时 → 错误可重试；人工退回（风控）→ 回到可领取并标记
const m = createMachine({ id:'claimCard', initial:'claimable', states:{
  claimable:{ on:{ CLAIM:'loading', EXPIRE:'expired' } },
  loading:{ on:{ OK:'owned', TIMEOUT:'error', REJECT:'reviewReturned' } },
  error:{ on:{ RETRY:'loading' } },
  reviewReturned:{ on:{ ACK:'claimable' } },
  owned:{ type:'final' }, expired:{ type:'final' } } });
const run = evs => { const a = createActor(m).start(); const path=[a.getSnapshot().value]; for (const e of evs){ a.send({type:e}); path.push(a.getSnapshot().value);} return path; };
const normal = run(['CLAIM','OK']);
const timeout = run(['CLAIM','TIMEOUT','RETRY','OK']);
const returned = run(['CLAIM','REJECT','ACK','CLAIM','OK']);
const illegal = run(['OK','CLAIM','CLAIM']); // OK 在 claimable 无效；loading 时重复 CLAIM 无效（防连点）
const res = { tool:'xstate', normal, timeout, returned, illegal,
  pass: normal.at(-1)==='owned' && timeout.includes('error') && timeout.at(-1)==='owned' && returned.includes('reviewReturned') && illegal.join()==='claimable,claimable,loading,loading' };
fs.writeFileSync('t2_result.json', JSON.stringify(res,null,2)); console.log(JSON.stringify(res));
