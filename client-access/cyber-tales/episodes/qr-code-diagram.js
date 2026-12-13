/**
 * Chapter 10 Interactive Ink & Wash Diagram: QR CODE
 * Comparing Plux's stupid "mysterious square hedge-maze that entertains bored smartphones" fantasy
 * against how QR squares encode plain URLs, 5-cent fake parking/charger stickers ("Quishing"),
 * QR codes inside phishing emails bypassing corporate link filters, and safe scanning habits.
 */

import {
  PALETTE,
  createSketchCanvas,
  DOODLES,
  mountInteractiveDiagram
} from '../engine/ink-wash.js';

export const QR_CODE_MMD = `stateDiagram-v2
  [*] --> dots_to_text
  plux_myth: Plux's Delusion (Square Maze for Bored Smartphones)
  dots_to_text: 1. 2D Barcode Translating Squares Into a URL
  parking_sticker_scam: 2. Fake Vinyl Sticker Slapped Over Real Sign ("Quishing")
  email_qr_bypass: 3. QR Images in Emails Bypassing Security Filters
  safe_scan_habit: 4. Three Rules Before You Tap the URL Preview

  plux_myth --> dots_to_text: Reality check
  dots_to_text --> parking_sticker_scam: Scan a tampered parking sign
  parking_sticker_scam --> email_qr_bypass: Why emails send QR pictures
  dots_to_text --> email_qr_bypass: See email QR trap
  email_qr_bypass --> safe_scan_habit: Learn the 3-second check
  safe_scan_habit --> dots_to_text: Replay from Step 1`;

export const QR_CODE_RULES = [
  {
    title: 'Rule 1: A QR code is just an ordinary web link (or text) wearing pixel camouflage',
    plain:
      'QR stands for Quick Response. Those black-and-white modules simply spell out characters—most commonly a website URL—so your camera can read it instantly instead of you typing it.',
    proof:
      'Because humans cannot read raw QR dots by eye, you MUST inspect the decoded domain preview pill on your screen before tapping to open it.'
  },
  {
    title: 'Rule 2: Physical signs in public spaces can be overwritten with a 5-cent sticker',
    plain:
      'In "Quishing" (QR phishing), criminals stick fake vinyl QR decals over genuine council parking meters, EV chargers, and cafe table menus—redirecting payers to a cloned credit-card harvester.',
    proof:
      'Checking for a raised sticker edge—or paying directly inside the official parking/charger app—defeats physical sticker swaps.'
  },
  {
    title: 'Rule 3: QR codes inside emails exist specifically to dodge security filters',
    plain:
      'Corporate and webmail filters scan clickable text links for known phishing sites, so attackers embed the malicious link as a QR image—tricking you into scanning it onto your unprotected personal phone.',
    proof:
      'Never scan a QR code from an email claiming you must "re-verify Microsoft 365, payroll, or MyGov"—and never scan a code inside an app’s "Link New Device" menu for anyone else.'
  }
];

export const QR_CODE_STATES = {
  plux_myth: {
    tag: 'Plux’s Delusion',
    caption:
      '<strong>What Plux thinks happens:</strong> Phones get restless sitting in dark pockets all day, so businesses print tiny square crosswords and labyrinths for cameras to solve as mental enrichment. <em>(Click anything in the drawing!)</em>',
    actions: [
      { label: 'Show how it actually works →', to: 'dots_to_text' }
    ]
  },
  dots_to_text: {
    tag: 'Step 1 of 4 · Under the Hood',
    caption:
      '<strong>No minotaur—just a 2D barcode:</strong> Those three corner boxes tell your camera which way is up, and the tiny dots in the middle spell out a web address. The danger? Your eyes can’t read the URL until <em>after</em> you point your camera.',
    actions: [
      { label: '🚨 Scan a tampered parking sign →', to: 'parking_sticker_scam', variant: 'danger' },
      { label: 'Next: Why phishing emails use QR pictures →', to: 'email_qr_bypass' },
      { label: 'See Plux’s phone maze version', to: 'plux_myth' }
    ]
  },
  parking_sticker_scam: {
    tag: 'Step 2 of 4 · Sticker Traps',
    caption:
      '<strong>“Quishing” in the wild:</strong> A five-cent vinyl sticker slapped right over a real parking meter or EV charger sends your phone to a fake payment page that steals your card and bank SMS code.',
    actions: [
      { label: 'Next: QR codes hidden inside emails →', to: 'email_qr_bypass', variant: 'danger' },
      { label: 'Skip to safe scanning habits →', to: 'safe_scan_habit' }
    ]
  },
  email_qr_bypass: {
    tag: 'Step 3 of 4 · Email Dodge',
    caption:
      '<strong>Why scammers email QR images:</strong> Email security scanners block bad text links, so criminals hide the scam link inside a QR picture—luring you off your computer onto your phone.',
    actions: [
      { label: 'Next: Three rules for safe scanning →', to: 'safe_scan_habit' },
      { label: 'Back to Parking Sticker Scam', to: 'parking_sticker_scam' }
    ]
  },
  safe_scan_habit: {
    tag: 'Step 4 of 4 · Safe Scanning',
    caption:
      '<strong>Three habits keep you safe:</strong> Use your phone’s built-in camera (never “Free QR” adware apps), read the URL preview pill before tapping, and never scan an email QR to “verify” an account.',
    actions: [
      { label: '↺ Replay from Step 1', to: 'dots_to_text' },
      { label: 'See Plux’s labyrinth again', to: 'plux_myth' }
    ]
  }
};

/** Helper to draw a crisp hand-inked schematic QR code matrix */
function drawQrSquare(sk, x, y, size, seedStep = 3) {
  sk.card(x, y, size, size, { fill: '#fffdf7', radius: 8, shadow: false, width: 2.0 });
  const pad = 12;
  const inner = size - pad * 2;
  const cell = inner / 9;

  // 3 Finder Corner Squares (top-left, top-right, bottom-left)
  const corners = [
    [x + pad, y + pad],
    [x + pad + cell * 6, y + pad],
    [x + pad, y + pad + cell * 6]
  ];
  corners.forEach(([cx, cy]) => {
    sk.card(cx, cy, cell * 3, cell * 3, {
      fill: '#fffdf7',
      stroke: PALETTE.ink,
      radius: 3,
      shadow: false,
      width: 2.0
    });
    sk.card(cx + cell * 0.75, cy + cell * 0.75, cell * 1.5, cell * 1.5, {
      fill: PALETTE.ink,
      radius: 1.5,
      shadow: false,
      width: 1.2
    });
  });

  // Deterministic dark data modules in the remaining grid cells
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      const inTL = r < 3 && c < 3;
      const inTR = r < 3 && c >= 6;
      const inBL = r >= 6 && c < 3;
      if (inTL || inTR || inBL) continue;
      if ((r * 7 + c * 11 + seedStep) % 3 === 0) {
        sk.card(x + pad + c * cell + 1, y + pad + r * cell + 1, cell - 2, cell - 2, {
          fill: PALETTE.ink,
          radius: 1,
          shadow: false,
          width: 0.8
        });
      }
    }
  }
}

export function renderQrCodeDiagram(stateId) {
  const sk = createSketchCanvas(2035);

  // Corner registration marks
  sk.inkStroke([[18, 34], [18, 18], [34, 18]], { width: 1.5, color: PALETTE.inkSoft, overshoot: 0 });
  sk.inkStroke([[926, 18], [942, 18], [942, 34]], { width: 1.5, color: PALETTE.inkSoft, overshoot: 0 });
  sk.inkStroke([[18, 526], [18, 542], [34, 542]], { width: 1.5, color: PALETTE.inkSoft, overshoot: 0 });
  sk.inkStroke([[926, 542], [942, 542], [942, 526]], { width: 1.5, color: PALETTE.inkSoft, overshoot: 0 });

  if (stateId === 'plux_myth') {
    drawPluxMazeMyth(sk);
  } else if (stateId === 'dots_to_text') {
    drawDotsToText(sk);
  } else if (stateId === 'parking_sticker_scam') {
    drawParkingStickerScam(sk);
  } else if (stateId === 'email_qr_bypass') {
    drawEmailQrBypass(sk);
  } else if (stateId === 'safe_scan_habit') {
    drawSafeScanHabit(sk);
  }

  return sk.build();
}

/* --------------------------------------------------------------------------
   SCENE 0: PLUX'S MYSTERIOUS PHONE HEDGE-MAZE DELUSION
   -------------------------------------------------------------------------- */
function drawPluxMazeMyth(sk) {
  sk.label(480, 42, 'FIG 10A. HOW PLUX GENUINELY BELIEVES A QR CODE WORKS', {
    size: 20.5,
    font: 'serif'
  });
  sk.label(480, 68, '(Your smartphone does not stare at square mazes for recreational enrichment)', {
    size: 17.5,
    color: PALETTE.washRed
  });

  // Left: Mysterious Square Labyrinth with Cheese & Minotaur
  sk.group(
    'class="iw-hit" data-quip="Plux: Those three big corner squares are bedrooms where the tiny maze-minotaur naps!"',
    () => {
      sk.card(52, 162, 268, 218, { fill: '#efe2c6', radius: 16 });
      sk.badge(186, 162, 'MYSTERIOUS PHONE PUZZLE', PALETTE.washGold, {
        size: 12.5,
        font: 'mono'
      });
      drawQrSquare(sk, 122, 188, 128, 2);
      // Little red dotted "Start -> Finish" maze trail
      sk.inkStroke([[110, 252], [186, 252], [186, 290], [260, 290]], {
        width: 2.5,
        color: PALETTE.washRed
      });
      sk.label(186, 342, '“START → FIND THE CHEESE!”', {
        size: 15,
        font: 'mono',
        weight: '700',
        color: PALETTE.washRed
      });
      sk.label(186, 364, '(Keeps iPhones from getting bored)', {
        size: 14.5,
        color: PALETTE.inkSoft
      });
    }
  );

  // Camera Gaze Ray
  sk.arrow([[568, 268], [332, 268]], {
    color: PALETTE.washTeal,
    dashed: true,
    width: 2.4
  });
  sk.label(450, 248, '“HYPNOTISED PHONE STARE”', {
    size: 13.5,
    font: 'mono',
    weight: '700'
  });

  // Right: Purring Smartphone Hobbyist
  sk.group(
    'class="iw-hit" data-quip="Todd: I asked ChatGPT if my phone enjoys looking at QR codes and it wrote a 12-stanza poem from the perspective of a lonely camera lens!"',
    () => {
      sk.card(580, 178, 326, 198, { fill: '#e6eff6', radius: 14 });
      sk.badge(743, 178, 'HAPPY ENRICHED SMARTPHONE', '#c7d9e8', {
        size: 12.5,
        font: 'mono'
      });
      sk.label(743, 232, '“Ooh, look at the sharp', { size: 17, weight: '700' });
      sk.label(743, 256, '90-degree corners on that one!”', { size: 17, weight: '700' });
      sk.inkStroke([[608, 280], [878, 280]], { width: 1.1, color: PALETTE.inkSoft });
      sk.label(743, 314, '• Battery purring softly', { size: 16 });
      sk.label(743, 340, '• Zero human reason needed', {
        size: 16,
        color: PALETTE.washRed,
        weight: '700'
      });
    }
  );

  // Tilted Red Stamp: 100% BULLSH*T
  sk.group('class="iw-hit" data-goto="dots_to_text"', () => {
    sk.group('transform="rotate(-8 450 140)"', () => {
      sk.card(343, 108, 214, 64, {
        fill: '#fde6e1',
        stroke: PALETTE.washRed,
        width: 3.2,
        radius: 10
      });
      sk.label(450, 139, '100% BULLSH*T', {
        size: 23,
        font: 'mono',
        weight: '700',
        color: PALETTE.washRed
      });
      sk.label(450, 161, '(Click for actual reality →)', {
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
    'Plux: Show your phone a checkerboard tablecloth once a week so its camera stays limber!'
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
   SCENE 1: WHAT THOSE SQUARES ACTUALLY SPELL (2D BARCODE -> URL)
   -------------------------------------------------------------------------- */
function drawDotsToText(sk) {
  sk.label(480, 42, 'STEP 1: IT’S JUST A WEBSITE LINK PRINTED IN PIXEL SQUARES', {
    size: 20.5,
    font: 'serif'
  });
  sk.label(
    480,
    68,
    'Supermarket barcodes hold 12 digits sideways; QR codes stack squares both ways to spell a whole URL.',
    { size: 16.5, color: PALETTE.inkSoft }
  );

  // Box 1: Annotated QR Matrix
  sk.group(
    'class="iw-hit" data-quip="Even if 25% of a QR sticker gets scratched or dirty, built-in Reed-Solomon error-correction maths still reconstructs the link!"',
    () => {
      sk.card(48, 126, 232, 232, { fill: '#e6eff6', radius: 14 });
      sk.badge(164, 126, '1. 2D MATRIX BARCODE', '#c7d9e8', {
        size: 12.5,
        font: 'mono'
      });
      drawQrSquare(sk, 102, 154, 124, 5);
      sk.label(164, 308, '3 big corners = orientation', { size: 15, weight: '700' });
      sk.label(164, 332, 'Tiny dots = binary letters', {
        size: 15,
        color: PALETTE.inkSoft
      });
    }
  );

  sk.arrow([[286, 242], [352, 242]], { color: PALETTE.ink, width: 2.5 });
  sk.label(319, 222, 'Decodes', { size: 14.5, weight: '700' });

  // Box 2: Decoded URL Preview Pill on Phone
  sk.card(358, 126, 250, 232, { fill: PALETTE.washCream, radius: 14, width: 2.5 });
  sk.badge(483, 126, '2. PLAIN TEXT REVEALED', PALETTE.washGold, {
    size: 12.5,
    font: 'mono'
  });
  sk.label(483, 178, 'Camera pops up a tiny', { size: 16 });
  sk.label(483, 202, 'address preview pill:', { size: 16, weight: '700' });
  sk.card(378, 224, 210, 48, { fill: '#e7efd9', radius: 24, shadow: false });
  sk.label(483, 254, 'menu.laksa-house.com.au', {
    size: 13.5,
    font: 'mono',
    weight: '700',
    color: '#264a34'
  });
  sk.label(483, 308, 'Nothing opens until YOU', { size: 15.5 });
  sk.label(483, 332, 'tap that yellow pill ✓', {
    size: 15.5,
    weight: '700',
    color: '#264a34'
  });

  // Box 3: The Human Blind Spot
  sk.card(668, 126, 244, 232, { fill: PALETTE.washGoldBright, radius: 14 });
  sk.badge(790, 126, '3. THE SECURITY CATCH', PALETTE.washCream, {
    size: 12.5,
    font: 'mono'
  });
  sk.label(790, 184, 'You would NEVER click a', { size: 16 });
  sk.label(790, 208, 'printed sign reading:', { size: 16 });
  sk.label(790, 238, '“steal-your-visa.ru”', {
    size: 16,
    font: 'mono',
    weight: '700',
    color: PALETTE.washRed
  });
  sk.inkStroke([[692, 260], [888, 260]], { width: 1.1, color: PALETTE.inkSoft });
  sk.label(790, 294, 'Hidden as QR squares,', { size: 15.5 });
  sk.label(790, 318, 'it looks 100% identical', {
    size: 15.5,
    weight: '700'
  });
  sk.label(790, 340, 'to an honest menu!', { size: 15.5, weight: '700' });

  DOODLES.characterPin(
    sk,
    483,
    408,
    'charles',
    'Charles: Treat every QR code in public with the exact same suspicion as a shortened link texted by a stranger.'
  );

  // Bottom Banner
  sk.card(56, 478, 848, 52, { fill: '#e6f0e6', radius: 14, shadow: false });
  sk.label(
    480,
    510,
    'HABIT #1: Pause for two seconds and READ the domain name on your camera preview pill before tapping it.',
    { size: 16, weight: '700', color: '#264a34' }
  );
}

/* --------------------------------------------------------------------------
   SCENE 2: FAKE VINYL STICKERS ON PARKING METERS ("QUISHING")
   -------------------------------------------------------------------------- */
function drawParkingStickerScam(sk) {
  sk.label(480, 42, 'STEP 2: “QUISHING” — 5-CENT FAKE STICKERS OVER REAL SIGNS', {
    size: 20,
    font: 'serif'
  });
  sk.label(
    480,
    68,
    'Thieves walk down a street slapping fake QR decals straight over council parking meters & EV chargers.',
    { size: 17, color: PALETTE.inkSoft }
  );

  // Box 1: Genuine Sign
  sk.card(48, 128, 240, 224, { fill: '#e7efd9', radius: 14 });
  sk.badge(168, 128, '1. REAL PARKING SIGN', PALETTE.washSage, {
    size: 12.5,
    font: 'mono'
  });
  sk.label(168, 180, 'Official metal council', { size: 16 });
  sk.label(168, 204, 'meter or EV charger.', { size: 16, weight: '700' });
  sk.inkStroke([[72, 230], [264, 230]], { width: 1.1, color: PALETTE.inkSoft });
  sk.label(168, 266, 'Printed underneath:', { size: 15.5 });
  sk.label(168, 294, 'pay.council.gov.au ✓', {
    size: 14.5,
    font: 'mono',
    weight: '700',
    color: '#264a34'
  });

  sk.arrow([[294, 240], [354, 240]], { color: PALETTE.washRed, width: 2.5 });
  sk.label(324, 218, 'Pasted\nover!', { size: 14, color: PALETTE.washRed, weight: '700' });

  // Box 2: Tampered Vinyl Sticker
  sk.group(
    'class="iw-hit" data-quip="Run a fingernail or key edge across a public QR code—if it’s an unbranded paper sticker pasted crookedly over metal, don’t scan it!"',
    () => {
      sk.card(360, 128, 244, 224, {
        fill: '#fde6e1',
        stroke: PALETTE.washRed,
        radius: 14
      });
      sk.badge(482, 128, '2. CROOKED SCAM DECAL', '#f7b7ad', {
        size: 12.5,
        font: 'mono',
        color: PALETTE.washRed
      });
      drawQrSquare(sk, 434, 154, 96, 8);
      // Little peeled sticker corner fold
      sk.inkStroke([[512, 154], [530, 172], [512, 172]], {
        width: 1.8,
        color: PALETTE.washRed
      });
      sk.label(482, 278, 'Points instead to:', { size: 15.5 });
      sk.label(482, 304, 'quick-meter-pay88.top ✗', {
        size: 14,
        font: 'mono',
        weight: '700',
        color: PALETTE.washRed
      });
      sk.label(482, 330, '(Slapped on in 2 seconds)', {
        size: 14.5,
        color: PALETTE.inkSoft
      });
    }
  );

  sk.arrow([[610, 240], [668, 240]], { color: PALETTE.washRed, width: 2.5 });

  // Box 3: Cloned Payment Harvester + Fine!
  sk.card(674, 128, 238, 224, {
    fill: '#fde8e4',
    stroke: PALETTE.washRed,
    radius: 14
  });
  sk.badge(793, 128, '3. DOUBLE INSULT', '#f7b7ad', {
    size: 13,
    font: 'mono',
    color: PALETTE.washRed
  });
  sk.label(793, 184, '• Thief steals your Visa', {
    size: 16,
    weight: '700',
    color: PALETTE.washRed
  });
  sk.label(793, 210, '  number & CVV code ✗', { size: 15.5 });
  sk.inkStroke([[698, 236], [888, 236]], { width: 1.1, color: PALETTE.washRed });
  sk.label(793, 272, '• AND your actual car', { size: 16, weight: '700' });
  sk.label(793, 298, '  parking wasn’t paid, so', { size: 15.5 });
  sk.label(793, 322, '  you get a parking fine ✗', {
    size: 15.5,
    weight: '700',
    color: PALETTE.washRed
  });

  DOODLES.characterPin(
    sk,
    482,
    404,
    'todd',
    'Todd: I got robbed AND a $70 parking ticket on the same Tuesday! Even ChatGPT couldn’t find a silver lining!'
  );

  // Bottom Banner
  sk.card(56, 476, 848, 54, { fill: PALETTE.washGoldBright, radius: 14, shadow: false });
  sk.label(
    480,
    509,
    'SAFER MOVE: Pay at the physical tap-and-go card reader on the meter, or open the official parking app yourself.',
    { size: 16, weight: '700' }
  );
}

/* --------------------------------------------------------------------------
   SCENE 3: WHY PHISHING EMAILS NOW SEND QR IMAGES
   -------------------------------------------------------------------------- */
function drawEmailQrBypass(sk) {
  sk.label(480, 42, 'STEP 3: WHY SCAM EMAILS NOW SEND QR CODES INSTEAD OF LINKS', {
    size: 20,
    font: 'serif'
  });
  sk.label(
    480,
    68,
    'Holding your phone up to scan an email on your laptop screen is an attacker’s dream come true.',
    { size: 17, color: PALETTE.inkSoft }
  );

  // Box 1: Fake Microsoft 365 / Payroll QR Email
  sk.group(
    'class="iw-hit" data-quip="Automated email security filters inspect URLs—so hiding the URL inside a PNG graphic slips past basic spam scanners!"',
    () => {
      sk.card(48, 130, 248, 224, {
        fill: '#fde6e1',
        stroke: PALETTE.washRed,
        radius: 14
      });
      sk.badge(172, 130, '1. DODGES EMAIL FILTER', '#f7b7ad', {
        size: 12.5,
        font: 'mono',
        color: PALETTE.washRed
      });
      sk.label(172, 180, 'Email claims: “URGENT:', { size: 16, weight: '700' });
      sk.label(172, 204, 'Scan QR to re-verify your', { size: 16 });
      sk.label(172, 228, 'work email / 2FA settings!”', { size: 16 });
      sk.inkStroke([[72, 252], [272, 252]], { width: 1.1, color: PALETTE.washRed });
      sk.label(172, 286, 'No clickable text link →', { size: 15.5 });
      sk.label(172, 312, 'filter sees a harmless JPG!', {
        size: 15.5,
        weight: '700',
        color: PALETTE.washRed
      });
    }
  );

  sk.arrow([[302, 242], [358, 242]], { color: PALETTE.washRed, width: 2.5 });

  // Box 2: Hops Off Protected Work PC Onto Personal Phone
  sk.card(364, 130, 240, 224, {
    fill: '#fde8e4',
    stroke: PALETTE.washRed,
    radius: 14
  });
  sk.badge(484, 130, '2. JUMPS TO YOUR PHONE', '#f7b7ad', {
    size: 12.5,
    font: 'mono',
    color: PALETTE.washRed
  });
  sk.label(484, 184, 'Your work laptop has', { size: 16 });
  sk.label(484, 208, 'corporate firewall blocks.', { size: 16, weight: '700' });
  sk.inkStroke([[388, 234], [580, 234]], { width: 1.1, color: PALETTE.washRed });
  sk.label(484, 270, 'Your personal phone on 5G', { size: 15.5 });
  sk.label(484, 294, 'has ZERO corporate blocks', {
    size: 15.5,
    weight: '700',
    color: PALETTE.washRed
  });
  sk.label(484, 318, '& hides long fake URLs ✗', {
    size: 15.5,
    weight: '700',
    color: PALETTE.washRed
  });

  // Box 3: Simple Rule
  sk.card(664, 130, 248, 224, { fill: '#e7efd9', radius: 14 });
  sk.badge(788, 130, '3. INSTANT VERDICT', PALETTE.washSage, {
    size: 13,
    font: 'mono'
  });
  sk.label(788, 186, 'Real IT teams, payroll, &', { size: 16 });
  sk.label(788, 210, 'MyGov NEVER send surprise', { size: 16, weight: '700' });
  sk.label(788, 234, 'QR codes by email.', {
    size: 16,
    weight: '700',
    color: '#264a34'
  });
  sk.inkStroke([[688, 260], [888, 260]], { width: 1.1, color: PALETTE.inkSoft });
  sk.label(788, 296, 'Report phishing & delete', {
    size: 16,
    weight: '700',
    color: '#264a34'
  });
  sk.label(788, 320, 'without raising your phone ✓', { size: 15.5 });

  DOODLES.characterPin(
    sk,
    484,
    404,
    'plux',
    'Plux: Holding my phone up to my laptop screen to scan an email made me feel like Jason Bourne!'
  );

  // Bottom Banner
  sk.card(56, 478, 848, 52, { fill: PALETTE.washGoldBright, radius: 14, shadow: false });
  sk.label(
    480,
    510,
    'RED ALERT: If an unexpected email tells you to pull out your phone and scan a square, it is 100% a trap.',
    { size: 16, weight: '700' }
  );
}

/* --------------------------------------------------------------------------
   SCENE 4: THREE RULES FOR SAFE SCANNING
   -------------------------------------------------------------------------- */
function drawSafeScanHabit(sk) {
  sk.label(480, 42, 'STEP 4: THREE RULES TO SCAN WITHOUT GETTING FLEECED', {
    size: 20.5,
    font: 'serif'
  });
  sk.label(
    480,
    68,
    'You don’t need to fear restaurant menus — just follow these three simple guardrails:',
    { size: 17, color: PALETTE.inkSoft }
  );

  // Rule 1
  sk.card(48, 132, 246, 240, { fill: '#e7efd9', radius: 14 });
  sk.badge(171, 132, '1. BUILT-IN CAMERA ONLY', PALETTE.washSage, {
    size: 12,
    font: 'mono'
  });
  sk.label(171, 186, 'Delete any “Free QR', { size: 16.5, weight: '700' });
  sk.label(171, 210, 'Scanner” app-store apps', { size: 16.5 });
  sk.label(171, 234, '(riddled with adware!).', {
    size: 15.5,
    color: PALETTE.washRed
  });
  sk.inkStroke([[72, 258], [270, 258]], { width: 1.1, color: PALETTE.inkSoft });
  sk.label(171, 292, 'Every modern iPhone &', { size: 15.5 });
  sk.label(171, 316, 'Android camera previews', { size: 15.5 });
  sk.label(171, 340, 'the URL safely built-in ✓', {
    size: 15.5,
    weight: '700',
    color: '#264a34'
  });

  // Rule 2
  sk.card(364, 132, 246, 240, { fill: '#e6eff6', radius: 14 });
  sk.badge(487, 132, '2. CHECK BEFORE PAYING', '#c7d9e8', {
    size: 12.5,
    font: 'mono'
  });
  sk.label(487, 186, 'Reading a pub menu PDF?', { size: 16 });
  sk.label(487, 210, 'Low risk.', { size: 16, weight: '700' });
  sk.inkStroke([[388, 236], [586, 236]], { width: 1.1, color: PALETTE.inkSoft });
  sk.label(487, 272, 'Typing a credit card or', { size: 16 });
  sk.label(487, 296, 'password after a QR scan?', { size: 16, weight: '700' });
  sk.label(487, 324, 'Check domain & sticker', {
    size: 16,
    weight: '700',
    color: '#264a34'
  });
  sk.label(487, 346, 'edges twice ✓', {
    size: 16,
    weight: '700',
    color: '#264a34'
  });

  // Rule 3
  sk.group(
    'class="iw-hit" data-quip="Scammers trick victims into opening WhatsApp -> ‘Linked Devices’ and scanning a scammer’s QR code—silently cloning the victim’s entire chat account!"',
    () => {
      sk.card(680, 132, 232, 240, {
        fill: '#fde8e4',
        stroke: PALETTE.washRed,
        radius: 14
      });
      sk.badge(796, 132, '3. NEVER “LINK DEVICE”', '#f7b7ad', {
        size: 12,
        font: 'mono',
        color: PALETTE.washRed
      });
      sk.label(796, 186, 'Never use WhatsApp,', { size: 16 });
      sk.label(796, 210, 'Signal, or Bank “Link', { size: 16 });
      sk.label(796, 234, 'Device” scanner on a', { size: 16 });
      sk.label(796, 258, 'stranger’s QR code!', {
        size: 16,
        weight: '700',
        color: PALETTE.washRed
      });
      sk.inkStroke([[702, 282], [890, 282]], { width: 1.1, color: PALETTE.washRed });
      sk.label(796, 316, 'That pairs THEIR PC to', { size: 15.5 });
      sk.label(796, 340, 'your private messages ✗', {
        size: 15.5,
        weight: '700',
        color: PALETTE.washRed
      });
    }
  );

  // Bottom Summary Strip with Cooper Thought Cloud
  DOODLES.characterPin(
    sk,
    82,
    470,
    'cooper',
    'Cooper: Any pub that makes me scan a sticky laminated square and download an app just to buy a parmigiana has lost its mind.'
  );
  sk.card(154, 438, 770, 76, { fill: '#fffdf7', radius: 14 });
  sk.label(
    539,
    470,
    'GOLDEN HABIT: Point camera → READ the domain preview pill → only tap if the spelling makes 100% sense.',
    { size: 15.5, weight: '700', color: PALETTE.washRed }
  );
  sk.label(
    539,
    496,
    'Congratulations — you’ve survived all 10 chapters of Cyber Security Tales for Territory Adults!',
    { size: 15.5, color: '#264a34', weight: '700' }
  );
}

export function initQrCodePage() {
  return mountInteractiveDiagram({
    svgEl: document.getElementById('qr-svg'),
    statusEl: document.getElementById('diagram-status'),
    controlsEl: document.getElementById('diagram-controls'),
    modeTabsEl: document.getElementById('diagram-tabs'),
    logicModalEl: document.getElementById('logic-modal'),
    states: QR_CODE_STATES,
    initialState: 'plux_myth',
    sequence: [
      'plux_myth',
      'dots_to_text',
      'parking_sticker_scam',
      'email_qr_bypass',
      'safe_scan_habit'
    ],
    renderState: renderQrCodeDiagram,
    rules: QR_CODE_RULES,
    mermaidText: QR_CODE_MMD
  });
}
