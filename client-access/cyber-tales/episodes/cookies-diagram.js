/**
 * Chapter 9 Interactive Ink & Wash Diagram: COOKIES
 * Comparing Plux's stupid "websites hand out tasty biscuit snacks to keep your laptop obedient" fantasy
 * against useful 1st-party coat-check tickets, creepy 3rd-party ad-tracker tags,
 * stolen VIP login session cookies that bypass 2FA, and winning the cookie-banner war.
 */

import {
  PALETTE,
  createSketchCanvas,
  DOODLES,
  mountInteractiveDiagram
} from '../engine/ink-wash.js';

export const COOKIES_MMD = `stateDiagram-v2
  [*] --> first_party_ticket
  plux_myth: Plux's Delusion (Chocolate-Chip Computer Treats)
  first_party_ticket: 1. Useful First-Party Coat-Check Tickets
  third_party_stalker: 2. Third-Party Ad Trackers Following You Across Sites
  session_hijack: 3. Stolen VIP Session Cookies Bypassing 2FA
  banner_survival: 4. Rejecting Non-Essential Banners & Blocking Trackers

  plux_myth --> first_party_ticket: Reality check
  first_party_ticket --> third_party_stalker: Click "Accept All" on ad banner
  third_party_stalker --> session_hijack: What if hackers steal a login cookie?
  first_party_ticket --> session_hijack: Security risk of session cookies
  session_hijack --> banner_survival: How to lock down your browser
  banner_survival --> first_party_ticket: Replay from Step 1`;

export const COOKIES_RULES = [
  {
    title: 'Rule 1: A cookie is a tiny text ID tag—not an executable program (or snack)',
    plain:
      'Websites have built-in amnesia between clicks. A cookie is simply a short text sticker (like "cart_id=9482") stored by your browser so the site remembers your shopping cart or keeps you signed in.',
    proof:
      'Blocking 100% of strictly necessary first-party cookies breaks shopping carts and logs you out on every page reload.'
  },
  {
    title: 'Rule 2: Third-party tracking cookies stitch together a cross-site surveillance dossier',
    plain:
      'When you click "Accept All", embedded advertising networks place a shared ID tag on your browser—letting 900 unrelated news, recipe, and shopping sites recognise you and pool your browsing history.',
    proof:
      'Clicking "Reject Non-Essential" + enabling browser Tracking Protection blinds cross-site ad trackers without breaking your shopping cart.'
  },
  {
    title: 'Rule 3: Active "Session Cookies" act like VIP wristbands that scammers love to steal',
    plain:
      'Once you pass your password + 2FA check, websites give your browser a Session Cookie proving you already authenticated. Info-stealer malware and rogue extensions target that cookie jar directly.',
    proof:
      'Clicking "Log Out" on shared computers (and avoiding pirated downloads/dodgy extensions) invalidates the VIP wristband on the server.'
  }
];

export const COOKIES_STATES = {
  plux_myth: {
    tag: 'Plux’s Delusion',
    caption:
      '<strong>What Plux thinks happens:</strong> Websites toss tiny chocolate-chip treats down the cable as positive reinforcement so your laptop stays cheerful, obedient, and willing to open links. <em>(Click anything in the drawing!)</em>',
    actions: [
      { label: 'Show how it actually works →', to: 'first_party_ticket' }
    ]
  },
  first_party_ticket: {
    tag: 'Step 1 of 4 · The Good Kind',
    caption:
      '<strong>Digital coat-check tickets:</strong> Without cookies, websites suffer total amnesia on every click. <em>Strictly Necessary</em> cookies just hold a ticket number so your cart remembers your work boots.',
    actions: [
      { label: 'Next: Why those boots stalk you for months →', to: 'third_party_stalker' },
      { label: '🚨 How hackers steal login cookies →', to: 'session_hijack', variant: 'danger' },
      { label: 'See Plux’s biscuit version', to: 'plux_myth' }
    ]
  },
  third_party_stalker: {
    tag: 'Step 2 of 4 · The Creepy Kind',
    caption:
      '<strong>Why “Accept All” haunts you:</strong> Ad networks embed hidden trackers across thousands of unrelated websites—reading the same ID tag to follow you from a hardware shop to a medical blog.',
    actions: [
      { label: '🚨 Worse: Stolen VIP login cookies →', to: 'session_hijack', variant: 'danger' },
      { label: 'Skip to beating cookie pop-ups →', to: 'banner_survival' }
    ]
  },
  session_hijack: {
    tag: 'Step 3 of 4 · Session Theft',
    caption:
      '<strong>The real cybersecurity danger:</strong> After you pass 2FA, websites hand your browser a <em>Session Cookie</em> (“VIP Wristband”). If malware or a rogue extension copies it, thieves slip in without your password!',
    actions: [
      { label: 'Next: Winning the cookie-banner war →', to: 'banner_survival' },
      { label: 'Back to Ad Trackers', to: 'third_party_stalker' }
    ]
  },
  banner_survival: {
    tag: 'Step 4 of 4 · Take Control',
    caption:
      '<strong>Three habits fix 95% of cookie headaches:</strong> Ignore neon “Accept All” buttons, let your browser auto-block third-party trackers, and actually click <em>Log Out</em> on shared machines.',
    actions: [
      { label: '↺ Replay from Step 1', to: 'first_party_ticket' },
      { label: 'See Plux’s snack jar again', to: 'plux_myth' }
    ]
  }
};

export function renderCookiesDiagram(stateId) {
  const sk = createSketchCanvas(2034);

  // Corner registration marks
  sk.inkStroke([[18, 34], [18, 18], [34, 18]], { width: 1.5, color: PALETTE.inkSoft, overshoot: 0 });
  sk.inkStroke([[926, 18], [942, 18], [942, 34]], { width: 1.5, color: PALETTE.inkSoft, overshoot: 0 });
  sk.inkStroke([[18, 526], [18, 542], [34, 542]], { width: 1.5, color: PALETTE.inkSoft, overshoot: 0 });
  sk.inkStroke([[926, 542], [942, 542], [942, 526]], { width: 1.5, color: PALETTE.inkSoft, overshoot: 0 });

  if (stateId === 'plux_myth') {
    drawPluxBiscuitMyth(sk);
  } else if (stateId === 'first_party_ticket') {
    drawFirstPartyTicket(sk);
  } else if (stateId === 'third_party_stalker') {
    drawThirdPartyStalker(sk);
  } else if (stateId === 'session_hijack') {
    drawSessionHijack(sk);
  } else if (stateId === 'banner_survival') {
    drawBannerSurvival(sk);
  }

  return sk.build();
}

/* --------------------------------------------------------------------------
   SCENE 0: PLUX'S COMPUTER SNACK-TREAT DELUSION
   -------------------------------------------------------------------------- */
function drawPluxBiscuitMyth(sk) {
  sk.label(480, 42, 'FIG 9A. HOW PLUX GENUINELY BELIEVES BROWSER COOKIES WORK', {
    size: 20.5,
    font: 'serif'
  });
  sk.label(480, 68, '(Clicking “Accept All” does not feed chocolate-chip biscuits to your laptop)', {
    size: 17.5,
    color: PALETTE.washRed
  });

  // Left: Website Bakery Dispensing Actual Biscuits
  sk.group(
    'class="iw-hit" data-quip="Plux: Always click Accept All! A hungry laptop drops Wi-Fi out of spite!"',
    () => {
      sk.card(52, 176, 268, 200, { fill: PALETTE.washGoldBright, radius: 16 });
      sk.badge(186, 176, 'WEBSITE BISCUIT DISPENSER', PALETTE.washCream, {
        size: 12.5,
        font: 'mono'
      });
      // Three hand-drawn chocolate-chip biscuits!
      [116, 186, 256].forEach((bx) => {
        sk.disc(bx, 242, 24, '#d59f59', { shadow: true, width: 2.0 });
        sk.disc(bx - 7, 236, 3.2, '#4a2f18', { width: 0.8 });
        sk.disc(bx + 8, 239, 3.2, '#4a2f18', { width: 0.8 });
        sk.disc(bx - 1, 250, 3.2, '#4a2f18', { width: 0.8 });
      });
      sk.label(186, 304, '“Good boy, computer!', { size: 17, weight: '700' });
      sk.label(186, 328, 'Have 420 free snacks!”', {
        size: 17,
        weight: '700',
        color: PALETTE.washRed
      });
      sk.label(186, 356, '(Zero calories, extra crumbs)', {
        size: 14.5,
        color: PALETTE.inkSoft
      });
    }
  );

  // Flying crumbs arrow
  sk.arrow([[328, 276], [448, 306], [568, 276]], {
    color: '#8b5e2b',
    dashed: true,
    width: 2.3
  });
  sk.label(450, 324, '“CHEERFUL SNACK CHUTE”', { size: 14, font: 'mono', weight: '700' });

  // Right: Obedient Well-Fed Computer
  sk.group(
    'class="iw-hit" data-quip="Cooper: I vacuumed half a packet of shortbread biscuits out of a receptionist’s keyboard once. Looked exactly like Plux’s desk."',
    () => {
      sk.card(582, 180, 324, 194, { fill: '#e7efd9', radius: 14 });
      sk.badge(744, 180, 'OBEDIENT WELL-FED PC', PALETTE.washSage, {
        size: 13,
        font: 'mono'
      });
      sk.label(744, 234, 'Mood: Cheerful & Compliant', {
        size: 17.5,
        weight: '700',
        color: '#264a34'
      });
      sk.label(744, 266, '• Tail wagging at 60 Hz', { size: 16.5 });
      sk.label(744, 294, '• Only crashes on Mondays', { size: 16.5 });
      sk.label(744, 336, '“Thanks for clicking Accept All!”', {
        size: 16,
        color: PALETTE.inkSoft
      });
    }
  );

  // Tilted Red Stamp: 100% BULLSH*T
  sk.group('class="iw-hit" data-goto="first_party_ticket"', () => {
    sk.group('transform="rotate(-8 454 144)"', () => {
      sk.card(347, 112, 214, 64, {
        fill: '#fde6e1',
        stroke: PALETTE.washRed,
        width: 3.2,
        radius: 10
      });
      sk.label(454, 143, '100% BULLSH*T', {
        size: 23,
        font: 'mono',
        weight: '700',
        color: PALETTE.washRed
      });
      sk.label(454, 165, '(Click for actual reality →)', {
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
    'Plux: Clearing your browser cookies is animal cruelty—how would YOU feel if someone emptied your pantry?!'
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
   SCENE 1: FIRST-PARTY COOKIES (HARMLESS COAT-CHECK TICKETS)
   -------------------------------------------------------------------------- */
function drawFirstPartyTicket(sk) {
  sk.label(480, 42, 'STEP 1: ESSENTIAL COOKIES ARE JUST DIGITAL COAT-CHECK TICKETS', {
    size: 20,
    font: 'serif'
  });
  sk.label(
    480,
    68,
    'Without a tiny ticket number, websites forget who you are every time you click to the next page.',
    { size: 17, color: PALETTE.inkSoft }
  );

  // Box 1: Add Boots to Cart
  sk.card(48, 130, 240, 220, { fill: '#e7efd9', radius: 14 });
  sk.badge(168, 130, '1. HARDWARE WEBSITE', PALETTE.washSage, {
    size: 13,
    font: 'mono'
  });
  sk.label(168, 184, 'You put steel-cap boots', { size: 16.5 });
  sk.label(168, 208, 'into your shopping cart.', { size: 16.5, weight: '700' });
  sk.inkStroke([[72, 234], [264, 234]], { width: 1.1, color: PALETTE.inkSoft });
  sk.label(168, 270, 'Site hands your browser', { size: 15.5 });
  sk.label(168, 296, 'Coat-Check Ticket #A94 ✓', {
    size: 16,
    weight: '700',
    color: '#264a34'
  });

  sk.arrow([[294, 240], [354, 240]], { color: PALETTE.greenOk, width: 2.5 });

  // Box 2: Tiny Text Tag Saved Locally
  sk.group(
    'class="iw-hit" data-quip="A cookie cannot scan your hard drive or turn on your webcam—it is literally just one line of plain text!"',
    () => {
      sk.card(360, 130, 240, 220, { fill: PALETTE.washCream, radius: 14, width: 2.5 });
      sk.badge(480, 130, '2. SAVED IN BROWSER', PALETTE.washGold, {
        size: 13,
        font: 'mono'
      });
      sk.card(380, 178, 200, 68, { fill: '#f4efe2', radius: 8, shadow: false });
      sk.label(480, 204, 'cart_ticket = A94', {
        size: 15.5,
        font: 'mono',
        weight: '700'
      });
      sk.label(480, 228, 'site: boots.com.au', {
        size: 13.5,
        font: 'mono',
        color: PALETTE.inkSoft
      });
      sk.label(480, 282, 'Tiny 40-byte text sticker.', { size: 15.5 });
      sk.label(480, 308, 'Cannot run code or viruses ✓', {
        size: 15.5,
        weight: '700',
        color: '#264a34'
      });
    }
  );

  sk.arrow([[606, 240], [666, 240]], { color: PALETTE.greenOk, width: 2.5 });

  // Box 3: Checkout Remembers You
  sk.card(672, 130, 240, 220, { fill: '#e7efd9', radius: 14 });
  sk.badge(792, 130, '3. CHECKOUT PAGE', PALETTE.washSage, {
    size: 13,
    font: 'mono'
  });
  sk.label(792, 184, 'Browser flashes #A94', { size: 16.5, weight: '700' });
  sk.label(792, 208, 'back to boots.com.au.', { size: 16.5 });
  sk.inkStroke([[696, 234], [888, 234]], { width: 1.1, color: PALETTE.inkSoft });
  sk.label(792, 270, '• Cart still holds boots ✓', { size: 16 });
  sk.label(792, 296, '• Stays logged in ✓', {
    size: 16,
    weight: '700',
    color: '#264a34'
  });

  DOODLES.characterPin(
    sk,
    480,
    404,
    'cooper',
    'Cooper: These are called “Strictly Necessary” cookies. Zero problem with these—just keep real biscuits out of my comms room.'
  );

  // Bottom Banner
  sk.card(56, 476, 848, 54, { fill: '#e6f0e6', radius: 14, shadow: false });
  sk.label(
    480,
    509,
    'FIRST-PARTY COOKIES: Created by the site you actually asked to visit so basic logins & carts work.',
    { size: 16, weight: '700', color: '#264a34' }
  );
}

/* --------------------------------------------------------------------------
   SCENE 2: THIRD-PARTY TRACKING COOKIES (STALKED ACROSS THE WEB)
   -------------------------------------------------------------------------- */
function drawThirdPartyStalker(sk) {
  sk.label(480, 42, 'STEP 2: TRACKING COOKIES — WHY ONE PAIR OF BOOTS STALKS YOU', {
    size: 20,
    font: 'serif'
  });
  sk.label(
    480,
    68,
    'When you click “Accept All”, hidden ad brokers stick a shared ID barcode on you across thousands of sites.',
    { size: 16.5, color: PALETTE.inkSoft }
  );

  // Site A
  sk.card(48, 128, 240, 222, { fill: '#e6eff6', radius: 14 });
  sk.badge(168, 128, 'MONDAY · BOOT SHOP', '#c7d9e8', { size: 13, font: 'mono' });
  sk.label(168, 180, 'You glance at work boots', { size: 16 });
  sk.label(168, 204, 'for eleven seconds.', { size: 16, weight: '700' });
  sk.inkStroke([[72, 230], [264, 230]], { width: 1.1, color: PALETTE.inkSoft });
  sk.label(168, 266, 'Hidden AdBroker script', { size: 15.5 });
  sk.label(168, 290, 'tags your browser:', { size: 15.5 });
  sk.label(168, 318, 'tracker_id = #USER_77X', {
    size: 14,
    font: 'mono',
    weight: '700',
    color: PALETTE.washRed
  });

  sk.arrow([[294, 238], [354, 238]], { color: PALETTE.washRed, dashed: true, width: 2.4 });

  // Site B
  sk.card(360, 128, 240, 222, { fill: PALETTE.washGoldBright, radius: 14 });
  sk.badge(480, 128, 'WEDNESDAY · WEATHER', PALETTE.washCream, {
    size: 13,
    font: 'mono'
  });
  sk.label(480, 180, 'Totally unrelated radar', { size: 16 });
  sk.label(480, 204, 'site uses same AdBroker!', { size: 16, weight: '700' });
  sk.inkStroke([[384, 230], [576, 230]], { width: 1.1, color: PALETTE.inkSoft });
  sk.label(480, 266, 'Reads #USER_77X →', {
    size: 15.5,
    font: 'mono',
    weight: '700',
    color: PALETTE.washRed
  });
  sk.label(480, 296, '“Aha! Blast him with', { size: 16 });
  sk.label(480, 320, 'four boot adverts!”', { size: 16, weight: '700' });

  sk.arrow([[606, 238], [666, 238]], { color: PALETTE.washRed, dashed: true, width: 2.4 });

  // Site C
  sk.group(
    'class="iw-hit" data-quip="Data brokers combine tracking tags across health sites, debt calculators, and news outlets to sell detailed profiles of real people."',
    () => {
      sk.card(672, 128, 240, 222, {
        fill: '#fde8e4',
        stroke: PALETTE.washRed,
        radius: 14
      });
      sk.badge(792, 128, 'FRIDAY · 900 OTHER SITES', '#f7b7ad', {
        size: 12,
        font: 'mono',
        color: PALETTE.washRed
      });
      sk.label(792, 182, 'AdBroker links every visit', { size: 16, weight: '700' });
      sk.label(792, 208, 'under #USER_77X:', {
        size: 15.5,
        font: 'mono',
        color: PALETTE.washRed
      });
      sk.inkStroke([[696, 232], [888, 232]], { width: 1.1, color: PALETTE.washRed });
      sk.label(792, 266, '• Postcode & income guess', { size: 15 });
      sk.label(792, 290, '• Medical & debt searches', { size: 15 });
      sk.label(792, 316, 'Sold at ad auction ✗', {
        size: 16,
        weight: '700',
        color: PALETTE.washRed
      });
    }
  );

  DOODLES.characterPin(
    sk,
    480,
    404,
    'cooper',
    'Cooper: I ALREADY BOUGHT THE BOOTS THREE MONTHS AGO! STOP SHOWING ME THE SAME DAMN BOOTS!'
  );

  // Bottom Banner
  sk.card(56, 476, 848, 54, { fill: PALETTE.washGoldBright, radius: 14, shadow: false });
  sk.label(
    480,
    509,
    'THIRD-PARTY COOKIES: Placed by ad companies you NEVER asked to talk to, just to follow you site-to-site.',
    { size: 16, weight: '700' }
  );
}

/* --------------------------------------------------------------------------
   SCENE 3: SECURITY DANGER — STOLEN VIP SESSION COOKIES BYPASSING 2FA
   -------------------------------------------------------------------------- */
function drawSessionHijack(sk) {
  sk.label(480, 42, 'STEP 3: HOW HACKERS STEAL “SESSION COOKIES” TO SKIP 2FA', {
    size: 20,
    font: 'serif'
  });
  sk.label(
    480,
    68,
    'A login cookie works like a festival VIP wristband — if someone steals the wristband, bouncers wave them in.',
    { size: 16.5, color: PALETTE.inkSoft }
  );

  // Box 1: Legitimate Login Mints VIP Cookie
  sk.card(48, 130, 244, 224, { fill: '#e7efd9', radius: 14 });
  sk.badge(170, 130, '1. YOU PASS 2FA', PALETTE.washSage, { size: 13, font: 'mono' });
  sk.label(170, 184, 'You sign into Gmail or', { size: 16 });
  sk.label(170, 208, 'YouTube + enter 2FA.', { size: 16, weight: '700' });
  sk.inkStroke([[72, 232], [268, 232]], { width: 1.1, color: PALETTE.inkSoft });
  sk.label(170, 266, 'Site gives your browser a', { size: 15.5 });
  sk.label(170, 290, 'VIP Session Cookie:', {
    size: 16,
    weight: '700',
    color: '#264a34'
  });
  sk.label(170, 318, '“Already Verified for 30d”', {
    size: 14.5,
    font: 'mono'
  });

  sk.arrow([[298, 242], [356, 242]], { color: PALETTE.washRed, width: 2.5 });

  // Box 2: Info-Stealer Copies Cookie Jar
  sk.group(
    'class="iw-hit" data-quip="This is how big YouTube channels get hijacked! An attacker sends a fake ‘Sponsorship Game.exe’ that zips up Chrome’s cookie database."',
    () => {
      sk.card(362, 130, 244, 224, {
        fill: '#fde6e1',
        stroke: PALETTE.washRed,
        radius: 14
      });
      sk.badge(484, 130, '2. COOKIE-JAR THEFT', '#f7b7ad', {
        size: 13,
        font: 'mono',
        color: PALETTE.washRed
      });
      sk.label(484, 184, 'Dodgy browser extension,', { size: 16, weight: '700' });
      sk.label(484, 208, 'pirated software crack, or', { size: 16 });
      sk.label(484, 232, 'unlogged public PC:', { size: 16 });
      sk.inkStroke([[386, 256], [582, 256]], { width: 1.1, color: PALETTE.washRed });
      sk.label(484, 290, 'Copies your active', { size: 16 });
      sk.label(484, 316, 'VIP Session Cookie ✗', {
        size: 16.5,
        weight: '700',
        color: PALETTE.washRed
      });
    }
  );

  sk.arrow([[612, 242], [668, 242]], { color: PALETTE.washRed, width: 2.5 });

  // Box 3: Attacker Walks Straight Past 2FA
  sk.card(674, 130, 238, 224, {
    fill: '#fde8e4',
    stroke: PALETTE.washRed,
    radius: 14
  });
  sk.badge(793, 130, '3. 2FA BYPASSED!', '#f7b7ad', {
    size: 13,
    font: 'mono',
    color: PALETTE.washRed
  });
  sk.label(793, 184, 'Hacker imports your VIP', { size: 16 });
  sk.label(793, 210, 'Cookie into their browser.', { size: 16, weight: '700' });
  sk.inkStroke([[698, 236], [888, 236]], { width: 1.1, color: PALETTE.washRed });
  sk.label(793, 272, 'Server thinks their PC is', { size: 15.5 });
  sk.label(793, 296, 'YOUR already-logged-in tab', { size: 15.5 });
  sk.label(793, 322, '— zero 2FA prompt asked ✗', {
    size: 15.5,
    weight: '700',
    color: PALETTE.washRed
  });

  DOODLES.characterPin(
    sk,
    484,
    404,
    'charles',
    'Charles: Clicking “Sign Out” destroys that session token on the server. Simply closing the browser tab leaves the wristband live.'
  );

  // Bottom Banner
  sk.card(56, 478, 848, 52, { fill: '#fde8e4', radius: 14, shadow: false });
  sk.label(
    480,
    510,
    'DEFENCE: Never run “cracked” free software, prune browser extensions, and always click Sign Out on shared PCs.',
    { size: 15.5, weight: '700', color: PALETTE.washRed }
  );
}

/* --------------------------------------------------------------------------
   SCENE 4: WINNING THE COOKIE-BANNER WAR
   -------------------------------------------------------------------------- */
function drawBannerSurvival(sk) {
  sk.label(480, 42, 'STEP 4: THREE MOVES TO TAME COOKIES & POP-UP BANNERS', {
    size: 20.5,
    font: 'serif'
  });
  sk.label(
    480,
    68,
    'Keep the handy shopping-cart tickets — starve the 900 creepy ad brokers.',
    { size: 17.5, color: PALETTE.inkSoft }
  );

  // Move 1
  sk.card(48, 132, 246, 240, { fill: '#e7efd9', radius: 14 });
  sk.badge(171, 132, '1. BEAT DARK PATTERNS', PALETTE.washSage, {
    size: 12.5,
    font: 'mono'
  });
  sk.label(171, 188, 'Sites colour “Accept All”', { size: 16 });
  sk.label(171, 212, 'bright green to trick you.', { size: 16, weight: '700' });
  sk.inkStroke([[72, 238], [270, 238]], { width: 1.1, color: PALETTE.inkSoft });
  sk.label(171, 274, 'Take one extra second to', { size: 16 });
  sk.label(171, 298, 'click “Reject All” or', {
    size: 16,
    weight: '700',
    color: '#264a34'
  });
  sk.label(171, 322, '“Necessary Only” ✓', {
    size: 16,
    weight: '700',
    color: '#264a34'
  });

  // Move 2
  sk.card(364, 132, 246, 240, { fill: '#e6eff6', radius: 14 });
  sk.badge(487, 132, '2. BROWSER SHIELD', '#c7d9e8', { size: 13, font: 'mono' });
  sk.label(487, 188, 'Turn on built-in cross-site', { size: 16 });
  sk.label(487, 212, 'tracker blocking:', { size: 16, weight: '700' });
  sk.inkStroke([[388, 238], [586, 238]], { width: 1.1, color: PALETTE.inkSoft });
  sk.label(487, 274, '• Safari / Firefox / Brave', {
    size: 16,
    weight: '700',
    color: '#264a34'
  });
  sk.label(487, 298, '  block 3rd-party cookies', { size: 15.5 });
  sk.label(487, 322, '  out of the box ✓', { size: 15.5 });

  // Move 3
  sk.card(680, 132, 232, 240, { fill: '#e7efd9', radius: 14 });
  sk.badge(796, 132, '3. PRIVATE / SIGN OUT', PALETTE.washSage, {
    size: 12.5,
    font: 'mono'
  });
  sk.label(796, 188, 'Borrowing a hotel, library,', { size: 15.5 });
  sk.label(796, 212, 'or workroom computer?', { size: 15.5, weight: '700' });
  sk.inkStroke([[702, 238], [890, 238]], { width: 1.1, color: PALETTE.inkSoft });
  sk.label(796, 274, 'Use an Incognito/Private', { size: 15.5 });
  sk.label(796, 298, 'window — it shreds every', { size: 15.5 });
  sk.label(796, 322, 'cookie when closed ✓', {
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
    'Todd: I asked ChatGPT how to clear my cookies and it gave me a 900-word recipe for gluten-free oatmeal raisin!'
  );
  sk.card(154, 438, 770, 76, { fill: '#fffdf7', radius: 14 });
  sk.label(
    539,
    470,
    'Note: Incognito / Private Mode clears cookies when you close the window — it does NOT hide you from your ISP!',
    { size: 15.5, weight: '700', color: PALETTE.washRed }
  );
  sk.label(
    539,
    496,
    'Suspect someone hijacked an account session? Click “Sign out of all devices” inside your Account Security page.',
    { size: 15.5, color: PALETTE.inkSoft }
  );
}

export function initCookiesPage() {
  return mountInteractiveDiagram({
    svgEl: document.getElementById('cookies-svg'),
    statusEl: document.getElementById('diagram-status'),
    controlsEl: document.getElementById('diagram-controls'),
    modeTabsEl: document.getElementById('diagram-tabs'),
    logicModalEl: document.getElementById('logic-modal'),
    states: COOKIES_STATES,
    initialState: 'plux_myth',
    sequence: [
      'plux_myth',
      'first_party_ticket',
      'third_party_stalker',
      'session_hijack',
      'banner_survival'
    ],
    renderState: renderCookiesDiagram,
    rules: COOKIES_RULES,
    mermaidText: COOKIES_MMD
  });
}
