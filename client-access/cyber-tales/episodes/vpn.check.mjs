// Verifies all states and transitions in Chapter 5 (VPN) diagram
import { VPN_STATES } from './vpn-diagram.js';

const allIds = Object.keys(VPN_STATES);
const start = 'plux_myth';
const visited = new Set([start]);
const queue = [start];
let transitionsChecked = 0;

while (queue.length > 0) {
  const cur = queue.shift();
  const st = VPN_STATES[cur];
  if (!st.actions || st.actions.length === 0) {
    throw new Error(`Dead-end state found: ${cur}`);
  }
  for (const act of st.actions) {
    transitionsChecked++;
    if (!VPN_STATES[act.to]) {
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
  `✓ Checked ${visited.size}/${allIds.length} states and ${transitionsChecked} transitions in Chapter 5 (VPN). Zero dead-ends or broken edges.`
);
