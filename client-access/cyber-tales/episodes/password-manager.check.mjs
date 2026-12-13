// Verifies all states and transitions in Chapter 2 (Password Manager) diagram:
// 1. Every state in PASSWORD_MANAGER_STATES is reachable from initialState ('plux_myth')
// 2. Every action target points to a valid defined state
// 3. No dead-end states exist (every state has >= 1 outgoing transition)
import { PASSWORD_MANAGER_STATES } from './password-manager-diagram.js';

const allIds = Object.keys(PASSWORD_MANAGER_STATES);
const start = 'plux_myth';
const visited = new Set([start]);
const queue = [start];
let transitionsChecked = 0;

while (queue.length > 0) {
  const cur = queue.shift();
  const st = PASSWORD_MANAGER_STATES[cur];
  if (!st.actions || st.actions.length === 0) {
    throw new Error(`Dead-end state found: ${cur}`);
  }
  for (const act of st.actions) {
    transitionsChecked++;
    if (!PASSWORD_MANAGER_STATES[act.to]) {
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

console.log(
  `✓ Checked ${visited.size}/${allIds.length} states and ${transitionsChecked} transitions in Chapter 2 (Password Manager). Zero dead-ends or broken edges.`
);
