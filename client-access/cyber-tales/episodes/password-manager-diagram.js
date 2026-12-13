/**
 * Chapter 2 Interactive Ink & Wash Diagram: PASSWORD MANAGER
 * Comparing Plux's stupid "hire a bewigged solicitor" fantasy against
 * credential-stuffing attacks, an encrypted vault, phishing-domain checks, and zero-knowledge sync.
 */

import {
  PALETTE,
  createSketchCanvas,
  DOODLES,
  mountInteractiveDiagram
} from '../engine/ink-wash.js';

export const PASSWORD_MANAGER_MMD = `stateDiagram-v2
  [*] --> reuse_disaster
  plux_myth: Plux's Delusion (Password Solicitor at $450/hr)
  reuse_disaster: 1. Reused Password Breached (Credential Stuffing)
  encrypted_vault: 2. One Master Passphrase Unlocks Unique Gibberish
  phishing_shield: 3. Vault Refuses Fake Lookalike Scam Domain
  zero_knowledge: 4. Zero-Knowledge Encrypted Blob on Cloud Server

  plux_myth --> reuse_disaster: Reality check
  reuse_disaster --> encrypted_vault: Lock logins in a vault
  encrypted_vault --> phishing_shield: Test against fake scam SMS
  encrypted_vault --> zero_knowledge: What if the cloud is hacked?
  phishing_shield --> zero_knowledge: Check cloud encryption
  zero_knowledge --> reuse_disaster: Compare against password reuse`;

export const PASSWORD_MANAGER_RULES = [
  {
    title: 'Rule 1: Every single account gets a different randomly generated password',
    plain:
      'When an obscure shopping site or hobby forum inevitably gets breached, the stolen password cannot unlock your email, banking, or tax accounts because none of them share that password.',
    proof:
      'Reuse one password across 30 sites and the weakest site on that list becomes the master key to your bank.'
  },
  {
    title: 'Rule 2: Autofill binds strictly to the real registered domain name',
    plain:
      'A human staring at a tiny phone screen at midnight falls for "my-gov-refund-claim.net". A password manager checks the actual hostname against "my.gov.au" and refuses to autofill.',
    proof:
      'Manually copy-pasting or typing passwords bypasses this domain check—if autofill stays silent, treat the page as hostile.'
  },
  {
    title: 'Rule 3: Master encryption happens locally before anything syncs (Zero-Knowledge)',
    plain:
      'Your 4-word Master Passphrase unlocks and scrambles your vault on your own phone or laptop. The vault provider’s server only ever receives an unreadable AES-256 cipher blob.',
    proof:
      'Because the company never holds your Master Passphrase, they cannot reset it for you—keep a written recovery copy locked safely at home.'
  }
];

export const PASSWORD_MANAGER_STATES = {
  plux_myth: {
    tag: 'Plux’s Delusion',
    caption:
      '<strong>What Plux thinks happens:</strong> You pay a grumpy solicitor four hundred dollars an hour to keep your Netflix password in a mahogany filing cabinet and ring him whenever you get logged out. <em>(Click anything in the drawing!)</em>',
    actions: [
      { label: 'Show how it actually works →', to: 'reuse_disaster' }
    ]
  },
  reuse_disaster: {
    tag: 'Step 1 of 4 · The Problem',
    caption:
      '<strong>Why “one clever password” gets you robbed:</strong> Hackers don’t crack your bank directly. They raid a poorly secured forum where you used the same password, then bots test that password on every bank and email service in seconds.',
    actions: [
      { label: 'Next: Fix it with an Encrypted Vault →', to: 'encrypted_vault' },
      { label: 'See Plux’s stupid solicitor idea', to: 'plux_myth' }
    ]
  },
  encrypted_vault: {
    tag: 'Step 2 of 4 · The Vault',
    caption:
      '<strong>How a Password Manager works:</strong> You memorise <em>one</em> long four-word phrase. Behind that steel door, the vault invents, remembers, and types a completely different 24-character nightmare password for every site.',
    actions: [
      { label: '🚨 Test it on a fake phishing link →', to: 'phishing_shield', variant: 'danger' },
      { label: 'Next: What if the vault cloud is hacked? →', to: 'zero_knowledge' }
    ]
  },
  phishing_shield: {
    tag: 'Step 3 of 4 · Scam Shield',
    caption:
      '<strong>Secret superpower:</strong> Even if a scammer builds a pixel-perfect clone of a login screen, your password manager checks the actual web address—sees it’s fake—and refuses to hand over your password.',
    actions: [
      { label: 'Next: What if the vault company gets hacked? →', to: 'zero_knowledge' },
      { label: 'Back to Vault overview', to: 'encrypted_vault' }
    ]
  },
  zero_knowledge: {
    tag: 'Step 4 of 4 · Zero-Knowledge',
    caption:
      '<strong>Why “all eggs in one basket” is still safer:</strong> Your vault locks <em>on your own device</em> before syncing. Even if attackers steal the encrypted blob off the company’s server, without your 4-word phrase it’s unreadable.',
    actions: [
      { label: '↺ Replay from Step 1', to: 'reuse_disaster' },
      { label: 'See Plux’s solicitor version again', to: 'plux_myth' }
    ]
  }
};

export function renderPasswordManagerDiagram(stateId) {
  const sk = createSketchCanvas(2027);

  // Sketchbook corner registration marks
  sk.inkStroke([[18, 34], [18, 18], [34, 18]], { width: 1.5, color: PALETTE.inkSoft, overshoot: 0 });
  sk.inkStroke([[926, 18], [942, 18], [942, 34]], { width: 1.5, color: PALETTE.inkSoft, overshoot: 0 });
  sk.inkStroke([[18, 526], [18, 542], [34, 542]], { width: 1.5, color: PALETTE.inkSoft, overshoot: 0 });
  sk.inkStroke([[926, 542], [942, 542], [942, 526]], { width: 1.5, color: PALETTE.inkSoft, overshoot: 0 });

  if (stateId === 'plux_myth') {
    drawPluxSolicitorMyth(sk);
  } else if (stateId === 'reuse_disaster') {
    drawReuseDisaster(sk);
  } else if (stateId === 'encrypted_vault') {
    drawEncryptedVault(sk);
  } else if (stateId === 'phishing_shield') {
    drawPhishingShield(sk);
  } else if (stateId === 'zero_knowledge') {
    drawZeroKnowledge(sk);
  }

  return sk.build();
}

/* --------------------------------------------------------------------------
   SCENE 0: PLUX'S STUPID "PASSWORD SOLICITOR" FANTASY
   -------------------------------------------------------------------------- */
function drawPluxSolicitorMyth(sk) {
  sk.label(480, 42, 'FIG 2A. HOW PLUX GENUINELY BELIEVES A PASSWORD MANAGER WORKS', {
    size: 21,
    font: 'serif'
  });
  sk.label(480, 68, '(No lawyer wants a midnight phone call just so you can watch Netflix)', {
    size: 17.5,
    color: PALETTE.washRed
  });

  // Left: Plux's Late-Night Telephone Call
  sk.group(
    'class="iw-hit" data-quip="Plux: He puts me on hold for twenty minutes and charges me six-minute billing increments!"',
    () => {
      sk.card(52, 180, 224, 175, { fill: '#e6eff6', radius: 14 });
      sk.badge(164, 180, 'SUNDAY · 11:48 PM', PALETTE.washGoldBright, { size: 13, font: 'mono' });
      // Hand-drawn vintage desk phone
      sk.card(118, 232, 92, 42, { fill: '#3b3530', radius: 10, shadow: false });
      sk.disc(164, 253, 13, PALETTE.washCream, { width: 1.4 });
      // Handset cradle + receiver
      sk.card(104, 214, 120, 16, { fill: '#524942', radius: 8, shadow: false });
      // Ringing lightning ticks
      sk.inkStroke([[96, 206], [82, 194]], { width: 2, color: PALETTE.washRed });
      sk.inkStroke([[232, 206], [246, 194]], { width: 2, color: PALETTE.washRed });
      sk.label(164, 304, '“Mr Jenkins, Esq.? Did I', { size: 16.5, weight: '700' });
      sk.label(164, 326, 'use a capital P on eBay?!”', { size: 16.5, weight: '700' });
    }
  );

  // Floating Invoice in centre-left
  sk.group(
    'class="iw-hit iw-float" data-quip="Charles: Imagine paying legal retainer fees because you couldn’t install a free browser vault."',
    () => {
      sk.card(304, 126, 152, 82, { fill: PALETTE.washCream, radius: 10 });
      sk.label(380, 154, 'LEGAL INVOICE', { size: 13.5, font: 'mono', weight: '700', color: PALETTE.washRed });
      sk.label(380, 178, '$450.00 / login', { size: 18, weight: '700' });
      sk.label(380, 197, '(Plus stamp duty)', { size: 14, color: PALETTE.inkSoft });
    }
  );

  // Curly telephone cord to the Solicitor's office
  sk.arrow([[280, 275], [375, 315], [472, 260], [562, 280]], {
    color: PALETTE.inkSoft,
    dashed: true,
    width: 2.2
  });
  sk.label(422, 326, '“BILLABLE HOURS HOTLINE”', { size: 14.5, font: 'mono', weight: '700' });

  // Right: Jenkins & Sons Mahogany Law Office
  sk.group(
    'class="iw-hit" data-quip="Plux: A proper Password Manager wears a horsehair wig so hackers respect his authority!"',
    () => {
      sk.card(570, 186, 336, 212, { fill: '#efe2c6', radius: 14 });
      sk.card(558, 168, 360, 34, { fill: PALETTE.washCoral, radius: 8, shadow: false });
      sk.label(738, 191, 'JENKINS, ESQ. · PASSWORD SOLICITOR', {
        size: 15.5,
        font: 'mono',
        weight: '700',
        color: '#fffdf7'
      });

      // Left inside office: Mahogany Filing Cabinet
      sk.card(590, 218, 124, 158, { fill: '#c8a273', radius: 8, shadow: false });
      sk.hatchRect(592, 220, 120, 154, { step: 11, opacity: 0.25 });
      [230, 278, 326].forEach((dy, idx) => {
        sk.card(602, dy, 100, 38, { fill: '#dfb989', radius: 5, shadow: false, width: 1.5 });
        sk.label(652, dy + 24, ['LOGINS A–G', 'LOGINS H–P', 'LOGINS Q–Z'][idx], {
          size: 13.5,
          font: 'mono',
          weight: '700'
        });
      });

      // Right inside office: Parchment Scroll File
      sk.card(732, 222, 154, 150, { fill: '#fffdf7', radius: 8, shadow: false });
      sk.label(809, 250, 'DEED OF LOGIN', { size: 14, font: 'mono', weight: '700' });
      sk.inkStroke([[748, 260], [870, 260]], { width: 1.1, color: PALETTE.inkSoft });
      sk.label(809, 286, 'Client: Plux', { size: 16.5 });
      sk.label(809, 312, '“Puppy2016!”', {
        size: 18,
        font: 'mono',
        weight: '700',
        color: PALETTE.washRed
      });
      DOODLES.waxSeal(sk, 846, 344, 20, 'ESQ');
    }
  );

  // Tilted Red Stamp: 100% BULLSH*T
  sk.group('class="iw-hit" data-goto="reuse_disaster"', () => {
    sk.group('transform="rotate(-8 565 130)"', () => {
      sk.card(474, 96, 214, 64, {
        fill: '#fde6e1',
        stroke: PALETTE.washRed,
        width: 3.2,
        radius: 10
      });
      sk.label(581, 127, '100% BULLSH*T', {
        size: 23,
        font: 'mono',
        weight: '700',
        color: PALETTE.washRed
      });
      sk.label(581, 149, '(Click for actual reality →)', {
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
    'Plux: Make sure your Password Solicitor puts your Wi-Fi code in your Will so your kids inherit the router!'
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
   SCENE 1: WHY REUSING ONE PASSWORD DESTROYS YOU (CREDENTIAL STUFFING)
   -------------------------------------------------------------------------- */
function drawReuseDisaster(sk) {
  sk.label(480, 42, 'STEP 1: WHY REUSING ONE “CLEVER” PASSWORD GETS YOU ROBBED', {
    size: 20.5,
    font: 'serif'
  });
  sk.label(
    480,
    68,
    'Hackers don’t crack your bank — they steal your password from the weakest site you ever joined.',
    { size: 17.5, color: PALETTE.inkSoft }
  );

  // Left: Cooper's Reused Yellow Sticky Note
  sk.group(
    'class="iw-hit" data-quip="Cooper: I put an exclamation mark on the end! The IT guy in 2014 said an exclamation mark makes it unhackable!"',
    () => {
      sk.card(48, 148, 224, 162, { fill: PALETTE.washGoldBright, radius: 10 });
      sk.disc(160, 158, 6.5, PALETTE.washRed, { width: 1.5 });
      sk.label(160, 192, 'One Reused Password:', { size: 17 });
      sk.card(68, 206, 184, 46, { fill: '#fffdf7', radius: 8, shadow: false });
      sk.label(160, 237, 'Makita18V!', {
        size: 23,
        font: 'mono',
        weight: '700',
        color: PALETTE.washRed
      });
      sk.label(160, 282, 'Used on 34 websites', { size: 16, color: PALETTE.inkSoft });
    }
  );

  DOODLES.characterPin(
    sk,
    160,
    392,
    'cooper',
    'Cooper: Expecting a grown adult to memorise thirty-four different passwords is pure sadism.'
  );

  // Arrow from sticky note into weak forum
  sk.arrow([[276, 210], [344, 178]], { color: PALETTE.ink, width: 2.3 });

  // Centre Top: Weak Forum Breached
  sk.group(
    'class="iw-hit" data-quip="Small forums, takeaway apps, and old hobby sites get their databases dumped onto criminal markets every week."',
    () => {
      sk.card(350, 118, 228, 118, {
        fill: '#fde6e1',
        stroke: PALETTE.washRed,
        radius: 12,
        width: 2.4
      });
      sk.badge(464, 118, 'DODGY TACKLE FORUM', '#f7b7ad', {
        size: 13,
        color: PALETTE.washRed
      });
      sk.label(464, 166, 'Security: Wet Cardboard', { size: 16.5 });
      sk.label(464, 196, 'BREACHED! Password leaked!', {
        size: 16.5,
        weight: '700',
        color: PALETTE.washRed
      });
    }
  );

  // Arrow down to Automated Bot Script
  sk.arrow([[464, 240], [464, 284]], { color: PALETTE.washRed, width: 2.6 });

  // Centre Bottom: Automated Credential Stuffing Bot
  sk.group(
    'class="iw-hit" data-quip="Charles: It’s called Credential Stuffing. Bots test your leaked email + Makita18V! against 500 banks before you finish your coffee."',
    () => {
      sk.card(356, 290, 216, 126, { fill: '#ece5d3', radius: 12 });
      sk.badge(464, 290, 'HACKER BOT SCRIPT', PALETTE.washCream, { size: 13, font: 'mono' });
      sk.label(464, 336, 'Tries “Makita18V!”', { size: 17, weight: '700' });
      sk.label(464, 362, 'on every bank & email', { size: 16.5 });
      sk.label(464, 388, 'in 0.4 seconds flat', { size: 16, color: PALETTE.washRed, weight: '700' });
    }
  );

  // Fan-out red attack arrows to Cooper's real accounts
  sk.arrow([[576, 332], [662, 160]], { color: PALETTE.washRed, dashed: true, width: 2.2 });
  sk.arrow([[576, 350], [662, 266]], { color: PALETTE.washRed, dashed: true, width: 2.2 });
  sk.arrow([[576, 368], [662, 372]], { color: PALETTE.washRed, dashed: true, width: 2.2 });

  const victims = [
    { y: 118, title: 'MAIN EMAIL ACCOUNT', res: 'HIJACKED (resets all others) ✗' },
    { y: 224, title: 'TRADE SUPPLIER PORTAL', res: '12 DRUMS OF CABLE STOLEN ✗' },
    { y: 330, title: 'INTERNET BANKING', res: 'DOOR WIDE OPEN ✗' }
  ];

  victims.forEach((v) => {
    sk.group(
      'class="iw-hit" data-quip="Once attackers get into your main email, they click Forgot Password on everything else you own!"',
      () => {
        sk.card(668, v.y, 244, 84, { fill: '#fde8e4', stroke: PALETTE.washRed, radius: 11 });
        sk.label(790, v.y + 32, v.title, { size: 15, font: 'mono', weight: '700' });
        sk.label(790, v.y + 60, v.res, {
          size: 15.5,
          weight: '700',
          color: PALETTE.washRed
        });
      }
    );
  });

  // Bottom Banner
  sk.card(56, 474, 848, 56, { fill: PALETTE.washGoldBright, radius: 14, shadow: false });
  sk.label(
    480,
    509,
    'CREDENTIAL STUFFING: One tiny forum leak turns a reused password into a master skeleton key.',
    { size: 16.5, weight: '700' }
  );
}

/* --------------------------------------------------------------------------
   SCENE 2: HOW THE ENCRYPTED VAULT ACTUALLY WORKS
   -------------------------------------------------------------------------- */
function drawEncryptedVault(sk) {
  sk.label(480, 42, 'STEP 2: ONE 4-WORD PHRASE UNLOCKS 90 UNIQUE PASSWORDS', {
    size: 20.5,
    font: 'serif'
  });
  sk.label(
    480,
    68,
    'You memorise ONE long passphrase. Your vault invents and types unique gibberish everywhere else.',
    { size: 17.5, color: PALETTE.inkSoft }
  );

  // Left top: Charles thought cloud
  DOODLES.characterPin(
    sk,
    166,
    148,
    'charles',
    'Charles: Do I know my own banking password? No. Neither can anyone trying to torture or phish me for it.'
  );

  // Left: One Master Passphrase Card
  sk.group(
    'class="iw-hit" data-quip="Four random everyday words (25+ letters long) take supercomputers centuries to brute-force, yet take ten seconds to memorise!"',
    () => {
      sk.card(44, 224, 246, 184, { fill: '#e7efd9', radius: 14 });
      sk.badge(167, 224, 'THE ONLY ONE YOU LEARN', PALETTE.washSage, { size: 13 });
      sk.label(167, 268, '4 Random Words:', { size: 17, weight: '700' });
      sk.card(56, 282, 222, 46, { fill: '#fffdf7', radius: 8, shadow: false });
      sk.label(167, 311, 'mango-forklift-velvet-9', {
        size: 14.5,
        font: 'mono',
        weight: '700',
        color: PALETTE.greenOk
      });
      sk.label(167, 356, 'Easy for a human to picture.', { size: 15.5 });
      sk.label(167, 380, 'Brutal for computers to guess.', {
        size: 15.5,
        weight: '700',
        color: '#264a34'
      });
    }
  );

  // Arrow into Steel Vault
  sk.arrow([[294, 312], [352, 312]], { color: PALETTE.greenOk, width: 2.6 });
  sk.label(323, 292, 'Unlocks', { size: 14.5, color: PALETTE.greenOk, weight: '700' });

  // Centre: Heavy Steel Encrypted Vault Door
  sk.group(
    'class="iw-hit" data-quip="Built right into phones & browsers (or apps like Bitwarden / 1Password). Autofills with FaceID, fingerprint, or your master phrase."',
    () => {
      sk.card(358, 148, 228, 262, { fill: '#c8d5e0', radius: 18, width: 2.7 });
      sk.card(374, 166, 196, 226, { fill: '#eef3f7', radius: 12, shadow: false });
      sk.badge(472, 148, 'ENCRYPTED VAULT', PALETTE.washGold, { size: 14, font: 'mono' });

      // Hand-drawn Vault Combination Wheel
      sk.disc(472, 262, 46, '#d9e2ea', { shadow: true, width: 2.4 });
      sk.disc(472, 262, 32, '#fffdf7', { width: 1.6 });
      sk.inkStroke([[472, 220], [472, 304]], { width: 2.2 });
      sk.inkStroke([[430, 262], [514, 262]], { width: 2.2 });
      sk.disc(472, 262, 10, PALETTE.washGold, { width: 1.8 });

      sk.label(472, 344, 'Invents, stores & types', { size: 16.5, weight: '700' });
      sk.label(472, 368, 'unique 24-char gibberish', { size: 16, color: PALETTE.inkSoft });
    }
  );

  // Green arrows dispensing unique keys to every single site
  sk.arrow([[590, 232], [656, 170]], { color: PALETTE.greenOk, width: 2.3 });
  sk.arrow([[590, 276], [656, 276]], { color: PALETTE.greenOk, width: 2.3 });
  sk.arrow([[590, 320], [656, 382]], { color: PALETTE.greenOk, width: 2.3 });

  const uniqueKeys = [
    { y: 126, site: 'INTERNET BANKING', pw: 'v9#Km2$pQ8!xR4@z' },
    { y: 232, site: 'MAIN EMAIL', pw: '7w*Lp5&nH3^cT9?b' },
    { y: 338, site: 'TACKLE FORUM', pw: 'q2!Zx8#mV6$jF1%k' }
  ];

  uniqueKeys.forEach((u) => {
    sk.group(
      'class="iw-hit" data-quip="Every site gets completely unrelated random characters. Zero pattern for hackers to guess!"',
      () => {
        sk.card(662, u.y, 250, 86, { fill: PALETTE.washCream, radius: 11 });
        sk.label(787, u.y + 30, u.site, { size: 14.5, font: 'mono', weight: '700' });
        sk.card(678, u.y + 40, 218, 34, { fill: '#e6f2e8', radius: 6, shadow: false });
        sk.label(787, u.y + 63, u.pw, {
          size: 15.5,
          font: 'mono',
          weight: '700',
          color: PALETTE.greenOk
        });
      }
    );
  });

  // Bottom Banner
  sk.card(56, 474, 848, 56, { fill: '#e6f0e6', radius: 14, shadow: false });
  sk.label(
    480,
    509,
    'If the Tackle Forum gets hacked now, ONLY “q2!Zx8...” leaks — your bank and email stay 100% safe.',
    { size: 16.5, weight: '700', color: '#264a34' }
  );
}

/* --------------------------------------------------------------------------
   SCENE 3: BONUS SUPERPOWER — CATCHING FAKE PHISHING WEBSITES
   -------------------------------------------------------------------------- */
function drawPhishingShield(sk) {
  sk.label(480, 42, 'STEP 3: SECRET SUPERPOWER — IT CATCHES FAKE SCAM WEBSITES', {
    size: 20.5,
    font: 'serif'
  });
  sk.label(
    480,
    68,
    'Humans get tricked by lookalike login pages. Your vault checks the exact domain spelling first.',
    { size: 17.5, color: PALETTE.inkSoft }
  );

  // TOP LANE: Real Website
  sk.group(
    'class="iw-hit" data-quip="The vault checks the true domain registered in the browser—not the stolen logo on the page."',
    () => {
      sk.card(48, 118, 212, 124, { fill: '#e7efd9', radius: 12 });
      sk.badge(154, 118, 'VAULT CHECK', PALETTE.washSage, { size: 13, font: 'mono' });
      sk.label(154, 164, 'Saved login belongs to:', { size: 16 });
      sk.label(154, 194, 'my.gov.au', {
        size: 19,
        font: 'mono',
        weight: '700',
        color: PALETTE.greenOk
      });
      sk.label(154, 222, 'Exact match ✓', { size: 15.5, color: '#264a34', weight: '700' });
    }
  );

  sk.arrow([[266, 180], [358, 180]], { color: PALETTE.greenOk, width: 2.6 });
  sk.label(312, 162, 'Autofills ✓', { size: 15, color: PALETTE.greenOk, weight: '700' });

  sk.group(
    'class="iw-hit" data-quip="Real my.gov.au domain verified -> safe 24-character password filled automatically!"',
    () => {
      sk.card(366, 112, 364, 138, { fill: PALETTE.washCream, radius: 12 });
      sk.card(382, 126, 332, 34, { fill: '#e6f2e8', radius: 7, shadow: false });
      sk.label(548, 149, 'https://my.gov.au/login', {
        size: 15.5,
        font: 'mono',
        weight: '700',
        color: PALETTE.greenOk
      });
      sk.card(400, 178, 296, 40, { fill: '#fffdf7', radius: 7, shadow: false });
      sk.label(548, 204, '••••••••••••••••••••  ✓', {
        size: 18,
        font: 'mono',
        weight: '700',
        color: PALETTE.greenOk
      });
    }
  );

  DOODLES.characterPin(
    sk,
    845,
    176,
    'charles',
    'Charles: Zero typing, zero typos, zero chance of handing credentials to a phishing kit.'
  );

  // BOTTOM LANE: Fake Scam SMS Link
  sk.group(
    'class="iw-hit" data-quip="Even if the fake page copies every colour and logo perfectly, the domain spelling fails the vault check!"',
    () => {
      sk.card(48, 300, 212, 132, {
        fill: '#fde6e1',
        stroke: PALETTE.washRed,
        radius: 12,
        width: 2.4
      });
      sk.badge(154, 300, 'VAULT ALARM!', '#f7b7ad', {
        size: 13,
        font: 'mono',
        color: PALETTE.washRed
      });
      sk.label(154, 348, 'No saved login for:', { size: 16 });
      sk.label(154, 375, 'my-gov-refund.net', {
        size: 15,
        font: 'mono',
        weight: '700',
        color: PALETTE.washRed
      });
      sk.label(154, 408, 'VAULT STAYS SHUT ✗', {
        size: 15.5,
        weight: '700',
        color: PALETTE.washRed
      });
    }
  );

  sk.arrow([[266, 366], [358, 366]], { color: PALETTE.washRed, dashed: true, width: 2.6 });
  sk.label(312, 348, 'BLOCKED ✗', { size: 14.5, color: PALETTE.washRed, weight: '700' });

  sk.group(
    'class="iw-hit" data-quip="Scammers pray you ignore the empty box and type your password manually anyway. Don’t!"',
    () => {
      sk.card(366, 294, 364, 146, {
        fill: '#fde8e4',
        stroke: PALETTE.washRed,
        radius: 12
      });
      sk.card(382, 308, 332, 34, { fill: '#f9d0c7', radius: 7, shadow: false });
      sk.label(548, 331, 'https://my-gov-refund.net', {
        size: 15.5,
        font: 'mono',
        weight: '700',
        color: PALETTE.washRed
      });
      sk.card(400, 358, 296, 38, { fill: '#fffdf7', radius: 7, shadow: false });
      sk.label(548, 383, '[ Empty — refuses to autofill! ]', {
        size: 16.5,
        color: PALETTE.washRed,
        weight: '700'
      });
      sk.label(548, 422, 'Fake SMS page exposed before a single letter is typed!', {
        size: 15.5,
        color: PALETTE.ink
      });
    }
  );

  DOODLES.characterPin(
    sk,
    845,
    360,
    'plux',
    'Plux: Hey! The text message said my $840 refund expires in four minutes unless I type my password right now!'
  );

  // Bottom Banner
  sk.card(56, 478, 848, 52, { fill: PALETTE.washGoldBright, radius: 14, shadow: false });
  sk.label(
    480,
    510,
    'GOLDEN RULE: If your password manager refuses to autofill a site, STOP and inspect the web address.',
    { size: 16.5, weight: '700' }
  );
}

/* --------------------------------------------------------------------------
   SCENE 4: ZERO-KNOWLEDGE ENCRYPTION ("WHAT IF THE VAULT CLOUD IS HACKED?")
   -------------------------------------------------------------------------- */
function drawZeroKnowledge(sk) {
  sk.label(480, 42, 'STEP 4: “WHAT IF THE PASSWORD MANAGER COMPANY GETS HACKED?”', {
    size: 20,
    font: 'serif'
  });
  sk.label(
    480,
    68,
    'Your vault is scrambled ON YOUR DEVICE first. The company server only ever stores unreadable cipher bricks.',
    { size: 17, color: PALETTE.inkSoft }
  );

  // Box 1: On Your Device
  sk.group(
    'class="iw-hit" data-quip="Your Master Passphrase never travels across the internet—not even to the password manager company!"',
    () => {
      sk.card(48, 134, 246, 244, { fill: '#e7efd9', radius: 14 });
      sk.badge(171, 134, '1. YOUR DEVICE ONLY', PALETTE.washSage, { size: 13, font: 'mono' });
      DOODLES.cryptoKey(sk, 132, 198, 1.05);
      sk.label(171, 254, 'Master Passphrase stays', { size: 17, weight: '700' });
      sk.label(171, 278, 'inside YOUR head & device.', { size: 17, weight: '700' });
      sk.inkStroke([[72, 300], [270, 300]], { width: 1.1, color: PALETTE.inkSoft });
      sk.label(171, 328, 'Locks vault locally with', { size: 16, color: PALETTE.inkSoft });
      sk.label(171, 352, 'AES-256 before upload.', { size: 16, color: '#264a34', weight: '700' });
    }
  );

  sk.arrow([[300, 256], [360, 256]], { color: PALETTE.ink, width: 2.4 });
  sk.label(330, 236, 'Uploads\nlocked', { size: 14, color: PALETTE.inkSoft });

  // Box 2: Company Cloud Server (Scrambled Cipher Brick)
  sk.group(
    'class="iw-hit" data-quip="This is called Zero-Knowledge architecture: even if an employee or subpoena demands your passwords, all they have is scrambled maths."',
    () => {
      sk.card(366, 134, 244, 244, { fill: '#e6eff6', radius: 14 });
      sk.badge(488, 134, '2. CLOUD SYNC SERVER', '#c7d9e8', { size: 13, font: 'mono' });
      sk.card(392, 178, 192, 100, { fill: '#cfdbe5', radius: 10, shadow: false });
      sk.hatchRect(394, 180, 188, 96, { step: 10, opacity: 0.22 });
      sk.label(488, 218, '8f3a#99c0!e7b2...', { size: 15, font: 'mono', weight: '700' });
      sk.label(488, 244, '4d1e*08a@55f9...', { size: 15, font: 'mono', weight: '700' });
      sk.badge(488, 278, 'SCRAMBLED BLOB', PALETTE.washCream, { size: 12.5, font: 'mono' });
      sk.label(488, 326, 'Company cannot read it.', { size: 16.5, weight: '700' });
      sk.label(488, 350, 'Syncs safely to your phone.', { size: 16, color: PALETTE.inkSoft });
    }
  );

  sk.arrow([[616, 256], [674, 256]], { color: PALETTE.washRed, dashed: true, width: 2.4 });
  sk.label(645, 236, 'If stolen', { size: 14, color: PALETTE.washRed, weight: '700' });

  // Box 3: Useless to Attackers
  sk.group(
    'class="iw-hit" data-quip="Warning: If your Master Passphrase was Puppy123, attackers CAN guess that offline! That’s why 4 random words matter."',
    () => {
      sk.card(680, 134, 232, 244, { fill: '#fde8e4', radius: 14 });
      sk.badge(796, 134, '3. USELESS GIBBERISH', '#f7b7ad', {
        size: 13,
        font: 'mono',
        color: PALETTE.washRed
      });
      sk.label(796, 196, 'Without your 4-word', { size: 16.5 });
      sk.label(796, 220, 'Master Passphrase:', { size: 16.5, weight: '700' });
      sk.card(700, 240, 192, 62, { fill: '#fffdf7', radius: 8, shadow: false });
      sk.label(796, 266, 'TIME TO CRACK:', {
        size: 13.5,
        font: 'mono',
        weight: '700',
        color: PALETTE.washRed
      });
      sk.label(796, 290, 'MILLIONS OF YEARS', {
        size: 16.5,
        font: 'mono',
        weight: '700',
        color: PALETTE.washRed
      });
      sk.label(796, 342, '(Unless you picked', { size: 15, color: PALETTE.inkSoft });
      sk.label(796, 362, '“Password123!”)', { size: 15, color: PALETTE.washRed, weight: '700' });
    }
  );

  // Bottom Summary Strip with Todd Thought Cloud
  DOODLES.characterPin(
    sk,
    82,
    470,
    'todd',
    'Todd: Wait—so pasting all sixty of my passwords into ChatGPT to sort them by chakra was NOT zero-knowledge?!'
  );
  sk.card(154, 438, 770, 76, { fill: '#fffdf7', radius: 14 });
  sk.label(
    539,
    470,
    'Use a reputable vault (Bitwarden, 1Password, Apple Passwords) — NOT an AI chatbot or sticky note.',
    { size: 16, weight: '700', color: PALETTE.washRed }
  );
  sk.label(
    539,
    496,
    'Write your 4-word Master Passphrase on paper in a drawer at home so you can never lock yourself out.',
    { size: 15.5, color: PALETTE.inkSoft }
  );
}

export function initPasswordManagerPage() {
  return mountInteractiveDiagram({
    svgEl: document.getElementById('pm-svg'),
    statusEl: document.getElementById('diagram-status'),
    controlsEl: document.getElementById('diagram-controls'),
    modeTabsEl: document.getElementById('diagram-tabs'),
    logicModalEl: document.getElementById('logic-modal'),
    states: PASSWORD_MANAGER_STATES,
    initialState: 'plux_myth',
    sequence: [
      'plux_myth',
      'reuse_disaster',
      'encrypted_vault',
      'phishing_shield',
      'zero_knowledge'
    ],
    renderState: renderPasswordManagerDiagram,
    rules: PASSWORD_MANAGER_RULES,
    mermaidText: PASSWORD_MANAGER_MMD
  });
}
