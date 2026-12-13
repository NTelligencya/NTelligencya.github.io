/**
 * Chapter 3 Interactive Ink & Wash Diagram: BROWSER EXTENSION
 * Comparing Plux's stupid "nail timber planks onto a widescreen monitor" fantasy
 * against how browser extensions actually plug in, demand terrifying permissions,
 * peek over HTTPS encryption inside the tab, and silently turn evil when sold.
 */

import {
  PALETTE,
  createSketchCanvas,
  DOODLES,
  mountInteractiveDiagram
} from '../engine/ink-wash.js';

export const BROWSER_EXTENSION_MMD = `stateDiagram-v2
  [*] --> inside_browser
  plux_myth: Plux's Delusion (Timber Planks Nailed to Monitor)
  inside_browser: 1. Mini Add-On Living Inside Your Browser Toolbar
  scary_popup: 2. "Read & Change ALL Data on ALL Websites" Permission
  over_shoulder: 3. Reads Decrypted Pages AFTER HTTPS Padlock
  abandoned_sold: 4. Honest Free Extension Sold -> Silent Spyware Update

  plux_myth --> inside_browser: Reality check
  inside_browser --> scary_popup: Click "+ Add to Browser"
  scary_popup --> over_shoulder: User blindly clicks "Allow"
  over_shoulder --> abandoned_sold: How good extensions turn bad
  abandoned_sold --> inside_browser: Audit & prune extensions`;

export const BROWSER_EXTENSION_RULES = [
  {
    title: 'Rule 1: Extensions live INSIDE the browser—after HTTPS decryption',
    plain:
      'The padlock in your address bar only encrypts data travelling along the cable. Once your browser decrypts your bank balance onto the screen, any extension allowed on "all sites" can read the page DOM directly.',
    proof:
      'A malicious PDF or coupon extension with "Read and change all your data on all websites" can scrape typed passwords and session cookies off encrypted pages.'
  },
  {
    title: 'Rule 2: Permission scope controls blast radius ("On Click" vs "On All Sites")',
    plain:
      'Most utility extensions only need access to the single tab you actively click them on—not permanent background surveillance over your email and banking tabs.',
    proof:
      'Switching an extension’s site access from "On all sites" to "When you click the extension" blinds it on every tab where you didn’t summon it.'
  },
  {
    title: 'Rule 3: Extensions auto-update silently when ownership changes hands',
    plain:
      'Criminal groups routinely pay cash to exhausted solo developers for abandoned extensions with 50,000+ users, then push a silent malicious update overnight.',
    proof:
      'Uninstalling unused extensions removes the auto-update backdoor completely (merely unpinning the toolbar icon leaves it running).'
  }
];

export const BROWSER_EXTENSION_STATES = {
  plux_myth: {
    tag: 'Plux’s Delusion',
    caption:
      '<strong>What Plux thinks happens:</strong> If you buy an ultrawide monitor, you bolt treated-pine wing planks onto the sides of your browser so Google reaches all the way to the bezel. <em>(Click anything in the drawing!)</em>',
    actions: [
      { label: 'Show how it actually works →', to: 'inside_browser' }
    ]
  },
  inside_browser: {
    tag: 'Step 1 of 4 · What It Is',
    caption:
      '<strong>No carpentry required:</strong> A Browser Extension is a small software add-on that plugs straight into Chrome, Edge, Firefox, or Safari—living up in that top-right puzzle-piece toolbar.',
    actions: [
      { label: 'Next: The permission trap →', to: 'scary_popup' },
      { label: 'See Plux’s timber version', to: 'plux_myth' }
    ]
  },
  scary_popup: {
    tag: 'Step 2 of 4 · The Permission Trap',
    caption:
      '<strong>The pop-up nobody reads:</strong> To highlight coupons or convert files on a page, free extensions routinely ask permission to <em>“Read and change ALL your data on ALL websites.”</em> Most people click Allow in half a second.',
    actions: [
      { label: '🚨 Click “Allow” and see what it sees →', to: 'over_shoulder', variant: 'danger' },
      { label: 'Next: When good extensions turn evil →', to: 'abandoned_sold' }
    ]
  },
  over_shoulder: {
    tag: 'Step 3 of 4 · Inside the Padlock',
    caption:
      '<strong>Why the HTTPS padlock cannot save you here:</strong> Encryption protects your data on the wire. Inside your browser tab, the page is already unlocked—so a dodgy extension reads right over your shoulder.',
    actions: [
      { label: 'Next: How honest extensions go bad →', to: 'abandoned_sold' },
      { label: 'Back to Permission pop-up', to: 'scary_popup' }
    ]
  },
  abandoned_sold: {
    tag: 'Step 4 of 4 · Silent Takeover',
    caption:
      '<strong>The bait-and-switch:</strong> Extensions update silently in the background. Scammers buy popular free extensions off tired hobbyists, push one quiet 3 a.m. update, and harvest thousands of browsers overnight.',
    actions: [
      { label: '↺ Replay from Step 1', to: 'inside_browser' },
      { label: 'See Plux’s timber version again', to: 'plux_myth' }
    ]
  }
};

export function renderBrowserExtensionDiagram(stateId) {
  const sk = createSketchCanvas(2028);

  // Corner registration ticks
  sk.inkStroke([[18, 34], [18, 18], [34, 18]], { width: 1.5, color: PALETTE.inkSoft, overshoot: 0 });
  sk.inkStroke([[926, 18], [942, 18], [942, 34]], { width: 1.5, color: PALETTE.inkSoft, overshoot: 0 });
  sk.inkStroke([[18, 526], [18, 542], [34, 542]], { width: 1.5, color: PALETTE.inkSoft, overshoot: 0 });
  sk.inkStroke([[926, 542], [942, 542], [942, 526]], { width: 1.5, color: PALETTE.inkSoft, overshoot: 0 });

  if (stateId === 'plux_myth') {
    drawPluxMonitorMyth(sk);
  } else if (stateId === 'inside_browser') {
    drawInsideBrowser(sk);
  } else if (stateId === 'scary_popup') {
    drawScaryPopup(sk);
  } else if (stateId === 'over_shoulder') {
    drawOverShoulder(sk);
  } else if (stateId === 'abandoned_sold') {
    drawAbandonedSold(sk);
  }

  return sk.build();
}

/* --------------------------------------------------------------------------
   SCENE 0: PLUX'S ULTRAWIDE TIMBER MONITOR EXTENSION DELUSION
   -------------------------------------------------------------------------- */
function drawPluxMonitorMyth(sk) {
  sk.label(480, 42, 'FIG 3A. HOW PLUX GENUINELY BELIEVES A BROWSER EXTENSION WORKS', {
    size: 20.5,
    font: 'serif'
  });
  sk.label(480, 68, '(Do not nail treated-pine offcuts onto a curved 34-inch computer monitor)', {
    size: 17.5,
    color: PALETTE.washRed
  });

  // Giant Ultrawide Monitor Frame on left/centre
  sk.group(
    'class="iw-hit" data-quip="Plux: Without side extensions, your internet bunches up in the middle like cheap curtains!"',
    () => {
      // Monitor outer bezel
      sk.card(52, 168, 540, 174, { fill: '#3f464d', radius: 12 });
      // Monitor stand & base
      sk.card(296, 342, 52, 34, { fill: '#8e969e', radius: 4, shadow: false });
      sk.card(236, 372, 172, 16, { fill: '#b2bac2', radius: 8, shadow: true });

      // Squished centre Google window
      sk.card(218, 182, 208, 146, { fill: '#fffdf7', radius: 6, shadow: false });
      sk.label(322, 232, 'TINY SQUISHED', { size: 17, weight: '700' });
      sk.label(322, 256, 'BROWSER', { size: 19, font: 'mono', weight: '700', color: PALETTE.washTeal });
      sk.label(322, 286, '“Too narrow for 34 inches!”', { size: 14.5, color: PALETTE.inkSoft });

      // Left Nailed-On Timber Plank ("EXTENSION L")
      sk.card(64, 182, 148, 146, { fill: '#cfa56e', radius: 4, shadow: false });
      sk.hatchRect(66, 184, 144, 142, { step: 11, opacity: 0.25 });
      sk.disc(80, 198, 4.5, '#444');
      sk.disc(196, 198, 4.5, '#444');
      sk.disc(80, 312, 4.5, '#444');
      sk.disc(196, 312, 4.5, '#444');
      sk.label(138, 248, 'LEFT TIMBER', { size: 15, font: 'mono', weight: '700' });
      sk.label(138, 270, 'EXTENSION', { size: 15, font: 'mono', weight: '700' });

      // Right Nailed-On Timber Plank ("EXTENSION R")
      sk.card(432, 182, 148, 146, { fill: '#cfa56e', radius: 4, shadow: false });
      sk.hatchRect(434, 184, 144, 142, { step: 11, opacity: 0.25 });
      sk.disc(448, 198, 4.5, '#444');
      sk.disc(564, 198, 4.5, '#444');
      sk.disc(448, 312, 4.5, '#444');
      sk.disc(564, 312, 4.5, '#444');
      sk.label(506, 248, 'RIGHT TIMBER', { size: 15, font: 'mono', weight: '700' });
      sk.label(506, 270, 'EXTENSION', { size: 15, font: 'mono', weight: '700' });

      // Cracked glass ticks
      sk.label(198, 156, 'BANG! CRACK!', {
        size: 16,
        weight: '700',
        color: PALETTE.washRed,
        rotate: -8
      });
    }
  );

  // Right: Hardware Store Shopping Crate
  sk.group(
    'class="iw-hit" data-quip="Cooper: Do not drag me into this. I hang commercial displays on steel VESA arms—Plux used decking screws on an OLED screen."',
    () => {
      sk.card(632, 192, 276, 194, { fill: '#efe2c6', radius: 14 });
      sk.badge(770, 192, 'PLUX’S HARDWARE TROLLEY', PALETTE.washGold, { size: 13, font: 'mono' });
      sk.label(656, 242, '• 2x Pine Screen Stretchers', { size: 16.5, anchor: 'start' });
      sk.label(656, 272, '• 1x Roll Silver Duct Tape', { size: 16.5, anchor: 'start' });
      sk.label(656, 302, '• 8x Galvanised Clout Nails', { size: 16.5, anchor: 'start' });
      sk.inkStroke([[654, 322], [886, 322]], { width: 1.1, color: PALETTE.inkSoft });
      sk.label(770, 354, '“Adds 400 extra pixels!”', {
        size: 17,
        weight: '700',
        color: PALETTE.washRed
      });
    }
  );

  // Tilted Red Stamp: 100% BULLSH*T (positioned cleanly above Hardware Trolley)
  sk.group('class="iw-hit" data-goto="inside_browser"', () => {
    sk.group('transform="rotate(-6 770 122)"', () => {
      sk.card(663, 90, 214, 62, {
        fill: '#fde6e1',
        stroke: PALETTE.washRed,
        width: 3.2,
        radius: 10
      });
      sk.label(770, 120, '100% BULLSH*T', {
        size: 23,
        font: 'mono',
        weight: '700',
        color: PALETTE.washRed
      });
      sk.label(770, 142, '(Click for actual reality →)', {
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
    'Plux: If you want Dark Mode, you just paint the monitor extensions with blackboard paint!'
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
   SCENE 1: WHAT A BROWSER EXTENSION ACTUALLY IS
   -------------------------------------------------------------------------- */
function drawInsideBrowser(sk) {
  sk.label(480, 42, 'STEP 1: IT’S A MINI TOOL PLUGGED STRAIGHT INTO YOUR BROWSER', {
    size: 20.5,
    font: 'serif'
  });
  sk.label(
    480,
    68,
    'Good ones block toxic ads or autofill your Password Vault. Bad ones spy on every tab you open.',
    { size: 17.5, color: PALETTE.inkSoft }
  );

  // Left: Charles thought cloud
  DOODLES.characterPin(
    sk,
    92,
    254,
    'charles',
    'Charles: Two audited extensions maximum: uBlock Origin and my hardware-backed Password Vault. Anything else is attack surface.'
  );

  // Centre: Big Clean Illustrated Browser Window
  sk.card(182, 112, 596, 318, { fill: PALETTE.washCream, radius: 14, width: 2.5 });
  // Browser top bar
  sk.card(182, 112, 596, 56, { fill: '#dde5ec', radius: 12, shadow: false });
  sk.disc(206, 140, 6, '#e07a5f');
  sk.disc(224, 140, 6, '#e9c46a');
  sk.disc(242, 140, 6, '#81b29a');

  // URL Bar
  sk.card(264, 124, 326, 32, { fill: '#fffdf7', radius: 8, shadow: false });
  sk.label(427, 146, 'https://territory-hardware.com.au', {
    size: 14.5,
    font: 'mono',
    weight: '700'
  });

  // Highlighted Extension Icons Toolbar Cluster!
  sk.group(
    'class="iw-hit" data-quip="Those tiny icons next to the address bar are Browser Extensions—mini programs running inside every web tab!"',
    () => {
      sk.card(604, 120, 160, 40, {
        fill: PALETTE.washGoldBright,
        stroke: PALETTE.washRed,
        radius: 10,
        width: 2.2,
        shadow: false
      });
      sk.card(614, 127, 40, 26, { fill: '#e7efd9', radius: 6, shadow: false });
      sk.label(634, 145, 'Vault', { size: 13, weight: '700', color: '#264a34' });
      sk.card(662, 127, 44, 26, { fill: '#e6eff6', radius: 6, shadow: false });
      sk.label(684, 145, 'AdBlk', { size: 13, weight: '700' });
      sk.card(714, 127, 40, 26, { fill: '#fde6e1', radius: 6, shadow: false });
      sk.label(734, 145, '???', { size: 14, weight: '700', color: PALETTE.washRed });
    }
  );

  // Callout arrow pointing up to toolbar icons
  sk.arrow([[684, 206], [684, 166]], { color: PALETTE.washRed, width: 2.3 });
  sk.label(684, 226, 'EXTENSION TOOLBAR', {
    size: 14.5,
    font: 'mono',
    weight: '700',
    color: PALETTE.washRed
  });

  // Two mini cards inside browser showing Helpful vs Dodgy
  sk.group(
    'class="iw-hit" data-quip="Legitimate extensions from trusted security teams genuinely make browsing safer."',
    () => {
      sk.card(212, 202, 236, 196, { fill: '#e7efd9', radius: 12, shadow: false });
      sk.badge(330, 202, 'LEGITIMATE ADD-ONS', PALETTE.washSage, { size: 13 });
      sk.label(330, 248, '• Password Manager autofill', { size: 16 });
      sk.label(330, 278, '• Trusted ad & tracker blocker', { size: 16 });
      sk.label(330, 308, '• Screen reader accessibility', { size: 16 });
      sk.label(330, 356, 'Audited & transparent ✓', {
        size: 16,
        weight: '700',
        color: '#264a34'
      });
    }
  );

  sk.group(
    'class="iw-hit" data-quip="Free ‘Coupon Finders’, ‘PDF Converters’, ‘Emoji Cursors’, and ‘AI Sidebars’ are the #1 disguise for browser spyware."',
    () => {
      sk.card(488, 250, 260, 148, {
        fill: '#fde8e4',
        stroke: PALETTE.washRed,
        radius: 12,
        shadow: false
      });
      sk.badge(618, 250, 'DODGY FREEBIES', '#f7b7ad', {
        size: 13,
        color: PALETTE.washRed
      });
      sk.label(618, 294, '“Free Coupon / PDF / Game”', { size: 16.5, weight: '700' });
      sk.label(618, 322, 'Secretly watches every tab,', { size: 16 });
      sk.label(618, 346, 'steals logins & sells browsing!', {
        size: 16,
        weight: '700',
        color: PALETTE.washRed
      });
    }
  );

  // Right: Cooper thought cloud
  DOODLES.characterPin(
    sk,
    868,
    254,
    'cooper',
    'Cooper: Installing random browser add-ons is like handing spare keys to your tool trailer to a stranger in a car park.'
  );

  // Bottom Banner
  sk.card(56, 474, 848, 56, { fill: PALETTE.washGoldBright, radius: 14, shadow: false });
  sk.label(
    480,
    509,
    'THE CATCH: For an add-on to change how web pages look, you often grant it total access to READ them.',
    { size: 16.5, weight: '700' }
  );
}

/* --------------------------------------------------------------------------
   SCENE 2: THE PERMISSION POP-UP NOBODY READS
   -------------------------------------------------------------------------- */
function drawScaryPopup(sk) {
  sk.label(480, 42, 'STEP 2: THE TERRIFYING WARNING BOX EVERYONE BLINDLY CLICKS', {
    size: 20,
    font: 'serif'
  });
  sk.label(
    480,
    68,
    'Read that sentence in the middle again — your browser is literally warning you before handing over the keys.',
    { size: 17, color: PALETTE.inkSoft }
  );

  // Left: Shiny Web Store Bait Listing
  sk.group(
    'class="iw-hit" data-quip="Attackers buy thousands of fake 5-star reviews for $20 so their spyware sits at the top of search results!"',
    () => {
      sk.card(46, 138, 242, 248, { fill: '#e6eff6', radius: 14 });
      sk.badge(167, 138, 'WEB STORE FREEBIE', '#c7d9e8', { size: 13, font: 'mono' });
      sk.label(167, 188, '“Super PDF & Emoji Pro”', { size: 18, weight: '700' });
      sk.label(167, 216, '★★★★★ (4,200 bot reviews)', {
        size: 15,
        color: '#9c6b16',
        weight: '700'
      });
      sk.label(167, 256, '“Converts one PDF for free!”', { size: 16 });
      sk.card(78, 296, 178, 44, { fill: PALETTE.washTeal, radius: 22, shadow: false });
      sk.label(167, 324, '+ Add to Browser', {
        size: 17,
        weight: '700',
        color: '#fffdf7'
      });
    }
  );

  sk.arrow([[294, 258], [350, 258]], { color: PALETTE.ink, width: 2.4 });

  // Centre: The Infamous Browser Permission Dialog
  sk.group(
    'class="iw-hit" data-quip="‘Read and change all your data on all websites’ means banking, webmail, MyGov, company intranets—EVERYTHING."',
    () => {
      sk.card(356, 122, 312, 276, { fill: PALETTE.washCream, radius: 14, width: 2.6 });
      sk.badge(512, 122, 'BROWSER PERMISSION PROMPT', PALETTE.washGold, {
        size: 13,
        font: 'mono'
      });
      sk.label(512, 168, 'Add “Super PDF & Emoji Pro”?', { size: 18.5, weight: '700' });
      sk.label(512, 198, 'It can:', { size: 16.5, color: PALETTE.inkSoft });

      // Red highlighted scary line!
      sk.card(376, 214, 272, 82, {
        fill: '#fde6e1',
        stroke: PALETTE.washRed,
        radius: 10,
        shadow: false
      });
      sk.label(512, 246, '• Read and change ALL your', {
        size: 17.5,
        weight: '700',
        color: PALETTE.washRed
      });
      sk.label(512, 274, 'data on ALL websites', {
        size: 18,
        weight: '700',
        color: PALETTE.washRed
      });

      // Cancel vs Add Extension buttons
      sk.card(390, 326, 102, 42, { fill: '#ece5d3', radius: 10, shadow: false });
      sk.label(441, 353, 'Cancel', { size: 16.5 });

      sk.card(514, 326, 132, 42, {
        fill: PALETTE.washRed,
        radius: 10,
        shadow: false
      });
      sk.label(580, 353, 'Add Extension', {
        size: 16.5,
        weight: '700',
        color: '#fffdf7'
      });
    }
  );

  // Right Top: Plain-English Translation Box
  sk.card(696, 134, 218, 162, { fill: '#fde8e4', radius: 12 });
  sk.badge(805, 134, 'PLAIN ENGLISH', '#f7b7ad', {
    size: 13,
    font: 'mono',
    color: PALETTE.washRed
  });
  sk.label(805, 178, 'You just authorised it to:', { size: 15.5, weight: '700' });
  sk.label(805, 206, '1. Read every password', { size: 15.5 });
  sk.label(805, 232, '2. Copy banking screens', { size: 15.5 });
  sk.label(805, 258, '3. Hijack logged-in tabs', {
    size: 15.5,
    weight: '700',
    color: PALETTE.washRed
  });

  // Right Bottom: Plux Thought Cloud
  DOODLES.characterPin(
    sk,
    805,
    372,
    'plux',
    'Plux: I never read grey boxes! Grey boxes are just legal disclaimers trying to ruin my glittery cursor!'
  );

  // Bottom Banner
  sk.card(56, 474, 848, 56, { fill: PALETTE.washGoldBright, radius: 14, shadow: false });
  sk.label(
    480,
    509,
    'SANITY CHECK: Why does an emoji cursor or PDF converter need access to every website you visit?',
    { size: 16.5, weight: '700' }
  );
}

/* --------------------------------------------------------------------------
   SCENE 3: WHY HTTPS ENCRYPTION CANNOT STOP AN EXTENSION INSIDE YOUR TAB
   -------------------------------------------------------------------------- */
function drawOverShoulder(sk) {
  sk.label(480, 42, 'STEP 3: EVEN HTTPS ENCRYPTION CAN’T HIDE YOUR SCREEN FROM IT', {
    size: 20,
    font: 'serif'
  });
  sk.label(
    480,
    68,
    'Encryption locks the cable between the bank and your computer — NOT an intruder sitting inside your browser.',
    { size: 17, color: PALETTE.inkSoft }
  );

  // Left: Real Bank Server
  sk.card(46, 154, 190, 178, { fill: '#e7efd9', radius: 14 });
  sk.badge(141, 154, 'BANK SERVER', PALETTE.washSage, { size: 13, font: 'mono' });
  sk.label(141, 212, 'Sends your statement', { size: 16.5 });
  sk.label(141, 238, 'safely encrypted', { size: 16.5, weight: '700', color: '#264a34' });
  sk.label(141, 264, 'down the cable ✓', { size: 16.5, weight: '700', color: '#264a34' });

  // Encrypted HTTPS Wire Pipe
  sk.card(242, 218, 186, 48, { fill: '#d6ead8', radius: 10, shadow: false });
  sk.label(335, 247, 'HTTPS LOCKED WIRE', {
    size: 13.5,
    font: 'mono',
    weight: '700',
    color: '#264a34'
  });

  // Cooper Thought Cloud below the clean cable!
  DOODLES.characterPin(
    sk,
    315,
    376,
    'cooper',
    'Cooper: See?! My fibre cable did its job! Nobody tapped the trench—you let the burglar sit inside your screen!'
  );

  // Right: Inside Your Browser Window (Already Decrypted!)
  sk.card(436, 118, 476, 304, { fill: PALETTE.washCream, radius: 16, width: 2.5 });
  sk.badge(674, 118, 'INSIDE YOUR BROWSER (ALREADY UNLOCKED)', PALETTE.washGold, {
    size: 13,
    font: 'mono'
  });

  // Decrypted Bank Tab on left half of browser
  sk.group(
    'class="iw-hit" data-quip="For YOU to read your bank balance on screen, the browser has to decrypt it into plain text inside memory."',
    () => {
      sk.card(458, 160, 206, 232, { fill: '#fffdf7', radius: 10, shadow: false });
      sk.label(561, 192, 'YOUR BANKING TAB', { size: 14.5, font: 'mono', weight: '700' });
      sk.inkStroke([[474, 204], [648, 204]], { width: 1.1, color: PALETTE.inkSoft });
      sk.label(561, 238, 'Savings: $18,450.00', { size: 17, weight: '700' });
      sk.label(561, 268, 'BSB / Acc visible', { size: 16 });
      sk.label(561, 298, 'Session Cookie: LIVE', {
        size: 15.5,
        font: 'mono',
        color: PALETTE.greenOk,
        weight: '700'
      });
      sk.label(561, 348, '(Plain readable text)', { size: 15, color: PALETTE.inkSoft });
    }
  );

  // Spying Extension right next to it inside the same browser!
  sk.arrow([[668, 266], [700, 266]], { color: PALETTE.washRed, width: 2.6 });

  sk.group(
    'class="iw-hit" data-quip="If an extension steals your active Session Cookie, attackers can impersonate your logged-in session without even needing your 2FA code!"',
    () => {
      sk.card(704, 160, 190, 232, {
        fill: '#fde6e1',
        stroke: PALETTE.washRed,
        radius: 10,
        shadow: false
      });
      sk.label(799, 192, 'DODGY EXTENSION', {
        size: 14,
        font: 'mono',
        weight: '700',
        color: PALETTE.washRed
      });
      sk.inkStroke([[720, 204], [878, 204]], { width: 1.1, color: PALETTE.washRed });
      sk.label(799, 240, 'Reads entire tab,', { size: 16, weight: '700' });
      sk.label(799, 266, 'copies login cookie,', { size: 16 });
      sk.label(799, 292, 'beams it quietly to', { size: 16 });
      sk.label(799, 318, 'overseas server ✗', {
        size: 16.5,
        weight: '700',
        color: PALETTE.washRed
      });
      sk.badge(799, 362, 'ZERO ALERTS SHOWN', '#f7b7ad', {
        size: 12,
        font: 'mono',
        color: PALETTE.washRed
      });
    }
  );

  // Bottom Banner
  sk.card(56, 474, 848, 56, { fill: '#fde8e4', radius: 14, shadow: false });
  sk.label(
    480,
    509,
    'Once a malicious extension sits inside your browser, it sees everything on screen right alongside you.',
    { size: 16.5, weight: '700', color: PALETTE.washRed }
  );
}

/* --------------------------------------------------------------------------
   SCENE 4: WHEN GOOD EXTENSIONS TURN EVIL (SILENT AUTO-UPDATE SALE)
   -------------------------------------------------------------------------- */
function drawAbandonedSold(sk) {
  sk.label(480, 42, 'STEP 4: HOW A TOTALLY LEGITIMATE EXTENSION TURNS EVIL', {
    size: 20.5,
    font: 'serif'
  });
  sk.label(
    480,
    68,
    'Extensions auto-update silently. Crime syndicates buy abandoned free tools just to weaponise the next update.',
    { size: 17, color: PALETTE.inkSoft }
  );

  // Stage 1: Year 1 Honest Developer
  sk.group(
    'class="iw-hit" data-quip="Thousands of useful little browser tools start out 100% honest, built by one developer on weekends for $0."',
    () => {
      sk.card(48, 134, 244, 244, { fill: '#e7efd9', radius: 14 });
      sk.badge(170, 134, 'YEAR 1 · HONEST TOOL', PALETTE.washSage, { size: 13, font: 'mono' });
      sk.label(170, 190, 'Solo hobbyist builds a', { size: 16.5 });
      sk.label(170, 214, 'clean screenshot tool.', { size: 16.5, weight: '700' });
      sk.inkStroke([[72, 238], [268, 238]], { width: 1.1, color: PALETTE.inkSoft });
      sk.label(170, 272, '• 80,000 happy users', { size: 16 });
      sk.label(170, 298, '• Makes $0.00 income', { size: 16 });
      sk.label(170, 340, '100% safe at install ✓', {
        size: 16,
        weight: '700',
        color: '#264a34'
      });
    }
  );

  sk.arrow([[298, 256], [360, 256]], { color: PALETTE.ink, width: 2.4 });
  sk.label(329, 236, 'Sold!', { size: 15, weight: '700' });

  // Stage 2: Year 2 Quiet Buyout
  sk.group(
    'class="iw-hit" data-quip="Browsers do NOT pop up a warning saying ‘Hey, your extension was just bought by a shell company in Panama!’"',
    () => {
      sk.card(366, 134, 244, 244, { fill: PALETTE.washGoldBright, radius: 14 });
      sk.badge(488, 134, 'YEAR 2 · QUIET BUYOUT', PALETTE.washCream, {
        size: 13,
        font: 'mono'
      });
      sk.label(488, 190, 'Mystery buyer offers', { size: 16.5 });
      sk.label(488, 216, '$35,000 cash for keys', {
        size: 17.5,
        weight: '700',
        color: PALETTE.washRed
      });
      sk.label(488, 242, 'to the Web Store listing.', { size: 16.5 });
      sk.inkStroke([[390, 266], [586, 266]], { width: 1.1, color: PALETTE.inkSoft });
      sk.label(488, 304, 'Tired dev hands it over.', { size: 16 });
      sk.label(488, 336, 'Zero alert sent to users.', { size: 16, weight: '700' });
    }
  );

  sk.arrow([[616, 256], [674, 256]], { color: PALETTE.washRed, dashed: true, width: 2.4 });
  sk.label(645, 232, '3 AM\nupdate', { size: 14, color: PALETTE.washRed, weight: '700' });

  // Stage 3: Year 3 Silent Spyware Update
  sk.group(
    'class="iw-hit" data-quip="Simply hiding the icon from your toolbar does NOTHING—you must open Manage Extensions and click Remove!"',
    () => {
      sk.card(680, 134, 232, 244, {
        fill: '#fde8e4',
        stroke: PALETTE.washRed,
        radius: 14
      });
      sk.badge(796, 134, 'YEAR 3 · WEAPONISED', '#f7b7ad', {
        size: 13,
        font: 'mono',
        color: PALETTE.washRed
      });
      sk.label(796, 190, 'Version 2.1 auto-installs', { size: 16, weight: '700' });
      sk.label(796, 214, 'while you are asleep.', { size: 16 });
      sk.inkStroke([[700, 238], [892, 238]], { width: 1.1, color: PALETTE.washRed });
      sk.label(796, 272, 'Injects hidden ad-fraud,', { size: 15.5 });
      sk.label(796, 298, 'scrapes corporate logins', { size: 15.5 });
      sk.label(796, 336, 'across all 80,000 PCs ✗', {
        size: 16,
        weight: '700',
        color: PALETTE.washRed
      });
    }
  );

  // Bottom Summary Strip with Todd Thought Cloud
  DOODLES.characterPin(
    sk,
    82,
    470,
    'todd',
    'Todd: I installed nine different ‘ChatGPT Email Writer’ extensions and now my laptop mines crypto whenever I open Outlook!'
  );
  sk.card(154, 438, 770, 76, { fill: '#fffdf7', radius: 14 });
  sk.label(
    539,
    470,
    'Spring-clean your browser today: if you don’t use an extension every week, REMOVE it completely.',
    { size: 16, weight: '700', color: PALETTE.washRed }
  );
  sk.label(
    539,
    496,
    'For anything left, set Site Access to “On click” instead of “On all sites” inside Manage Extensions.',
    { size: 15.5, color: PALETTE.inkSoft }
  );
}

export function initBrowserExtensionPage() {
  return mountInteractiveDiagram({
    svgEl: document.getElementById('ext-svg'),
    statusEl: document.getElementById('diagram-status'),
    controlsEl: document.getElementById('diagram-controls'),
    modeTabsEl: document.getElementById('diagram-tabs'),
    logicModalEl: document.getElementById('logic-modal'),
    states: BROWSER_EXTENSION_STATES,
    initialState: 'plux_myth',
    sequence: [
      'plux_myth',
      'inside_browser',
      'scary_popup',
      'over_shoulder',
      'abandoned_sold'
    ],
    renderState: renderBrowserExtensionDiagram,
    rules: BROWSER_EXTENSION_RULES,
    mermaidText: BROWSER_EXTENSION_MMD
  });
}
