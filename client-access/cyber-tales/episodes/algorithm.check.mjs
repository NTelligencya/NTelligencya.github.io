// Verifies all states and transitions in Chapter 8 (Algorithm) diagram
import { ALGORITHM_STATES } from './algorithm-diagram.js';

const allIds = Object.keys(ALGORITHM_STATES);
const start = 'plux_myth';
const visited = new Set([start]);
const queue = [start];
let transitionsChecked = 0;

while (queue.length > 0) {
  const cur = queue.shift();
  const st = ALGORITHM_STATES[cur];
  if (!st.actions || st.actions.length === 0) {
    throw new Error(`Dead-end state found: ${cur}`);
  }
  for (const act of st.actions) {
    transitionsChecked++;
    if (!ALGORITHM_STATES[act.to]) {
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
  `✓ Checked ${visited.size}/${allIds.length} states and ${transitionsChecked} transitions in Chapter 8 (Algorithm). Zero dead-ends or broken edges.`
);
