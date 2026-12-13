/**
 * Chapter 8 Interactive Ink & Wash Diagram: ALGORITHM
 * Comparing Plux's stupid "tiny invisible clerk named Al Gorithm" fantasy
 * against micro-behaviour tracking formulas, outrage echo-chamber loops,
 * AI deepfake scam-ad targeting, and how to retrain or escape your feed.
 */

import {
  PALETTE,
  createSketchCanvas,
  DOODLES,
  mountInteractiveDiagram
} from '../engine/ink-wash.js';

export const ALGORITHM_MMD = `stateDiagram-v2
  [*] --> watch_signals
  plux_myth: Plux's Delusion (Tiny Clerk Named "Al Gorithm")
  watch_signals: 1. Micro-Behaviour Scoring Formula
  rabbit_hole: 2. Why Outrage & Extremes Beat Calm Facts
  scam_targeting: 3. How Scammers Use Ad Algorithms to Hunt Victims
  starve_the_beast: 4. How to Retrain or Escape Your Feed

  plux_myth --> watch_signals: Reality check
  watch_signals --> rabbit_hole: Pause on one rage-bait post
  rabbit_hole --> scam_targeting: How scammers buy the formula
  watch_signals --> scam_targeting: See targeted scam ads
  scam_targeting --> starve_the_beast: Break the loop
  starve_the_beast --> watch_signals: Replay from Step 1`;

export const ALGORITHM_RULES = [
  {
    title: 'Rule 1: Feed algorithms optimise for screen time and ad slots—not truth',
    plain:
      'A social-media ranking algorithm is a mathematical prediction model scoring millions of posts per second on one question: "Which post keeps this specific human staring at the screen for another 30 seconds?"',
    proof:
      'Fact-checking or arguing in the comments ("This is fake!") registers as high-value engagement, causing the formula to show you—and your contacts—ten times more of it.'
  },
  {
    title: 'Rule 2: Micro-hesitations train the model even when you never tap "Like"',
    plain:
      'Apps measure dwell time (how many milliseconds your thumb stops scrolling), replays, comment expansions, and late-night doomscrolling—building a behavioural profile without you clicking a single button.',
    proof:
      'Scrolling past calmly or tapping "Not Interested" starves the signal far faster than angry replies.'
  },
  {
    title: 'Rule 3: Scammers pay the exact same ad algorithm to hunt vulnerable targets',
    plain:
      'Criminals upload fake celebrity investment videos and pay the platform’s ad algorithm to automatically find users who recently searched retirement funds, debt relief, or cryptocurrency.',
    proof:
      'Seeing a polished ad inside a mainstream newsfeed means someone paid for placement—NOT that the platform verified it wasn’t a scam.'
  }
];

export const ALGORITHM_STATES = {
  plux_myth: {
    tag: 'Plux’s Delusion',
    caption:
      '<strong>What Plux thinks happens:</strong> Inside the internet sits a tiny, overworked clerk named “Al Gorithm” at a wooden desk, rubber-stamping every photo and knocking off at five o’clock. <em>(Click anything in the drawing!)</em>',
    actions: [
      { label: 'Show how it actually works →', to: 'watch_signals' }
    ]
  },
  watch_signals: {
    tag: 'Step 1 of 4 · The Formula',
    caption:
      '<strong>No tiny office worker—just ruthless maths:</strong> An Algorithm is an automated scoring recipe that measures every fraction of a second you pause on screen so it can predict what keeps you scrolling.',
    actions: [
      { label: 'Next: Why outrage hijacks your feed →', to: 'rabbit_hole' },
      { label: '🚨 How scammers weaponise it →', to: 'scam_targeting', variant: 'danger' },
      { label: 'See Plux’s clerk version', to: 'plux_myth' }
    ]
  },
  rabbit_hole: {
    tag: 'Step 2 of 4 · The Rage Loop',
    caption:
      '<strong>Why feeds turn unhinged so quickly:</strong> Calm, accurate news makes you nod and put your phone away. Outrageous nonsense makes you read eighty comments—which earns the app triple the ad money.',
    actions: [
      { label: '🚨 Next: Targeted scam ads in your feed →', to: 'scam_targeting', variant: 'danger' },
      { label: 'Skip to breaking the loop →', to: 'starve_the_beast' }
    ]
  },
  scam_targeting: {
    tag: 'Step 3 of 4 · Scam Radar',
    caption:
      '<strong>The cybersecurity danger nobody warns you about:</strong> Scammers pay the platform’s ad algorithm to automatically deliver AI-faked celebrity investment traps straight to users profiled as financially curious.',
    actions: [
      { label: 'Next: How to retrain your feed →', to: 'starve_the_beast' },
      { label: 'Back to Outrage Loop', to: 'rabbit_hole' }
    ]
  },
  starve_the_beast: {
    tag: 'Step 4 of 4 · Take Control',
    caption:
      '<strong>Starve the formula:</strong> Never argue with rage-bait, switch to chronological <em>Following</em> tabs where available, and treat every “too good to be true” feed advert as a paid trap.',
    actions: [
      { label: '↺ Replay from Step 1', to: 'watch_signals' },
      { label: 'See Plux’s tiny clerk again', to: 'plux_myth' }
    ]
  }
};

export function renderAlgorithmDiagram(stateId) {
  const sk = createSketchCanvas(2033);

  // Corner registration ticks
  sk.inkStroke([[18, 34], [18, 18], [34, 18]], { width: 1.5, color: PALETTE.inkSoft, overshoot: 0 });
  sk.inkStroke([[926, 18], [942, 18], [942, 34]], { width: 1.5, color: PALETTE.inkSoft, overshoot: 0 });
  sk.inkStroke([[18, 526], [18, 542], [34, 542]], { width: 1.5, color: PALETTE.inkSoft, overshoot: 0 });
  sk.inkStroke([[926, 542], [942, 542], [942, 526]], { width: 1.5, color: PALETTE.inkSoft, overshoot: 0 });

  if (stateId === 'plux_myth') {
    drawPluxClerkMyth(sk);
  } else if (stateId === 'watch_signals') {
    drawWatchSignals(sk);
  } else if (stateId === 'rabbit_hole') {
    drawRabbitHole(sk);
  } else if (stateId === 'scam_targeting') {
    drawScamTargeting(sk);
  } else if (stateId === 'starve_the_beast') {
    drawStarveTheBeast(sk);
  }

  return sk.build();
}

/* --------------------------------------------------------------------------
   SCENE 0: PLUX'S TINY INVISIBLE CLERK ("AL GORITHM")
   -------------------------------------------------------------------------- */
function drawPluxClerkMyth(sk) {
  sk.label(480, 42, 'FIG 8A. HOW PLUX GENUINELY BELIEVES AN ALGORITHM WORKS', {
    size: 20.5,
    font: 'serif'
  });
  sk.label(480, 68, '(There is no tiny public servant named “Al Gorithm” sorting TikTok by hand)', {
    size: 17.5,
    color: PALETTE.washRed
  });

  // Left: Tiny Wooden Cubicle Desk inside the Router
  sk.group(
    'class="iw-hit" data-quip="Plux: Nobody got likes on my fishing photo because Al took a two-hour lunch break!"',
    () => {
      sk.card(52, 174, 286, 206, { fill: '#efe2c6', radius: 14 });
      sk.badge(195, 174, 'TINY DESK INSIDE THE INTERNET', PALETTE.washGold, {
        size: 12.5,
        font: 'mono'
      });
      // Brass Desk Nameplate (no smiley face — pure storybook office prop!)
      sk.card(80, 210, 230, 48, { fill: '#cfa56e', radius: 8, shadow: false });
      sk.label(195, 233, 'MR AL GORITHM', { size: 16, font: 'serif', weight: '700' });
      sk.label(195, 250, 'Chief Feed-Sorting Clerk', { size: 13.5, font: 'mono' });

      // In-tray / Rubber Stamps
      sk.card(76, 276, 110, 74, { fill: '#fffdf7', radius: 8, shadow: false });
      sk.label(131, 304, 'IN-TRAY:', { size: 13.5, font: 'mono', weight: '700' });
      sk.label(131, 328, '9 Billion Videos', { size: 14.5, color: PALETTE.washRed, weight: '700' });

      sk.card(198, 276, 114, 74, { fill: '#fde6e1', radius: 8, shadow: false });
      sk.label(255, 304, 'DESK SIGN:', { size: 13.5, font: 'mono', weight: '700' });
      sk.label(255, 328, '“Back at 2:15”', { size: 15, weight: '700' });
    }
  );

  // Middle Conveyor Chute
  sk.arrow([[346, 278], [455, 312], [568, 278]], {
    color: PALETTE.inkSoft,
    dashed: true,
    width: 2.3
  });
  sk.label(458, 330, '“MANUAL WHEELBARROW FEED”', { size: 14, font: 'mono', weight: '700' });

  // Right: Hand-Picked Feed Delivery Box
  sk.group(
    'class="iw-hit" data-quip="Todd: I asked ChatGPT how fast a real human clerk would have to stamp posts—it said 420 million stamps per second!"',
    () => {
      sk.card(580, 182, 326, 196, { fill: '#e6eff6', radius: 14 });
      sk.badge(743, 182, 'AL’S PERSONAL CLIPBOARD', '#c7d9e8', {
        size: 13,
        font: 'mono'
      });
      sk.label(743, 234, '“Hmm, Plux tapped the router', { size: 16.5 });
      sk.label(743, 258, 'politely this morning — let’s', { size: 16.5 });
      sk.label(743, 284, 'send him three puppy videos', {
        size: 17,
        weight: '700'
      });
      sk.label(743, 310, 'and a miracle baldness cure!”', {
        size: 17,
        weight: '700',
        color: PALETTE.washRed
      });
      sk.label(743, 348, '(Sorted with a magnifying glass)', {
        size: 14.5,
        color: PALETTE.inkSoft
      });
    }
  );

  // Tilted Red Stamp: 100% BULLSH*T
  sk.group('class="iw-hit" data-goto="watch_signals"', () => {
    sk.group('transform="rotate(-8 460 144)"', () => {
      sk.card(353, 112, 214, 64, {
        fill: '#fde6e1',
        stroke: PALETTE.washRed,
        width: 3.2,
        radius: 10
      });
      sk.label(460, 143, '100% BULLSH*T', {
        size: 23,
        font: 'mono',
        weight: '700',
        color: PALETTE.washRed
      });
      sk.label(460, 165, '(Click for actual reality →)', {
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
    'Plux: Leave a peppermint next to your modem at Christmas so Al puts your posts at the top!'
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
   SCENE 1: MICRO-BEHAVIOUR SCORING FORMULA
   -------------------------------------------------------------------------- */
function drawWatchSignals(sk) {
  sk.label(480, 42, 'STEP 1: IT’S A FORMULA MEASURING EVERY SECOND YOU PAUSE', {
    size: 20.5,
    font: 'serif'
  });
  sk.label(
    480,
    68,
    'An algorithm is just a step-by-step maths recipe — social apps tune theirs to maximise screen time.',
    { size: 17, color: PALETTE.inkSoft }
  );

  // Box 1: Silent Thumb Signals
  sk.group(
    'class="iw-hit" data-quip="You don’t have to click Like! Stopping your thumb for 4 seconds tells the app your brain got hooked."',
    () => {
      sk.card(48, 128, 244, 222, { fill: '#e6eff6', radius: 14 });
      sk.badge(170, 128, '1. SILENT SIGNALS', '#c7d9e8', { size: 13, font: 'mono' });
      sk.label(170, 180, '• Thumb paused 4.3 secs', { size: 16 });
      sk.label(170, 208, '• Expanded angry replies', { size: 16, weight: '700' });
      sk.label(170, 236, '• Watched clip twice', { size: 16 });
      sk.label(170, 264, '• Scrolled at 11:45 PM', { size: 16 });
      sk.inkStroke([[72, 288], [268, 288]], { width: 1.1, color: PALETTE.inkSoft });
      sk.label(170, 320, 'Zero “Likes” needed!', {
        size: 15.5,
        weight: '700',
        color: PALETTE.washRed
      });
    }
  );

  sk.arrow([[298, 238], [356, 238]], { color: PALETTE.ink, width: 2.4 });

  // Box 2: The Prediction Engine
  sk.group(
    'class="iw-hit" data-quip="Notice what is NOT in the formula: ‘Is it accurate?’ or ‘Is this good for your blood pressure?’"',
    () => {
      sk.card(362, 128, 242, 222, { fill: PALETTE.washGoldBright, radius: 14 });
      sk.badge(483, 128, '2. RANKING RECIPE', PALETTE.washCream, {
        size: 13,
        font: 'mono'
      });
      sk.label(483, 180, 'Scores 10,000 candidate', { size: 16 });
      sk.label(483, 204, 'posts in 0.05 seconds:', { size: 16, weight: '700' });
      sk.card(382, 222, 202, 54, { fill: '#fffdf7', radius: 8, shadow: false });
      sk.label(483, 246, 'Pause ×4  +  Argue ×9', {
        size: 14,
        font: 'mono',
        weight: '700',
        color: PALETTE.washRed
      });
      sk.label(483, 266, '+ Advertiser Bid $$$', {
        size: 14,
        font: 'mono',
        weight: '700'
      });
      sk.label(483, 314, 'Goal: Keep eyes on ads.', { size: 16, weight: '700' });
    }
  );

  sk.arrow([[610, 238], [668, 238]], { color: PALETTE.washRed, width: 2.4 });

  // Box 3: Your Customised Feed
  sk.card(674, 128, 238, 222, { fill: PALETTE.washCream, radius: 14 });
  sk.badge(793, 128, '3. YOUR NEXT 50 POSTS', PALETTE.washSage, {
    size: 12.5,
    font: 'mono'
  });
  sk.label(793, 184, 'Queues up 20 more videos', { size: 16 });
  sk.label(793, 210, 'on that exact trigger', { size: 16, weight: '700' });
  sk.label(793, 236, 'with paid ads sandwiched', { size: 16 });
  sk.label(793, 262, 'every four swipes.', { size: 16 });
  sk.inkStroke([[698, 288], [888, 288]], { width: 1.1, color: PALETTE.inkSoft });
  sk.label(793, 320, 'Two neighbours see two', { size: 15, color: PALETTE.inkSoft });
  sk.label(793, 338, 'totally different worlds.', { size: 15, weight: '700' });

  DOODLES.characterPin(
    sk,
    483,
    404,
    'todd',
    'Todd: I paused on ONE video of a goat wearing pyjamas and now my entire worldview is pyjama goats!'
  );

  // Bottom Banner
  sk.card(56, 476, 848, 54, { fill: '#e6f0e6', radius: 14, shadow: false });
  sk.label(
    480,
    509,
    'KEY REALITY: Your feed is NOT “what everyone is talking about” — it’s a mirror tuned to your twitchiest habits.',
    { size: 16, weight: '700', color: '#264a34' }
  );
}

/* --------------------------------------------------------------------------
   SCENE 2: THE OUTRAGE & RABBIT-HOLE FEEDBACK LOOP
   -------------------------------------------------------------------------- */
function drawRabbitHole(sk) {
  sk.label(480, 42, 'STEP 2: WHY OUTRAGE & CONSPIRACIES BEAT BORING FACTS', {
    size: 20.5,
    font: 'serif'
  });
  sk.label(
    480,
    68,
    'The formula isn’t evil on purpose — it just noticed angry humans stay on the app five times longer.',
    { size: 17, color: PALETTE.inkSoft }
  );

  // Card 1: Boring True News
  sk.card(48, 128, 240, 222, { fill: '#e7efd9', radius: 14 });
  sk.badge(168, 128, 'CALM SENSIBLE POST', PALETTE.washSage, {
    size: 13,
    font: 'mono'
  });
  sk.label(168, 184, '“Roadworks finish Friday;', { size: 16 });
  sk.label(168, 208, 'drive carefully.”', { size: 16 });
  sk.inkStroke([[72, 234], [264, 234]], { width: 1.1, color: PALETTE.inkSoft });
  sk.label(168, 268, 'You read it in 2 seconds', { size: 15.5 });
  sk.label(168, 292, '& lock your phone.', { size: 15.5 });
  sk.label(168, 324, 'Ads shown: ZERO ($0.00)', {
    size: 15,
    font: 'mono',
    weight: '700',
    color: PALETTE.inkSoft
  });

  // Card 2: Outrage / Fake Bait
  sk.group(
    'class="iw-hit" data-quip="Typing ‘You’re an idiot!’ under a bait post is the biggest favour you can possibly do for the spammer!"',
    () => {
      sk.card(356, 128, 248, 222, {
        fill: '#fde6e1',
        stroke: PALETTE.washRed,
        radius: 14
      });
      sk.badge(480, 128, 'UNHINGED RAGE-BAIT', '#f7b7ad', {
        size: 13,
        font: 'mono',
        color: PALETTE.washRed
      });
      sk.label(480, 182, 'Wild rumour or staged clip', { size: 16, weight: '700' });
      sk.label(480, 206, 'designed to infuriate you.', { size: 16 });
      sk.inkStroke([[380, 232], [580, 232]], { width: 1.1, color: PALETTE.washRed });
      sk.label(480, 266, 'You read 90 comments &', { size: 15.5 });
      sk.label(480, 290, 'type an angry correction!', { size: 15.5, weight: '700' });
      sk.label(480, 324, 'Ads shown: TWELVE ($$$)', {
        size: 15,
        font: 'mono',
        weight: '700',
        color: PALETTE.washRed
      });
    }
  );

  sk.arrow([[610, 238], [668, 238]], { color: PALETTE.washRed, width: 2.5 });

  // Card 3: Rabbit Hole Sealed
  sk.card(674, 128, 238, 222, {
    fill: '#fde8e4',
    stroke: PALETTE.washRed,
    radius: 14
  });
  sk.badge(793, 128, 'RABBIT HOLE SEALED', '#f7b7ad', {
    size: 13,
    font: 'mono',
    color: PALETTE.washRed
  });
  sk.label(793, 184, 'Formula sees 12× profit:', { size: 16, weight: '700' });
  sk.label(793, 214, 'Floods your entire week', { size: 16 });
  sk.label(793, 238, 'with angrier & more', { size: 16 });
  sk.label(793, 262, 'extreme versions until', { size: 16 });
  sk.label(793, 290, 'everyone looks crazy ✗', {
    size: 16.5,
    weight: '700',
    color: PALETTE.washRed
  });

  DOODLES.characterPin(
    sk,
    480,
    404,
    'charles',
    'Charles: Watching grown adults scream at staged rage-bait bots to boost someone else’s ad CPM is physically painful.'
  );

  // Bottom Banner
  sk.card(56, 476, 848, 54, { fill: PALETTE.washGoldBright, radius: 14, shadow: false });
  sk.label(
    480,
    509,
    'TRAP CHECK: If a post makes you furious within three seconds, somebody engineered it to harvest your attention.',
    { size: 16, weight: '700' }
  );
}

/* --------------------------------------------------------------------------
   SCENE 3: HOW SCAMMERS WEAPONISE AD ALGORITHMS
   -------------------------------------------------------------------------- */
function drawScamTargeting(sk) {
  sk.label(480, 42, 'STEP 3: HOW SCAMMERS HIRE THE ALGORITHM TO HUNT VICTIMS', {
    size: 20,
    font: 'serif'
  });
  sk.label(
    480,
    68,
    'Criminal syndicates buy social-media ad slots and let the platform’s AI find who will click.',
    { size: 17, color: PALETTE.inkSoft }
  );

  // Box 1: Behavioural Profile
  sk.card(48, 130, 244, 224, { fill: '#e6eff6', radius: 14 });
  sk.badge(170, 130, '1. YOUR AD DOSSIER', '#c7d9e8', { size: 13, font: 'mono' });
  sk.label(170, 184, 'Platform already tagged:', { size: 16 });
  sk.label(170, 214, '• Over 45, owns home', { size: 16, weight: '700' });
  sk.label(170, 240, '• Clicked super / shares', { size: 16 });
  sk.label(170, 266, '• Browses late at night', { size: 16 });
  sk.label(170, 314, '(Sold to highest bidder)', {
    size: 15,
    color: PALETTE.inkSoft
  });

  sk.arrow([[298, 242], [356, 242]], { color: PALETTE.washRed, width: 2.5 });

  // Box 2: AI Deepfake Celebrity Scam Ad
  sk.group(
    'class="iw-hit" data-quip="Those ‘Newsreader reveals secret passive-income loophole!’ clips are 100% AI voice-clones paid for by overseas scam call-centres."',
    () => {
      sk.card(362, 130, 244, 224, {
        fill: '#fde6e1',
        stroke: PALETTE.washRed,
        radius: 14
      });
      sk.badge(484, 130, '2. PAID DEEPFAKE AD', '#f7b7ad', {
        size: 13,
        font: 'mono',
        color: PALETTE.washRed
      });
      sk.label(484, 184, 'Scammer uploads AI-faked', { size: 16 });
      sk.label(484, 208, 'TV host or billionaire:', { size: 16, weight: '700' });
      sk.card(382, 228, 204, 54, { fill: '#fffdf7', radius: 8, shadow: false });
      sk.label(484, 252, '“Turn $350 into $9,000', {
        size: 14.5,
        weight: '700',
        color: PALETTE.washRed
      });
      sk.label(484, 272, 'on Secret Gov App!”', {
        size: 14.5,
        weight: '700',
        color: PALETTE.washRed
      });
      sk.label(484, 318, 'Slips past automated checks!', { size: 15 });
    }
  );

  sk.arrow([[612, 242], [668, 242]], { color: PALETTE.washRed, width: 2.5 });

  // Box 3: Delivered Right Between Family Photos
  sk.card(674, 130, 238, 224, {
    fill: '#fde8e4',
    stroke: PALETTE.washRed,
    radius: 14
  });
  sk.badge(793, 130, '3. PRECISION TRAP', '#f7b7ad', {
    size: 13,
    font: 'mono',
    color: PALETTE.washRed
  });
  sk.label(793, 186, 'Appears right inside your', { size: 16 });
  sk.label(793, 212, 'trusted daily newsfeed.', { size: 16, weight: '700' });
  sk.inkStroke([[698, 238], [888, 238]], { width: 1.1, color: PALETTE.washRed });
  sk.label(793, 274, 'Click once → formula', { size: 15.5 });
  sk.label(793, 298, 'sends you TWENTY more', {
    size: 15.5,
    weight: '700',
    color: PALETTE.washRed
  });
  sk.label(793, 322, 'scam ads all week ✗', {
    size: 16,
    weight: '700',
    color: PALETTE.washRed
  });

  DOODLES.characterPin(
    sk,
    484,
    404,
    'plux',
    'Plux: Wait—if a famous TV presenter is on Facebook promising me free solar panels and Bitcoin, it CAN’T be fake!'
  );

  // Bottom Banner
  sk.card(56, 478, 848, 52, { fill: '#fde8e4', radius: 14, shadow: false });
  sk.label(
    480,
    510,
    'SURVIVAL RULE: Assume 100% of celebrity investment, crypto, and “80%-off clearance” social-feed ads are scams.',
    { size: 15.5, weight: '700', color: PALETTE.washRed }
  );
}

/* --------------------------------------------------------------------------
   SCENE 4: HOW TO RETRAIN (OR ESCAPE) YOUR FEED
   -------------------------------------------------------------------------- */
function drawStarveTheBeast(sk) {
  sk.label(480, 42, 'STEP 4: THREE MOVES TO PUT YOUR FEED BACK ON A LEASH', {
    size: 20.5,
    font: 'serif'
  });
  sk.label(
    480,
    68,
    'Since your clicks and pauses train the formula, changing your habits rewires what it serves you.',
    { size: 17, color: PALETTE.inkSoft }
  );

  // Move 1
  sk.card(48, 132, 246, 240, { fill: '#e7efd9', radius: 14 });
  sk.badge(171, 132, '1. SCROLL PAST COLD', PALETTE.washSage, {
    size: 13,
    font: 'mono'
  });
  sk.label(171, 188, 'Never comment to argue', { size: 16.5, weight: '700' });
  sk.label(171, 212, 'with obvious rage-bait.', { size: 16.5 });
  sk.inkStroke([[72, 238], [270, 238]], { width: 1.1, color: PALETTE.inkSoft });
  sk.label(171, 274, 'Tap the three dots (•••)', { size: 16 });
  sk.label(171, 298, '→ “Not Interested” or', {
    size: 16,
    weight: '700',
    color: '#264a34'
  });
  sk.label(171, 322, '“Hide Ad” immediately ✓', {
    size: 16,
    weight: '700',
    color: '#264a34'
  });

  // Move 2
  sk.card(364, 132, 246, 240, { fill: '#e6eff6', radius: 14 });
  sk.badge(487, 132, '2. USE “FOLLOWING”', '#c7d9e8', { size: 13, font: 'mono' });
  sk.label(487, 188, 'Get off the “For You”', { size: 16.5, weight: '700' });
  sk.label(487, 212, 'slot-machine tab.', { size: 16.5 });
  sk.inkStroke([[388, 238], [586, 238]], { width: 1.1, color: PALETTE.inkSoft });
  sk.label(487, 274, 'Switch to chronological', { size: 16 });
  sk.label(487, 298, 'Feeds / Favourites /', { size: 16 });
  sk.label(487, 322, 'Subscriptions only ✓', {
    size: 16,
    weight: '700',
    color: '#264a34'
  });

  // Move 3
  sk.card(680, 132, 232, 240, { fill: '#e7efd9', radius: 14 });
  sk.badge(796, 132, '3. RESET AD TOPICS', PALETTE.washSage, {
    size: 13,
    font: 'mono'
  });
  sk.label(796, 188, 'Open Ad Preferences in', { size: 16 });
  sk.label(796, 212, 'Google, Meta & TikTok:', { size: 16, weight: '700' });
  sk.inkStroke([[702, 238], [890, 238]], { width: 1.1, color: PALETTE.inkSoft });
  sk.label(796, 274, 'Turn OFF personalised', { size: 15.5 });
  sk.label(796, 298, 'ad tracking & clear your', { size: 15.5 });
  sk.label(796, 322, 'watch history clean ✓', {
    size: 16,
    weight: '700',
    color: '#264a34'
  });

  // Bottom Summary Strip with Cooper Thought Cloud
  DOODLES.characterPin(
    sk,
    82,
    470,
    'cooper',
    'Cooper: Looked up ONE replacement hinge for a tool canopy and for six months the internet decided hinges are my entire religion.'
  );
  sk.card(154, 438, 770, 76, { fill: '#fffdf7', radius: 14 });
  sk.label(
    539,
    470,
    'Remember: An algorithm has zero conscience — it just serves whatever kept you staring yesterday.',
    { size: 16, weight: '700', color: PALETTE.washRed }
  );
  sk.label(
    539,
    496,
    'Never buy investments, miracle cures, or “closing-down bargains” out of a social-media feed.',
    { size: 15.5, color: PALETTE.inkSoft }
  );
}

export function initAlgorithmPage() {
  return mountInteractiveDiagram({
    svgEl: document.getElementById('algo-svg'),
    statusEl: document.getElementById('diagram-status'),
    controlsEl: document.getElementById('diagram-controls'),
    modeTabsEl: document.getElementById('diagram-tabs'),
    logicModalEl: document.getElementById('logic-modal'),
    states: ALGORITHM_STATES,
    initialState: 'plux_myth',
    sequence: [
      'plux_myth',
      'watch_signals',
      'rabbit_hole',
      'scam_targeting',
      'starve_the_beast'
    ],
    renderState: renderAlgorithmDiagram,
    rules: ALGORITHM_RULES,
    mermaidText: ALGORITHM_MMD
  });
}
