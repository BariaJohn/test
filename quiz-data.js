// CareerFinder — Unified Content & Scoring Database (quiz-data.js)
// Every point value stored here is added/subtracted directly in app.js with zero conversion.

const likertLabels = [
  { score: 1, label: 'Hate it', points: -2 },
  { score: 2, label: 'Dislike it', points: -1 },
  { score: 3, label: 'Neutral', points: 0 },
  { score: 4, label: 'Like it', points: 1 },
  { score: 5, label: 'Love it', points: 2 }
];

const hobbyCatalog = [
  {
    id: 'teaching',
    icon: '🎓',
    name: 'Teaching & Tutoring',
    desc: 'Explaining concepts, mentoring peers, or creating study guides',
    careerKey: 'teaching',
    actions: [
      'Break down complex topics into simple, step-by-step lessons for beginners',
      'Design interactive workshops, quizzes, or hands-on training exercises',
      'Coach and mentor individuals to help them build confidence and master new skills'
    ],
    problems: [
      {
        type: 'Workplace Scenario',
        badge: 'Classroom Management',
        prompt: 'Half of your class finishes an exercise 15 minutes early while the other half is still struggling with the core concept. What is your best next move?',
        options: [
          { text: 'Give advanced learners a peer-mentoring or enrichment challenge while running a focused mini-group for those stuck', points: 4 },
          { text: 'Assign extra practice worksheets to keep fast learners occupied while you assist the rest', points: 2 },
          { text: 'Tell the fast students to sit quietly and wait until everyone catches up', points: -2 },
          { text: 'Move immediately to the next chapter so the class stays on schedule', points: -4 }
        ]
      },
      {
        type: 'Applied Math Problem',
        badge: 'Assessment & Grading Weight',
        prompt: 'A course grade is weighted 30% Midterm, 30% Projects, and 40% Final Exam. A student scored 80% on the Midterm and 90% on Projects. What minimum score do they need on the Final Exam to finish with an 88% overall grade?',
        options: [
          { text: '92.5% on the Final Exam (24 + 27 + 37 = 88)', points: 4 },
          { text: '90.0% on the Final Exam', points: 2 },
          { text: '88.0% on the Final Exam', points: -2 },
          { text: '95.0% on the Final Exam', points: -4 }
        ]
      }
    ]
  },
  {
    id: 'pilot',
    icon: '✈️',
    name: 'Aviation & Flight Sims',
    desc: 'Flight simulators, navigation, weather tracking, or aerospace',
    careerKey: 'pilot',
    actions: [
      'Monitor instrument panels, weather radar, and navigation charts with precision',
      'Follow strict pre-flight checklists and safety protocols under tight schedules',
      'Make calm, decisive navigation adjustments when sudden weather changes occur'
    ],
    problems: [
      {
        type: 'Flight Scenario',
        badge: 'In-Flight Weather Diversion',
        prompt: 'Approaching your destination airport, sudden crosswinds exceed aircraft landing limits and visibility drops below minimums. What is your immediate decision?',
        options: [
          { text: 'Execute a missed approach, climb to safe altitude, and divert to your pre-planned alternate airport with sufficient fuel reserves', points: 4 },
          { text: 'Hold in a tight circle above the airport for 45 minutes hoping the storm clears without checking alternate fuel', points: 2 },
          { text: 'Attempt a steep, high-speed landing anyway to avoid delaying passengers', points: -4 },
          { text: 'Turn off autopilot and descend below minimum descent altitude to look for the runway', points: -2 }
        ]
      },
      {
        type: 'Applied Math Problem',
        badge: 'Fuel Burn & Flight Planning',
        prompt: 'An aircraft cruises at 450 knots over a 1,350-nautical-mile route and burns 680 gallons of fuel per hour. Including a mandatory 45-minute reserve, how much total fuel is required?',
        options: [
          { text: '2,550 gallons (3.0 hrs flight = 2,040 gal + 0.75 hr reserve = 510 gal)', points: 4 },
          { text: '2,040 gallons total', points: 2 },
          { text: '2,380 gallons total', points: -2 },
          { text: '1,850 gallons total', points: -4 }
        ]
      }
    ]
  },
  {
    id: 'aviation_it',
    icon: '📡',
    name: 'Avionics & Aviation Tech',
    desc: 'Aircraft electronics, radar networks, or airport IT systems',
    careerKey: 'aviation_it',
    actions: [
      'Troubleshoot mission-critical communication, radar, or cockpit telemetry systems',
      'Maintain high-availability airport network servers and air-traffic data links',
      'Test and calibrate electronic navigation sensors to meet strict aviation compliance'
    ],
    problems: [
      {
        type: 'System Incident Scenario',
        badge: 'Airport Gate Telemetry Outage',
        prompt: 'A terminal switch fails, cutting live flight-plan sync to 12 departure gates 20 minutes before morning pushback. What is your priority sequence?',
        options: [
          { text: 'Fail over traffic to the redundant backup VLAN immediately, verify gate sync, then diagnose the faulty primary switch', points: 4 },
          { text: 'Switch gates to manual paper manifests while scheduling a vendor repair for tomorrow', points: 2 },
          { text: 'Reboot the entire airport core router during peak departure hours', points: -4 },
          { text: 'Wait to see if the connection restores itself after flights depart', points: -2 }
        ]
      },
      {
        type: 'Applied Math Problem',
        badge: 'Telemetry Bandwidth & Redundancy',
        prompt: 'Each aircraft sends 2.5 Mbps of real-time engine telemetry. An airport ground station handles 24 simultaneous aircraft and must keep 40% bandwidth headroom free. What is the minimum link capacity needed?',
        options: [
          { text: '100 Mbps (60 Mbps active load ÷ 0.60 = 100 Mbps)', points: 4 },
          { text: '84 Mbps (60 Mbps + 40% of 60)', points: 2 },
          { text: '60 Mbps exact capacity', points: -2 },
          { text: '48 Mbps shared link', points: -4 }
        ]
      }
    ]
  },
  {
    id: 'it_support',
    icon: '🛠️',
    name: 'PC Building & Troubleshooting',
    desc: 'Fixing computers, setting up Wi-Fi networks, or helping tech users',
    careerKey: 'it_support',
    actions: [
      'Diagnose and fix hardware, OS, or network issues step-by-step until solved',
      'Help non-technical teammates solve computer problems with patience and clarity',
      'Configure secure routers, cloud backups, and device permissions for teams'
    ],
    problems: [
      {
        type: 'Helpdesk Scenario',
        badge: 'Ticket Triage & Security',
        prompt: 'At 9:00 AM you receive three tickets: (1) CEO cannot connect to projector, (2) 40 employees locked out of email after a password policy push, (3) suspicious phishing email reported by finance. What order do you handle them?',
        options: [
          { text: 'Isolate the phishing threat first, resolve the 40-user email lockout second, then assist the CEO projector setup', points: 4 },
          { text: 'Fix the 40-user lockout first, check the phishing alert second, and assist the CEO third', points: 2 },
          { text: 'Handle tickets strictly in the order they arrived regardless of impact', points: -2 },
          { text: 'Spend an hour researching new projector models before answering any ticket', points: -4 }
        ]
      },
      {
        type: 'Applied Math Problem',
        badge: 'SLA Resolution & Capacity',
        prompt: 'An IT support desk averages 18 minutes per ticket. With 3 technicians working 7 productive hours each per day, how many total tickets can the team resolve within SLA daily?',
        options: [
          { text: '70 tickets (21 total hours × 60 mins ÷ 18 mins/ticket)', points: 4 },
          { text: '54 tickets per day', points: 2 },
          { text: '63 tickets per day', points: -2 },
          { text: '90 tickets per day', points: -4 }
        ]
      }
    ]
  },
  {
    id: 'coding',
    icon: '💻',
    name: 'Coding & AI Automation',
    desc: 'Writing code, building apps, or experimenting with AI models',
    careerKey: 'software_ai',
    actions: [
      'Write clean code or AI scripts to automate repetitive tasks and workflows',
      'Architect scalable APIs, databases, and intelligent software features',
      'Debug tricky logic errors and optimize application speed'
    ],
    problems: [
      {
        type: 'System Architecture Scenario',
        badge: 'Production Latency Spike',
        prompt: 'Your web app’s search feature slows from 150ms to 4 seconds after user signups triple. Database CPU is at 98%. What is your best engineering fix?',
        options: [
          { text: 'Inspect slow queries, add proper database indexes, and cache frequent search results in Redis', points: 4 },
          { text: 'Increase the database server size temporarily while profiling queries', points: 2 },
          { text: 'Hide the loading spinner so users do not notice the 4-second delay', points: -4 },
          { text: 'Rewrite the entire frontend in a new framework', points: -2 }
        ]
      },
      {
        type: 'Applied Math Problem',
        badge: 'API Latency Optimization',
        prompt: 'An API endpoint takes 400ms per request. Adding a cache reduces response time by 75% (to 100ms) for 80% of requests, while 20% still take 400ms. What is the new average response time?',
        options: [
          { text: '160 ms (0.80 × 100ms + 0.20 × 400ms)', points: 4 },
          { text: '250 ms average', points: 2 },
          { text: '100 ms across all requests', points: -2 },
          { text: '320 ms average', points: -4 }
        ]
      }
    ]
  },
  {
    id: 'design',
    icon: '🎨',
    name: 'Visual Art & UI Design',
    desc: 'Drawing, digital design, branding, or improving app layouts',
    careerKey: 'design',
    actions: [
      'Redesign confusing apps or websites so anyone can navigate them effortlessly',
      'Craft cohesive color palettes, typography systems, and visual prototypes',
      'Observe how real users interact with products to eliminate friction'
    ],
    problems: [
      {
        type: 'Product UX Scenario',
        badge: 'Onboarding Drop-Off',
        prompt: 'Analytics show 65% of new users quit your app’s signup screen because it asks for 9 fields at once. What is your best UX solution?',
        options: [
          { text: 'Redesign signup into a 2-step progressive flow asking only 3 essential fields first', points: 4 },
          { text: 'Group the 9 fields into visual cards with clearer labels', points: 2 },
          { text: 'Shrink the font size so all 9 fields fit on one screen without scrolling', points: -2 },
          { text: 'Add a mandatory 60-second video explaining why all 9 fields are needed', points: -4 }
        ]
      },
      {
        type: 'Applied Math Problem',
        badge: 'A/B Conversion Lift',
        prompt: 'A landing page gets 40,000 monthly visitors. Design A converts at 2.5%, while Design B converts at 3.2%. How many extra signups per month does Design B produce?',
        options: [
          { text: '280 extra signups (1,280 vs 1,000)', points: 4 },
          { text: '700 extra signups', points: 2 },
          { text: '140 extra signups', points: -2 },
          { text: '320 extra signups', points: -4 }
        ]
      }
    ]
  },
  {
    id: 'sports',
    icon: '🏃',
    name: 'Sports, Fitness & Athletics',
    desc: 'Training, coaching, anatomy, injury recovery, or movement',
    careerKey: 'sports_health',
    actions: [
      'Design structured workout, mobility, or injury-recovery programs for people',
      'Analyze body mechanics, stamina, and nutrition to boost physical performance',
      'Motivate athletes or clients through step-by-step physical milestones'
    ],
    problems: [
      {
        type: 'Rehabilitation Scenario',
        badge: 'Return-to-Play Assessment',
        prompt: 'A runner recovering from a mild ankle sprain feels zero pain while walking, and asks to run a full 10K race tomorrow. What is your recommendation?',
        options: [
          { text: 'Run progressive single-leg balance and hop tests first, then build up via short pain-free jog intervals before racing', points: 4 },
          { text: 'Allow a light 3K jog today and decide tomorrow morning based on swelling', points: 2 },
          { text: 'Approve the 10K race as long as they wrap the ankle tightly with tape', points: -4 },
          { text: 'Tell them to avoid all walking for another 6 weeks', points: -2 }
        ]
      },
      {
        type: 'Applied Math Problem',
        badge: 'Target Heart Rate Zone',
        prompt: 'Using the Karvonen formula: Target HR = [(Max HR − Resting HR) × Intensity %] + Resting HR. For an athlete with Max HR 190 bpm and Resting HR 60 bpm, what is their 70% aerobic training heart rate?',
        options: [
          { text: '151 bpm ([(190 − 60) × 0.70] + 60 = 91 + 60)', points: 4 },
          { text: '133 bpm (70% of 190)', points: 2 },
          { text: '165 bpm', points: -2 },
          { text: '120 bpm', points: -4 }
        ]
      }
    ]
  },
  {
    id: 'healthcare',
    icon: '🩺',
    name: 'Caregiving & Health Science',
    desc: 'Helping others, biology, first aid, or clinical wellness',
    careerKey: 'healthcare',
    actions: [
      'Care for patients calmly and empathetically during stressful health situations',
      'Track vital signs, symptoms, and treatment plans with high accuracy',
      'Educate families and communities on preventive health and daily wellness'
    ],
    problems: [
      {
        type: 'Clinical Triage Scenario',
        badge: 'Patient Priority Assessment',
        prompt: 'In an outpatient clinic, three patients arrive simultaneously: (1) mild skin rash for 3 days, (2) sudden chest tightness and shortness of breath, (3) routine prescription refill. Who is evaluated first?',
        options: [
          { text: 'Patient 2 immediately—chest tightness and shortness of breath require urgent cardiopulmonary assessment', points: 4 },
          { text: 'Check vital signs on all three equally before deciding', points: 2 },
          { text: 'Patient 1 because their symptom has lasted 3 days', points: -2 },
          { text: 'Patient 3 first because a refill only takes 2 minutes', points: -4 }
        ]
      },
      {
        type: 'Applied Math Problem',
        badge: 'Clinical Dosage Calculation',
        prompt: 'A medication order prescribes 15 mg/kg per day divided into 3 equal doses for a patient weighing 60 kg. How many milligrams should the patient receive per single dose?',
        options: [
          { text: '300 mg per dose (900 mg daily ÷ 3 doses)', points: 4 },
          { text: '900 mg per dose', points: 2 },
          { text: '450 mg per dose', points: -2 },
          { text: '150 mg per dose', points: -4 }
        ]
      }
    ]
  },
  {
    id: 'mechanics',
    icon: '⚙️',
    name: 'Mechanics, DIY & Robotics',
    desc: 'Building machines, repairing engines, 3D printing, or robotics',
    careerKey: 'engineering',
    actions: [
      'Assemble, repair, or upgrade mechanical devices, engines, or robotic parts',
      'Read blueprints, CAD schematics, and tolerances to build physical prototypes',
      'Diagnose mechanical wear or structural bottlenecks through hands-on testing'
    ],
    problems: [
      {
        type: 'Manufacturing Scenario',
        badge: 'Assembly Line Tolerance Defect',
        prompt: 'A batch of 500 precision aluminum brackets shows a 0.4mm alignment drift on the mounting holes. What is your first engineering step?',
        options: [
          { text: 'Halt the CNC run, inspect tool wear and fixture calibration, and verify the first corrected part with calipers before resuming', points: 4 },
          { text: 'Adjust the machine offset blindly and keep running the remaining parts', points: 2 },
          { text: 'Force bolts through the misaligned holes during final assembly', points: -4 },
          { text: 'Ship the batch and wait to see if the client complains', points: -2 }
        ]
      },
      {
        type: 'Applied Math Problem',
        badge: 'Gear Ratio & Output RPM',
        prompt: 'A motor spinning at 1,800 RPM drives a 15-tooth pinion gear meshed with a 60-tooth spur gear. What is the output speed of the larger gear?',
        options: [
          { text: '450 RPM (1,800 ÷ 4 reduction ratio)', points: 4 },
          { text: '600 RPM', points: 2 },
          { text: '7,200 RPM', points: -2 },
          { text: '900 RPM', points: -4 }
        ]
      }
    ]
  },
  {
    id: 'finance',
    icon: '📊',
    name: 'Finance, Strategy & Organizing',
    desc: 'Budgeting, investing, leading projects, or business planning',
    careerKey: 'business',
    actions: [
      'Analyze budgets, revenue models, and operational data to spot smart investments',
      'Lead project timelines and coordinate teams to hit ambitious business milestones',
      'Negotiate win-win agreements and streamline inefficient workflows'
    ],
    problems: [
      {
        type: 'Business Strategy Scenario',
        badge: 'Budget & ROI Trade-Off',
        prompt: 'You have $10,000 to invest in growth. Campaign A costs $6,000 and brings 300 customers. Campaign B costs $4,000 and brings 240 customers. Which yields a lower Customer Acquisition Cost (CAC)?',
        options: [
          { text: 'Campaign B is more efficient at $16.67 per customer vs $20.00 for Campaign A', points: 4 },
          { text: 'Split $5,000 into both campaigns equally without calculating CAC', points: 2 },
          { text: 'Campaign A is cheaper per customer at $20.00', points: -2 },
          { text: 'Both campaigns have the exact same acquisition cost', points: -4 }
        ]
      },
      {
        type: 'Applied Math Problem',
        badge: 'Break-Even Unit Analysis',
        prompt: 'A product sells for $50 per unit with $30 in variable manufacturing cost per unit. If monthly fixed overhead is $24,000, how many units must be sold each month to break even?',
        options: [
          { text: '1,200 units ($24,000 ÷ $20 contribution margin per unit)', points: 4 },
          { text: '800 units', points: 2 },
          { text: '480 units', points: -2 },
          { text: '2,400 units', points: -4 }
        ]
      }
    ]
  },
  {
    id: 'writing',
    icon: '⚖️',
    name: 'Writing, Debate & Law',
    desc: 'Public speaking, persuasive writing, ethics, or policy research',
    careerKey: 'law_policy',
    actions: [
      'Construct clear, evidence-backed arguments in writing or live discussions',
      'Review contracts, rules, or public policies to spot hidden risks and loopholes',
      'Advocate for fair solutions and mediate complex disagreements'
    ],
    problems: [
      {
        type: 'Compliance & Contract Scenario',
        badge: 'Vendor Agreement Review',
        prompt: 'Before signing a software vendor contract, you notice a clause allowing the vendor to share anonymized client data with third parties without prior notice. What do you do?',
        options: [
          { text: 'Redline the clause to require explicit written consent and strict data-privacy safeguards before signing', points: 4 },
          { text: 'Ask the sales rep verbally if they plan to use that clause, then sign as-is', points: 2 },
          { text: 'Sign immediately so the project starts on time and fix the contract next year', points: -4 },
          { text: 'Delete the entire confidentiality section without telling legal counsel', points: -2 }
        ]
      },
      {
        type: 'Applied Math Problem',
        badge: 'Contract Penalty & Pro-Rata Calculation',
        prompt: 'An annual service contract worth $36,000 is terminated early after 7 months. Under a pro-rata refund clause minus a 10% early-termination fee on the unused balance, what is the net refund?',
        options: [
          { text: '$13,500 ($15,000 unused balance − $1,500 fee)', points: 4 },
          { text: '$15,000 full unused balance', points: 2 },
          { text: '$21,000 refund', points: -2 },
          { text: '$11,400 refund', points: -4 }
        ]
      }
    ]
  },
  {
    id: 'nature',
    icon: '🌱',
    name: 'Nature, Gardening & Sustainability',
    desc: 'Outdoor fieldwork, ecology, renewable energy, or agriculture',
    careerKey: 'nature',
    actions: [
      'Conduct outdoor field assessments of soil, water quality, or local ecosystems',
      'Design sustainable agriculture, solar, or waste-reduction plans for communities',
      'Translate environmental regulations into practical, eco-friendly operations'
    ],
    problems: [
      {
        type: 'Environmental Field Scenario',
        badge: 'Watershed Runoff Mitigation',
        prompt: 'A hillside construction site sits 150 meters uphill from a protected freshwater stream, and heavy rain is forecast in 48 hours. What is your immediate environmental safeguard?',
        options: [
          { text: 'Install silt fences, sediment retention basins, and temporary mulch/cover crops before rain hits', points: 4 },
          { text: 'Wait until after the storm to test whether sediment entered the stream', points: -2 },
          { text: 'Dig a direct drainage trench straight into the stream to clear site puddles faster', points: -4 },
          { text: 'Cover only the parked vehicles with tarps', points: 2 }
        ]
      },
      {
        type: 'Applied Math Problem',
        badge: 'Solar Energy Offset Calculation',
        prompt: 'A facility uses 18,000 kWh of electricity per month. A rooftop solar array generates 450 kWh per day over a 30-day month. What percentage of the facility’s monthly electricity does solar offset?',
        options: [
          { text: '75% offset (13,500 kWh solar ÷ 18,000 kWh total usage)', points: 4 },
          { text: '60% offset', points: 2 },
          { text: '85% offset', points: -2 },
          { text: '45% offset', points: -4 }
        ]
      }
    ]
  }
];

const careerProfiles = {
  teaching: {
    title: 'Educator & Instructional Specialist',
    tagline: 'Empowering learners through structured curriculum design, live teaching, and mentorship.',
    variations: ['K–12 / University Educator', 'Corporate L&D Trainer', 'Instructional Designer', 'EdTech Curriculum Lead'],
    skills: ['Curriculum Architecture', 'Active Facilitation', 'Assessment & Rubrics'],
    howToAchieve: [
      'Earn a Bachelor’s degree in Education or your subject specialty, or complete a state/national teaching credential program.',
      'Build hands-on teaching hours through student-teaching placements, tutoring, or creating structured training workshops.',
      'Assemble a teaching portfolio featuring lesson plans, student outcome metrics, and interactive learning modules.'
    ]
  },
  pilot: {
    title: 'Commercial & Airline Pilot',
    tagline: 'Commanding aircraft safely across regional and international routes using precision navigation.',
    variations: ['Commercial Airline First Officer', 'Corporate / Charter Pilot', 'Cargo Aviation Captain', 'Certified Flight Instructor (CFI)'],
    skills: ['Instrument Flight Rules (IFR)', 'Crew Resource Management', 'Aviation Meteorology'],
    howToAchieve: [
      'Obtain a First-Class Aviation Medical Certificate and earn your Private Pilot License (PPL) at an accredited flight school.',
      'Complete Instrument Rating (IR), Commercial Pilot License (CPL), and Multi-Engine ratings while building flight hours as a CFI.',
      'Reach the required flight-hour threshold (e.g., 1,500 hours for ATP) and complete airline type-rating simulator training.'
    ]
  },
  aviation_it: {
    title: 'Aviation IT & Avionics Systems Engineer',
    tagline: 'Maintaining mission-critical aircraft electronics, radar networks, and airport flight operations IT.',
    variations: ['Avionics Systems Technician', 'Air Traffic Network Engineer', 'Airport Operations IT Specialist', 'Aerospace Telemetry Engineer'],
    skills: ['Avionics & Radar Protocols', 'High-Availability Networking', 'FAA / Aviation Compliance'],
    howToAchieve: [
      'Study Electronics, Aviation Maintenance Technology, or Network Engineering, and earn foundational IT certs (CompTIA Network+ / CCNA).',
      'Obtain specialized aviation credentials such as an FCC GROL license, NCATT Aircraft Electronics Technician (AET), or FAA A&P.',
      'Gain entry experience supporting airport terminal networks, flight-sim hardware, or airline maintenance operations.'
    ]
  },
  it_support: {
    title: 'IT Support & Infrastructure Specialist',
    tagline: 'Keeping organizations running smoothly by solving hardware, network, and cloud system challenges.',
    variations: ['Systems Administrator', 'IT Support Engineer (Tier 2/3)', 'Cloud & Network Technician', 'Cybersecurity Operations Analyst'],
    skills: ['OS & Hardware Diagnostics', 'Active Directory & Cloud Admin', 'TCP/IP & Network Security'],
    howToAchieve: [
      'Earn foundational industry certifications like CompTIA A+, Network+, and Microsoft/AWS Cloud Practitioner.',
      'Build a home lab practicing Windows/Linux server administration, user permissions, and network troubleshooting.',
      'Start in an IT Helpdesk role to master ticket triage, then specialize into Systems Administration or Cloud Infrastructure.'
    ]
  },
  software_ai: {
    title: 'Software & AI Systems Engineer',
    tagline: 'Designing scalable applications, intelligent automations, and production machine learning pipelines.',
    variations: ['Full-Stack Software Engineer', 'AI / LLM Integration Engineer', 'Backend Systems Architect', 'DevOps Automation Engineer'],
    skills: ['Python & JavaScript/TypeScript', 'APIs & Database Design', 'AI Models & Cloud Deployment'],
    howToAchieve: [
      'Master core programming fundamentals in Python and JavaScript along with Git version control and SQL databases.',
      'Build and deploy 3 real-world full-stack or AI-powered projects solving practical workflow bottlenecks.',
      'Contribute to open-source repositories, practice system design interviews, and apply for junior developer or AI engineering roles.'
    ]
  },
  design: {
    title: 'Product & UX/UI Designer',
    tagline: 'Transforming complex user needs into intuitive, accessible, and visually compelling digital products.',
    variations: ['UX/UI Product Designer', 'Design Systems Architect', 'User Experience Researcher', 'Interaction & Brand Designer'],
    skills: ['Figma & Design Systems', 'Usability Testing & Research', 'Wireframing & Prototyping'],
    howToAchieve: [
      'Master Figma component libraries, typography, color contrast accessibility, and responsive layout grids.',
      'Conduct user interviews and usability tests to redesign 3 existing apps from rough wireframes to interactive prototypes.',
      'Publish a clean case-study portfolio showing the user problem, research insights, and measurable UX improvements.'
    ]
  },
  sports_health: {
    title: 'Sports Performance & Physical Therapist',
    tagline: 'Optimizing human movement, athletic conditioning, and injury rehabilitation through exercise science.',
    variations: ['Doctor of Physical Therapy (DPT)', 'Strength & Conditioning Coach', 'Sports Biomechanics Specialist', 'Athletic Trainer'],
    skills: ['Kinesiology & Biomechanics', 'Rehabilitation Programming', 'Exercise Physiology'],
    howToAchieve: [
      'Earn a Bachelor’s degree in Kinesiology, Exercise Science, or Biology with anatomy and physiology prerequisites.',
      'Obtain a certification like CSCS (Certified Strength & Conditioning Specialist) or complete a Doctor of Physical Therapy (DPT) program.',
      'Complete clinical rotations or strength-coaching internships working directly with athletes and rehabilitation patients.'
    ]
  },
  healthcare: {
    title: 'Clinical Nurse & Healthcare Practitioner',
    tagline: 'Delivering compassionate, evidence-based patient care, triage, and clinical health education.',
    variations: ['Registered Nurse (RN)', 'Nurse Practitioner (NP)', 'Physician Assistant (PA)', 'Clinical Care Coordinator'],
    skills: ['Patient Assessment & Triage', 'Pharmacology & Safety', 'Clinical Communication'],
    howToAchieve: [
      'Complete an accredited Associate (ADN) or Bachelor of Science in Nursing (BSN) or pre-health clinical degree.',
      'Pass the national licensure examination (such as the NCLEX-RN) and obtain Basic/Advanced Life Support (BLS/ACLS) certs.',
      'Gain acute-care experience in a hospital or outpatient clinic before specializing in critical care, pediatrics, or advanced practice.'
    ]
  },
  engineering: {
    title: 'Mechanical & Robotics Systems Engineer',
    tagline: 'Designing, prototyping, and testing physical machines, automated hardware, and precision mechanisms.',
    variations: ['Mechanical Design Engineer', 'Robotics & Mechatronics Engineer', 'Manufacturing Process Engineer', 'Aerospace Hardware Engineer'],
    skills: ['3D CAD & SolidWorks', 'Thermodynamics & Mechanics', 'Prototyping & CNC/3D Printing'],
    howToAchieve: [
      'Earn a Bachelor’s degree in Mechanical, Mechatronics, or Industrial Engineering and master 3D CAD tools like SolidWorks.',
      'Join robotics competitions, maker labs, or engineering internships to gain hands-on fabrication and testing experience.',
      'Pass the Fundamentals of Engineering (FE) exam and build a hardware portfolio documenting prototypes from CAD to physical test.'
    ]
  },
  business: {
    title: 'Financial Strategist & Operations Manager',
    tagline: 'Driving sustainable organizational growth through financial modeling, resource allocation, and leadership.',
    variations: ['Financial Planning Analyst (FP&A)', 'Operations & Strategy Manager', 'Management Consultant', 'Product & Growth Strategist'],
    skills: ['Financial Modeling & Excel', 'KPI & Unit Economics', 'Project & Team Leadership'],
    howToAchieve: [
      'Earn a degree in Finance, Economics, or Business Administration and master financial modeling and data analysis.',
      'Gain experience managing budgets, optimizing team workflows, or leading student/community organizational operations.',
      'Pursue industry credentials such as CFA, PMP, or CPA depending on whether you lean toward finance or operations.'
    ]
  },
  law_policy: {
    title: 'Corporate Counsel & Public Policy Analyst',
    tagline: 'Protecting organizations and communities through legal analysis, contract negotiation, and policy strategy.',
    variations: ['Corporate / Tech Attorney', 'Regulatory Compliance Specialist', 'Public Policy Analyst', 'Contract & Ethics Advisor'],
    skills: ['Legal Research & Writing', 'Contract Redlining & Risk', 'Regulatory Governance'],
    howToAchieve: [
      'Earn a Bachelor’s degree in Political Science, Economics, Philosophy, or Pre-Law with strong analytical writing samples.',
      'For legal practice, complete Law School (JD) and pass the Bar Exam; for policy/compliance, pursue an MPP or compliance certification.',
      'Intern at a law firm, corporate compliance department, or public policy think tank drafting briefs and regulatory reviews.'
    ]
  },
  nature: {
    title: 'Environmental & Sustainability Engineer',
    tagline: 'Protecting ecosystems and designing renewable energy, water, and sustainable infrastructure solutions.',
    variations: ['Environmental Field Engineer', 'Renewable Energy Analyst', 'Corporate Sustainability Lead', 'Hydrology & Conservation Specialist'],
    skills: ['Environmental Impact Assessment', 'GIS & Field Sampling', 'Renewable & ESG Standards'],
    howToAchieve: [
      'Earn a degree in Environmental Science, Environmental Engineering, Ecology, or Renewable Energy Systems.',
      'Build practical field skills in GIS mapping, soil/water sampling, or energy auditing through conservation internships.',
      'Obtain credentials like LEED Green Associate or FE Environmental and help organizations cut emissions and waste.'
    ]
  }
};
