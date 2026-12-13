/**
 * Chapter 6 Interactive Ink & Wash Diagram: PHISHING
 * Comparing Plux's stupid "peaceful Sunday afternoon inbox angling" fantasy
 * against the 3-part anatomy of a phishing lure, real-time 2FA relay harvesters,
 * hijacked supplier-invoice BSB redirection scams, and the 10-second defence.
 */

import {
  PALETTE,
  createSketchCanvas,
  DOODLES,
  mountInteractiveDiagram
} from '../engine/ink-wash.js';

export const PHISHING_MMD = `stateDiagram-v2
  [*] --> anatomy_of_lure
  plux_myth: Plux's Delusion (Relaxing Sunday Inbox Fishing)
  anatomy_of_lure: 1. Three Red Flags Inside Every Phishing Lure
  clone_trap: 2. Fake Login Page + Real-Time 2FA Code Relay
  invoice_bec: 3. Hijacked Email Thread & Fake BSB Invoice Swap
  three_second_defence: 4. How to Become 99% Un-Phishable

  plux_myth --> anatomy_of_lure: Reality check
  anatomy_of_lure --> clone_trap: Click the fake parcel link
  clone_trap --> invoice_bec: See business invoice variant
  anatomy_of_lure --> invoice_bec: See business invoice variant
  invoice_bec --> three_second_defence: Learn the 10-second check
  three_second_defence --> anatomy_of_lure: Replay from Step 1`;

export const PHISHING_RULES = [
  {
    title: 'Rule 1: Fake urgency is the engine of almost every phishing lure',
    plain:
      'Scammers manufacture a 2-hour deadline ("Parcel returned today!", "Account suspended!", "Toll fine overdue!") specifically to stop you checking the sender domain or opening your real app independently.',
    proof:
      'Closing the message and opening the real service via your own bookmark or official app neutralises 100% of link-based phishing.'
  },
  {
    title: 'Rule 2: The HTTPS padlock on a website does NOT mean the site is honest',
    plain:
      'Criminal phishing kits obtain free SSL certificates automatically in ten seconds. A padlock on "mygov-tax-claim.net" only means your stolen password travels down an encrypted pipe to the thief.',
    proof:
      'Always read the domain right-to-left immediately before the first single slash ("/").'
  },
  {
    title: 'Rule 3: Never trust changed BSB / bank details arriving by email alone',
    plain:
      'In Business Email Compromise (payment redirection), attackers hijack a real supplier’s inbox and reply inside an existing conversation with an edited PDF invoice showing the scammer’s BSB and account number.',
    proof:
      'Calling the supplier on a previously saved phone number (never the number printed on the new PDF) catches fake BSB swaps every time.'
  }
];

export const PHISHING_STATES = {
  plux_myth: {
    tag: 'Plux’s Delusion',
    caption:
      '<strong>What Plux thinks happens:</strong> Phishing is a tranquil Sunday pastime where patient internet users sit in camp chairs dangling shiny hooks into their inbox waiting for a plump newsletter to bite. <em>(Click anything in the drawing!)</em>',
    actions: [
      { label: 'Show how it actually works →', to: 'anatomy_of_lure' }
    ]
  },
  anatomy_of_lure: {
    tag: 'Step 1 of 4 · The Bait',
    caption:
      '<strong>You aren’t the angler—you’re the fish:</strong> Whether it pretends to be a courier, a toll road, a bank, or the tax office, almost every phishing message relies on the exact same three cheap tricks.',
    actions: [
      { label: '🚨 Tap the link and see the trap →', to: 'clone_trap', variant: 'danger' },
      { label: 'Next: Fake supplier BSB invoices →', to: 'invoice_bec' },
      { label: 'See Plux’s camp-chair version', to: 'plux_myth' }
    ]
  },
  clone_trap: {
    tag: 'Step 2 of 4 · The Harvester',
    caption:
      '<strong>What happens after you tap:</strong> A pixel-perfect clone page steals your password <em>and</em> relays it to the real bank live—tricking you into typing your 6-digit SMS code so the thief gets straight in.',
    actions: [
      { label: 'Next: The fake BSB invoice scam →', to: 'invoice_bec' },
      { label: 'Skip to the 10-second defence →', to: 'three_second_defence' }
    ]
  },
  invoice_bec: {
    tag: 'Step 3 of 4 · Invoice Hijack',
    caption:
      '<strong>The nastiest variant for adults &amp; businesses:</strong> No dodgy link needed—scammers break into a real tradie or solicitor’s email and swap the BSB &amp; Account Number on a genuine PDF invoice.',
    actions: [
      { label: 'Next: How to become 99% un-phishable →', to: 'three_second_defence' },
      { label: 'Back to Fake Login Harvester', to: 'clone_trap' }
    ]
  },
  three_second_defence: {
    tag: 'Step 4 of 4 · The Antidote',
    caption:
      '<strong>Three habits beat ninety-nine percent of scams:</strong> Never log in via message links, read domain names right-to-left before the first slash, and verify any changed bank details by phone.',
    actions: [
      { label: '↺ Replay from Step 1', to: 'anatomy_of_lure' },
      { label: 'See Plux’s angling club again', to: 'plux_myth' }
    ]
  }
};

export function renderPhishingDiagram(stateId) {
  const sk = createSketchCanvas(2031);

  // Corner registration ticks
  sk.inkStroke([[18, 34], [18, 18], [34, 18]], { width: 1.5, color: PALETTE.inkSoft, overshoot: 0 });
  sk.inkStroke([[926, 18], [942, 18], [942, 34]], { width: 1.5, color: PALETTE.inkSoft, overshoot: 0 });
  sk.inkStroke([[18, 526], [18, 542], [34, 542]], { width: 1.5, color: PALETTE.inkSoft, overshoot: 0 });
  sk.inkStroke([[926, 542], [942, 542], [942, 526]], { width: 1.5, color: PALETTE.inkSoft, overshoot: 0 });

  if (stateId === 'plux_myth') {
    drawPluxAnglingMyth(sk);
  } else if (stateId === 'anatomy_of_lure') {
    drawAnatomyOfLure(sk);
  } else if (stateId === 'clone_trap') {
    drawCloneHarvester(sk);
  } else if (stateId === 'invoice_bec') {
    drawInvoiceHijack(sk);
  } else if (stateId === 'three_second_defence') {
    drawPhishingDefence(sk);
  }

  return sk.build();
}

/* --------------------------------------------------------------------------
   SCENE 0: PLUX'S RELAXING SUNDAY INBOX ANGLING HOBBY
   -------------------------------------------------------------------------- */
function drawPluxAnglingMyth(sk) {
  sk.label(480, 42, 'FIG 6A. HOW PLUX GENUINELY BELIEVES PHISHING WORKS', {
    size: 21,
    font: 'serif'
  });
  sk.label(480, 68, '(If you think phishing is a relaxing weekend hobby, you are the bait)', {
    size: 17.5,
    color: PALETTE.washRed
  });

  // Left: Plux's Inbox Pond & Fishing Rod
  sk.group(
    'class="iw-hit" data-quip="Plux: Shhh! Keep your voice down or you’ll spook the unread emails!"',
    () => {
      sk.card(52, 182, 276, 196, { fill: '#d7e7f2', radius: 16 });
      sk.badge(190, 182, 'TRANQUIL INBOX LAGOON', '#b8cde0', {
        size: 13,
        font: 'mono'
      });
      // Fishing rod arcing from left down into inbox water
      sk.inkStroke([[76, 232], [176, 198], [238, 214]], { width: 3.0, color: '#6b4c2a' });
      sk.inkStroke([[238, 214], [238, 286]], { width: 1.2, color: PALETTE.inkSoft });
      // Red/white float bobber
      sk.disc(238, 276, 8, PALETTE.washRed, { width: 1.5 });
      sk.label(182, 272, '“Come on, little', { size: 17 });
      sk.label(182, 296, 'newsletter... bite!”', { size: 17, weight: '700' });
      sk.card(76, 318, 228, 40, { fill: '#fffdf7', radius: 8, shadow: false });
      sk.label(190, 344, 'Bait: 1x Polite Reply-All', {
        size: 14.5,
        font: 'mono',
        weight: '700'
      });
    }
  );

  // Right: Plux's Online Angling Gear Crate
  sk.group(
    'class="iw-hit" data-quip="Charles: Meanwhile Plux clicked four fake parcel texts before lunch and gave his Visa number to a teenager in Lagos."',
    () => {
      sk.card(598, 182, 308, 196, { fill: '#efe2c6', radius: 14 });
      sk.badge(752, 182, 'PLUX’S PHISHING TACKLE BOX', PALETTE.washGold, {
        size: 12.5,
        font: 'mono'
      });
      sk.label(622, 234, '• 1x Folding Canvas Chair', { size: 16.5, anchor: 'start' });
      sk.label(622, 264, '• Bag of Frozen USB Prawns', { size: 16.5, anchor: 'start' });
      sk.label(622, 294, '• Catch-and-Release Spam Net', { size: 16.5, anchor: 'start' });
      sk.inkStroke([[620, 316], [882, 316]], { width: 1.1, color: PALETTE.inkSoft });
      sk.label(752, 348, '“Throw back anything under 50 KB!”', {
        size: 16,
        weight: '700',
        color: PALETTE.washRed
      });
    }
  );

  // Tilted Red Stamp: 100% BULLSH*T
  sk.group('class="iw-hit" data-goto="anatomy_of_lure"', () => {
    sk.group('transform="rotate(-8 464 152)"', () => {
      sk.card(357, 120, 214, 64, {
        fill: '#fde6e1',
        stroke: PALETTE.washRed,
        width: 3.2,
        radius: 10
      });
      sk.label(464, 151, '100% BULLSH*T', {
        size: 23,
        font: 'mono',
        weight: '700',
        color: PALETTE.washRed
      });
      sk.label(464, 173, '(Click for actual reality →)', {
        size: 14,
        color: PALETTE.washRed,
        weight: '700'
      });
    });
  });

  // Bottom-left: Plux scalloped thought cloud + exact series prompt
  DOODLES.characterPin(
    sk,
    125,
    442,
    'plux',
    'Plux: It’s spelled with a PH because you do it on your PH-one! Obviously!'
  );
  sk.label(
    196,
    449,
    '← Click Plux’s dumb idea bubble (or anything else) to see him dig the hole further.',
    {
      size: 17,
      anchor: 'start',
      color: PALETTE.inkSoft
    }
  );
}

/* --------------------------------------------------------------------------
   SCENE 1: ANATOMY OF A PHISHING LURE (THE 3 CHEAP TRICKS)
   -------------------------------------------------------------------------- */
function drawAnatomyOfLure(sk) {
  sk.label(480, 42, 'STEP 1: ALMOST EVERY PHISHING MESSAGE USES THESE 3 TRICKS', {
    size: 20.5,
    font: 'serif'
  });
  sk.label(
    480,
    68,
    'Tap any red callout box below to inspect how scammers disguise the hook.',
    { size: 17.5, color: PALETTE.inkSoft }
  );

  // Centre: Annotated Fake Delivery Text / Email Screen
  sk.card(304, 114, 352, 310, { fill: PALETTE.washCream, radius: 16, width: 2.6 });
  sk.badge(480, 114, 'SUSPICIOUS MESSAGE ON YOUR PHONE', PALETTE.washGold, {
    size: 12.5,
    font: 'mono'
  });

  // 1. Fake Sender Header
  sk.card(324, 146, 312, 48, { fill: '#fde6e1', stroke: PALETTE.washRed, radius: 8, shadow: false });
  sk.label(480, 167, 'From: Post-Alerts', { size: 15, weight: '700' });
  sk.label(480, 186, '<help@aus-parcel-hold88.top>', {
    size: 13.5,
    font: 'mono',
    weight: '700',
    color: PALETTE.washRed
  });

  // 2. Fake Urgency Body
  sk.card(324, 212, 312, 92, { fill: '#fff8dc', radius: 8, shadow: false });
  sk.label(480, 240, 'FINAL NOTICE: Your parcel will be', { size: 16, weight: '700' });
  sk.label(480, 264, 'returned in 2 HOURS unless you pay', {
    size: 16,
    weight: '700',
    color: PALETTE.washRed
  });
  sk.label(480, 288, 'a $2.45 address correction fee!', { size: 16 });

  // 3. Disguised Trap Button
  sk.card(348, 322, 264, 78, { fill: '#fde6e1', stroke: PALETTE.washRed, radius: 10, shadow: false });
  sk.label(480, 352, '[ Pay $2.45 Redelivery Now ]', {
    size: 16.5,
    weight: '700',
    color: PALETTE.washRed
  });
  sk.label(480, 382, ' goes to: auspost-verify.ru/card', {
    size: 13.5,
    font: 'mono',
    color: PALETTE.ink
  });

  // Left Callout 1: Look past the Display Name
  sk.group(
    'class="iw-hit" data-quip="Anyone can set their display name to ‘Australia Post’ or ‘ATO’. Always tap the sender name to reveal the real domain after @!"',
    () => {
      sk.card(42, 126, 216, 102, { fill: '#fde8e4', radius: 12 });
      sk.label(150, 156, '1. FAKE SENDER DOMAIN', {
        size: 13.5,
        font: 'mono',
        weight: '700',
        color: PALETTE.washRed
      });
      sk.label(150, 184, 'Display name lies;', { size: 15.5 });
      sk.label(150, 206, '“.top” domain exposes it', { size: 15.5, weight: '700' });
    }
  );
  sk.arrow([[262, 172], [318, 172]], { color: PALETTE.washRed, width: 2.2 });

  // Right Callout 2: Manufactured Panic
  sk.group(
    'class="iw-hit" data-quip="Fear and greed shut down your prefrontal cortex. A 2-hour threat or surprise refund is engineered to make you tap before thinking."',
    () => {
      sk.card(702, 198, 216, 114, { fill: PALETTE.washGoldBright, radius: 12 });
      sk.label(810, 228, '2. FAKE COUNTDOWN', {
        size: 13.5,
        font: 'mono',
        weight: '700',
        color: PALETTE.washRed
      });
      sk.label(810, 256, 'Tiny $2.45 fee lowers', { size: 15.5 });
      sk.label(810, 278, 'your guard; 2-hr timer', { size: 15.5 });
      sk.label(810, 300, 'rushes your fingers!', { size: 15.5, weight: '700' });
    }
  );
  sk.arrow([[698, 256], [642, 256]], { color: PALETTE.washRed, width: 2.2 });

  // Left Bottom: Charles Thought Cloud
  DOODLES.characterPin(
    sk,
    138,
    348,
    'charles',
    'Charles: Notice they don’t want your $2.45—they want the credit card number AND the SMS bank code you type right after it.'
  );

  // Right Bottom Callout 3: Lookalike URL
  sk.arrow([[702, 368], [618, 368]], { color: PALETTE.washRed, width: 2.2 });
  sk.card(706, 336, 212, 86, { fill: '#fde8e4', radius: 12 });
  sk.label(812, 366, '3. “.RU” TRAP LINK', {
    size: 13.5,
    font: 'mono',
    weight: '700',
    color: PALETTE.washRed
  });
  sk.label(812, 394, 'Clones the real login!', { size: 15.5, weight: '700' });

  // Bottom Banner
  sk.card(56, 476, 848, 54, { fill: '#e6f0e6', radius: 14, shadow: false });
  sk.label(
    480,
    509,
    'FASTEST CHECK: Expecting a parcel? Close the SMS and check inside the official courier app yourself.',
    { size: 16.5, weight: '700', color: '#264a34' }
  );
}

/* --------------------------------------------------------------------------
   SCENE 2: REAL-TIME CREDENTIAL & 2FA RELAY HARVESTER
   -------------------------------------------------------------------------- */
function drawCloneHarvester(sk) {
  sk.label(480, 42, 'STEP 2: HOW A FAKE PAGE STEALS YOUR CARD & 2FA CODE LIVE', {
    size: 20,
    font: 'serif'
  });
  sk.label(
    480,
    68,
    'Modern scam kits don’t wait — an automated bot replays what you type into your real bank in real time.',
    { size: 17, color: PALETTE.inkSoft }
  );

  // Box 1: Victim on Fake Clone Site
  sk.group(
    'class="iw-hit" data-quip="Yes, the fake site has a valid HTTPS padlock! A padlock only means encrypted transit—scammers get padlocks for free."',
    () => {
      sk.card(46, 130, 244, 216, {
        fill: '#fde6e1',
        stroke: PALETTE.washRed,
        radius: 14
      });
      sk.badge(168, 130, '1. FAKE CLONE PAGE', '#f7b7ad', {
        size: 13,
        font: 'mono',
        color: PALETTE.washRed
      });
      sk.label(168, 182, 'Copies real logos, fonts', { size: 16 });
      sk.label(168, 206, '& even has a padlock!', { size: 16, weight: '700' });
      sk.inkStroke([[70, 230], [266, 230]], { width: 1.1, color: PALETTE.washRed });
      sk.label(168, 264, 'You type card / login +', { size: 16 });
      sk.label(168, 290, '6-digit bank SMS code ✗', {
        size: 16,
        weight: '700',
        color: PALETTE.washRed
      });
    }
  );

  sk.arrow([[296, 238], [358, 238]], { color: PALETTE.washRed, width: 2.6 });
  sk.label(327, 214, 'Live\nrelay', { size: 14, color: PALETTE.washRed, weight: '700' });

  // Box 2: Attacker Bot in the Middle
  sk.group(
    'class="iw-hit" data-quip="Instead of charging $2.45, the criminal bot adds your card to Apple/Google Pay or initiates a $5,000 transfer!"',
    () => {
      sk.card(364, 130, 242, 216, {
        fill: PALETTE.washGoldBright,
        stroke: PALETTE.washRed,
        radius: 14
      });
      sk.badge(485, 130, '2. SCAMMER RELAY BOT', '#fde6e1', {
        size: 12.5,
        font: 'mono',
        color: PALETTE.washRed
      });
      sk.label(485, 182, 'Feeds your card straight', { size: 16 });
      sk.label(485, 208, 'into a $4,800 purchase', {
        size: 16.5,
        weight: '700',
        color: PALETTE.washRed
      });
      sk.label(485, 234, 'or new mobile wallet!', { size: 16 });
      sk.inkStroke([[388, 258], [582, 258]], { width: 1.1, color: PALETTE.inkSoft });
      sk.label(485, 292, 'Forwards your SMS code', { size: 16 });
      sk.label(485, 316, 'within 1.5 seconds!', { size: 16, weight: '700' });
    }
  );

  sk.arrow([[612, 238], [672, 238]], { color: PALETTE.washRed, width: 2.6 });
  sk.label(642, 218, 'Approves!', { size: 13.5, color: PALETTE.washRed, weight: '700' });

  // Box 3: Real Bank Authorises Thief
  sk.card(678, 130, 234, 216, {
    fill: '#fde8e4',
    stroke: PALETTE.washRed,
    radius: 14
  });
  sk.badge(795, 130, '3. REAL BANK FOOLED', '#f7b7ad', {
    size: 13,
    font: 'mono',
    color: PALETTE.washRed
  });
  sk.label(795, 186, 'Bank sees valid card +', { size: 16 });
  sk.label(795, 212, 'valid 6-digit SMS code.', { size: 16, weight: '700' });
  sk.inkStroke([[700, 238], [890, 238]], { width: 1.1, color: PALETTE.washRed });
  sk.label(795, 274, ' Read the SMS carefully:', { size: 15.5 });
  sk.label(795, 300, 'It said “$4,800 / New Pay”', {
    size: 15.5,
    weight: '700',
    color: PALETTE.washRed
  });
  sk.label(795, 322, '— NOT “$2.45 Postage”!', {
    size: 15.5,
    weight: '700',
    color: PALETTE.washRed
  });

  DOODLES.characterPin(
    sk,
    485,
    402,
    'plux',
    'Plux: Wait—you’re supposed to READ the words inside the SMS code text instead of just copying the six numbers?!'
  );

  // Bottom Banner
  sk.card(56, 476, 848, 54, { fill: PALETTE.washGoldBright, radius: 14, shadow: false });
  sk.label(
    480,
    509,
    'ALWAYS READ THE SMS TEXT: If a $2.45 postage page triggers an “Add Card to Apple Pay” SMS, SLAM THE BRAKES.',
    { size: 15.5, weight: '700' }
  );
}

/* --------------------------------------------------------------------------
   SCENE 3: BUSINESS EMAIL COMPROMISE (FAKE SUPPLIER INVOICE BSB SWAP)
   -------------------------------------------------------------------------- */
function drawInvoiceHijack(sk) {
  sk.label(480, 42, 'STEP 3: PAYMENT REDIRECTION — THE FAKE BSB INVOICE SCAM', {
    size: 20,
    font: 'serif'
  });
  sk.label(
    480,
    68,
    'No dodgy link required: scammers hijack a real tradie or solicitor’s inbox and edit their PDF invoice.',
    { size: 17, color: PALETTE.inkSoft }
  );

  // Left: Real Builder / Tradie Inbox Hijacked
  sk.group(
    'class="iw-hit" data-quip="Because the email comes from the REAL builder’s actual email account inside your real conversation thread, spam filters don’t block it!"',
    () => {
      sk.card(48, 136, 250, 240, {
        fill: '#fde6e1',
        stroke: PALETTE.washRed,
        radius: 14
      });
      sk.badge(173, 136, '1. HIJACKED SUPPLIER', '#f7b7ad', {
        size: 12.5,
        font: 'mono',
        color: PALETTE.washRed
      });
      sk.label(173, 188, 'Builder used weak password', { size: 16 });
      sk.label(173, 212, 'with zero 2FA.', { size: 16, weight: '700' });
      sk.inkStroke([[72, 236], [274, 236]], { width: 1.1, color: PALETTE.washRed });
      sk.label(173, 270, 'Scammer hides quietly inside', { size: 15.5 });
      sk.label(173, 294, 'his Sent folder waiting for', { size: 15.5 });
      sk.label(173, 320, 'a $28,000 invoice to go out!', {
        size: 16,
        weight: '700',
        color: PALETTE.washRed
      });
    }
  );

  sk.arrow([[304, 256], [362, 256]], { color: PALETTE.washRed, width: 2.5 });
  sk.label(333, 232, 'Swaps\nPDF!', { size: 14, color: PALETTE.washRed, weight: '700' });

  // Centre: Doctored PDF Invoice inside the Real Thread
  sk.group(
    'class="iw-hit" data-quip="Scammers also swap the phone number on the PDF letterhead so if you call the number on the invoice, the scammer answers!"',
    () => {
      sk.card(368, 136, 252, 240, { fill: PALETTE.washCream, radius: 14, width: 2.5 });
      sk.badge(494, 136, '2. DOCTORED PDF INVOICE', PALETTE.washGold, {
        size: 12.5,
        font: 'mono'
      });
      sk.label(494, 186, '“Hi! Please note our', { size: 16.5, weight: '700' });
      sk.label(494, 210, 'NEW bank account details', {
        size: 16.5,
        weight: '700',
        color: PALETTE.washRed
      });
      sk.label(494, 234, 'for Invoice #1084:”', { size: 16.5 });
      sk.card(382, 254, 224, 60, { fill: '#fde8e4', radius: 8, shadow: false });
      sk.label(494, 278, 'NEW BSB: 062-xxx (Thief)', {
        size: 13.2,
        font: 'mono',
        weight: '700',
        color: PALETTE.washRed
      });
      sk.label(494, 300, 'NEW Phone: Scammer SIM', {
        size: 13.5,
        font: 'mono',
        color: PALETTE.washRed
      });
      sk.label(494, 348, 'Same logo & job details!', { size: 15.5, color: PALETTE.inkSoft });
    }
  );

  // Right Top: Cooper Thought Cloud + Voice Call Rule
  DOODLES.characterPin(
    sk,
    796,
    176,
    'cooper',
    'Cooper: If I ever change my business bank account, I’ll tell you face-to-face—not in a surprise Friday-afternoon email!'
  );

  sk.card(676, 246, 236, 136, { fill: '#e7efd9', radius: 14 });
  sk.badge(794, 246, 'THE 60-SECOND SAVE', PALETTE.washSage, {
    size: 12.5,
    font: 'mono'
  });
  sk.label(794, 294, 'Ring the supplier on an', { size: 16, weight: '700' });
  sk.label(794, 318, 'OLD saved phone number', {
    size: 16,
    weight: '700',
    color: '#264a34'
  });
  sk.label(794, 344, '(NEVER the number on the PDF!)', {
    size: 14.5,
    color: PALETTE.washRed,
    weight: '700'
  });

  // Bottom Banner
  sk.card(56, 476, 848, 54, { fill: PALETTE.washGoldBright, radius: 14, shadow: false });
  sk.label(
    480,
    509,
    'NON-NEGOTIABLE RULE: Any email announcing “We changed our BSB / Bank Account” gets a phone call EVERY time.',
    { size: 15.5, weight: '700' }
  );
}

/* --------------------------------------------------------------------------
   SCENE 4: THE 10-SECOND DEFENCE (BECOMING 99% UN-PHISHABLE)
   -------------------------------------------------------------------------- */
function drawPhishingDefence(sk) {
  sk.label(480, 42, 'STEP 4: THREE HABITS THAT MAKE YOU 99% UN-PHISHABLE', {
    size: 20.5,
    font: 'serif'
  });
  sk.label(
    480,
    68,
    'Grammar checks don’t work anymore because scammers use AI — rely on these three structural rules instead:',
    { size: 16.5, color: PALETTE.inkSoft }
  );

  // Card 1: Go Direct
  sk.card(48, 132, 246, 242, { fill: '#e7efd9', radius: 14 });
  sk.badge(171, 132, '1. GO DIRECT', PALETTE.washSage, { size: 13, font: 'mono' });
  sk.label(171, 188, 'Never sign in through', { size: 16.5, weight: '700' });
  sk.label(171, 212, 'an SMS or email link.', { size: 16.5, weight: '700' });
  sk.inkStroke([[72, 238], [270, 238]], { width: 1.1, color: PALETTE.inkSoft });
  sk.label(171, 274, 'Close the message and', { size: 16 });
  sk.label(171, 298, 'open your real app or', { size: 16 });
  sk.label(171, 322, 'saved bookmark yourself ✓', {
    size: 16,
    weight: '700',
    color: '#264a34'
  });

  // Card 2: Read Domain Right-to-Left
  sk.group(
    'class="iw-hit" data-quip="Everything to the left of ‘evil.net’ is just window-dressing subfolders created by the attacker!"',
    () => {
      sk.card(364, 132, 246, 242, { fill: '#e6eff6', radius: 14 });
      sk.badge(487, 132, '2. READ BEFORE “/”', '#c7d9e8', { size: 13, font: 'mono' });
      sk.label(487, 184, 'Check the two words', { size: 16 });
      sk.label(487, 208, 'right before the first “/”:', { size: 16, weight: '700' });
      sk.card(380, 230, 214, 54, { fill: '#fffdf7', radius: 8, shadow: false });
      sk.label(487, 254, 'mygov.au.evil.net/pay', {
        size: 14,
        font: 'mono',
        weight: '700',
        color: PALETTE.washRed
      });
      sk.label(487, 274, '         ^^^^^^^^ REAL OWNER', {
        size: 12,
        font: 'mono',
        weight: '700',
        color: PALETTE.washRed
      });
      sk.label(487, 324, 'Your Password Vault checks', { size: 15.5 });
      sk.label(487, 346, 'this automatically ✓', {
        size: 15.5,
        weight: '700',
        color: '#264a34'
      });
    }
  );

  // Card 3: Out-of-Band Voice Check
  sk.card(680, 132, 232, 242, { fill: '#e7efd9', radius: 14 });
  sk.badge(796, 132, '3. VOICE VERIFY BSBs', PALETTE.washSage, {
    size: 12.5,
    font: 'mono'
  });
  sk.label(796, 188, 'Moving more than $500', { size: 16 });
  sk.label(796, 212, 'or paying a “new BSB”?', { size: 16, weight: '700' });
  sk.inkStroke([[702, 238], [890, 238]], { width: 1.1, color: PALETTE.inkSoft });
  sk.label(796, 274, 'One 30-second call to a', { size: 15.5 });
  sk.label(796, 298, 'trusted number saves', { size: 15.5 });
  sk.label(796, 322, 'your life savings ✓', {
    size: 16,
    weight: '700',
    color: '#264a34'
  });

  // Bottom Summary Strip with Todd Thought Cloud
  DOODLES.characterPin(
    sk,
    82,
    470,
    'todd',
    'Todd: Fun fact! Scammers use ChatGPT now so phishing emails have spotless spelling and cheerful bullet points—just like mine!'
  );
  sk.card(154, 438, 770, 76, { fill: '#fffdf7', radius: 14 });
  sk.label(
    539,
    470,
    'Forget “spotting bad spelling” — AI writes immaculate scam emails now. Check the domain & kill urgency.',
    { size: 15.5, weight: '700', color: PALETTE.washRed }
  );
  sk.label(
    539,
    496,
    'Already typed your password or card into a trap? Ring your bank’s fraud line immediately & rotate that password.',
    { size: 15.5, color: PALETTE.inkSoft }
  );
}

export function initPhishingPage() {
  return mountInteractiveDiagram({
    svgEl: document.getElementById('phish-svg'),
    statusEl: document.getElementById('diagram-status'),
    controlsEl: document.getElementById('diagram-controls'),
    modeTabsEl: document.getElementById('diagram-tabs'),
    logicModalEl: document.getElementById('logic-modal'),
    states: PHISHING_STATES,
    initialState: 'plux_myth',
    sequence: [
      'plux_myth',
      'anatomy_of_lure',
      'clone_trap',
      'invoice_bec',
      'three_second_defence'
    ],
    renderState: renderPhishingDiagram,
    rules: PHISHING_RULES,
    mermaidText: PHISHING_MMD
  });
}
