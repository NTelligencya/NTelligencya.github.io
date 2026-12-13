/**
 * Master Episode & Character Registry for:
 * "The Book of Cyber Security Tales for Territory Adults" — sh*t you should know but don't
 *
 * Adding a new concept later is as simple as adding an object here
 * and creating episodes/<slug>.html from the episode template.
 */

export const CHARACTERS = {
  plux: {
    id: 'plux',
    name: 'Plux',
    species: 'Masked Lapwing',
    role: 'Chief Misinformation Officer',
    portrait: 'assets/characters/plux.png',
    cardImg: 'assets/characters/plux-card.jpg',
    bio: 'Wears a blank 2GB USB drive on a conference lanyard because he thinks it gives him administrative privileges. Radiantly, aggressively wrong about every piece of technology invented after 1974.',
    quip: '“I back up my emails by squinting at them really hard so I remember them.”'
  },
  charles: {
    id: 'charles',
    name: 'Charles',
    species: 'Curlew',
    role: 'Insufferable Tech-Bro Realist',
    portrait: 'assets/characters/charles.png',
    cardImg: 'assets/characters/charles-card.jpg',
    bio: 'Quilted vest, smart glasses, two hardware YubiKeys clipped visibly to his jeans so strangers ask about his threat model. Corrects everyone like he is doing unpaid charity work for lesser minds.',
    quip: '“Painful. Truly painful. Did none of you read the whitepaper?”'
  },
  cooper: {
    id: 'cooper',
    name: 'Cooper',
    species: 'Scrubfowl',
    role: 'Self-Absorbed Cabling Tradie',
    portrait: 'assets/characters/cooper.png',
    cardImg: 'assets/characters/cooper-card.jpg',
    bio: 'Has zero clue what happens inside a server, a cloud, or a data centre—except that he pulled 600 metres of Cat6A through a roof space in 95% humidity and nobody even bought him a cold drink.',
    quip: '“Not my problem. Signal tested green at the patch panel. Software’s someone else’s mess.”'
  },
  todd: {
    id: 'todd',
    name: 'Todd',
    species: 'Cane Toad',
    role: 'Epically Annoying ChatGPT Evangelist',
    portrait: 'assets/characters/todd.png',
    cardImg: 'assets/characters/todd-card.jpg',
    bio: 'Outsourced his entire frontal lobe to an LLM six months ago. Cannot order lunch, reply to a text, or sneeze without reading out a seven-bullet AI summary first.',
    quip: '“Hang on! I just asked ChatGPT to rewrite your complaint as an inspiring sea shanty!”'
  }
};

export const EPISODES = [
  {
    number: 1,
    slug: 'bitcoin',
    title: 'Bitcoin',
    status: 'live',
    href: 'episodes/bitcoin.html',
    pluxQuote: 'A very small gold coin for buying computer things on the internet.',
    foil: 'charles',
    foilThought: 'Painful.',
    foilPreview: 'There is no coin, you feathered liability. It’s a shared public spreadsheet where nobody trusts anybody.',
    tag: 'Crypto & Scams'
  },
  {
    number: 2,
    slug: 'password-manager',
    title: 'Password Manager',
    status: 'live',
    href: 'episodes/password-manager.html',
    pluxQuote: 'A serious professional you hire to look after your passwords, like an accountant or solicitor.',
    foil: 'charles',
    foilThought: 'Kill me.',
    foilPreview: 'Nobody is wearing a suit and filing your Netflix login in a mahogany cabinet, Plux. It’s an encrypted vault.',
    tag: 'Account Security'
  },
  {
    number: 3,
    slug: 'browser-extension',
    title: 'Browser Extension',
    status: 'live',
    href: 'episodes/browser-extension.html',
    pluxQuote: 'Something you add to your browser so it fits better on a widescreen monitor.',
    foil: 'cooper',
    foilThought: 'Unbelievable.',
    foilPreview: 'It’s not a piece of timber you nail onto the side of a screen. Though half the free ones will rob your data blind.',
    tag: 'Safe Browsing'
  },
  {
    number: 4,
    slug: 'cloud-storage',
    title: 'Cloud Storage',
    status: 'live',
    href: 'episodes/cloud-storage.html',
    pluxQuote: 'A weather-based system where your files are kept safely in the sky.',
    foil: 'cooper',
    foilThought: 'My aching back.',
    foilPreview: 'Oh sure—when it rains, PDFs fall out of the cumulus. Who do you think ran three kilometres of fibre into that server room?',
    tag: 'Where Data Lives'
  },
  {
    number: 5,
    slug: 'vpn',
    title: 'VPN',
    status: 'live',
    href: 'episodes/vpn.html',
    pluxQuote: 'A Very Private Number that lets the internet know you would like to be left alone.',
    foil: 'charles',
    foilThought: 'Embarrassing.',
    foilPreview: 'You don’t politely ask the internet for privacy. It’s an encrypted tunnel—and no, it doesn’t make you invisible when you click dumb links.',
    tag: 'Network Privacy'
  },
  {
    number: 6,
    slug: 'phishing',
    title: 'Phishing',
    status: 'live',
    href: 'episodes/phishing.html',
    pluxQuote: 'A relaxing online hobby where patient people wait for emails to bite.',
    foil: 'charles',
    foilThought: 'You are the fish.',
    foilPreview: 'It’s relaxing for the scammer, Plux, because idiots like you swallow the hook, the sinker, and the fake parcel invoice.',
    tag: 'Scams & Fraud'
  },
  {
    number: 7,
    slug: 'two-factor-authentication',
    title: 'Two-Factor Authentication',
    status: 'live',
    href: 'episodes/two-factor-authentication.html',
    pluxQuote: 'When two people have to agree that you are really you.',
    foil: 'charles',
    foilThought: 'Look at my belt.',
    foilPreview: 'I wouldn’t vouch for you at a bus stop. It means something you know plus something you physically hold—like my YubiKey, obviously.',
    tag: 'Login Protection'
  },
  {
    number: 8,
    slug: 'algorithm',
    title: 'Algorithm',
    status: 'live',
    href: 'episodes/algorithm.html',
    pluxQuote: 'A small, invisible office worker inside the internet who decides what everybody sees.',
    foil: 'todd',
    foilThought: 'Ooh! Prompt time!',
    foilPreview: 'Hold everything—I asked ChatGPT if a tiny man lives in TikTok and it gave me nine bullet points on engagement loops!',
    tag: 'Feeds & AI'
  },
  {
    number: 9,
    slug: 'cookies',
    title: 'Cookies',
    status: 'live',
    href: 'episodes/cookies.html',
    pluxQuote: 'Tiny snacks that websites hand out to keep your computer cheerful and obedient.',
    foil: 'cooper',
    foilThought: 'Crumbs in the rack.',
    foilPreview: 'If anyone brings actual biscuits near my patch cabinet again I’m locking the door. They’re tracking tags stuck to your browser.',
    tag: 'Tracking & Privacy'
  },
  {
    number: 10,
    slug: 'qr-code',
    title: 'QR Code',
    status: 'live',
    href: 'episodes/qr-code.html',
    pluxQuote: 'A mysterious square maze that phones enjoy looking at for reasons of their own.',
    foil: 'todd',
    foilThought: 'Scan first, think never!',
    foilPreview: 'I scan every sticker I see on power poles! Wait—why is my phone asking for my banking PIN in Russian?',
    tag: 'Mobile Traps'
  }
];
