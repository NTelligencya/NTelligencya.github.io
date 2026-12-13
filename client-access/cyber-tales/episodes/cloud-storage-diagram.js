/**
 * Chapter 4 Interactive Ink & Wash Diagram: CLOUD STORAGE
 * Comparing Plux's stupid "files float up into tropical storm clouds" fantasy
 * against underground fibre trenches + giant server warehouses, why live sync != backup,
 * how "Anyone with the link" leaks private folders, and why weak logins undo armed data centres.
 */

import {
  PALETTE,
  createSketchCanvas,
  DOODLES,
  mountInteractiveDiagram
} from '../engine/ink-wash.js';

export const CLOUD_STORAGE_MMD = `stateDiagram-v2
  [*] --> warehouse_reality
  plux_myth: Plux's Delusion (Files Floating in Storm Clouds)
  warehouse_reality: 1. Underground Fibre -> Concrete Server Warehouse
  sync_vs_backup: 2. Live Sync Copies Deletions & Ransomware Instantly
  public_link_leak: 3. "Anyone With the Link" Leaks Private Folders
  account_lock: 4. Armed Warehouse Undone by Weak Password

  plux_myth --> warehouse_reality: Reality check
  warehouse_reality --> sync_vs_backup: Delete or infect a local file
  sync_vs_backup --> public_link_leak: Share a cloud folder
  warehouse_reality --> public_link_leak: Share a cloud folder
  public_link_leak --> account_lock: Check who guards the front door
  account_lock --> warehouse_reality: Replay from warehouse`;

export const CLOUD_STORAGE_RULES = [
  {
    title: 'Rule 1: “The Cloud” is physical hard drives in someone else’s warehouse',
    plain:
      'Files do not float through the atmosphere. They travel as pulses of light down underground and undersea fibre-optic cables onto spinning disks and SSDs inside massive air-conditioned warehouses.',
    proof:
      'Cut the trench fibre or lose internet access and you cannot reach cloud-only files unless you marked them "Available Offline".'
  },
  {
    title: 'Rule 2: Two-way Cloud Sync is NOT an offline backup',
    plain:
      'Live sync tools (OneDrive, iCloud, Dropbox, Google Drive) faithfully mirror every change across your devices—which means accidental deletions and ransomware-encrypted files mirror onto the cloud too.',
    proof:
      'Recovery relies on rolling back Version History / Recently Deleted within the 30-day window, or keeping an unplugged offline backup drive.'
  },
  {
    title: 'Rule 3: Most cloud breaches happen via “Anyone with the link” or weak logins',
    plain:
      'Attackers rarely break into Amazon, Microsoft, or Google’s concrete data centres—they walk through a reused password without 2FA, or find an unrestricted "Anyone with the link" URL forwarded into public view.',
    proof:
      'Restricting shares to specific invited email addresses + requiring 2FA makes a leaked URL useless to outsiders.'
  }
];

export const CLOUD_STORAGE_STATES = {
  plux_myth: {
    tag: 'Plux’s Delusion',
    caption:
      '<strong>What Plux thinks happens:</strong> Your spreadsheets evaporate upwards as warm Wi-Fi steam into a fluffy cumulus cloud, drift around the Territory sky, and rain back into a bucket when you press Download. <em>(Click anything in the drawing!)</em>',
    actions: [
      { label: 'Show how it actually works →', to: 'warehouse_reality' }
    ]
  },
  warehouse_reality: {
    tag: 'Step 1 of 4 · Physical Reality',
    caption:
      '<strong>Zero meteorology involved:</strong> “The Cloud” is a concrete warehouse crammed with thousands of servers, screaming air-conditioners, and kilometres of underground fibre cable that Cooper never stops complaining about.',
    actions: [
      { label: 'Next: Why Cloud Sync ≠ Backup →', to: 'sync_vs_backup' },
      { label: '🚨 Test “Anyone with the link” sharing →', to: 'public_link_leak', variant: 'danger' },
      { label: 'See Plux’s weather version', to: 'plux_myth' }
    ]
  },
  sync_vs_backup: {
    tag: 'Step 2 of 4 · The Sync Trap',
    caption:
      '<strong>Syncing mirrors disasters too:</strong> When you delete a folder on your phone—or ransomware scrambles your laptop—live sync dutifully updates the cloud to match within seconds.',
    actions: [
      { label: 'Next: The “Anyone with the link” leak →', to: 'public_link_leak', variant: 'danger' },
      { label: 'Skip to locking the front door →', to: 'account_lock' }
    ]
  },
  public_link_leak: {
    tag: 'Step 3 of 4 · Sloppy Sharing',
    caption:
      '<strong>How private folders end up on Google:</strong> Ticking <em>“Anyone with the link can view”</em> removes the lock completely. Whoever receives a forwarded copy of that URL can download everything inside.',
    actions: [
      { label: 'Next: Who guards the warehouse door? →', to: 'account_lock' },
      { label: 'Back to Sync vs Backup', to: 'sync_vs_backup' }
    ]
  },
  account_lock: {
    tag: 'Step 4 of 4 · The Front Door',
    caption:
      '<strong>Armed guards vs. “Puppy123”:</strong> Cloud providers spend billions guarding their server halls, then hand you the front-door key. Without a unique passphrase and 2FA, scammers just sign straight in as you.',
    actions: [
      { label: '↺ Replay from Step 1', to: 'warehouse_reality' },
      { label: 'See Plux’s weather version again', to: 'plux_myth' }
    ]
  }
};

export function renderCloudStorageDiagram(stateId) {
  const sk = createSketchCanvas(2029);

  // Corner registration ticks
  sk.inkStroke([[18, 34], [18, 18], [34, 18]], { width: 1.5, color: PALETTE.inkSoft, overshoot: 0 });
  sk.inkStroke([[926, 18], [942, 18], [942, 34]], { width: 1.5, color: PALETTE.inkSoft, overshoot: 0 });
  sk.inkStroke([[18, 526], [18, 542], [34, 542]], { width: 1.5, color: PALETTE.inkSoft, overshoot: 0 });
  sk.inkStroke([[926, 542], [942, 542], [942, 526]], { width: 1.5, color: PALETTE.inkSoft, overshoot: 0 });

  if (stateId === 'plux_myth') {
    drawPluxWeatherMyth(sk);
  } else if (stateId === 'warehouse_reality') {
    drawWarehouseReality(sk);
  } else if (stateId === 'sync_vs_backup') {
    drawSyncVsBackup(sk);
  } else if (stateId === 'public_link_leak') {
    drawPublicLinkLeak(sk);
  } else if (stateId === 'account_lock') {
    drawAccountLock(sk);
  }

  return sk.build();
}

/* --------------------------------------------------------------------------
   SCENE 0: PLUX'S WEATHER-BASED SKY STORAGE DELUSION
   -------------------------------------------------------------------------- */
function drawPluxWeatherMyth(sk) {
  sk.label(480, 42, 'FIG 4A. HOW PLUX GENUINELY BELIEVES CLOUD STORAGE WORKS', {
    size: 20.5,
    font: 'serif'
  });
  sk.label(480, 68, '(Your tax receipts do not evaporate into the sky and rain back down in February)', {
    size: 17.5,
    color: PALETTE.washRed
  });

  // Left: Plux's Laptop with Desk Fan blowing files skyward
  sk.group(
    'class="iw-hit" data-quip="Plux: On overcast days uploads go twice as fast because the clouds hang lower over the roof!"',
    () => {
      sk.card(52, 232, 214, 152, { fill: '#e6eff6', radius: 14 });
      sk.badge(159, 232, 'SKY UPLOAD STATION', PALETTE.washGoldBright, { size: 13, font: 'mono' });
      sk.label(159, 280, 'Boiling files into', { size: 16.5 });
      sk.label(159, 304, 'warm Wi-Fi steam...', { size: 17, weight: '700', color: PALETTE.washTeal });
      sk.card(76, 322, 166, 40, { fill: '#fffdf7', radius: 8, shadow: false });
      sk.label(159, 348, 'Tax_2026.xlsx ↑↑', { size: 15.5, font: 'mono', weight: '700' });
    }
  );

  // Wavy Evaporation Arrows rising to the storm cloud
  sk.arrow([[160, 216], [195, 162], [298, 158]], {
    color: PALETTE.washTeal,
    dashed: true,
    width: 2.3
  });
  sk.label(212, 138, '“DATA EVAPORATION”', { size: 14, font: 'mono', weight: '700' });

  // Top-Right Giant Fluffy Cumulonimbus Cloud Holding PDFs
  sk.group(
    'class="iw-hit iw-float" data-quip="Cooper: Yeah, brilliant—so when a cyclone rolls through, your family photos land in Queensland?!"',
    () => {
      // Big multi-lobe storm cloud wash + outline
      sk.card(558, 108, 346, 156, { fill: '#dde7f0', radius: 52 });
      sk.badge(731, 108, 'CUMULONIMBUS DRIVE (15 GB)', '#c5d7e8', { size: 13, font: 'mono' });
      sk.card(590, 144, 126, 46, { fill: '#fffdf7', radius: 8, shadow: false });
      sk.label(653, 173, 'Receipts.pdf', { size: 15, font: 'mono', weight: '700' });
      sk.card(736, 144, 134, 46, { fill: '#fffdf7', radius: 8, shadow: false });
      sk.label(803, 173, 'Holiday.jpg', { size: 15, font: 'mono', weight: '700' });
      sk.label(731, 232, '“Drifting gently at 12,000 feet”', {
        size: 16,
        color: PALETTE.inkSoft
      });
    }
  );

  // Raindrops + Lightning Bolt "Downloading" into a Bucket below!
  sk.arrow([[685, 272], [685, 336]], { color: PALETTE.washTeal, dashed: true, width: 2.3 });
  sk.arrow([[775, 272], [775, 336]], { color: PALETTE.washTeal, dashed: true, width: 2.3 });
  sk.label(730, 308, 'RAIN = DOWNLOAD', {
    size: 13.5,
    font: 'mono',
    weight: '700',
    color: PALETTE.washTeal
  });

  sk.group(
    'class="iw-hit" data-quip="Plux: Put a bucket outside before clicking Download All or your megabytes soak into the lawn!"',
    () => {
      sk.card(626, 346, 208, 72, { fill: '#efe2c6', radius: 12 });
      sk.label(730, 378, 'PLASTIC DOWNLOAD BUCKET', { size: 14, font: 'mono', weight: '700' });
      sk.label(730, 402, '(Catches falling Word docs)', { size: 15, color: PALETTE.inkSoft });
    }
  );

  // Tilted Red Stamp: 100% BULLSH*T
  sk.group('class="iw-hit" data-goto="warehouse_reality"', () => {
    sk.group('transform="rotate(-9 422 206)"', () => {
      sk.card(315, 174, 214, 64, {
        fill: '#fde6e1',
        stroke: PALETTE.washRed,
        width: 3.2,
        radius: 10
      });
      sk.label(422, 205, '100% BULLSH*T', {
        size: 23,
        font: 'mono',
        weight: '700',
        color: PALETTE.washRed
      });
      sk.label(422, 227, '(Click for actual reality →)', {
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
    'Plux: Never upload confidential files on a foggy morning—everyone down the street walks straight through them!'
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
   SCENE 1: PHYSICAL REALITY (UNDERGROUND FIBRE + CONCRETE SERVER WAREHOUSE)
   -------------------------------------------------------------------------- */
function drawWarehouseReality(sk) {
  sk.label(480, 42, 'STEP 1: “THE CLOUD” IS A CONCRETE WAREHOUSE FULL OF HARD DRIVES', {
    size: 20,
    font: 'serif'
  });
  sk.label(
    480,
    68,
    'Your files shoot down underground glass cables into steel racks inside someone else’s building.',
    { size: 17.5, color: PALETTE.inkSoft }
  );

  // Left: Your Phone / Laptop
  sk.group(
    'class="iw-hit" data-quip="When you tap Save to OneDrive, iCloud, or Google Drive, your phone chops the file into encrypted packets."',
    () => {
      sk.card(46, 166, 192, 166, { fill: '#e7efd9', radius: 14 });
      sk.badge(142, 166, 'YOUR PHONE / PC', PALETTE.washSage, { size: 13, font: 'mono' });
      sk.label(142, 218, 'You save:', { size: 16.5 });
      sk.card(66, 232, 152, 40, { fill: '#fffdf7', radius: 8, shadow: false });
      sk.label(142, 258, 'Quote_2026.pdf', { size: 15, font: 'mono', weight: '700' });
      sk.label(142, 304, 'Zero sky involved ✓', {
        size: 15.5,
        weight: '700',
        color: '#264a34'
      });
    }
  );

  // Middle: Underground Fibre Trench Conduit!
  sk.group(
    'class="iw-hit" data-quip="Cooper: Armoured single-mode optical fibre buried 1.2 metres underground. Not a single raindrop in it!"',
    () => {
      sk.card(248, 224, 286, 62, { fill: '#d8ccb4', radius: 10, shadow: false });
      sk.inkStroke([[256, 255], [526, 255]], { width: 4.0, color: '#2b6cb0' });
      sk.label(391, 244, 'UNDERGROUND FIBRE TRENCH', {
        size: 13.5,
        font: 'mono',
        weight: '700'
      });
      sk.label(391, 276, '(Laser pulses at 200,000 km/s →)', {
        size: 14,
        color: PALETTE.inkSoft
      });
    }
  );

  // Cooper Thought Cloud proudly claiming credit for the entire internet
  DOODLES.characterPin(
    sk,
    391,
    376,
    'cooper',
    'Cooper: No idea what the computer nerds do at the far end of that glass—all I know is MY splice loss was 0.02 dB.'
  );

  // Right: Massive Concrete Data Centre Warehouse
  sk.group(
    'class="iw-hit" data-quip="One warehouse holds hundreds of thousands of hard drives, diesel generators, and massive chillers running 24/7."',
    () => {
      sk.card(544, 122, 368, 292, { fill: '#dfe5ea', radius: 14, width: 2.6 });
      sk.badge(728, 122, 'DATA CENTRE WAREHOUSE (SYDNEY)', PALETTE.washGold, {
        size: 13,
        font: 'mono'
      });

      // Three Tall Server Racks inside the warehouse
      [568, 682, 796].forEach((rx, idx) => {
        sk.card(rx, 162, 92, 186, { fill: '#4a525a', radius: 8, shadow: false });
        for (let slot = 0; slot < 5; slot++) {
          const sy = 176 + slot * 33;
          sk.card(rx + 10, sy, 72, 22, { fill: '#cfd8e0', radius: 4, shadow: false, width: 1.2 });
          sk.disc(rx + 22, sy + 11, 3, slot === 1 && idx === 1 ? PALETTE.washRed : PALETTE.greenOk, {
            width: 0.8
          });
        }
        sk.label(rx + 46, 368, `RACK 0${idx + 1}`, {
          size: 13.5,
          font: 'mono',
          weight: '700'
        });
      });

      sk.label(728, 396, ' Diesel generators · Biometric doors · 24/7 cooling', {
        size: 15.5,
        color: PALETTE.inkSoft
      });
    }
  );

  // Bottom Banner
  sk.card(56, 474, 848, 56, { fill: PALETTE.washGoldBright, radius: 14, shadow: false });
  sk.label(
    480,
    509,
    'PLAIN TRUTH: “Cloud Storage” simply means renting folder space on hard drives inside warehouses like this.',
    { size: 16.5, weight: '700' }
  );
}

/* --------------------------------------------------------------------------
   SCENE 2: THE SYNC TRAP (CLOUD SYNC != OFFLINE BACKUP)
   -------------------------------------------------------------------------- */
function drawSyncVsBackup(sk) {
  sk.label(480, 42, 'STEP 2: CLOUD SYNC IS NOT A BACKUP — IT MIRRORS MISTAKES TOO', {
    size: 20,
    font: 'serif'
  });
  sk.label(
    480,
    68,
    'Live sync makes every device match. Delete or infect a file locally and the cloud copies the disaster!',
    { size: 17, color: PALETTE.inkSoft }
  );

  // Box 1: Disaster on Laptop
  sk.group(
    'class="iw-hit" data-quip="Deleting photos off your phone to ‘free up phone storage’ while iCloud/Google Photos sync is on often deletes them everywhere!"',
    () => {
      sk.card(48, 130, 242, 218, {
        fill: '#fde6e1',
        stroke: PALETTE.washRed,
        radius: 14
      });
      sk.badge(169, 130, '1. ON YOUR LAPTOP', '#f7b7ad', {
        size: 13,
        font: 'mono',
        color: PALETTE.washRed
      });
      sk.label(169, 184, 'Accidental delete — OR', { size: 16.5 });
      sk.label(169, 210, 'Ransomware scrambles', {
        size: 17,
        weight: '700',
        color: PALETTE.washRed
      });
      sk.label(169, 236, 'your entire Documents/', { size: 16.5 });
      sk.card(72, 262, 194, 48, { fill: '#fffdf7', radius: 8, shadow: false });
      sk.label(169, 292, 'Quotes.xlsx.LOCKED ✗', {
        size: 14.5,
        font: 'mono',
        weight: '700',
        color: PALETTE.washRed
      });
    }
  );

  sk.arrow([[296, 238], [360, 238]], { color: PALETTE.washRed, width: 2.6 });
  sk.label(328, 214, 'Syncs in\n2 seconds!', {
    size: 14,
    color: PALETTE.washRed,
    weight: '700'
  });

  // Box 2: Synced Cloud Folder Mirrors the Destruction
  sk.group(
    'class="iw-hit" data-quip="Sync doesn’t ask ‘Did you mean to destroy this?’—its only job is making Folder B identical to Folder A."',
    () => {
      sk.card(366, 130, 242, 218, {
        fill: '#fde8e4',
        stroke: PALETTE.washRed,
        radius: 14
      });
      sk.badge(487, 130, '2. LIVE CLOUD FOLDER', '#f7b7ad', {
        size: 13,
        font: 'mono',
        color: PALETTE.washRed
      });
      sk.label(487, 184, 'Cloud dutifully overwrites', { size: 16.5 });
      sk.label(487, 210, 'its clean copy to match', { size: 16.5, weight: '700' });
      sk.label(487, 236, 'your broken laptop!', { size: 16.5 });
      sk.card(390, 262, 194, 48, { fill: '#fffdf7', radius: 8, shadow: false });
      sk.label(487, 292, 'Quotes.xlsx.LOCKED ✗', {
        size: 14.5,
        font: 'mono',
        weight: '700',
        color: PALETTE.washRed
      });
    }
  );

  sk.arrow([[614, 238], [674, 238]], { color: PALETTE.greenOk, width: 2.6 });
  sk.label(644, 218, 'Saved by', {
    size: 14,
    color: PALETTE.greenOk,
    weight: '700'
  });

  // Box 3: Version History + Unplugged Drive
  sk.group(
    'class="iw-hit" data-quip="Most good cloud drives keep 30 days of previous file versions—plus an unplugged USB hard drive in a cupboard can’t be touched by ransomware!"',
    () => {
      sk.card(680, 130, 232, 218, { fill: '#e7efd9', radius: 14 });
      sk.badge(796, 130, '3. REAL BACKUP NET', PALETTE.washSage, {
        size: 13,
        font: 'mono'
      });
      sk.label(796, 184, '• Cloud “Version History”', {
        size: 16,
        weight: '700',
        color: '#264a34'
      });
      sk.label(796, 210, '  rolls back 30 days ✓', { size: 15.5 });
      sk.inkStroke([[702, 236], [890, 236]], { width: 1.1, color: PALETTE.inkSoft });
      sk.label(796, 268, '• Unplugged spare drive', {
        size: 16,
        weight: '700',
        color: '#264a34'
      });
      sk.label(796, 294, '  for irreplaceable files ✓', { size: 15.5 });
    }
  );

  // Charles Thought Cloud below centre
  DOODLES.characterPin(
    sk,
    487,
    402,
    'charles',
    'Charles: Three copies, two formats, one air-gapped offsite. Calling a single synced folder a “backup” is painful.'
  );

  // Bottom Banner
  sk.card(56, 476, 848, 54, { fill: PALETTE.washGoldBright, radius: 14, shadow: false });
  sk.label(
    480,
    509,
    'CHECK NOW: Make sure you know how to open “Version History” & “Recently Deleted” BEFORE an emergency.',
    { size: 16, weight: '700' }
  );
}

/* --------------------------------------------------------------------------
   SCENE 3: HOW "ANYONE WITH THE LINK" LEAKS PRIVATE FOLDERS
   -------------------------------------------------------------------------- */
function drawPublicLinkLeak(sk) {
  sk.label(480, 42, 'STEP 3: MOST “CLOUD LEAKS” ARE JUST SLOPPY SHARING LINKS', {
    size: 20.5,
    font: 'serif'
  });
  sk.label(
    480,
    68,
    'Ticking “Anyone with the link” turns your private folder into an unlocked street-corner filing cabinet.',
    { size: 17.5, color: PALETTE.inkSoft }
  );

  // TOP LANE: Restricted Named-Email Share
  sk.group(
    'class="iw-hit" data-quip="When you share only with specific named email addresses, the cloud checks their identity before showing a single file."',
    () => {
      sk.card(48, 116, 232, 126, { fill: '#e7efd9', radius: 12 });
      sk.badge(164, 116, 'SAFE: SPECIFIC PEOPLE', PALETTE.washSage, {
        size: 12.5,
        font: 'mono'
      });
      sk.label(164, 162, 'Invited email only:', { size: 16 });
      sk.label(164, 190, 'tax@accountant.com.au', {
        size: 14.5,
        font: 'mono',
        weight: '700',
        color: '#264a34'
      });
      sk.label(164, 220, 'Requires login + 2FA ✓', {
        size: 15.5,
        weight: '700',
        color: '#264a34'
      });
    }
  );

  sk.arrow([[286, 178], [364, 178]], { color: PALETTE.greenOk, width: 2.6 });
  sk.label(325, 160, 'Verified ✓', { size: 14.5, color: PALETTE.greenOk, weight: '700' });

  sk.card(372, 116, 356, 126, { fill: PALETTE.washCream, radius: 12 });
  sk.label(550, 166, 'Accountant signs in and views files.', { size: 17, weight: '700' });
  sk.label(550, 198, 'If someone forwards that link to a stranger,', { size: 15.5 });
  sk.label(550, 220, 'the stranger hits an “Access Denied” wall ✓', {
    size: 15.5,
    weight: '700',
    color: PALETTE.greenOk
  });

  DOODLES.characterPin(
    sk,
    845,
    176,
    'charles',
    'Charles: Least-privilege access plus a 14-day link expiry. It takes literally four seconds.'
  );

  // BOTTOM LANE: Reckless "Anyone with the link"
  sk.group(
    'class="iw-hit" data-quip="‘Anyone with the link’ means zero password check—the URL itself IS the key to the folder!"',
    () => {
      sk.card(48, 296, 232, 136, {
        fill: '#fde6e1',
        stroke: PALETTE.washRed,
        radius: 12,
        width: 2.4
      });
      sk.badge(164, 296, 'DANGER: PUBLIC LINK', '#f7b7ad', {
        size: 12.5,
        font: 'mono',
        color: PALETTE.washRed
      });
      sk.label(164, 344, '“Anyone with the link”', {
        size: 16.5,
        weight: '700',
        color: PALETTE.washRed
      });
      sk.label(164, 372, 'Folder: Passports_IDs/', { size: 15.5, font: 'mono' });
      sk.label(164, 406, 'ZERO LOGIN REQUIRED ✗', {
        size: 15,
        weight: '700',
        color: PALETTE.washRed
      });
    }
  );

  sk.arrow([[286, 364], [364, 364]], { color: PALETTE.washRed, dashed: true, width: 2.6 });
  sk.label(325, 346, 'Leaked!', { size: 14.5, color: PALETTE.washRed, weight: '700' });

  sk.card(372, 296, 356, 136, {
    fill: '#fde8e4',
    stroke: PALETTE.washRed,
    radius: 12
  });
  sk.label(550, 342, 'Link forwarded in email or group chat', {
    size: 16.5,
    weight: '700'
  });
  sk.label(550, 370, '→ scraped by bots or ex-staff', { size: 16 });
  sk.label(550, 402, '→ strangers download your ID scans ✗', {
    size: 16.5,
    weight: '700',
    color: PALETTE.washRed
  });

  DOODLES.characterPin(
    sk,
    845,
    360,
    'plux',
    'Plux: I set my whole Tax Folder to “Anyone on the internet can EDIT” so the government could fix my maths for me!'
  );

  // Bottom Banner
  sk.card(56, 478, 848, 52, { fill: PALETTE.washGoldBright, radius: 14, shadow: false });
  sk.label(
    480,
    510,
    'RULE OF THUMB: Only use “Anyone with the link” for flyers you wouldn’t mind pinning to a noticeboard.',
    { size: 16, weight: '700' }
  );
}

/* --------------------------------------------------------------------------
   SCENE 4: ARMED WAREHOUSE VS WEAK PASSWORD AT THE FRONT DOOR
   -------------------------------------------------------------------------- */
function drawAccountLock(sk) {
  sk.label(480, 42, 'STEP 4: BILLION-DOLLAR WAREHOUSE vs. YOUR WEAK LOGIN', {
    size: 20.5,
    font: 'serif'
  });
  sk.label(
    480,
    68,
    'Criminals don’t abseil through the data-centre roof — they just log straight in as YOU.',
    { size: 17.5, color: PALETTE.inkSoft }
  );

  // Box 1: Physical Data Centre Security
  sk.card(48, 134, 244, 244, { fill: '#e6eff6', radius: 14 });
  sk.badge(170, 134, 'WAREHOUSE DEFENCES', '#c7d9e8', { size: 13, font: 'mono' });
  sk.label(170, 188, '• Concrete perimeter', { size: 16.5 });
  sk.label(170, 216, '• Biometric airlocks', { size: 16.5 });
  sk.label(170, 244, '• 24/7 security team', { size: 16.5 });
  sk.label(170, 272, '• Encrypted server disks', { size: 16.5 });
  sk.inkStroke([[72, 298], [268, 298]], { width: 1.1, color: PALETTE.inkSoft });
  sk.label(170, 336, 'Mission Impossible level ✓', {
    size: 16,
    weight: '700',
    color: '#264a34'
  });

  sk.arrow([[298, 256], [360, 256]], { color: PALETTE.washRed, dashed: true, width: 2.4 });
  sk.label(329, 232, 'Undone\nby', { size: 14, color: PALETTE.washRed, weight: '700' });

  // Box 2: Weak User Account Front Door
  sk.group(
    'class="iw-hit" data-quip="When celebrities or businesses have ‘their cloud hacked’, 99% of the time someone guessed or phished their password!"',
    () => {
      sk.card(366, 134, 244, 244, {
        fill: '#fde8e4',
        stroke: PALETTE.washRed,
        radius: 14
      });
      sk.badge(488, 134, 'YOUR FRONT DOOR', '#f7b7ad', {
        size: 13,
        font: 'mono',
        color: PALETTE.washRed
      });
      sk.label(488, 190, 'Password: “Darwin2024!”', {
        size: 16.5,
        font: 'mono',
        weight: '700',
        color: PALETTE.washRed
      });
      sk.label(488, 222, 'Two-Factor Auth: OFF ✗', {
        size: 16.5,
        weight: '700',
        color: PALETTE.washRed
      });
      sk.inkStroke([[390, 248], [586, 248]], { width: 1.1, color: PALETTE.washRed });
      sk.label(488, 284, 'Scammer signs in politely', { size: 16 });
      sk.label(488, 310, 'from overseas and clicks', { size: 16 });
      sk.label(488, 340, '“Download Everything” ✗', {
        size: 16.5,
        weight: '700',
        color: PALETTE.washRed
      });
    }
  );

  sk.arrow([[616, 256], [674, 256]], { color: PALETTE.greenOk, width: 2.4 });
  sk.label(645, 236, 'Fixed by', { size: 14, color: PALETTE.greenOk, weight: '700' });

  // Box 3: How to Lock Your Cloud Properly
  sk.card(680, 134, 232, 244, { fill: '#e7efd9', radius: 14 });
  sk.badge(796, 134, 'LOCK IT PROPERLY', PALETTE.washSage, {
    size: 13,
    font: 'mono'
  });
  sk.label(796, 190, '1. Unique vault password', {
    size: 16,
    weight: '700',
    color: '#264a34'
  });
  sk.label(796, 224, '2. Mandatory 2FA / Passkey', {
    size: 16,
    weight: '700',
    color: '#264a34'
  });
  sk.label(796, 258, '3. Audit shared links', {
    size: 16,
    weight: '700',
    color: '#264a34'
  });
  sk.inkStroke([[702, 286], [890, 286]], { width: 1.1, color: PALETTE.inkSoft });
  sk.label(796, 322, 'Now the front door matches', { size: 15.5 });
  sk.label(796, 346, 'the concrete walls ✓', {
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
    'Todd: My iCloud filled up so I moved scans of my passport into a free app called ‘TotallySafe MegaCloud 3000’ from a banner ad!'
  );
  sk.card(154, 438, 770, 76, { fill: '#fffdf7', radius: 14 });
  sk.label(
    539,
    470,
    'Stick to reputable cloud providers with 2FA turned ON — mystery “Free Unlimited Cloud” apps harvest your files.',
    { size: 15.5, weight: '700', color: PALETTE.washRed }
  );
  sk.label(
    539,
    496,
    'Keep a spare offline USB copy of family photos & key records so one locked account never wipes your life.',
    { size: 15.5, color: PALETTE.inkSoft }
  );
}

export function initCloudStoragePage() {
  return mountInteractiveDiagram({
    svgEl: document.getElementById('cloud-svg'),
    statusEl: document.getElementById('diagram-status'),
    controlsEl: document.getElementById('diagram-controls'),
    modeTabsEl: document.getElementById('diagram-tabs'),
    logicModalEl: document.getElementById('logic-modal'),
    states: CLOUD_STORAGE_STATES,
    initialState: 'plux_myth',
    sequence: [
      'plux_myth',
      'warehouse_reality',
      'sync_vs_backup',
      'public_link_leak',
      'account_lock'
    ],
    renderState: renderCloudStorageDiagram,
    rules: CLOUD_STORAGE_RULES,
    mermaidText: CLOUD_STORAGE_MMD
  });
}
