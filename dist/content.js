// Every fact here comes from katrinaadewale.dev or the résumé. Project covers
// are Unsplash photos (assets/photos/CREDITS.txt), not screenshots.
export const LINKS = Object.freeze({
  email: 'katwale797@gmail.com',
  github: 'https://github.com/kateye31',
  linkedin: 'https://linkedin.com/in/katrina-adewale',
  resume: 'assets/katrina-adewale-resume.pdf',
});

export const ABOUT = {
  lede: 'Hi, I’m Katrina! I’m a software engineer who also designs, writes, and can’t walk past a cat.',
  body: [
    'I’m at UCF studying Computer Science with a minor in Intelligent Robotic Systems. I’m also a STEM Ambassador, so I get to visit schools around Orlando and show kids that engineering is actually fun.',
    'I say yes to a lot: clubs, hackathons, organizing things (somehow I keep ending up team lead), and any trip I can afford. The world is big and I’d like to see most of it.',
  ],
  likes: ['animals', 'travelling', 'musicals', 'dancing', 'cooking for friends', 'making cool things together'],
};

export const SKILLS = [
  { group: 'Languages', items: ['Python', 'TypeScript', 'JavaScript', 'Java', 'C', 'C++', 'R', 'HTML5', 'CSS', 'PowerShell', 'LaTeX'] },
  { group: 'Frameworks & cloud', items: ['React', 'Next.js', 'Node.js', 'Three.js', 'GSAP', 'Tailwind', 'PyTorch', 'AWS', 'DynamoDB'] },
  { group: 'Tools & design', items: ['Git', 'VS Code', 'Blender', 'Figma', 'Canva', 'SketchUp'] },
  { group: 'Concepts', items: ['AI / ML', 'Computer vision', 'Parallel computing', 'CI/CD'] },
  { group: 'People skills', items: ['Leadership', 'Communication', 'Teamwork', 'Time management'] },
];

// The projects on my résumé, in the same order. media is what shows on the desk
// monitor: screenshots from each project's repo, or a title card until I have one.
export const PROJECTS = [
  { id: 'fireline', title: 'Fireline', featured: true, wins: 2, award: '1st + 3rd place', when: 'Knight Hacks IX · Oct 2026',
    media: { image: 'assets/projects/fireline.webp' }, tags: ['React', 'TypeScript', 'FastAPI', 'Docker', 'NVIDIA Jetson', 'TensorRT', 'YOLO', 'ESP32', 'Azure'],
    text: 'Won 1st of 34 (One Ethos) and 3rd of 21 (NVIDIA Jetson) at Knight Hacks IX, leading a team of 4. Tree-mounted cameras spot wildfire smoke on an NVIDIA Jetson running YOLO on TensorRT and send 178-byte alerts. I overhauled 8 React/TypeScript components of the console, which maps alerts in real time with Leaflet, and built a FastAPI/WebSocket reset. The full pipeline hit 100% alert success in judging.',
    links: [['GitHub', 'https://github.com/kateye31/fireline']],
    photos: [
      { image: 'kh-team.webp', caption: 'the team + our prototype', alt: 'Katrina and the Fireline team at Knight Hacks IX holding the tree-mounted camera prototype' },
      { image: 'kh-oneethos.webp', caption: 'on stage with OneEthos', alt: 'The Fireline team on stage with the OneEthos judges at Knight Hacks IX' },
    ] },
  { id: 'nightlight', title: 'Nightlight', when: 'Nebius x NVIDIA Global AI Hackathon · Oct 2026',
    media: { image: 'assets/projects/nightlight.webp' }, tags: ['Python', 'FastAPI', 'SQLite', 'JavaScript', 'Leaflet', 'NVIDIA Nemotron', 'ESP32'],
    text: 'A real-time dashboard that ranks 152 homes (1 live, 151 simulated) for outage response. An ESP32 sends heat and SOS data to FastAPI in 24-byte packets every 5 seconds. NVIDIA Nemotron prompts are grounded in computed risk data for the 20 highest-risk homes to limit hallucinations, and turning off its reasoning mode fixed truncated output so crew briefings come back complete.',
    links: [['GitHub', 'https://github.com/kateye31/nvidianebius-hackathon']] },
  { id: 'quest-board', title: 'Quest Board', when: 'Girls Who Code · Oct – Nov 2026',
    media: { image: 'assets/projects/team-board.webp' }, tags: ['JavaScript', 'Firebase Firestore', 'Node.js', 'Chrome DevTools', 'Python', 'GSAP'],
    text: 'A real-time project management platform for the Knight’s Escape team, built with Firebase and GSAP and syncing 6 data collections. An async catch-up mode doubled team input, from 28 to 56 responses. A Firestore adapter deploys 1 codebase to 2 platforms with zero code changes, and end-to-end tests in Node.js and Chrome DevTools check 2-device sync with 30+ assertions.',
    links: [['Open the board', 'https://kateye31.github.io/pm-gwc-proj9/'], ['GitHub', 'https://github.com/kateye31/pm-gwc-proj9']] },
  { id: 'knights-escape', title: 'Knight’s Escape', subtitle: 'An OOP Quest', when: 'Girls Who Code · Sept – Nov 2026',
    media: { image: 'assets/projects/knights-escape.webp' }, tags: ['JavaScript', 'HTML/CSS', 'Git'],
    text: 'I led 4 Girls Who Code students to ship a 4-level JavaScript game that teaches Java OOP in 2 months, and self-rated OOP confidence rose 48%. I set up the JavaScript codebase and the Git workflow, and merged 43 commits from 4 contributors.',
    links: [['Play it', 'https://kateye31.github.io/Knights-Escape.-An-OOP-Quest/'], ['GitHub', 'https://github.com/kateye31/Knights-Escape.-An-OOP-Quest']] },
  { id: 'tidemark', title: 'Tidemark', subtitle: 'Flood-protected transformer concept', when: 'Siemens Energy HackSTEM · Oct 2026 – now',
    media: { image: 'assets/projects/tidemark.webp', aside: 'On the computer: a title card until I have photos.' },
    text: 'Selected as a finalist of 29 teams at Siemens Energy HackSTEM for a flood-protection kit for transformers, projected 76% cheaper than sensors.' },
];

export const EXPERIENCE = [
  { when: 'Nov 2026 – now', role: 'IIoT Solutions Engineer Intern', org: 'Lockheed Martin', logo: 'lockheed-martin.png',
    text: 'Developing IIoT dashboard analytics UX on AWS Cloud to track real-time production data. I own validation of 5,000+ row datasets across 3 systems, raising supervisor productivity an estimated 5%, and I’m scoping AI automation with project managers and chief engineers to eliminate 10+ manual validation tasks.' },
  { when: 'Sept 2026 – now', role: 'Engineering Ambassador', org: 'UCF Center for Initiatives in STEM (iSTEM) · Orlando, FL', logo: 'stem.webp',
    text: 'Certified through 26 hours of training to represent UCF in a K-12 STEM program reaching 6,000+ students. I also co-led a UCF DRACO Lab cybersecurity workshop, teaching 26 students through hands-on challenges.' },
  { when: 'Sept 2025 – Nov 2026', role: 'Software Engineer Intern', org: 'UCF Transfer Connect', logo: 'ucf.png',
    text: 'Wrote a C program that made lookups across 40,000+ spreadsheet cells 3x faster, automated data quality checks across 300+ files to cut task time by over 50%, and built a one-click tool that processes 3,000+ data points in seconds.' },
  { when: 'Jan – May 2026', role: 'Data Science Research Intern', org: 'Spatial Analysis Lab',
    text: 'Modeled survey data in Python to find barriers to food aid after hurricanes, and co-authored a research paper.' },
  { when: 'Dec 2025 – Jan 2026', role: 'Software Development Research Intern', org: 'METIL Lab',
    text: 'Built a 3D drone simulator in Three.js to test V-SLAM navigation against 4 adversarial patterns, implemented a PyTorch and ROS 2 computer vision pipeline for simulated collision avoidance, and wrote a $15.8K counter-drone proposal for Oak Ridge National Laboratory leaders.' },
];

export const MOMENTS = [
  { when: 'Oct 2026', what: 'Knight Hacks IX', note: 'UCF · 700+ hackers' },
  { when: 'Sep 2026', what: 'ShellHacks', note: 'FIU · 1,200+ hackers' },
  { when: '2026', what: 'HackSTEM Innovation Program', note: 'Siemens Energy · 16 weeks' },
  { when: 'Aug 2026', what: 'Industry shadows', note: 'RF-Smart and US Hunger, via Knight Shadow' },
  { when: 'Dec 2025', what: 'I/ITSEC', note: 'Conference attendee' },
  { when: 'Nov 2025', what: 'BSides Jax organizer', note: '15+ volunteers, 250+ attendees' },
  { when: 'Oct 2025', what: 'Knight Hacks VIII', note: 'First hackathon, became team lead' },
  { when: 'Oct 2025', what: 'Horse Plinko', note: 'Led a 4-person blue team' },
];

export const EDUCATION = [
  { school: 'University of Central Florida', degree: 'B.S. Computer Science', detail: 'Intelligent Robotic Systems', when: '2025 – May 2028 (expected)' },
  { school: 'Florida Atlantic University', degree: 'A.S. Computer Science', detail: 'Dean’s List, Dec 2024', when: '2022 – 2024' },
];
export const AWARDS = ['Knight Research Scholar · UCF, 2026', 'T-LEARN Scholar · UCF, 2026', 'Guiding Light Award · UCF T-LEARN Scholars, May 2026', 'Florida Bright Futures Scholar', 'AI for Work and Life · UNF, 2025'];
export const COURSEWORK = ['Data Structures & Algorithms I & II', 'Object-Oriented Programming', 'Robot Vision', 'Cyber Defense Analysis', 'Entrepreneurship for Defense', 'Managing IT Integration'];
// Logos from katrinaadewale.dev (assets/orgs).
export const ORGS = [
  { name: 'UCF STEM Ambassador', logo: 'stem', bg: '#FFFFFF' },
  { name: 'Girls Who Code', logo: 'gwc', bg: '#2FA294' },
  { name: 'BSides Florida organizer', logo: 'bsides', bg: '#FFFFFF' },
  { name: 'WEECS', logo: 'weecs', bg: '#F2B8CE' },
  { name: 'Knight Research Scholars', logo: 'krs', bg: '#1E1631' },
];

// Stills from my old site’s "What I've been watching" shelf.
export const SHOWS = [
  { title: 'Howl’s Moving Castle', image: 'howls-moving-castle' },
  { title: 'One Piece', image: 'one-piece' },
  { title: 'Fantastic Mr. Fox', image: 'fantastic-mr-fox' },
  { title: 'Breaking Bad', image: 'breaking-bad' },
  { title: 'Everything Everywhere All at Once', image: 'everything-everywhere' },
  { title: 'Death Note', image: 'death-note' },
  { title: 'Bob’s Burgers', image: 'bobs-burgers' },
  { title: 'Parasite', image: 'parasite' },
  { title: 'Attack on Titan', image: 'attack-on-titan' },
  { title: 'The White Lotus', image: 'the-white-lotus' },
  { title: 'Harry Potter', image: 'harry-potter' },
  { title: 'Alice in Borderland', image: 'alice-in-borderland' },
  { title: 'Beef', image: 'beef' },
];

export const OFF_CLOCK = {
  text: 'If I’m not coding, I’m listening to music, dancing, or cooking for my friends.',
  stage: 'I’ve seen Wicked, The Lion King and Maybe Happy Ending on Broadway. Three years of theater, a Drama Award in middle school, and Mamma Mia in high school.',
  playbills: [
    { show: 'Wicked', theatre: 'Gershwin Theatre', image: 'wicked' },
    { show: 'Maybe Happy Ending', theatre: 'Belasco Theatre', image: 'maybe-happy-ending' },
    { show: 'Hadestown', theatre: 'Walter Kerr Theatre', image: 'hadestown' },
  ],
  places: [
    { name: 'NYC', image: 'trip-nyc' },
    { name: 'Madrid', image: 'trip-madrid' },
    { name: 'Washington DC', image: 'trip-dc' },
    { name: 'Hawaii', image: 'trip-hawaii' },
    { name: 'San Diego, California', image: 'trip-san-diego' },
  ],
};

// The tech-stack blocks from github.com/kateye31 (shields.io badges, saved in assets/badges).
export const BADGES = ['python', 'typescript', 'javascript', 'java', 'c', 'cpp', 'r', 'html5', 'css', 'latex', 'powershell', 'react', 'next-js', 'nodejs', 'threejs', 'gsap', 'pytorch', 'aws', 'amazondynamodb', 'git', 'visual-studio-code', 'notepad', 'blender', 'figma', 'canva', 'sketch-up']
  .map(file => ({ file }));

// From the "What's on my shelf" corner of katrinaadewale.dev.
export const BOOKS = [
  ['Dune', 'Frank Herbert', 'dune'], ['1984', 'George Orwell', '1984'], ['Things Fall Apart', 'Chinua Achebe', 'things-fall-apart'],
  ['The Pragmatic Programmer', 'David Thomas & Andrew Hunt', 'pragmatic-programmer'], ['Fundamentals of Character Design', '3dtotal Publishing', 'fundamentals-of-character-design'],
  ['A Doll’s House', 'Henrik Ibsen', 'a-dolls-house'], ['And Then There Were None', 'Agatha Christie', 'and-then-there-were-none'],
  ['Wuthering Heights', 'Emily Brontë', 'wuthering-heights'], ['The Lord of the Rings', 'J.R.R. Tolkien', 'lord-of-the-rings'],
  ['The Hunger Games', 'Suzanne Collins', 'hunger-games'], ['Harry Potter and the Prisoner of Azkaban', 'J.K. Rowling', 'prisoner-of-azkaban'],
].map(([title, author, image]) => ({ title, author, image }));

// "What's on the radio" from katrinaadewale.dev. Covers in assets/albums.
export const ALBUMS = [
  ['Eternal Sunshine', 'Ariana Grande', 'eternal-sunshine'], ['Hit Me Hard and Soft', 'Billie Eilish', 'hit-me-hard-and-soft'],
  ['AM', 'Arctic Monkeys', 'am'], ['Parachutes', 'Coldplay', 'parachutes'], ['ANTI', 'Rihanna', 'anti'],
  ['Doo-Wops & Hooligans', 'Bruno Mars', 'doo-wops-hooligans'], ['OK Computer', 'Radiohead', 'ok-computer'],
  ['Demon Days', 'Gorillaz', 'demon-days'], ['Californication', 'Red Hot Chili Peppers', 'californication'],
  ['The Best of Sade', 'Sade', 'the-best-of-sade'], ['Never for Ever', 'Kate Bush', 'never-for-ever'],
  ['The Stranger', 'Billy Joel', 'the-stranger'], ['Uprising', 'Bob Marley & The Wailers', 'uprising'],
  ['Hatful of Hollow', 'The Smiths', 'hatful-of-hollow'], ['The Eminem Show', 'Eminem', 'the-eminem-show'],
  ['Stankonia', 'OutKast', 'stankonia'], ['In Between Dreams', 'Jack Johnson', 'in-between-dreams'],
  ['Songs About Jane', 'Maroon 5', 'songs-about-jane'], ['Third Eye Blind', 'Third Eye Blind', 'third-eye-blind'],
  ['The Lumineers', 'The Lumineers', 'the-lumineers'], ['All I Want Is You', 'Miguel', 'all-i-want-is-you'],
].map(([title, artist, image]) => ({ title, artist, image }));
