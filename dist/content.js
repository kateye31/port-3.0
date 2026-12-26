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

// The projects on my résumé, in the same order, plus the Knight’s Escape team board. media is what shows on the
// desk monitor: screenshots from each project's repo.
export const PROJECTS = [
  { id: 'fireline', title: 'Fireline', featured: true, wins: 2, award: '1st + 3rd place', when: 'Knight Hacks IX · Oct 2026',
    media: { image: 'assets/projects/fireline.webp' }, tags: ['NVIDIA Jetson', 'YOLO + TensorRT', 'ESP32', 'FastAPI', 'React', 'TypeScript'],
    text: 'Won 1st and 3rd place at Knight Hacks IX. Tree-mounted camera units spot wildfire smoke on the device, in forests with no power or internet, and send one alert of 340 bytes or less over a satellite link (simulated in the prototype). I built the smoke detection on the NVIDIA Jetson, a YOLO model on TensorRT that has to see smoke in 4 of the last 6 frames, and the React console that maps every unit and sounds the alert.',
    links: [['GitHub', 'https://github.com/kateye31/fireline']],
    photos: [
      { image: 'kh-team.webp', caption: 'the team + our prototype', alt: 'Katrina and the Fireline team at Knight Hacks IX holding the tree-mounted camera prototype' },
      { image: 'kh-oneethos.webp', caption: 'on stage with OneEthos', alt: 'The Fireline team on stage with the OneEthos judges at Knight Hacks IX' },
    ] },
  { id: 'nightlight', title: 'Nightlight', when: 'Nebius x NVIDIA Global AI Hackathon · Oct 2026',
    media: { image: 'assets/projects/nightlight.webp' }, tags: ['Python', 'FastAPI', 'JavaScript', 'ESP32', 'Nemotron'],
    text: 'A live console that ranks 152 homes by danger during a power outage: 1 real ESP32 unit with a heat sensor and SOS button streaming 24-byte packets to FastAPI, and 151 simulated homes based on Census and HHS data for 937 Florida ZIP codes. NVIDIA Nemotron explains why the 20 riskiest homes rank where they do.',
    links: [['GitHub', 'https://github.com/kateye31/nvidianebius-hackathon']] },
  { id: 'gridlock', title: 'GridLock', when: 'ShellHacks 2026 · Sept 2026',
    media: { image: 'assets/projects/gridlock.webp' }, tags: ['Python', 'React', 'Vite', 'GSAP', 'Leaflet', 'OpenStreetMap'],
    text: 'A Python pipeline pulled 252 power-grid projects out of 712 pages of filings, then line-segment geometry narrowed 4,429 pairs down to 84 real overlaps between utilities. The top match is worth an estimated $280K–$700K.',
    links: [['Live demo', 'https://kateye31.github.io/shellhack/'], ['GitHub', 'https://github.com/kateye31/shellhack']] },
  { id: 'knights-escape', title: 'Knight’s Escape', subtitle: 'An OOP Quest', when: 'Girls Who Code · Sept – Nov 2026',
    media: { image: 'assets/projects/knights-escape.webp' }, tags: ['JavaScript', 'HTML/CSS', 'Git'],
    text: 'As project lead, I took 4 students through a 2-month build of a 4-level browser game that teaches Java OOP. I wrote the starter game, merged 43 commits from 4 contributors into one live release, and set up a team space for check-ins, tasks and voting. Self-rated OOP confidence rose 48%.',
    links: [['Play it', 'https://kateye31.github.io/Knights-Escape.-An-OOP-Quest/'], ['GitHub', 'https://github.com/kateye31/Knights-Escape.-An-OOP-Quest']] },
  { id: 'team-board', title: 'Team Board', subtitle: 'Project management for Knight’s Escape', when: 'Girls Who Code · Oct – Nov 2026',
    media: { image: 'assets/projects/team-board.webp' }, tags: ['JavaScript', 'HTML/CSS', 'GSAP', 'Firebase'],
    text: 'The dashboard I built to run the Knight’s Escape team. Each student signs in with a PIN to a 20-second check-in that charts mood and GitHub, VS Code and OOP comfort over the weeks, plus tasks that say exactly which file and line to start on. Council, a phone party game for team decisions, handles live voting, and a mentor-only view tracks attendance and writes meeting notes.',
    links: [['Open the board', 'https://kateye31.github.io/pm-gwc-proj9/'], ['GitHub', 'https://github.com/kateye31/pm-gwc-proj9']] },
];

export const EXPERIENCE = [
  { when: 'Nov 2026 – now', role: 'IIoT Solutions Engineer Intern', org: 'Lockheed Martin · Digital Transformation', logo: 'lockheed-martin.png',
    text: 'Scoping AI automation with project managers and chief engineers to cut validation time 50%, validating data in 5,000+ row sheets across 3 systems, and building an AWS-based IIoT analytics dashboard for manufacturing insights.' },
  { when: 'Sept 2026 – now', role: 'Engineering Ambassador', org: 'UCF Center for Initiatives in STEM (iSTEM) · Orlando, FL', logo: 'stem.webp',
    text: 'Representing UCF Computer Science at 5+ K-12 school visits and campus events, reaching 6,000+ students.' },
  { when: 'Sept 2025 – Nov 2026', role: 'Software Engineer Intern', org: 'UCF Transfer Connect', logo: 'ucf.png',
    text: 'Automated Excel lookups across 40,000+ cells, cut inconsistency detection time 50%+ across 300+ files, and shipped a tool that processes 3,000+ data points in seconds.' },
  { when: 'Jan – May 2026', role: 'Data Science Research Intern', org: 'Spatial Analysis Lab',
    text: 'Python statistics and modeling on how natural disasters affect resource availability; co-authored a research paper.' },
  { when: 'Dec 2025 – Jan 2026', role: 'Software Development Research Intern', org: 'METIL Lab',
    text: 'Engineered a $15.8k defense proposal for autonomous-drone collisions, sponsored by Oak Ridge National Laboratory, with a Python/PyTorch and ROS 2 pipeline.' },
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
export const AWARDS = ['Knight Research Scholar · UCF, 2026', 'T-LEARN Scholar · UCF, 2026', 'Florida Bright Futures Scholar', 'AI for Work and Life · UNF, 2025'];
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
