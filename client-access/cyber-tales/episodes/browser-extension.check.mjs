// Verifies all states and transitions in Chapter 3 (Browser Extension) diagram
import { BROWSER_EXTENSION_STATES } from './browser-extension-diagram.js';

const allIds = Object.keys(BROWSER_EXTENSION_STATES);
const start = 'plux_myth';
const visited = new Set([start]);
const queue = [start];
let transitionsChecked = 0;

while (queue.length > 0) {
  const cur = queue.shift();
  const st = BROWSER_EXTENSION_STATES[cur];
  if (!st.actions || st.actions.length === 0) {
    throw new Error(`Dead-end state found: ${cur}`);
  }
  for (const act of st.actions) {
    transitionsChecked++;
    if (!BROWSER_EXTENSION_STATES[act.to]) {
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
  `✓ Checked ${visited.size}/${allIds.length} states and ${transitionsChecked} transitions in Chapter 3 (Browser Extension). Zero dead-ends or broken edges.`
);
