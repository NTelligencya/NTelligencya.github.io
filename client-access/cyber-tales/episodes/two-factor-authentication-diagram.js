/**
 * Chapter 7 Interactive Ink & Wash Diagram: TWO-FACTOR AUTHENTICATION (2FA)
 * Comparing Plux's stupid "two people nodding into a webcam" fantasy
 * against combining Something You Know + Something You Have, ranking SMS vs Authenticator Apps
 * vs Passkeys/Hardware Keys, surviving 2 AM "Approve?" push-bombing, and saving backup recovery codes.
 */

import {
  PALETTE,
  createSketchCanvas,
  DOODLES,
  mountInteractiveDiagram
} from '../engine/ink-wash.js';

export const TWO_FA_MMD = `stateDiagram-v2
  [*] --> two_types_proof
  plux_myth: Plux's Delusion (Two People Agreeing on Webcam)
  two_types_proof: 1. Something You Know + Something You physically Have
  good_better_best: 2. Ranking 2FA (SMS vs App vs Passkey/YubiKey)
  push_fatigue_trap: 3. 2 AM Push-Bombing & Fake Bank Callers
  recovery_codes: 4. Saving Backup Codes Before Losing Your Phone

  plux_myth --> two_types_proof: Reality check
  two_types_proof --> good_better_best: Compare 2FA methods
  good_better_best --> push_fatigue_trap: How scammers bypass weak 2FA
  two_types_proof --> push_fatigue_trap: Test 2 AM push-bombing attack
  push_fatigue_trap --> recovery_codes: What if you lose your phone?
  recovery_codes --> two_types_proof: Replay from Step 1`;

export const TWO_FA_RULES = [
  {
    title: 'Rule 1: True 2FA combines two DIFFERENT categories of proof',
    plain:
      'Entering two passwords (or a password plus your mother’s maiden name) is still just "Something You Know". Real 2FA pairs Something You Know (passphrase) with Something You Physically Possess (your phone app or hardware security key).',
    proof:
      'A thief in another country who buys your leaked password hits a brick wall because your physical phone is sitting in your pocket.'
  },
  {
    title: 'Rule 2: Uninvited 2FA prompts mean your password is ALREADY compromised',
    plain:
      'If your phone suddenly buzzes asking "Approve login?" or texts you a 6-digit code when you were NOT logging in, someone just typed your real password correctly.',
    proof:
      'Tap DENY immediately, never read a 6-digit code to anyone on the phone, and rotate that account’s password right away.'
  },
  {
    title: 'Rule 3: Backup Recovery Codes prevent accidental self-lockout',
    plain:
      'Phones get dropped off boats, stolen, or run over. When you turn on 2FA, every service gives you 8–10 single-use Recovery Codes (or lets you register a second backup key).',
    proof:
      'Saving your Recovery Codes inside your Password Vault or printed in a drawer at home lets you recover your account in 60 seconds without a working phone.'
  }
];

export const TWO_FA_STATES = {
  plux_myth: {
    tag: 'Plux’s Delusion',
    caption:
      '<strong>What Plux thinks happens:</strong> Whenever you want to check your email, you have to drag a neighbour over to your laptop webcam so two separate people can nod and agree that you are really you. <em>(Click anything in the drawing!)</em>',
    actions: [
      { label: 'Show how it actually works →', to: 'two_types_proof' }
    ]
  },
  two_types_proof: {
    tag: 'Step 1 of 4 · Two Proofs',
    caption:
      '<strong>Two different categories—not two witnesses:</strong> Two-Factor Authentication locks your account behind <em>Something You Know</em> (your password) plus <em>Something You Physically Hold</em> (your phone or hardware key).',
    actions: [
      { label: 'Next: Good, Better & Bulletproof 2FA →', to: 'good_better_best' },
      { label: '🚨 Test a 2 a.m. scammer attack →', to: 'push_fatigue_trap', variant: 'danger' },
      { label: 'See Plux’s witness version', to: 'plux_myth' }
    ]
  },
  good_better_best: {
    tag: 'Step 2 of 4 · Pick Your Lock',
    caption:
      '<strong>Not all 2FA is built equal:</strong> SMS codes beat having nothing, Authenticator Apps stop SIM-swap attacks, and Passkeys / Hardware Keys (like Charles’s beloved belt-loop YubiKeys) are immune to phishing.',
    actions: [
      { label: '🚨 How scammers trick 2FA users →', to: 'push_fatigue_trap', variant: 'danger' },
      { label: 'Next: What if you lose your phone? →', to: 'recovery_codes' }
    ]
  },
  push_fatigue_trap: {
    tag: 'Step 3 of 4 · Push Bombing',
    caption:
      '<strong>Never tap “Approve” in your sleep:</strong> When scammers have your password, they spam your phone with login prompts—or ring pretending to be the bank asking you to read out your 6-digit code.',
    actions: [
      { label: 'Next: What if your phone drowns? →', to: 'recovery_codes' },
      { label: 'Back to 2FA tiers', to: 'good_better_best' }
    ]
  },
  recovery_codes: {
    tag: 'Step 4 of 4 · Backup Plan',
    caption:
      '<strong>How to never lock yourself out:</strong> Save the one-time Recovery Codes given during setup (or pair a spare device) so a smashed phone is a five-minute annoyance instead of a crisis.',
    actions: [
      { label: '↺ Replay from Step 1', to: 'two_types_proof' },
      { label: 'See Plux’s webcam tribunal again', to: 'plux_myth' }
    ]
  }
};

export function renderTwoFaDiagram(stateId) {
  const sk = createSketchCanvas(2032);

  // Corner registration ticks
  sk.inkStroke([[18, 34], [18, 18], [34, 18]], { width: 1.5, color: PALETTE.inkSoft, overshoot: 0 });
  sk.inkStroke([[926, 18], [942, 18], [942, 34]], { width: 1.5, color: PALETTE.inkSoft, overshoot: 0 });
  sk.inkStroke([[18, 526], [18, 542], [34, 542]], { width: 1.5, color: PALETTE.inkSoft, overshoot: 0 });
  sk.inkStroke([[926, 542], [942, 542], [942, 526]], { width: 1.5, color: PALETTE.inkSoft, overshoot: 0 });

  if (stateId === 'plux_myth') {
    drawPluxWitnessMyth(sk);
  } else if (stateId === 'two_types_proof') {
    drawTwoTypesProof(sk);
  } else if (stateId === 'good_better_best') {
    drawGoodBetterBest(sk);
  } else if (stateId === 'push_fatigue_trap') {
    drawPushFatigueTrap(sk);
  } else if (stateId === 'recovery_codes') {
    drawRecoveryCodes(sk);
  }

  return sk.build();
}

/* --------------------------------------------------------------------------
   SCENE 0: PLUX'S TWO-WITNESS WEBCAM TRIBUNAL DELUSION
   -------------------------------------------------------------------------- */
function drawPluxWitnessMyth(sk) {
  sk.label(480, 42, 'FIG 7A. HOW PLUX GENUINELY BELIEVES TWO-FACTOR AUTH WORKS', {
    size: 20.5,
    font: 'serif'
  });
  sk.label(480, 68, '(Your bank does not require a Justice of the Peace leaning over your shoulder)', {
    size: 17.5,
    color: PALETTE.washRed
  });

  // Left/Centre: Laptop Webcam Witness Tribunal
  sk.group(
    'class="iw-hit" data-quip="Plux: If Todd is busy, I drag the courier driver onto the porch to vouch for me so I can open Gmail!"',
    () => {
      sk.card(52, 168, 492, 214, { fill: '#e6eff6', radius: 16 });
      sk.badge(298, 168, 'WEBCAM CHARACTER-WITNESS TRIBUNAL', '#c7d9e8', {
        size: 13,
        font: 'mono'
      });
      // Little webcam lens at top centre
      sk.disc(298, 198, 9, '#2b2d2f', { width: 1.8 });
      sk.disc(316, 198, 3.2, PALETTE.washRed, { width: 0.8 });

      // Witness Box 1
      sk.card(74, 218, 208, 138, { fill: '#fffdf7', radius: 10, shadow: false });
      sk.label(178, 248, 'PERSON #1 (YOU)', { size: 14, font: 'mono', weight: '700' });
      sk.label(178, 282, '“Hello computer,', { size: 16.5 });
      sk.label(178, 306, 'I promise I am Plux!”', { size: 16.5, weight: '700' });
      sk.label(178, 336, 'Vote: 1 of 2', { size: 14.5, color: PALETTE.greenOk, weight: '700' });

      // Witness Box 2
      sk.card(314, 218, 208, 138, { fill: '#fffdf7', radius: 10, shadow: false });
      sk.label(418, 248, 'PERSON #2 (WITNESS)', { size: 14, font: 'mono', weight: '700' });
      sk.label(418, 282, '“Yep, same yellow mask,', { size: 16 });
      sk.label(418, 306, 'definitely that idiot.”', { size: 16, weight: '700' });
      sk.label(418, 336, 'Vote: 2 of 2 ✓', { size: 14.5, color: PALETTE.greenOk, weight: '700' });
    }
  );

  // Right: Emergency Bathroom Mirror Trick
  sk.group(
    'class="iw-hit" data-quip="Plux: Hackers HATE the mirror trick! One mirror = Two-Factor! Two mirrors = Four-Factor!"',
    () => {
      sk.card(596, 190, 312, 188, { fill: '#efe2c6', radius: 14 });
      sk.badge(752, 190, 'SOLO WORKAROUND KIT', PALETTE.washGold, {
        size: 13,
        font: 'mono'
      });
      sk.label(752, 240, 'Nobody home to vouch for you?', { size: 16.5, weight: '700' });
      sk.label(752, 272, '“Hold a shaving mirror at 45°', { size: 16 });
      sk.label(752, 296, 'so the webcam counts you', { size: 16 });
      sk.label(752, 320, 'as two witnesses!”', {
        size: 16.5,
        weight: '700',
        color: PALETTE.washRed
      });
      sk.label(752, 354, '(Patented by Plux)', { size: 14.5, color: PALETTE.inkSoft });
    }
  );

  // Tilted Red Stamp: 100% BULLSH*T (cleanly positioned above Solo Workaround Kit)
  sk.group('class="iw-hit" data-goto="two_types_proof"', () => {
    sk.group('transform="rotate(-7 748 122)"', () => {
      sk.card(641, 90, 214, 62, {
        fill: '#fde6e1',
        stroke: PALETTE.washRed,
        width: 3.2,
        radius: 10
      });
      sk.label(748, 120, '100% BULLSH*T', {
        size: 23,
        font: 'mono',
        weight: '700',
        color: PALETTE.washRed
      });
      sk.label(748, 142, '(Click for actual reality →)', {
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
    'Plux: Three-Factor Authentication is when your dog has to bark in agreement too!'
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
   SCENE 1: TWO DIFFERENT CATEGORIES OF PROOF
   -------------------------------------------------------------------------- */
function drawTwoTypesProof(sk) {
  sk.label(480, 42, 'STEP 1: TWO DIFFERENT FACTORS — KNOWING + PHYSICALLY HOLDING', {
    size: 20,
    font: 'serif'
  });
  sk.label(
    480,
    68,
    'A leaked password on the dark web becomes useless without the physical second factor in your pocket.',
    { size: 17, color: PALETTE.inkSoft }
  );

  // Left Top: Factor 1 (Something You Know)
  sk.card(48, 118, 246, 118, { fill: '#e6eff6', radius: 14 });
  sk.badge(171, 118, 'FACTOR 1: YOU KNOW', '#c7d9e8', { size: 12.5, font: 'mono' });
  sk.label(171, 166, 'Your Vault Passphrase', { size: 17.5, weight: '700' });
  sk.label(171, 194, '(Can be phished or leaked', { size: 15, color: PALETTE.inkSoft });
  sk.label(171, 214, 'in a database breach)', { size: 15, color: PALETTE.inkSoft });

  // Plus Circle
  sk.disc(171, 258, 16, PALETTE.washGoldBright, { width: 2.0 });
  sk.label(171, 265, '+', { size: 24, font: 'mono', weight: '700' });

  // Left Bottom: Factor 2 (Something You Physically Have)
  sk.card(48, 282, 246, 132, { fill: '#e7efd9', radius: 14 });
  sk.badge(171, 282, 'FACTOR 2: YOU HOLD', PALETTE.washSage, { size: 12.5, font: 'mono' });
  sk.label(171, 330, 'Phone Authenticator App', { size: 17, weight: '700' });
  sk.label(171, 356, 'or Hardware YubiKey', {
    size: 17,
    weight: '700',
    color: '#264a34'
  });
  sk.label(171, 386, '(Sitting physically with YOU ✓)', {
    size: 15,
    color: '#264a34',
    weight: '700'
  });

  // Arrows merging into Double-Deadbolt Door
  sk.arrow([[300, 178], [372, 232]], { color: PALETTE.greenOk, width: 2.4 });
  sk.arrow([[300, 348], [372, 286]], { color: PALETTE.greenOk, width: 2.4 });

  // Centre: Double-Locked Account Door
  sk.card(378, 152, 214, 224, { fill: PALETTE.washCream, radius: 16, width: 2.6 });
  sk.badge(485, 152, 'DOUBLE-LOCKED DOOR', PALETTE.washGold, {
    size: 12.5,
    font: 'mono'
  });
  sk.label(485, 206, 'Lock 1: Password ✓', {
    size: 16.5,
    weight: '700',
    color: PALETTE.greenOk
  });
  sk.label(485, 238, 'Lock 2: Device Proof ✓', {
    size: 16.5,
    weight: '700',
    color: PALETTE.greenOk
  });
  sk.inkStroke([[402, 264], [568, 264]], { width: 1.1, color: PALETTE.inkSoft });
  sk.label(485, 300, 'Both present =', { size: 16 });
  sk.label(485, 326, 'YOU GET IN ✓', {
    size: 19,
    font: 'mono',
    weight: '700',
    color: '#264a34'
  });

  // Right: Overseas Attacker Blocked Cold!
  sk.group(
    'class="iw-hit" data-quip="Microsoft & Google studies show enabling 2FA blocks over 99.9% of automated bulk account-takeover bots!"',
    () => {
      sk.card(652, 152, 260, 224, {
        fill: '#fde8e4',
        stroke: PALETTE.washRed,
        radius: 16
      });
      sk.badge(782, 152, 'OVERSEAS HACKER BOT', '#f7b7ad', {
        size: 12.5,
        font: 'mono',
        color: PALETTE.washRed
      });
      sk.label(782, 206, 'Lock 1: Stolen password ✓', { size: 16 });
      sk.label(782, 238, 'Lock 2: Missing your phone ✗', {
        size: 16,
        weight: '700',
        color: PALETTE.washRed
      });
      sk.inkStroke([[676, 264], [888, 264]], { width: 1.1, color: PALETTE.washRed });
      sk.label(782, 302, 'DEADBOLT HOLDS!', {
        size: 18,
        font: 'mono',
        weight: '700',
        color: '#264a34'
      });
      sk.label(782, 330, 'Bot gives up & moves on ✓', { size: 15.5 });
    }
  );

  DOODLES.characterPin(
    sk,
    485,
    420,
    'cooper',
    'Cooper: Like a substation gate needing both the keypad code AND a brass padlock key. Thief finds the code scribbled in a van? Still locked out.'
  );

  // Bottom Banner
  sk.card(56, 480, 848, 50, { fill: PALETTE.washGoldBright, radius: 14, shadow: false });
  sk.label(
    480,
    511,
    'PRIORITY #1: Turn 2FA on today for your Main Email, Password Vault, Banking, MyGov, and Social Media.',
    { size: 16, weight: '700' }
  );
}

/* --------------------------------------------------------------------------
   SCENE 2: GOOD, BETTER & BULLETPROOF 2FA TIERS
   -------------------------------------------------------------------------- */
function drawGoodBetterBest(sk) {
  sk.label(480, 42, 'STEP 2: RANKING 2FA — GOOD, BETTER & BULLETPROOF', {
    size: 20.5,
    font: 'serif'
  });
  sk.label(
    480,
    68,
    'Any 2FA beats naked passwords, but upgrading away from SMS closes the last loopholes.',
    { size: 17.5, color: PALETTE.inkSoft }
  );

  // Tier 1: SMS Text Codes
  sk.group(
    'class="iw-hit" data-quip="Criminals occasionally trick mobile carriers into transferring your phone number onto a blank SIM card (‘SIM swapping’) to intercept SMS texts."',
    () => {
      sk.card(46, 126, 246, 238, { fill: PALETTE.washGoldBright, radius: 14 });
      sk.badge(169, 126, 'TIER 1 · OKAY (SMS)', PALETTE.washCream, {
        size: 13,
        font: 'mono'
      });
      sk.label(169, 178, '6-digit code via Text', { size: 17.5, weight: '700' });
      sk.inkStroke([[70, 200], [268, 200]], { width: 1.1, color: PALETTE.inkSoft });
      sk.label(169, 232, '✓ Miles safer than no 2FA', {
        size: 15.5,
        color: '#264a34',
        weight: '700'
      });
      sk.label(169, 262, '✗ Fails with no phone reception', { size: 15 });
      sk.label(169, 290, '✗ Vulnerable to SIM-swap', {
        size: 15,
        color: PALETTE.washRed
      });
      sk.label(169, 314, '  & fake relay websites', {
        size: 15,
        color: PALETTE.washRed
      });
    }
  );

  // Tier 2: Authenticator App
  sk.group(
    'class="iw-hit" data-quip="Because the 30-second rotating code is calculated by a clock inside your phone, it even works on Aeroplane Mode with zero reception!"',
    () => {
      sk.card(358, 126, 246, 238, { fill: '#e6eff6', radius: 14 });
      sk.badge(481, 126, 'TIER 2 · BETTER (APP)', '#c7d9e8', {
        size: 13,
        font: 'mono'
      });
      sk.label(481, 178, 'Authenticator App', { size: 17.5, weight: '700' });
      sk.inkStroke([[382, 200], [580, 200]], { width: 1.1, color: PALETTE.inkSoft });
      sk.label(481, 232, '✓ Works offline (no signal)!', {
        size: 15.5,
        color: '#264a34',
        weight: '700'
      });
      sk.label(481, 262, '✓ 100% immune to SIM swaps', {
        size: 15.5,
        color: '#264a34',
        weight: '700'
      });
      sk.label(481, 294, '(Microsoft/Google Auth,', { size: 15, color: PALETTE.inkSoft });
      sk.label(481, 316, '2FAS, or Apple Passwords)', { size: 15, color: PALETTE.inkSoft });
    }
  );

  // Tier 3: Passkeys & Hardware Security Keys (YubiKey)
  sk.group(
    'class="iw-hit" data-quip="Passkeys & YubiKeys check the true cryptographic domain—there is literally NO 6-digit number for you to accidentally type into a fake site!"',
    () => {
      sk.card(670, 126, 244, 238, { fill: '#e7efd9', radius: 14, width: 2.6 });
      sk.badge(792, 126, 'TIER 3 · BULLETPROOF', PALETTE.washSage, {
        size: 13,
        font: 'mono'
      });
      sk.label(792, 178, 'Passkeys & YubiKeys', { size: 17.5, weight: '700' });
      sk.inkStroke([[694, 200], [890, 200]], { width: 1.1, color: PALETTE.inkSoft });
      sk.label(792, 232, '✓ FaceID / TouchID or USB tap', {
        size: 15.5,
        color: '#264a34',
        weight: '700'
      });
      sk.label(792, 262, '✓ Mathematically checks URL', {
        size: 15.5,
        color: '#264a34',
        weight: '700'
      });
      sk.label(792, 292, '✓ IMPOSSIBLE TO PHISH', {
        size: 16,
        font: 'mono',
        weight: '700',
        color: '#264a34'
      });
      sk.label(792, 322, '(Zero codes to hand a thief!)', { size: 15 });
    }
  );

  DOODLES.characterPin(
    sk,
    792,
    412,
    'charles',
    'Charles: Two FIDO2 YubiKeys on a titanium carabiner—right there on my jeans in the portrait above. Perfection.'
  );

  // Bottom Banner
  sk.card(56, 478, 848, 52, { fill: '#e6f0e6', radius: 14, shadow: false });
  sk.label(
    480,
    510,
    'UPGRADE PATH: Whenever a site offers “Create a Passkey” or “Authenticator App” instead of SMS, take it!',
    { size: 16, weight: '700', color: '#264a34' }
  );
}

/* --------------------------------------------------------------------------
   SCENE 3: MFA FATIGUE (2 AM PUSH BOMBING & FAKE BANK CALLERS)
   -------------------------------------------------------------------------- */
function drawPushFatigueTrap(sk) {
  sk.label(480, 42, 'STEP 3: NEVER TAP “APPROVE” (OR READ OUT A CODE) UNINVITED', {
    size: 20,
    font: 'serif'
  });
  sk.label(
    480,
    68,
    'If a 2FA prompt pops up when YOU weren’t signing in, an attacker just typed your real password.',
    { size: 17, color: PALETTE.inkSoft }
  );

  // Box 1: 2 AM Push Spam / Fake Bank Fraud Call
  sk.group(
    'class="iw-hit" data-quip="Real bank staff will NEVER ring you and ask you to read back an SMS or Authenticator code—that code is ONLY for criminals trying to log in as you!"',
    () => {
      sk.card(48, 130, 248, 224, {
        fill: '#fde6e1',
        stroke: PALETTE.washRed,
        radius: 14
      });
      sk.badge(172, 130, '1. THE 2 AM AMBUSH', '#f7b7ad', {
        size: 13,
        font: 'mono',
        color: PALETTE.washRed
      });
      sk.label(172, 182, 'Phone buzzes 14 times:', { size: 16.5, weight: '700' });
      sk.label(172, 208, '“Approve login in Moscow?”', {
        size: 16,
        color: PALETTE.washRed,
        weight: '700'
      });
      sk.inkStroke([[72, 232], [272, 232]], { width: 1.1, color: PALETTE.washRed });
      sk.label(172, 266, '— OR smooth caller says:', { size: 15.5 });
      sk.label(172, 292, '“Bank Fraud Desk here, read', { size: 15.5 });
      sk.label(172, 316, 'us the code we just texted!”', {
        size: 15.5,
        weight: '700'
      });
    }
  );

  sk.arrow([[302, 242], [358, 242]], { color: PALETTE.washRed, width: 2.5 });

  // Box 2: Plux Taps Approve to Make It Stop
  sk.card(364, 130, 236, 224, {
    fill: '#fde8e4',
    stroke: PALETTE.washRed,
    radius: 14
  });
  sk.badge(482, 130, '2. SLEEPY MISTAKE', '#f7b7ad', {
    size: 13,
    font: 'mono',
    color: PALETTE.washRed
  });
  sk.label(482, 190, 'Tapping “Approve” just to', { size: 16 });
  sk.label(482, 214, 'silence the buzzing — or', { size: 16 });
  sk.label(482, 238, 'reading the 6 digits aloud —', { size: 16, weight: '700' });
  sk.card(390, 264, 184, 54, { fill: '#fffdf7', radius: 8, shadow: false });
  sk.label(482, 297, 'OPENS THE VAULT ✗', {
    size: 16.5,
    font: 'mono',
    weight: '700',
    color: PALETTE.washRed
  });

  // Box 3: Correct Response
  sk.card(660, 130, 252, 224, { fill: '#e7efd9', radius: 14 });
  sk.badge(786, 130, '3. RIGHT RESPONSE', PALETTE.washSage, {
    size: 13,
    font: 'mono'
  });
  sk.label(786, 184, '1. Tap DENY & hang up ✓', {
    size: 16.5,
    weight: '700',
    color: '#264a34'
  });
  sk.label(786, 222, '2. Change that password', {
    size: 16.5,
    weight: '700',
    color: '#264a34'
  });
  sk.label(786, 246, '   IMMEDIATELY (because', { size: 15.5 });
  sk.label(786, 270, '   they already cracked', { size: 15.5 });
  sk.label(786, 294, '   Lock #1!) ✓', {
    size: 16,
    weight: '700',
    color: '#264a34'
  });

  DOODLES.characterPin(
    sk,
    482,
    404,
    'plux',
    'Plux: I tapped Approve nine times at 3 a.m. because I thought my phone was just asking if I was still handsome!'
  );

  // Bottom Banner
  sk.card(56, 478, 848, 52, { fill: PALETTE.washGoldBright, radius: 14, shadow: false });
  sk.label(
    480,
    510,
    'IRON LAW: Nobody legitimate on Earth will EVER ring or message you asking for your 2FA code.',
    { size: 16.5, weight: '700' }
  );
}

/* --------------------------------------------------------------------------
   SCENE 4: WHAT IF YOUR PHONE FALLS OFF A BOAT? (RECOVERY CODES)
   -------------------------------------------------------------------------- */
function drawRecoveryCodes(sk) {
  sk.label(480, 42, 'STEP 4: “WHAT IF MY PHONE DROWNS?” — SAVE RECOVERY CODES', {
    size: 20,
    font: 'serif'
  });
  sk.label(
    480,
    68,
    'Every 2FA setup hands you emergency spare keys. Keep them safe and a dead phone never traps you.',
    { size: 17, color: PALETTE.inkSoft }
  );

  // Box 1: Phone Destroyed
  sk.card(48, 134, 242, 240, { fill: '#e6eff6', radius: 14 });
  sk.badge(169, 134, '1. PHONE OVERBOARD', '#c7d9e8', { size: 13, font: 'mono' });
  sk.label(169, 190, 'Phone dropped in harbour,', { size: 16 });
  sk.label(169, 216, 'stolen, or screen smashed.', { size: 16, weight: '700' });
  sk.inkStroke([[72, 242], [266, 242]], { width: 1.1, color: PALETTE.inkSoft });
  sk.label(169, 280, 'Without a backup plan,', { size: 15.5 });
  sk.label(169, 304, 'proving you are you takes', { size: 15.5 });
  sk.label(169, 328, 'weeks of ID checks.', { size: 15.5, color: PALETTE.washRed });

  sk.arrow([[296, 254], [360, 254]], { color: PALETTE.greenOk, width: 2.5 });
  sk.label(328, 234, 'Rescued\nby', { size: 14, color: PALETTE.greenOk, weight: '700' });

  // Box 2: Printed / Vaulted Recovery Codes Sheet
  sk.group(
    'class="iw-hit" data-quip="Those 8–10 scratch-code strings shown when you turn on 2FA are gold! Save them in your Password Vault or print them at home."',
    () => {
      sk.card(366, 134, 244, 240, { fill: PALETTE.washGoldBright, radius: 14 });
      sk.badge(488, 134, '2. BACKUP RECOVERY CODES', PALETTE.washCream, {
        size: 12,
        font: 'mono'
      });
      sk.card(382, 174, 212, 98, { fill: '#fffdf7', radius: 8, shadow: false });
      sk.label(488, 202, '8492-7710 · 3309-1184', {
        size: 12.5,
        font: 'mono',
        weight: '700'
      });
      sk.label(488, 226, '6104-9921 · 5582-0047', {
        size: 12.5,
        font: 'mono',
        weight: '700'
      });
      sk.label(488, 252, '(Single-use spare keys)', {
        size: 14,
        color: PALETTE.inkSoft
      });
      sk.label(488, 308, 'Stored in Password Vault', { size: 16, weight: '700' });
      sk.label(488, 332, 'or printed in home drawer ✓', {
        size: 15.5,
        color: '#264a34',
        weight: '700'
      });
    }
  );

  sk.arrow([[616, 254], [674, 254]], { color: PALETTE.greenOk, width: 2.5 });

  // Box 3: Back Online Fast
  sk.card(680, 134, 232, 240, { fill: '#e7efd9', radius: 14 });
  sk.badge(796, 134, '3. BACK IN 60 SECS', PALETTE.washSage, {
    size: 13,
    font: 'mono'
  });
  sk.label(796, 192, 'Click “Use backup code”', { size: 16, weight: '700' });
  sk.label(796, 218, 'on your replacement phone', { size: 16 });
  sk.label(796, 244, 'or laptop.', { size: 16 });
  sk.inkStroke([[702, 270], [890, 270]], { width: 1.1, color: PALETTE.inkSoft });
  sk.label(796, 306, 'Pair new authenticator', { size: 15.5 });
  sk.label(796, 332, 'or spare security key ✓', {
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
    'Todd: Someone rang asking for my 6-digit code so I asked ChatGPT if his voice sounded sincere, and while it generated pros & cons he drained my account!'
  );
  sk.card(154, 438, 770, 76, { fill: '#fffdf7', radius: 14 });
  sk.label(
    539,
    470,
    'Turn on Cloud Backup inside your Authenticator App (or pair a second device / spare YubiKey).',
    { size: 16, weight: '700', color: PALETTE.washRed }
  );
  sk.label(
    539,
    496,
    'Print your Recovery Codes alongside your 4-word Master Passphrase and keep both safe at home.',
    { size: 15.5, color: PALETTE.inkSoft }
  );
}

export function initTwoFaPage() {
  return mountInteractiveDiagram({
    svgEl: document.getElementById('twofa-svg'),
    statusEl: document.getElementById('diagram-status'),
    controlsEl: document.getElementById('diagram-controls'),
    modeTabsEl: document.getElementById('diagram-tabs'),
    logicModalEl: document.getElementById('logic-modal'),
    states: TWO_FA_STATES,
    initialState: 'plux_myth',
    sequence: [
      'plux_myth',
      'two_types_proof',
      'good_better_best',
      'push_fatigue_trap',
      'recovery_codes'
    ],
    renderState: renderTwoFaDiagram,
    rules: TWO_FA_RULES,
    mermaidText: TWO_FA_MMD
  });
}
