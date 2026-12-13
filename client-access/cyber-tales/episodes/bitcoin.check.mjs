// Verifies all states and transitions in Chapter 1 (Bitcoin) diagram:
// 1. Every state in BITCOIN_STATES is reachable from initialState ('plux_myth')
// 2. Every action target points to a valid defined state
// 3. No dead-end states exist (every state has >= 1 outgoing transition)
import { BITCOIN_STATES } from './bitcoin-diagram.js';

const allIds = Object.keys(BITCOIN_STATES);
const start = 'plux_myth';
const visited = new Set([start]);
const queue = [start];
let transitionsChecked = 0;

while (queue.length > 0) {
  const cur = queue.shift();
  const st = BITCOIN_STATES[cur];
  if (!st.actions || st.actions.length === 0) {
    throw new Error(`Dead-end state found: ${cur}`);
  }
  for (const act of st.actions) {
    transitionsChecked++;
    if (!BITCOIN_STATES[act.to]) {
      throw new Error(`Broken transition from ${cur} -> ${act.to}`);
    }
    if (!visited.has(act.to)) {
      visited.add(act.to);
      queue.push(act.to);
    }
  }
}

for (const id of allIds) {
  if (!visited.has(id)) {
    throw new Error(`Unreachable state: ${id}`);
  }
}

console.log(`✓ Checked ${visited.size}/${allIds.length} states and ${transitionsChecked} transitions. Zero dead-ends or broken edges.`);
