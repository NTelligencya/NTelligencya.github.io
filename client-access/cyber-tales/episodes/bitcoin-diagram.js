/**
 * Chapter 1 Interactive Ink & Wash Diagram: BITCOIN
 * Comparing Plux's stupid literal gold-coin fantasy against
 * how a public ledger, digital signature, consensus check, and blockchain actually work.
 */

import {
  PALETTE,
  createSketchCanvas,
  DOODLES,
  mountInteractiveDiagram
} from '../engine/ink-wash.js';

export const BITCOIN_MMD = `stateDiagram-v2
  [*] --> shared_ledger
  plux_myth: Plux's Stupid Fantasy (Tiny Gold Coin)
  shared_ledger: 1. Identical Public Ledgers (No Coins Exist)
  signed_tx: 2. Charles Signs a Payment with Private Key
  plux_cheats: 3. Plux Tries to Forge 9,000,000 BTC (Rejected!)
  chained_blocks: 4. Sealed & Chained into Block #840,001

  plux_myth --> shared_ledger: Reality check
  shared_ledger --> signed_tx: Spend 0.5 BTC
  signed_tx --> chained_blocks: Valid signature + funds
  signed_tx --> plux_cheats: Let Plux try to cheat
  shared_ledger --> plux_cheats: Let Plux try to cheat
  plux_cheats --> chained_blocks: Network drops fake entry
  chained_blocks --> shared_ledger: Start next page`;

export const BITCOIN_RULES = [
  {
    title: 'Rule 1: There are zero coins—only balances on a shared scoreboard',
    plain:
      'Your "Bitcoin" does not live inside your phone or on Plux’s USB lanyard. Every computer on the network holds the exact same book of who sent what to whom.',
    proof:
      'Smash your phone with a brick and the scoreboard still exists on 50,000 other machines—provided you didn’t lose your private key.'
  },
  {
    title: 'Rule 2: Only the Private Key can authorise a spend (and there is no bank manager)',
    plain:
      'Anyone can see your public address, just like a letterbox number. Only your secret Private Key can mathematically sign a line moving money out of it.',
    proof:
      'Lose your private key (or type your 12-word seed phrase into a fake "support" website) and nobody on Earth can reverse it.'
  },
  {
    title: 'Rule 3: Consensus rejects forged entries automatically',
    plain:
      'When Plux scribbles "Plux has 9,000,000 BTC", every other copy checks his previous balance and signature. Because the maths fails, other nodes refuse to copy his line.',
    proof:
      'Changing past pages breaks every cryptographic wax seal (hash) chained after that page.'
  }
];

export const BITCOIN_STATES = {
  plux_myth: {
    tag: 'Plux’s Delusion',
    caption:
      '<strong>What Plux thinks happens:</strong> You shove a tiny solid-gold coin into your laptop’s USB slot, it rattles down an internet pipe, and a tiny cashier sends back “computer things.” <em>(Click anything in the drawing!)</em>',
    actions: [
      { label: 'Show how it actually works →', to: 'shared_ledger', variant: ' next' }
    ]
  },
  shared_ledger: {
    tag: 'Step 1 of 4 · Reality',
    caption:
      '<strong>No coins exist.</strong> Instead, thousands of computers hold identical copies of the same <strong>Public Scoreboard (Ledger)</strong>. Everybody can see every balance. Nobody is “in charge.”',
    actions: [
      { label: 'Next: How Charles pays 0.5 BTC →', to: 'signed_tx' },
      { label: '🚨 Let Plux try to cheat!', to: 'plux_cheats', variant: 'danger' },
      { label: 'See Plux’s stupid version', to: 'plux_myth' }
    ]
  },
  signed_tx: {
    tag: 'Step 2 of 4 · Private Key',
    caption:
      '<strong>Spending means signing a message.</strong> Charles announces <em>“Pay Coffee Roaster 0.5 BTC”</em> and stamps it with his secret <strong>Private Key</strong>. Anyone can verify the signature; nobody can copy it.',
    actions: [
      { label: 'Next: Lock it into the Blockchain →', to: 'chained_blocks' },
      { label: '🚨 What if Plux forges a payment?', to: 'plux_cheats', variant: 'danger' }
    ]
  },
  plux_cheats: {
    tag: 'Detour · Caught Bullsh*tting',
    caption:
      '<strong>Plux scribbles “Give Plux 9,000,000 BTC”</strong> in his own book and broadcasts it. Every other computer checks his balance (0.00) and his missing signature—and slams the door in his face.',
    actions: [
      { label: 'Back to valid Block sealing →', to: 'chained_blocks' },
      { label: 'Back to Step 1', to: 'shared_ledger' }
    ]
  },
  chained_blocks: {
    tag: 'Step 4 of 4 · The Chain',
    caption:
      '<strong>Why it’s called a Blockchain:</strong> About every 10 minutes, valid transactions are bundled onto a page (a <em>Block</em>) and locked with a mathematical wax seal tied to the previous page’s seal.',
    actions: [
      { label: '↺ Replay from Step 1', to: 'shared_ledger' },
      { label: 'See Plux’s stupid version again', to: 'plux_myth' }
    ]
  }
};

export function renderBitcoinDiagram(stateId) {
  const sk = createSketchCanvas(2026);

  // Subtle decorative corner registration marks on sketchbook sheet
  sk.inkStroke([[18, 34], [18, 18], [34, 18]], { width: 1.5, color: PALETTE.inkSoft, overshoot: 0 });
  sk.inkStroke([[926, 18], [942, 18], [942, 34]], { width: 1.5, color: PALETTE.inkSoft, overshoot: 0 });
  sk.inkStroke([[18, 526], [18, 542], [34, 542]], { width: 1.5, color: PALETTE.inkSoft, overshoot: 0 });
  sk.inkStroke([[926, 542], [942, 542], [942, 526]], { width: 1.5, color: PALETTE.inkSoft, overshoot: 0 });

  if (stateId === 'plux_myth') {
    drawPluxMyth(sk);
  } else if (stateId === 'shared_ledger') {
    drawSharedLedger(sk);
  } else if (stateId === 'signed_tx') {
    drawSignedTransaction(sk);
  } else if (stateId === 'plux_cheats') {
    drawPluxCheats(sk);
  } else if (stateId === 'chained_blocks') {
    drawChainedBlocks(sk);
  }

  return sk.build();
}

/* --------------------------------------------------------------------------
   SCENE 0: PLUX'S STUPID LITERAL FANTASY
   -------------------------------------------------------------------------- */
function drawPluxMyth(sk) {
  sk.label(480, 44, 'FIG 1A. HOW PLUX GENUINELY BELIEVES BITCOIN WORKS', {
    size: 22,
    font: 'serif',
    color: PALETTE.ink
  });
  sk.label(480, 70, '(Warning: Do not hammer jewellery into your USB ports)', {
    size: 18,
    color: PALETTE.washRed
  });

  // Left: Smoking Laptop with jammed gold coin
  sk.group(
    'class="iw-hit" data-quip="Plux: If the coin doesn’t fit the USB slot, you just tap it gently with a stapler!"',
    () => {
      // Laptop screen
      sk.card(68, 150, 195, 130, { fill: '#d9e3ec', radius: 10 });
      sk.card(80, 162, 171, 104, { fill: '#fffdf7', radius: 6, shadow: false });
      sk.label(165, 205, 'INSERT TINY', { size: 18, weight: '700' });
      sk.label(165, 228, 'GOLD COIN??', { size: 18, weight: '700', color: PALETTE.washRed });
      // Laptop keyboard base
      sk.waterWash([[48, 282], [282, 282], [304, 314], [28, 314]], '#c5c9ce');
      sk.inkClosed([[48, 282], [282, 282], [304, 314], [28, 314]], { width: 2.2 });
      // Sparks & smoke around side USB slot!
      sk.inkStroke([[288, 275], [308, 258]], { width: 2.2, color: PALETTE.washRed });
      sk.inkStroke([[294, 288], [318, 284]], { width: 2.2, color: PALETTE.washRed });
      sk.label(318, 254, 'CRUNCH!', { size: 17, weight: '700', color: PALETTE.washRed, rotate: -12 });
    }
  );

  // Giant zoomed-in "Very Small Gold Coin" positioned cleanly above the chute
  sk.group(
    'class="iw-hit iw-float" data-quip="Plux: It’s called a BIT-coin because it’s a tiny little bit of gold! That’s just English!"',
    () => {
      sk.disc(378, 152, 42, '#f3c64f', { shadow: true, width: 2.5 });
      sk.disc(378, 152, 33, '#fae08c', { width: 1.4 });
      sk.label(378, 162, '₿', { size: 34, font: 'serif', weight: '700', color: '#7a5211' });
      sk.badge(378, 212, '“Actual Tiny Gold Coin”', PALETTE.washGoldBright, {
        size: 14,
        width: 178
      });
    }
  );

  // Middle: Wobbly plumbing pipe ("The Internet Tubes")
  sk.group(
    'class="iw-hit" data-quip="Charles: Oh good, plumbing. He thinks TCP/IP is PVC stormwater pipe."',
    () => {
      const pipeTop = [[305, 292], [440, 292], [500, 345], [635, 345]];
      const pipeBot = [[305, 326], [425, 326], [485, 379], [635, 379]];
      sk.waterWash([...pipeTop, ...pipeBot.slice().reverse()], '#b8cde0', { opacity: 0.78 });
      sk.inkStroke(pipeTop, { width: 2.4 });
      sk.inkStroke(pipeBot, { width: 2.4 });
      // Rolling little coin inside tube
      sk.disc(468, 336, 13, '#f3c64f', { width: 1.7 });
      sk.label(475, 276, '“THE INTERNET COIN CHUTE”', { size: 16, font: 'mono', weight: '700' });
      sk.arrow([[360, 309], [420, 309]], { color: PALETTE.inkSoft, width: 1.8, headSize: 9 });
      sk.arrow([[525, 362], [595, 362]], { color: PALETTE.inkSoft, width: 1.8, headSize: 9 });
    }
  );

  // Right: Imaginary Little Internet Shop Booth
  sk.group(
    'class="iw-hit" data-quip="Cooper: If there was a guy living inside the telecom pit counting gold coins, I would’ve hit him with a shovel by now."',
    () => {
      sk.card(642, 185, 245, 225, { fill: '#efe2c6', radius: 12 });
      sk.hatchRect(646, 190, 236, 44, { step: 9 });
      sk.card(632, 172, 265, 36, { fill: PALETTE.washCoral, radius: 8, shadow: false });
      sk.label(765, 196, 'INTERNET SHOP BOOTH', { size: 17, font: 'mono', weight: '700', color: '#fffdf7' });
      // Window with tiny confused clerk weighing coin
      sk.card(675, 226, 180, 105, { fill: '#fffdf7', radius: 8, shadow: false });
      sk.disc(765, 272, 20, '#e9d8be', { width: 1.8 });
      sk.disc(758, 269, 2.2, PALETTE.ink);
      sk.disc(772, 269, 2.2, PALETTE.ink);
      sk.inkStroke([[758, 281], [772, 279]], { width: 1.6 });
      sk.label(765, 318, '“Tiny Coin Inspector”', { size: 15, color: PALETTE.inkSoft });
      sk.label(765, 365, 'Dispenses: “Computer Things”', { size: 17, weight: '700' });
    }
  );

  // Plux's clickable dumb idea thought cloud in bottom-left
  DOODLES.characterPin(
    sk,
    125,
    436,
    'plux',
    'Plux: Keep your coins in a zip-lock bag so they don’t get computer rust!'
  );
  sk.label(
    196,
    443,
    '← Click Plux’s dumb idea bubble (or anything else) to see him dig the hole further.',
    {
      size: 17,
      anchor: 'start',
      color: PALETTE.inkSoft
    }
  );

  // Giant Tilted Red Stamp: 100% BULLSH*T
  sk.group(
    'class="iw-hit" data-goto="shared_ledger"',
    () => {
      sk.group('transform="rotate(-9 565 148)"', () => {
        sk.card(468, 112, 224, 68, {
          fill: '#fde6e1',
          stroke: PALETTE.washRed,
          width: 3.2,
          radius: 10
        });
        sk.label(580, 145, '100% BULLSH*T', {
          size: 24,
          font: 'mono',
          weight: '700',
          color: PALETTE.washRed
        });
        sk.label(580, 168, '(Click for actual reality →)', {
          size: 14,
          color: PALETTE.washRed,
          weight: '700'
        });
      });
    }
  );
}

/* --------------------------------------------------------------------------
   SCENE 1: SHARED PUBLIC SCOREBOARD (LEDGER)
   -------------------------------------------------------------------------- */
function drawSharedLedger(sk) {
  sk.label(480, 42, 'STEP 1: THERE IS NO COIN — JUST IDENTICAL SCOREBOARDS', {
    size: 21,
    font: 'serif'
  });
  sk.label(
    480,
    68,
    'Every computer on the Bitcoin network keeps a full copy of the exact same notebook.',
    { size: 18, color: PALETTE.inkSoft }
  );

  const entries = [
    'Charles:   1.20 BTC',
    'Roaster:   0.40 BTC',
    'Cooper:    0.05 BTC',
    'Plux:      0.00 BTC'
  ];

  const books = [
    {
      x: 70,
      y: 145,
      who: 'charles',
      owner: 'Charles’s Node',
      cover: '#9db8c9',
      quip: 'Charles: I run a full archival node over Tor, obviously. Notice my balance vs Plux’s.'
    },
    {
      x: 375,
      y: 145,
      who: 'cooper',
      owner: 'Cooper’s Laptop',
      cover: '#c3cfa0',
      quip: 'Cooper: I don’t even understand this spreadsheet, I just wired the rack it sits in.'
    },
    {
      x: 680,
      y: 145,
      who: 'todd',
      owner: 'Todd’s Computer',
      cover: '#9fc5b8',
      quip: 'Todd: I asked ChatGPT to summarise Page 840,001 and it wrote a sonnet about Plux being broke!'
    }
  ];

  // Sync arrows connecting the three identical ledgers
  sk.arrow([[285, 235], [330, 215], [368, 235]], { color: PALETTE.washTeal, dashed: true });
  sk.arrow([[368, 268], [330, 288], [285, 268]], { color: PALETTE.washTeal, dashed: true });
  sk.arrow([[590, 235], [635, 215], [673, 235]], { color: PALETTE.washTeal, dashed: true });
  sk.arrow([[673, 268], [635, 288], [590, 268]], { color: PALETTE.washTeal, dashed: true });
  sk.badge(328, 252, 'SAME COPY', PALETTE.washGoldBright, { size: 13 });
  sk.badge(632, 252, 'SAME COPY', PALETTE.washGoldBright, { size: 13 });

  books.forEach((b) => {
    sk.group(`class="iw-hit" data-quip="${b.quip}"`, () => {
      DOODLES.ledgerBook(sk, b.x, b.y, 210, 188, {
        cover: b.cover,
        title: 'LEDGER #840,001',
        entries,
        highlightIdx: 0,
        owner: b.owner
      });
    });
    DOODLES.characterPin(sk, b.x + 105, 396, b.who, b.quip);
  });

  // Bottom callout banner
  sk.group(
    'class="iw-hit" data-quip="Plux: Wait—if there’s no gold coin, what did I swallow in 2019?!"',
    () => {
      sk.card(56, 476, 848, 56, { fill: PALETTE.washGoldBright, radius: 14, shadow: false });
      sk.label(
        480,
        510,
        'KEY FACT: “Owning 1.2 BTC” just means everyone’s notebook agrees your address has 1.2 BTC.',
        { size: 16.5, weight: '700' }
      );
    }
  );
}

/* --------------------------------------------------------------------------
   SCENE 2: DIGITAL SIGNATURE (PUBLIC ADDRESS VS PRIVATE KEY)
   -------------------------------------------------------------------------- */
function drawSignedTransaction(sk) {
  sk.label(480, 42, 'STEP 2: SPENDING = SIGNING A LINE WITH YOUR PRIVATE KEY', {
    size: 21,
    font: 'serif'
  });
  sk.label(
    480,
    68,
    'Anyone can read your Public Address. Only your secret Private Key can authorise money leaving it.',
    { size: 18, color: PALETTE.inkSoft }
  );

  // Left: Charles's thought cloud + His Hardware Key
  DOODLES.characterPin(
    sk,
    149,
    172,
    'charles',
    'Charles: Hardware security key, air-gapped signing. Try not to drool on it, Plux.'
  );

  // Private Key Box (TOP SECRET)
  sk.group(
    'class="iw-hit" data-quip="CRITICAL: Never type your 12/24 secret recovery words into ANY website or DM. Anyone who asks for it is robbing you."',
    () => {
      sk.card(42, 265, 214, 165, { fill: '#fde6e1', radius: 14 });
      sk.badge(149, 265, 'KEEP SECRET FOREVER', '#f7b7ad', {
        size: 13,
        color: PALETTE.washRed
      });
      DOODLES.cryptoKey(sk, 108, 326, 1.12);
      sk.label(149, 378, 'Charles’s Private Key', { size: 18.5, weight: '700' });
      sk.label(149, 402, '(Lose this = gone forever)', {
        size: 15,
        color: PALETTE.washRed
      });
    }
  );

  // Arrow from Private Key into the Payment Slip
  sk.arrow([[262, 342], [346, 302]], { color: PALETTE.washRed, width: 2.6 });
  sk.label(306, 366, 'Stamps maths\nsignature', { size: 14.5, color: PALETTE.washRed });

  // Centre: The Signed Payment Announcement Card
  sk.group(
    'class="iw-hit" data-quip="Even though everyone sees the signature, nobody can reverse-engineer Charles’s Private Key from it—and nobody can reuse it on a different amount!"',
    () => {
      sk.card(352, 145, 288, 255, { fill: PALETTE.washCream, radius: 14 });
      sk.badge(496, 145, 'SIGNED TRANSACTION', PALETTE.washGold, { size: 14 });
      sk.label(496, 195, '“Charles pays Coffee Roaster”', { size: 19, weight: '700' });
      sk.card(414, 212, 165, 48, { fill: PALETTE.washGoldBright, radius: 10, shadow: false });
      sk.label(496, 244, '0.50 BTC', { size: 25, font: 'mono', weight: '700' });

      sk.inkStroke([[375, 280], [616, 280]], { width: 1.2, color: PALETTE.inkSoft });
      sk.label(472, 308, 'Cryptographic Signature:', { size: 15.5, color: PALETTE.inkSoft });
      sk.label(472, 333, 'sig_9f81c04a77... ✓', {
        size: 15.5,
        font: 'mono',
        weight: '700',
        color: PALETTE.greenOk
      });
      DOODLES.waxSeal(sk, 602, 356, 27, 'VALID');
    }
  );

  // Right: Network Nodes Checking & Updating Balances
  sk.arrow([[642, 255], [706, 255]], { color: PALETTE.greenOk, width: 2.6 });
  sk.label(674, 236, 'Broadcast', { size: 15, color: PALETTE.greenOk, weight: '700' });

  sk.group(
    'class="iw-hit" data-quip="Every node checks: 1) Did Charles have at least 0.50 BTC? Yes (1.20). 2) Does the signature match Charles’s public address? Yes!"',
    () => {
      DOODLES.ledgerBook(sk, 715, 150, 205, 215, {
        cover: PALETTE.washSage,
        title: 'UPDATED LEDGER',
        entries: [
          'Charles:   0.70 BTC',
          'Roaster:   0.90 BTC',
          'Cooper:    0.05 BTC',
          'Plux:      0.00 BTC'
        ],
        highlightIdx: 1,
        owner: 'All 50,000 Nodes'
      });
    }
  );

  sk.card(130, 474, 700, 56, { fill: '#e6f0e6', radius: 14, shadow: false });
  sk.label(
    480,
    509,
    'Every node verifies the maths independently — no bank, Visa, or middleman required.',
    { size: 18, weight: '700', color: '#264a34' }
  );
}

/* --------------------------------------------------------------------------
   SCENE 3: PLUX TRIES TO CHEAT (CONSENSUS REJECTION)
   -------------------------------------------------------------------------- */
function drawPluxCheats(sk) {
  sk.label(480, 42, 'WHAT IF PLUX JUST WRITES “PLUX HAS 9,000,000 BTC”?', {
    size: 21,
    font: 'serif',
    color: PALETTE.washRed
  });
  sk.label(
    480,
    68,
    'Because everyone checks every rule against their own copy, fake entries die immediately.',
    { size: 18, color: PALETTE.inkSoft }
  );

  // Left: Plux with Crayon Forged Ledger
  DOODLES.characterPin(
    sk,
    155,
    418,
    'plux',
    'Plux: I wrote it in permanent Sharpie! Technically they HAVE to honour permanent Sharpie!'
  );

  sk.group(
    'class="iw-hit iw-wiggle" data-quip="Plux’s fake entry has two fatal problems: nobody sent him 9M BTC, and ‘trust me’ is not a 256-bit ECDSA signature."',
    () => {
      DOODLES.ledgerBook(sk, 52, 138, 220, 205, {
        cover: '#f3c64f',
        title: 'PLUX’S CRAYON BOOK',
        entries: [
          'Charles:   1.20 BTC',
          'Plux:  9,000,000 BTC',
          'Sig: “trust me bro”',
          '(drawn in Sharpie)'
        ],
        highlightIdx: 1,
        owner: 'Plux’s Forgery'
      });
    }
  );

  // Angry red arrows broadcasting fake block & bouncing off
  sk.arrow([[280, 215], [388, 185]], { color: PALETTE.washRed, dashed: true, width: 2.5 });
  sk.arrow([[280, 265], [388, 335]], { color: PALETTE.washRed, dashed: true, width: 2.5 });
  sk.badge(334, 244, 'BROADCAST!', '#fde6e1', { size: 13, color: PALETTE.washRed });

  // Right: Network Nodes Rejecting Plux's Bullsh*t
  const checks = [
    {
      x: 405,
      y: 112,
      owner: 'Charles’s Node',
      who: 'charles',
      px: 868,
      py: 182,
      quip: 'Charles: Invalid signature, non-existent input UTXO, peer banned. Truly embarrassing.'
    },
    {
      x: 405,
      y: 318,
      owner: 'Cooper & Todd’s Nodes',
      who: 'cooper',
      px: 868,
      py: 392,
      quip: 'Cooper: Even my cable tester knows nine million coins out of thin air is horse sh*t.'
    }
  ];

  checks.forEach((c) => {
    sk.group(`class="iw-hit" data-quip="${c.quip}"`, () => {
      DOODLES.ledgerBook(sk, c.x, c.y, 230, 172, {
        cover: '#d5dde2',
        title: 'VERIFYING...',
        entries: ['Check balance: 0.00 ✗', 'Check signature: FAIL ✗', 'Plux:  9,000,000 BTC'],
        highlightIdx: 2,
        rejected: true,
        owner: c.owner
      });
    });

    // Explanation card next to rejected book
    sk.card(658, c.y + 24, 132, 118, { fill: '#fde8e4', radius: 10, shadow: false });
    sk.label(724, c.y + 62, 'DROPPED!', {
      size: 19,
      font: 'mono',
      weight: '700',
      color: PALETTE.washRed
    });
    sk.label(724, c.y + 88, 'Real ledger\nuntouched', { size: 16, color: PALETTE.ink });

    DOODLES.characterPin(sk, c.px, c.py, c.who, c.quip);
  });
}

/* --------------------------------------------------------------------------
   SCENE 4: BLOCKS CHAINED BY CRYPTOGRAPHIC WAX SEALS (BLOCKCHAIN)
   -------------------------------------------------------------------------- */
function drawChainedBlocks(sk) {
  sk.label(480, 42, 'STEP 4: WHY IT’S CALLED A “BLOCKCHAIN”', {
    size: 21,
    font: 'serif'
  });
  sk.label(
    480,
    68,
    'Each completed page (“Block”) is stamped with a fingerprint (“Hash”) built from the page before it.',
    { size: 18, color: PALETTE.inkSoft }
  );

  const blocks = [
    {
      x: 56,
      num: 'BLOCK #839,999',
      prev: '#1A90',
      hash: '#4B19',
      tx1: 'Alice → Bob: 0.2 BTC',
      tx2: ' Mining Cafe: 0.1 BTC',
      fill: '#ece5d3',
      quip: 'Older block: Changing one digit here changes #4B19, which instantly breaks Block #840,000 AND #840,001!'
    },
    {
      x: 368,
      num: 'BLOCK #840,000',
      prev: '#4B19',
      hash: '#7C02',
      tx1: 'Shop → Dan: 0.8 BTC',
      tx2: ' Cooper → Pie: 0.01',
      fill: '#e7efd9',
      quip: 'Notice how this block bakes #4B19 from the previous block right into its own header before sealing!'
    },
    {
      x: 680,
      num: 'BLOCK #840,001',
      prev: '#7C02',
      hash: '#8F3A',
      tx1: 'Charles → Roast: 0.5',
      tx2: ' (Freshly sealed!)',
      fill: PALETTE.washGoldBright,
      quip: 'Charles’s coffee payment is now locked under seal #8F3A. Rewriting it would cost more electricity than a small city.'
    }
  ];

  blocks.forEach((b, i) => {
    sk.group(`class="iw-hit" data-quip="${b.quip}"`, () => {
      sk.card(b.x, 140, 224, 250, { fill: b.fill, radius: 14 });
      sk.badge(b.x + 112, 140, b.num, PALETTE.washCream, { size: 14, font: 'mono' });

      // Previous seal reference slot
      sk.card(b.x + 16, 168, 192, 42, { fill: '#fffdf7', radius: 8, shadow: false });
      sk.label(b.x + 112, 194, `Prev Seal: ${b.prev}`, {
        size: 16,
        font: 'mono',
        weight: '700',
        color: PALETTE.inkSoft
      });

      // Transactions inside block
      sk.label(b.x + 22, 244, b.tx1, { size: 17, anchor: 'start' });
      sk.label(b.x + 22, 272, b.tx2, { size: 17, anchor: 'start' });
      sk.inkStroke([[b.x + 18, 294], [b.x + 206, 294]], { width: 1.2, color: PALETTE.inkSoft });

      sk.label(b.x + 84, 344, 'This Page’s\nWax Seal:', { size: 16 });
      DOODLES.waxSeal(sk, b.x + 172, 342, 30, b.hash);
    });

    // Draw heavy hand-drawn chain link + arrow connecting this block's seal to next block's Prev Seal!
    if (i < blocks.length - 1) {
      const nextX = blocks[i + 1].x;
      // Chain ovals
      sk.inkClosed(sk.ellipsePts(b.x + 246, 265, 16, 9, 16), { width: 3.0, color: PALETTE.ink });
      sk.inkClosed(sk.ellipsePts(b.x + 268, 265, 16, 9, 16), { width: 3.0, color: PALETTE.ink });
      sk.inkClosed(sk.ellipsePts(b.x + 290, 265, 16, 9, 16), { width: 3.0, color: PALETTE.ink });
      // Curved red hash link line from bottom wax seal up to next block's Prev Seal
      sk.arrow(
        [
          [b.x + 204, 342],
          [b.x + 268, 332],
          [b.x + 286, 190],
          [nextX + 12, 190]
        ],
        { color: PALETTE.washRed, width: 2.3, headSize: 11 }
      );
    }
  });

  // Bottom summary strip with Todd thought cloud
  DOODLES.characterPin(
    sk,
    82,
    470,
    'todd',
    'Todd: ChatGPT says a blockchain is “like mosquitoes frozen in tree sap forever!” Isn’t AI poetic?!'
  );
  sk.card(154, 438, 770, 76, { fill: '#fffdf7', radius: 14 });
  sk.label(
    539,
    470,
    'Tamper with ONE old line → its Wax Seal changes → every chain link after it snaps.',
    { size: 16.5, weight: '700', color: PALETTE.washRed }
  );
  sk.label(
    539,
    496,
    'Also notice: EVERY page is public forever. Bitcoin is pseudonymous, NOT invisible.',
    { size: 16, color: PALETTE.inkSoft }
  );
}

export function initBitcoinPage() {
  return mountInteractiveDiagram({
    svgEl: document.getElementById('bitcoin-svg'),
    statusEl: document.getElementById('diagram-status'),
    controlsEl: document.getElementById('diagram-controls'),
    modeTabsEl: document.getElementById('diagram-tabs'),
    logicModalEl: document.getElementById('logic-modal'),
    states: BITCOIN_STATES,
    initialState: 'plux_myth',
    sequence: ['plux_myth', 'shared_ledger', 'signed_tx', 'plux_cheats', 'chained_blocks'],
    renderState: renderBitcoinDiagram,
    rules: BITCOIN_RULES,
    mermaidText: BITCOIN_MMD
  });
}
