/**
 * Chapter 5 Interactive Ink & Wash Diagram: VPN
 * Comparing Plux's stupid "Very Private Number #7 doorknob sign" fantasy
 * against an encrypted transit tunnel, how a VPN shifts trust rather than erasing identity,
 * what YouTube sponsorship ads exaggerate, and when a VPN actually protects you.
 */

import {
  PALETTE,
  createSketchCanvas,
  DOODLES,
  mountInteractiveDiagram
} from '../engine/ink-wash.js';

export const VPN_MMD = `stateDiagram-v2
  [*] --> what_tunnel_does
  plux_myth: Plux's Delusion (Very Private Number #7 Sign)
  what_tunnel_does: 1. Encrypted Tunnel Past Cafe Wi-Fi & Local ISP
  trust_shift: 2. Trust Shift (VPN Provider Sees Exit Traffic)
  what_vpn_cant_stop: 3. Three Attacks a VPN Cannot Stop at All
  when_to_use: 4. When to Use One vs. Free VPN Traps

  plux_myth --> what_tunnel_does: Reality check
  what_tunnel_does --> trust_shift: Who sees the other end?
  trust_shift --> what_vpn_cant_stop: Test against phishing & tracking
  what_tunnel_does --> what_vpn_cant_stop: Test YouTube ad claims
  what_vpn_cant_stop --> when_to_use: Practical verdict
  when_to_use --> what_tunnel_does: Replay from Step 1`;

export const VPN_RULES = [
  {
    title: 'Rule 1: A VPN encrypts the first leg of transit—not the destination',
    plain:
      'A Virtual Private Network wraps an encrypted pipe between your device and the VPN company’s server. Anyone sharing airport Wi-Fi only sees scrambled noise, and the website sees the VPN server’s IP address instead of yours.',
    proof:
      'Once your traffic exits the VPN server onto the public internet, it relies on standard HTTPS to reach the website.'
  },
  {
    title: 'Rule 2: Using a VPN shifts trust from your ISP to the VPN operator',
    plain:
      'Your local internet provider can no longer see which domains you visit, but the VPN server unwrapping your packets CAN see where you connect and when.',
    proof:
      '“Free Unlimited VPN” apps monetise that visibility by selling browsing logs or routing strangers’ traffic through your home IP.'
  },
  {
    title: 'Rule 3: A VPN does NOT stop phishing, malware, or logged-in account tracking',
    plain:
      'Hiding your IP address does nothing once you sign into Facebook or Google, and if you type your password into a fake scam page, the VPN faithfully delivers it to the scammer through an encrypted pipe.',
    proof:
      'Most modern websites already use HTTPS encryption; a VPN adds privacy against local network snoopers and IP profiling, not cyber-immortality.'
  }
];

export const VPN_STATES = {
  plux_myth: {
    tag: 'Plux’s Delusion',
    caption:
      '<strong>What Plux thinks happens:</strong> You register a “Very Private Number” (like the number 7), tape it to your router like a hotel Do-Not-Disturb sign, and international hackers tip their hats and leave you alone. <em>(Click anything in the drawing!)</em>',
    actions: [
      { label: 'Show how it actually works →', to: 'what_tunnel_does' }
    ]
  },
  what_tunnel_does: {
    tag: 'Step 1 of 4 · The Tunnel',
    caption:
      '<strong>Virtual Private Network:</strong> A VPN wraps an encrypted tunnel around your connection from your phone or laptop to a remote server—shielding you from sketchy hotel/cafe Wi-Fi snoopers and masking your home IP address.',
    actions: [
      { label: 'Next: Who sees the other end? →', to: 'trust_shift' },
      { label: '🚨 Test YouTube VPN ad claims →', to: 'what_vpn_cant_stop', variant: 'danger' },
      { label: 'See Plux’s Private Number version', to: 'plux_myth' }
    ]
  },
  trust_shift: {
    tag: 'Step 2 of 4 · Trust Shift',
    caption:
      '<strong>It moves trust, it doesn’t erase it:</strong> Instead of your local internet provider seeing which websites you connect to, the company running the VPN server gets that view instead.',
    actions: [
      { label: 'Next: What a VPN CANNOT stop →', to: 'what_vpn_cant_stop', variant: 'danger' },
      { label: 'Skip to practical guide →', to: 'when_to_use' }
    ]
  },
  what_vpn_cant_stop: {
    tag: 'Step 3 of 4 · Ad Mythbuster',
    caption:
      '<strong>What screaming YouTube sponsors omit:</strong> A VPN cannot save you from fake phishing websites, dodgy downloads, browser cookies, or tracking on sites where you literally log in with your own name.',
    actions: [
      { label: 'Next: When you actually need one →', to: 'when_to_use' },
      { label: 'Back to Trust Shift', to: 'trust_shift' }
    ]
  },
  when_to_use: {
    tag: 'Step 4 of 4 · When To Use',
    caption:
      '<strong>The sane adult verdict:</strong> Great on public Wi-Fi, great for remote work, handy for basic IP privacy—just pay a reputable provider a few dollars or don’t use one at all.',
    actions: [
      { label: '↺ Replay from Step 1', to: 'what_tunnel_does' },
      { label: 'See Plux’s Private Number again', to: 'plux_myth' }
    ]
  }
};

export function renderVpnDiagram(stateId) {
  const sk = createSketchCanvas(2030);

  // Corner registration marks
  sk.inkStroke([[18, 34], [18, 18], [34, 18]], { width: 1.5, color: PALETTE.inkSoft, overshoot: 0 });
  sk.inkStroke([[926, 18], [942, 18], [942, 34]], { width: 1.5, color: PALETTE.inkSoft, overshoot: 0 });
  sk.inkStroke([[18, 526], [18, 542], [34, 542]], { width: 1.5, color: PALETTE.inkSoft, overshoot: 0 });
  sk.inkStroke([[926, 542], [942, 542], [942, 526]], { width: 1.5, color: PALETTE.inkSoft, overshoot: 0 });

  if (stateId === 'plux_myth') {
    drawPluxVpnMyth(sk);
  } else if (stateId === 'what_tunnel_does') {
    drawTunnelReality(sk);
  } else if (stateId === 'trust_shift') {
    drawTrustShift(sk);
  } else if (stateId === 'what_vpn_cant_stop') {
    drawWhatVpnCantStop(sk);
  } else if (stateId === 'when_to_use') {
    drawWhenToUse(sk);
  }

  return sk.build();
}

/* --------------------------------------------------------------------------
   SCENE 0: PLUX'S "VERY PRIVATE NUMBER" DO-NOT-DISTURB SIGN
   -------------------------------------------------------------------------- */
function drawPluxVpnMyth(sk) {
  sk.label(480, 42, 'FIG 5A. HOW PLUX GENUINELY BELIEVES A VPN WORKS', {
    size: 21,
    font: 'serif'
  });
  sk.label(480, 68, '(Russian ransomware gangs do not respect a “Please Do Not Disturb” sign)', {
    size: 17.5,
    color: PALETTE.washRed
  });

  // Left: Plux's Router with Hotel Doorknob Sign
  sk.group(
    'class="iw-hit" data-quip="Plux: Seven is the most private number! Nobody ever suspects seven!"',
    () => {
      sk.card(54, 156, 250, 222, { fill: PALETTE.washGoldBright, radius: 16 });
      sk.disc(179, 188, 18, PALETTE.paper, { width: 2.0 });
      sk.badge(179, 156, 'DOORKNOB HANGER ON ROUTER', PALETTE.washCream, {
        size: 12.5,
        font: 'mono'
      });
      sk.label(179, 234, 'VERY PRIVATE', { size: 19, font: 'serif' });
      sk.label(179, 262, 'NUMBER: #7', {
        size: 24,
        font: 'mono',
        weight: '700',
        color: PALETTE.washRed
      });
      sk.inkStroke([[82, 282], [276, 282]], { width: 1.2, color: PALETTE.inkSoft });
      sk.label(179, 314, '“Dear Internet: I would', { size: 16.5 });
      sk.label(179, 338, 'like to be left alone.”', { size: 16.5, weight: '700' });
    }
  );

  // Middle bouncing polite arrow
  sk.arrow([[314, 272], [440, 272], [385, 326]], {
    color: PALETTE.washTeal,
    dashed: true,
    width: 2.3
  });
  sk.label(384, 254, '“Polite refusal”', { size: 15, color: PALETTE.inkSoft });

  // Right: Polite Apologetic Hackers Turning Around
  sk.group(
    'class="iw-hit" data-quip="Charles: Yes, Plux, cybercrime syndicates famously abide by the Geneva Convention of Polite Numbers."',
    () => {
      sk.card(554, 178, 352, 198, { fill: '#e6eff6', radius: 14 });
      sk.badge(730, 178, 'IMAGINARY POLITE HACKERS', '#c7d9e8', {
        size: 13,
        font: 'mono'
      });
      sk.label(730, 230, '“Whoa, stop the botnet, boys!', {
        size: 17.5,
        weight: '700'
      });
      sk.label(730, 258, 'This gentleman registered', { size: 17 });
      sk.label(730, 286, 'Very Private Number #7!', {
        size: 17.5,
        weight: '700',
        color: PALETTE.washRed
      });
      sk.label(730, 324, 'Tip your balaclavas and move along!”', {
        size: 16,
        color: PALETTE.inkSoft
      });
    }
  );

  // Tilted Red Stamp: 100% BULLSH*T
  sk.group('class="iw-hit" data-goto="what_tunnel_does"', () => {
    sk.group('transform="rotate(-8 438 144)"', () => {
      sk.card(331, 112, 214, 64, {
        fill: '#fde6e1',
        stroke: PALETTE.washRed,
        width: 3.2,
        radius: 10
      });
      sk.label(438, 143, '100% BULLSH*T', {
        size: 23,
        font: 'mono',
        weight: '700',
        color: PALETTE.washRed
      });
      sk.label(438, 165, '(Click for actual reality →)', {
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
    'Plux: Don’t pick number 4—everybody picks 4 and then you accidentally share a bank account!'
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
   SCENE 1: WHAT A VPN TUNNEL ACTUALLY DOES
   -------------------------------------------------------------------------- */
function drawTunnelReality(sk) {
  sk.label(480, 42, 'STEP 1: IT WRAPS AN ENCRYPTED PIPE TO A REMOTE SERVER', {
    size: 20.5,
    font: 'serif'
  });
  sk.label(
    480,
    68,
    'Local Wi-Fi snoopers can’t see inside the pipe, and websites see the VPN server’s address instead of yours.',
    { size: 17, color: PALETTE.inkSoft }
  );

  // Left: Your Device on Public Wi-Fi
  sk.card(42, 168, 174, 158, { fill: '#e7efd9', radius: 14 });
  sk.badge(129, 168, 'YOUR LAPTOP', PALETTE.washSage, { size: 12.5, font: 'mono' });
  sk.label(129, 218, 'Airport / Hotel', { size: 16.5, weight: '700' });
  sk.label(129, 242, 'Free Wi-Fi', { size: 16.5 });
  sk.label(129, 282, 'Real IP: 101.18.x.x', {
    size: 13.5,
    font: 'mono',
    color: PALETTE.inkSoft
  });

  // Top Snooper Blocked above the Pipe!
  sk.group(
    'class="iw-hit" data-quip="Anyone sniffing packets on untrusted hotel or cafe Wi-Fi only sees encrypted gibberish heading to one IP."',
    () => {
      sk.card(294, 108, 206, 72, { fill: '#fde8e4', radius: 10, shadow: false });
      sk.label(397, 136, 'CAFE WI-FI SNOOPER', {
        size: 13.5,
        font: 'mono',
        weight: '700',
        color: PALETTE.washRed
      });
      sk.label(397, 160, 'Blocked by tunnel ✓', {
        size: 15.5,
        weight: '700',
        color: '#264a34'
      });
    }
  );

  // Heavy Hatched Encrypted Steel Tunnel Pipe across the middle
  sk.group(
    'class="iw-hit" data-quip="Cooper: Think of it like running steel conduit through a public hallway so nobody can tap the inner cable."',
    () => {
      sk.card(224, 210, 344, 74, { fill: '#c8d5e0', radius: 14, width: 2.6 });
      sk.hatchRect(228, 214, 336, 66, { step: 12, opacity: 0.18 });
      sk.label(396, 244, 'ENCRYPTED VPN TUNNEL', {
        size: 15.5,
        font: 'mono',
        weight: '700'
      });
      sk.label(396, 268, '(Scrambled transit pipe →)', {
        size: 15,
        color: '#264a34',
        weight: '700'
      });
    }
  );

  DOODLES.characterPin(
    sk,
    396,
    376,
    'cooper',
    'Cooper: Conduit protects the wire from the room it passes through. Doesn’t stop you wiring a toaster into a bathtub at the far end.'
  );

  // VPN Exit Server
  sk.group(
    'class="iw-hit" data-quip="The VPN server unwraps the outer tunnel and forwards your request using ITS own IP address."',
    () => {
      sk.card(578, 162, 168, 170, { fill: PALETTE.washGoldBright, radius: 14 });
      sk.badge(662, 162, 'VPN SERVER', PALETTE.washCream, { size: 12.5, font: 'mono' });
      sk.label(662, 214, 'Unwraps pipe', { size: 16, weight: '700' });
      sk.label(662, 238, 'in Sydney / Perth', { size: 15.5 });
      sk.label(662, 280, 'VPN IP: 45.82.x.x', {
        size: 13.5,
        font: 'mono',
        weight: '700'
      });
    }
  );

  sk.arrow([[752, 247], [790, 247]], { color: PALETTE.greenOk, width: 2.4 });

  // Destination Website
  sk.card(796, 174, 122, 146, { fill: PALETTE.washCream, radius: 12 });
  sk.label(857, 222, 'WEBSITE', { size: 14.5, font: 'mono', weight: '700' });
  sk.label(857, 252, 'Sees VPN IP', { size: 15, color: '#264a34', weight: '700' });
  sk.label(857, 276, '(45.82.x.x)', { size: 13.5, font: 'mono' });

  // Bottom Banner
  sk.card(56, 474, 848, 56, { fill: '#e6f0e6', radius: 14, shadow: false });
  sk.label(
    480,
    509,
    'WHAT IT GENUINELY SOLVES: Protects untrusted public Wi-Fi hops and hides your home IP address from sites.',
    { size: 16, weight: '700', color: '#264a34' }
  );
}

/* --------------------------------------------------------------------------
   SCENE 2: TRUST SHIFT (ISP VS MYSTERY VPN COMPANY)
   -------------------------------------------------------------------------- */
function drawTrustShift(sk) {
  sk.label(480, 42, 'STEP 2: A VPN DOESN’T DELETE TRUST — IT MOVES IT', {
    size: 20.5,
    font: 'serif'
  });
  sk.label(
    480,
    68,
    'Whoever operates the tunnel exit sees which websites you connect to. Choose wisely.',
    { size: 17.5, color: PALETTE.inkSoft }
  );

  // TOP ROW: Without VPN
  sk.card(48, 118, 176, 118, { fill: PALETTE.washCream, radius: 12 });
  sk.badge(136, 118, 'WITHOUT VPN', '#dde5ec', { size: 12.5, font: 'mono' });
  sk.label(136, 172, 'Your Home Wi-Fi', { size: 17, weight: '700' });
  sk.label(136, 198, '(HTTPS still active)', { size: 15, color: PALETTE.inkSoft });

  sk.arrow([[230, 177], [308, 177]], { color: PALETTE.ink, width: 2.3 });

  sk.card(314, 118, 258, 118, { fill: '#e6eff6', radius: 12 });
  sk.label(443, 158, 'YOUR INTERNET PROVIDER', {
    size: 14.5,
    font: 'mono',
    weight: '700'
  });
  sk.label(443, 186, 'Can see which domains you', { size: 16 });
  sk.label(443, 210, 'visit (not HTTPS passwords)', { size: 15.5, color: PALETTE.inkSoft });

  sk.arrow([[578, 177], [652, 177]], { color: PALETTE.ink, width: 2.3 });

  sk.card(658, 132, 134, 90, { fill: '#e7efd9', radius: 12 });
  sk.label(725, 183, 'WEBSITES', { size: 15.5, font: 'mono', weight: '700' });

  // BOTTOM ROW: With a Sketchy "Free" VPN
  sk.card(48, 294, 176, 132, { fill: '#e7efd9', radius: 12 });
  sk.badge(136, 294, 'WITH A VPN', PALETTE.washSage, { size: 12.5, font: 'mono' });
  sk.label(136, 348, 'Local ISP Blinded ✓', {
    size: 16,
    weight: '700',
    color: '#264a34'
  });
  sk.label(136, 376, '(ISP only sees tunnel)', { size: 15, color: PALETTE.inkSoft });

  sk.arrow([[230, 360], [308, 360]], { color: PALETTE.washRed, width: 2.4 });

  sk.group(
    'class="iw-hit" data-quip="Dozens of ‘100% Free VPN’ mobile apps have been caught selling full clickstreams or turning your phone into an exit node for criminals!"',
    () => {
      sk.card(314, 294, 258, 132, {
        fill: '#fde6e1',
        stroke: PALETTE.washRed,
        radius: 12,
        width: 2.4
      });
      sk.badge(443, 294, 'THE VPN OPERATOR', '#f7b7ad', {
        size: 12.5,
        font: 'mono',
        color: PALETTE.washRed
      });
      sk.label(443, 344, 'NOW sees every site exit!', {
        size: 16.5,
        weight: '700',
        color: PALETTE.washRed
      });
      sk.label(443, 372, 'Reputable paid VPN = no logs.', { size: 15.5 });
      sk.label(443, 398, '“Free VPN” = sells your data ✗', {
        size: 15.5,
        weight: '700',
        color: PALETTE.washRed
      });
    }
  );

  sk.arrow([[578, 360], [652, 360]], { color: PALETTE.ink, width: 2.3 });
  sk.card(658, 315, 134, 90, { fill: '#e7efd9', radius: 12 });
  sk.label(725, 366, 'WEBSITES', { size: 15.5, font: 'mono', weight: '700' });

  DOODLES.characterPin(
    sk,
    858,
    274,
    'charles',
    'Charles: Running thousands of global servers costs millions. If a VPN app is free, take one guess what they sell to pay the power bill.'
  );

  // Bottom Banner
  sk.card(56, 476, 848, 54, { fill: PALETTE.washGoldBright, radius: 14, shadow: false });
  sk.label(
    480,
    509,
    'GOLDEN RULE: Either use an audited paid VPN (like Mullvad, Proton, IVPN) — or use NO VPN at all.',
    { size: 16.5, weight: '700' }
  );
}

/* --------------------------------------------------------------------------
   SCENE 3: THREE THINGS A VPN CANNOT STOP (YOUTUBE AD MYTHBUSTER)
   -------------------------------------------------------------------------- */
function drawWhatVpnCantStop(sk) {
  sk.label(480, 42, 'STEP 3: THREE THINGS A VPN CANNOT PROTECT YOU FROM AT ALL', {
    size: 20,
    font: 'serif'
  });
  sk.label(
    480,
    68,
    'Ignore dramatic podcast ads — an encrypted tunnel does zero against any of these three:',
    { size: 17.5, color: PALETTE.inkSoft }
  );

  const myths = [
    {
      x: 48,
      badge: '1. PHISHING SCAMS',
      l1: 'Click a fake parcel SMS',
      l2: 'and type your card details?',
      l3: 'The VPN politely delivers',
      l4: 'your money to the thief ✗',
      quip: 'A VPN checks zero websites for honesty—it just carries your packets safely to the scammer’s doorstep!'
    },
    {
      x: 358,
      badge: '2. LOGGED-IN SITES',
      l1: 'Signed into Facebook,',
      l2: 'Google, TikTok, or eBay?',
      l3: 'They know it’s YOU because',
      l4: 'you literally logged in ✗',
      quip: 'Changing your IP address to Switzerland doesn’t fool Meta when you are logged into your own profile!'
    },
    {
      x: 668,
      badge: '3. VIRUSES & COOKIES',
      l1: 'Download a dodgy file or',
      l2: 'accept tracking cookies?',
      l3: 'They ride straight down',
      l4: 'the tunnel onto your PC ✗',
      quip: 'Tracking cookies and malware live on your device—wrapping the cable doesn’t wash them off.'
    }
  ];

  myths.forEach((m) => {
    sk.group(`class="iw-hit" data-quip="${m.quip}"`, () => {
      sk.card(m.x, 128, 244, 218, {
        fill: '#fde8e4',
        stroke: PALETTE.washRed,
        radius: 14
      });
      sk.badge(m.x + 122, 128, m.badge, '#f7b7ad', {
        size: 13,
        font: 'mono',
        color: PALETTE.washRed
      });
      sk.label(m.x + 122, 186, m.l1, { size: 16.5 });
      sk.label(m.x + 122, 212, m.l2, { size: 16.5, weight: '700' });
      sk.inkStroke([[m.x + 24, 238], [m.x + 220, 238]], {
        width: 1.1,
        color: PALETTE.washRed
      });
      sk.label(m.x + 122, 274, m.l3, { size: 16 });
      sk.label(m.x + 122, 302, m.l4, {
        size: 16.5,
        weight: '700',
        color: PALETTE.washRed
      });
    });
  });

  DOODLES.characterPin(
    sk,
    480,
    402,
    'plux',
    'Plux: Wait—the screaming man on YouTube promised a VPN would stop hackers, mosquitoes, and my ex-wife finding me!'
  );

  // Bottom Banner
  sk.card(56, 476, 848, 54, { fill: PALETTE.washGoldBright, radius: 14, shadow: false });
  sk.label(
    480,
    509,
    'ANALOGY: A VPN is an armoured van. Drive an armoured van straight into a scammer’s garage and you still lose.',
    { size: 16, weight: '700' }
  );
}

/* --------------------------------------------------------------------------
   SCENE 4: WHEN YOU ACTUALLY NEED ONE
   -------------------------------------------------------------------------- */
function drawWhenToUse(sk) {
  sk.label(480, 42, 'STEP 4: WHEN TO SWITCH IT ON vs. WHEN TO LEAVE IT ALONE', {
    size: 20.5,
    font: 'serif'
  });
  sk.label(
    480,
    68,
    'Treat a VPN like a raincoat — handy in bad weather, pointless in the shower.',
    { size: 17.5, color: PALETTE.inkSoft }
  );

  // Card 1: Turn It On
  sk.card(48, 132, 246, 242, { fill: '#e7efd9', radius: 14 });
  sk.badge(171, 132, 'SWITCH IT ON FOR', PALETTE.washSage, { size: 13, font: 'mono' });
  sk.label(171, 188, '• Airport, hotel & cafe', {
    size: 16.5,
    weight: '700',
    color: '#264a34'
  });
  sk.label(171, 212, '  shared public Wi-Fi ✓', { size: 16 });
  sk.label(171, 250, '• Logging remotely into', {
    size: 16.5,
    weight: '700',
    color: '#264a34'
  });
  sk.label(171, 274, '  your office network ✓', { size: 16 });
  sk.label(171, 314, '• Basic IP address privacy', {
    size: 16,
    weight: '700',
    color: '#264a34'
  });

  // Card 2: Already Covered at Home
  sk.card(366, 132, 244, 242, { fill: '#e6eff6', radius: 14 });
  sk.badge(488, 132, 'OPTIONAL AT HOME', '#c7d9e8', { size: 13, font: 'mono' });
  sk.label(488, 190, 'Modern banking, MyGov,', { size: 16.5 });
  sk.label(488, 216, 'and major shops already', { size: 16.5 });
  sk.label(488, 242, 'encrypt content via HTTPS.', {
    size: 16.5,
    weight: '700'
  });
  sk.inkStroke([[390, 268], [586, 268]], { width: 1.1, color: PALETTE.inkSoft });
  sk.label(488, 304, 'Tip: Turn VPN OFF if your', { size: 15.5 });
  sk.label(488, 328, 'bank blocks overseas IPs.', {
    size: 15.5,
    weight: '700'
  });

  // Card 3: Never Touch
  sk.card(680, 132, 232, 242, {
    fill: '#fde8e4',
    stroke: PALETTE.washRed,
    radius: 14
  });
  sk.badge(796, 132, 'NEVER INSTALL', '#f7b7ad', {
    size: 13,
    font: 'mono',
    color: PALETTE.washRed
  });
  sk.label(796, 190, '• “100% Free Unlimited”', {
    size: 16,
    weight: '700',
    color: PALETTE.washRed
  });
  sk.label(796, 216, '  app-store VPNs ✗', { size: 16 });
  sk.label(796, 256, '• Sketchy browser-only', {
    size: 16,
    weight: '700',
    color: PALETTE.washRed
  });
  sk.label(796, 282, '  proxy extensions ✗', { size: 16 });
  sk.label(796, 330, 'Worse than no VPN at all!', {
    size: 15.5,
    weight: '700',
    color: PALETTE.washRed
  });

  // Bottom Summary Strip with Todd Thought Cloud
  DOODLES.characterPin(
    sk,
    82,
    470,
    'todd',
    'Todd: I asked ChatGPT for a free VPN and installed ‘TurboDragon Free Proxy’—now the bank thinks I live in Minsk!'
  );
  sk.card(154, 438, 770, 76, { fill: '#fffdf7', radius: 14 });
  sk.label(
    539,
    470,
    'A Password Manager + 2FA protects you 10× more than any VPN ever advertised on YouTube.',
    { size: 16, weight: '700', color: PALETTE.washRed }
  );
  sk.label(
    539,
    496,
    'On the road? Using your own phone’s 4G/5G hotspot often beats sketchy free cafe Wi-Fi altogether.',
    { size: 15.5, color: PALETTE.inkSoft }
  );
}

export function initVpnPage() {
  return mountInteractiveDiagram({
    svgEl: document.getElementById('vpn-svg'),
    statusEl: document.getElementById('diagram-status'),
    controlsEl: document.getElementById('diagram-controls'),
    modeTabsEl: document.getElementById('diagram-tabs'),
    logicModalEl: document.getElementById('logic-modal'),
    states: VPN_STATES,
    initialState: 'plux_myth',
    sequence: [
      'plux_myth',
      'what_tunnel_does',
      'trust_shift',
      'what_vpn_cant_stop',
      'when_to_use'
    ],
    renderState: renderVpnDiagram,
    rules: VPN_RULES,
    mermaidText: VPN_MMD
  });
}
