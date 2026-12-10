const hobbyCatalog = [
  {
    id: 'teaching',
    icon: '🎓',
    name: 'Teaching & Tutoring',
    desc: 'Explaining concepts, mentoring peers, or creating lessons',
    careerKey: 'teaching',
    actions: [
      'Break down complex subjects into simple, step-by-step lessons for learners',
      'Design interactive workshops, quizzes, or study guides for a classroom',
      'Mentor students one-on-one to help them overcome learning roadblocks'
    ],
    problems: [
      {
        type: 'Classroom Scenario',
        badge: 'Differentiated Instruction',
        prompt: 'Half of your class finishes an assignment 20 minutes early while the other half is stuck on the basics. What is your best next move?',
        options: [
          { text: 'Give advanced learners a peer-mentoring or enrichment challenge while running a focused mini-group for those stuck', points: 3 },
          { text: 'Tell the fast students to sit quietly and wait until everyone catches up', points: 1 },
          { text: 'Move immediately to the next chapter so the class stays on schedule', points: 0 },
          { text: 'Assign extra repetitive worksheets to keep everyone busy', points: 1 }
        ]
      },
      {
        type: 'Applied Math Problem',
        badge: 'Assessment & Grading Weight',
        prompt: 'A student scores 80% on Homework (worth 30% of final grade) and 90% on Quizzes (worth 30%). What minimum score do they need on the Final Exam (worth 40%) to reach an 88% overall average?',
        options: [
          { text: '92.5% on the Final Exam (24 + 27 + 37 = 88)', points: 3 },
          { text: '90.0% on the Final Exam', points: 1 },
          { text: '95.0% on the Final Exam', points: 0 },
          { text: '88.0% on the Final Exam', points: 0 }
        ]
      }
    ]
  },
  {
    id: 'aviation',
    icon: '✈️',
    name: 'Aviation & Flight Sims',
    desc: 'Flight simulators, navigation, weather, or aircraft systems',
    careerKey: 'pilot',
    actions: [
      'Plan cross-country flight routes using wind charts, fuel burn, and airspace rules',
      'Follow strict pre-flight checklists and instrument procedures under pressure',
      'Monitor radar, weather shifts, and radio communications in real time'
    ],
    problems: [
      {
        type: 'Applied Math Problem',
        badge: 'Fuel & Groundspeed Calculation',
        prompt: 'Your aircraft cruises at 150 knots true airspeed into a 30-knot direct headwind on a 360-nautical-mile leg. If your engine burns 12 gallons/hour, how much fuel does this leg require?',
        options: [
          { text: '36 gallons (120 kt groundspeed = 3.0 hours × 12 gal/hr)', points: 3 },
          { text: '28.8 gallons (ignoring the headwind)', points: 0 },
          { text: '24 gallons (180 kt groundspeed = 2.0 hours)', points: 0 },
          { text: '42 gallons including a 30-minute reserve', points: 2 }
        ]
      },
      {
        type: 'Flight Operations Scenario',
        badge: 'In-Flight Decision Making',
        prompt: 'Approaching your destination airport, crosswinds suddenly exceed your aircraft’s maximum demonstrated limit and visibility drops. What is the safest protocol?',
        options: [
          { text: 'Execute a missed approach and divert to your pre-planned alternate airport with calmer winds', points: 3 },
          { text: 'Attempt a steep, high-speed landing to beat the worsening weather', points: 0 },
          { text: 'Circle directly above the runway for 45 minutes until fuel gets low', points: 0 },
          { text: 'Turn off the autopilot and land without notifying Air Traffic Control', points: 0 }
        ]
      }
    ]
  },
  {
    id: 'aviation_it',
    icon: '📡',
    name: 'Avionics & Aviation Tech',
    desc: 'Radar systems, telemetry, flight electronics, or aerospace networks',
    careerKey: 'aviation_it',
    actions: [
      'Maintain mission-critical flight telemetry, radar feeds, and cockpit avionics networks',
      'Troubleshoot real-time satellite communications between aircraft and ground control',
      'Audit cybersecurity and redundancy for airport dispatch and navigation systems'
    ],
    problems: [
      {
        type: 'Applied Math Problem',
        badge: 'Telemetry Bandwidth & Redundancy',
        prompt: 'An aircraft telemetry link transmits 480 KB of sensor data every 4 seconds over dual redundant channels. How many megabytes (MB, using 1 MB = 1,000 KB) are transmitted per channel over a 10-minute flight phase?',
        options: [
          { text: '72 MB per channel (120 KB/sec × 600 seconds = 72,000 KB)', points: 3 },
          { text: '48 MB per channel', points: 0 },
          { text: '144 MB per channel', points: 1 },
          { text: '12 MB per channel', points: 0 }
        ]
      },
      {
        type: 'Systems Incident Scenario',
        badge: 'Airport Dispatch Outage',
        prompt: 'Primary flight-plan synchronization between Airport Operations and Air Traffic Control stops updating 15 minutes before peak departures. What do you do first?',
        options: [
          { text: 'Fail over immediately to the redundant backup link, verify data integrity, and alert dispatch', points: 3 },
          { text: 'Reboot all airport servers simultaneously without notifying controllers', points: 0 },
          { text: 'Wait 30 minutes to see if the network connection restores itself', points: 0 },
          { text: 'Delete the flight queue cache and ask airlines to re-enter schedules manually', points: 1 }
        ]
      }
    ]
  },
  {
    id: 'it_support',
    icon: '🛠️',
    name: 'PC Building & Troubleshooting',
    desc: 'Fixing devices, setting up Wi-Fi networks, or helping tech users',
    careerKey: 'it_support',
    actions: [
      'Diagnose hardware, OS, or network issues and get people back online fast',
      'Configure routers, user accounts, security permissions, and office workstations',
      'Explain technical fixes calmly to non-technical teammates or customers'
    ],
    problems: [
      {
        type: 'Helpdesk Triage Scenario',
        badge: 'Ticket Prioritization',
        prompt: 'Three tickets arrive at 9:00 AM: (A) Entire accounting floor lost network access, (B) One manager wants a second monitor set up, (C) Printer toner is low on Floor 2. In what order do you resolve them?',
        options: [
          { text: 'A first (department-wide outage), then C (preventive), then B (individual hardware request)', points: 3 },
          { text: 'B first because a manager requested it, then A, then C', points: 1 },
          { text: 'C first because it takes the least time, then B, then A', points: 0 },
          { text: 'Handle them strictly in the order their timestamps arrived', points: 1 }
        ]
      },
      {
        type: 'Applied Math Problem',
        badge: 'SLA & Ticket Capacity',
        prompt: 'Your 4-person IT Support team handles 160 tickets in an 8-hour shift. If automated password resets eliminate 25% of tickets, how many tickets per hour does each technician now handle on average?',
        options: [
          { text: '3.75 tickets per hour per technician (120 remaining tickets ÷ 32 total hours)', points: 3 },
          { text: '5.0 tickets per hour per technician', points: 0 },
          { text: '4.0 tickets per hour per technician', points: 1 },
          { text: '3.0 tickets per hour per technician', points: 0 }
        ]
      }
    ]
  },
  {
    id: 'coding',
    icon: '💻',
    name: 'Coding & App Development',
    desc: 'Writing software, building websites, or automating workflows',
    careerKey: 'software_eng',
    actions: [
      'Architect clean backend APIs, web applications, and automated workflows',
      'Write unit tests and refactor codebases so systems scale reliably',
      'Integrate AI models or cloud databases into user-facing products'
    ],
    problems: [
      {
        type: 'Applied Math Problem',
        badge: 'API Latency Optimization',
        prompt: 'An endpoint takes 400ms per request across 50,000 daily calls. Adding a Redis cache cuts response time by 75% for 80% of calls. What is the new average response time?',
        options: [
          { text: '160 ms (80% at 100ms + 20% at 400ms)', points: 3 },
          { text: '100 ms across all requests', points: 0 },
          { text: '220 ms on average', points: 1 },
          { text: '250 ms on average', points: 0 }
        ]
      },
      {
        type: 'Engineering Scenario',
        badge: 'Production Bug Triage',
        prompt: 'A new deployment causes checkout errors for 10% of users on mobile browsers. What is the safest immediate engineering action?',
        options: [
          { text: 'Roll back to the last stable release immediately, then reproduce and patch in staging', points: 3 },
          { text: 'Edit live production code directly while users are checking out', points: 0 },
          { text: 'Leave it running until the next scheduled sprint next week', points: 0 },
          { text: 'Disable checkout for all desktop and mobile users', points: 1 }
        ]
      }
    ]
  },
  {
    id: 'design',
    icon: '🎨',
    name: 'Visual Art & UI/UX Design',
    desc: 'Sketching, digital illustration, branding, or interface layouts',
    careerKey: 'design',
    actions: [
      'Redesign confusing apps or websites into clean, intuitive user experiences',
      'Build reusable design systems, typography scales, and accessible color palettes',
      'Run user feedback sessions to test wireframes before engineering builds them'
    ],
    problems: [
      {
        type: 'Product UX Scenario',
        badge: 'Onboarding Drop-Off',
        prompt: 'Analytics show 65% of new users quit during signup because a single screen asks for 9 fields. What is your best UX solution?',
        options: [
          { text: 'Break signup into a 2-step progressive flow asking only 3 core fields upfront', points: 3 },
          { text: 'Shrink the font size so all 9 fields fit above the fold', points: 0 },
          { text: 'Add a mandatory 60-second tutorial video before the form', points: 1 },
          { text: 'Change the submit button color to bright neon green', points: 1 }
        ]
      },
      {
        type: 'Applied Math Problem',
        badge: 'A/B Conversion Lift',
        prompt: 'A landing page gets 40,000 visitors/month. Version A converts at 2.5%, while your redesigned Version B converts at 3.25%. How many extra signups per month does Version B produce?',
        options: [
          { text: '300 extra signups per month (1,300 vs 1,000)', points: 3 },
          { text: '150 extra signups per month', points: 0 },
          { text: '750 extra signups per month', points: 0 },
          { text: '30 extra signups per month', points: 0 }
        ]
      }
    ]
  },
  {
    id: 'data',
    icon: '📊',
    name: 'Puzzles, Math & Analytics',
    desc: 'Spreadsheets, statistics, forecasting, or logic puzzles',
    careerKey: 'data',
    actions: [
      'Query large datasets to uncover hidden trends, anomalies, and forecasts',
      'Build clean executive dashboards that turn raw numbers into clear decisions',
      'Design controlled experiments to measure whether a change truly worked'
    ],
    problems: [
      {
        type: 'Applied Math Problem',
        badge: 'Revenue & Conversion Modeling',
        prompt: 'An e-commerce store receives 20,000 monthly visitors at a 2.5% conversion rate and $80 average order value. Lifting conversion to 3.0% adds how much monthly revenue?',
        options: [
          { text: '$8,000 extra per month (100 additional orders × $80)', points: 3 },
          { text: '$4,000 extra per month', points: 1 },
          { text: '$12,000 extra per month', points: 0 },
          { text: '$40,000 total revenue', points: 0 }
        ]
      },
      {
        type: 'Data Integrity Scenario',
        badge: 'Anomalous Spike Investigation',
        prompt: 'Your dashboard suddenly shows a 300% spike in website signups overnight, but zero new purchases. What should you check first?',
        options: [
          { text: 'Filter traffic by IP/user-agent to check for bot spam or a broken tracking pixel', points: 3 },
          { text: 'Report a record-breaking marketing success to executives immediately', points: 0 },
          { text: 'Delete all signups from the past 24 hours without inspecting them', points: 0 },
          { text: 'Average the spike across the whole year so the chart looks smooth', points: 1 }
        ]
      }
    ]
  },
  {
    id: 'healthcare',
    icon: '🩺',
    name: 'First Aid, Care & Biology',
    desc: 'Helping people recover, anatomy, wellness, or lab science',
    careerKey: 'healthcare',
    actions: [
      'Assess patient symptoms calmly and coordinate compassionate care plans',
      'Educate patients and families on preventive health, recovery, and medication safety',
      'Work alongside doctors and specialists in fast-paced clinical environments'
    ],
    problems: [
      {
        type: 'Applied Math Problem',
        badge: 'Clinical Dosage Calculation',
        prompt: 'A protocol requires 15 mg of medication per kg of body weight, divided into 3 equal doses per day. For a 60 kg patient, how many milligrams are given in EACH single dose?',
        options: [
          { text: '300 mg per single dose (900 mg daily total ÷ 3 doses)', points: 3 },
          { text: '900 mg per single dose', points: 0 },
          { text: '450 mg per single dose', points: 1 },
          { text: '150 mg per single dose', points: 0 }
        ]
      },
      {
        type: 'Clinical Triage Scenario',
        badge: 'Patient Priority Assessment',
        prompt: 'Two patients arrive at an outpatient clinic simultaneously: one has mild seasonal allergies, and another reports sudden chest tightness and dizziness. What is the immediate action?',
        options: [
          { text: 'Escalate the chest-tightness patient immediately for urgent vital signs and ECG evaluation', points: 3 },
          { text: 'Ask both patients to take a number and wait in arrival order', points: 0 },
          { text: 'Treat the allergy patient first because it takes only 2 minutes', points: 0 },
          { text: 'Tell the dizzy patient to drive themselves home and rest', points: 0 }
        ]
      }
    ]
  },
  {
    id: 'mechanics',
    icon: '⚙️',
    name: 'Mechanics, DIY & Robotics',
    desc: 'Repairing engines, wiring circuits, 3D printing, or building',
    careerKey: 'engineering',
    actions: [
      'Diagnose mechanical or electrical faults using schematics and precision tools',
      'Build, calibrate, and test physical prototypes, drones, or automated machinery',
      'Improve equipment reliability and safety through preventive maintenance'
    ],
    problems: [
      {
        type: 'Applied Math Problem',
        badge: 'Gear Ratio & Torque Output',
        prompt: 'A motor spinning at 1,800 RPM drives a 15-tooth gear meshed with a 45-tooth output gear. What is the output shaft speed in RPM?',
        options: [
          { text: '600 RPM (1,800 ÷ 3 reduction ratio)', points: 3 },
          { text: '5,400 RPM', points: 0 },
          { text: '900 RPM', points: 1 },
          { text: '1,200 RPM', points: 0 }
        ]
      },
      {
        type: 'Maintenance Scenario',
        badge: 'Equipment Vibration Fault',
        prompt: 'During inspection, a high-speed turbine pump develops unusual vibration and rising bearing temperature. What is the proper engineering response?',
        options: [
          { text: 'Initiate controlled shutdown, lock out power, and inspect bearing alignment before failure', points: 3 },
          { text: 'Increase motor speed to push past the vibration resonance', points: 0 },
          { text: 'Ignore it until the scheduled annual overhaul six months away', points: 0 },
          { text: 'Turn off the temperature sensor alarm so operators are not distracted', points: 0 }
        ]
      }
    ]
  },
  {
    id: 'business',
    icon: '📈',
    name: 'Leading, Pitching & Finance',
    desc: 'Organizing teams, budgeting, entrepreneurship, or strategy',
    careerKey: 'business',
    actions: [
      'Advise organizations on how to streamline operations and hit strategic goals',
      'Allocate budgets, compare ROI across projects, and lead cross-team launches',
      'Negotiate partnerships and translate customer needs into product roadmaps'
    ],
    problems: [
      {
        type: 'Applied Math Problem',
        badge: 'Customer Acquisition Cost (CAC)',
        prompt: 'With a $10,000 budget, Campaign A costs $6,000 and brings 300 customers. Campaign B costs $4,000 and brings 240 customers. Which has a lower cost per customer, and by how much?',
        options: [
          { text: 'Campaign B is cheaper by $3.33 per customer ($16.67 vs $20.00)', points: 3 },
          { text: 'Campaign A is cheaper by $4.00 per customer', points: 0 },
          { text: 'Both have the exact same cost per customer', points: 0 },
          { text: 'Campaign B is cheaper by $2,000 per customer', points: 0 }
        ]
      },
      {
        type: 'Leadership Scenario',
        badge: 'Scope vs. Deadline Trade-Off',
        prompt: 'Two weeks before a major client launch, engineering warns that 2 of the 8 promised features need an extra week. How do you handle it?',
        options: [
          { text: 'Ship the 6 core features on time with high quality and schedule a fast-follow release for the remaining 2', points: 3 },
          { text: 'Hide the delay from the client until launch morning', points: 0 },
          { text: 'Force untested code into production to check all 8 boxes', points: 0 },
          { text: 'Cancel the entire launch indefinitely', points: 0 }
        ]
      }
    ]
  },
  {
    id: 'writing_law',
    icon: '⚖️',
    name: 'Writing, Debate & Research',
    desc: 'Persuasive writing, policy analysis, journalism, or law',
    careerKey: 'policy_comms',
    actions: [
      'Research regulations, contracts, or public policy to craft airtight arguments',
      'Turn complex subjects into clear articles, briefings, or educational media',
      'Mediate disputes and advocate clearly for clients or public initiatives'
    ],
    problems: [
      {
        type: 'Compliance Scenario',
        badge: 'Contract & Privacy Review',
        prompt: 'A vendor contract states they can share your users’ anonymized activity logs with third-party advertisers unless opted out. What should you advise before signing?',
        options: [
          { text: 'Strike that clause and require explicit opt-in consent plus strict data-usage limits', points: 3 },
          { text: 'Sign immediately because anonymized data never carries risk', points: 0 },
          { text: 'Keep the clause hidden from your privacy policy', points: 0 },
          { text: 'Ask the vendor verbally not to use it without changing the written text', points: 1 }
        ]
      },
      {
        type: 'Editorial Scenario',
        badge: 'Fact-Checking Under Deadline',
        prompt: 'One hour before publishing an investigative report, a key statistical claim lacks a primary source. What is the right editorial call?',
        options: [
          { text: 'Hold or cut the unverified claim until confirmed by primary documentation', points: 3 },
          { text: 'Publish it anyway and add a correction next week if someone notices', points: 0 },
          { text: 'Cite an anonymous social media post as proof', points: 0 },
          { text: 'Rewrite the number as a vague guess', points: 0 }
        ]
      }
    ]
  },
  {
    id: 'environment',
    icon: '🌿',
    name: 'Nature, Sustainability & Outdoors',
    desc: 'Ecology, renewable energy, agriculture, or conservation',
    careerKey: 'environment',
    actions: [
      'Assess environmental impact and design sustainable resource or energy plans',
      'Collect field samples, map ecosystems, and monitor climate or soil data',
      'Help organizations reduce waste, carbon footprint, and water usage'
    ],
    problems: [
      {
        type: 'Applied Math Problem',
        badge: 'Solar Array Output Sizing',
        prompt: 'A facility needs 1,800 kWh per day. Each solar panel produces 1.5 kWh per day on average. How many panels are needed to offset 100% of daily usage?',
        options: [
          { text: '1,200 solar panels (1,800 kWh ÷ 1.5 kWh/panel)', points: 3 },
          { text: '2,700 solar panels', points: 0 },
          { text: '900 solar panels', points: 0 },
          { text: '120 solar panels', points: 0 }
        ]
      },
      {
        type: 'Sustainability Scenario',
        badge: 'Supply Chain Water Reduction',
        prompt: 'A manufacturing plant wants to cut freshwater consumption by 30% without slowing production. Which proposal has the highest immediate impact?',
        options: [
          { text: 'Install a closed-loop cooling water filtration system that recycles 85% of process water', points: 3 },
          { text: 'Put reminder stickers above breakroom sinks', points: 1 },
          { text: 'Shut down production one day every week', points: 0 },
          { text: 'Switch from tap water to bottled water', points: 0 }
        ]
      }
    ]
  }
];

const careerProfiles = {
  teaching: {
    title: 'Educator & Instructional Specialist',
    tagline: 'Empowering learners through structured curriculum, mentorship, and engaging instruction.',
    variations: ['K–12 / University Teacher', 'Corporate L&D Trainer', 'Instructional Designer', 'EdTech Curriculum Lead'],
    skills: ['Curriculum Design', 'Classroom Facilitation', 'Assessment & Feedback', 'EdTech Tools'],
    howToAchieve: [
      'Earn a Bachelor’s degree in Education or your target subject area (e.g., STEM, English, or History).',
      'Complete supervised student-teaching practicum hours and pass your regional teaching licensure exam (such as Praxis or LET).',
      'Build a portfolio of lesson plans or volunteer as a tutor/workshop instructor to land your first classroom or corporate training role.'
    ]
  },
  pilot: {
    title: 'Commercial Airline & Flight Pilot',
    tagline: 'Commanding aircraft safely across domestic and international routes through precision navigation.',
    variations: ['Commercial Airline Pilot', 'Cargo / Charter Aviator', 'Certified Flight Instructor (CFI)', 'Drone / UAS Operations Lead'],
    skills: ['Instrument Navigation (IFR)', 'Crew Resource Management', 'Meteorology & Flight Planning', 'Aviation Safety'],
    howToAchieve: [
      'Pass an Aviation Medical Exam (Class 1 or 2) and enroll in an accredited flight school to earn your Private Pilot License (PPL).',
      'Add your Instrument Rating (IR), Commercial Pilot License (CPL), and Multi-Engine Rating while building flight hours.',
      'Work as a Certified Flight Instructor (CFI) or regional charter pilot until reaching Airline Transport Pilot (ATP) hour minimums.'
    ]
  },
  aviation_it: {
    title: 'Aviation IT & Avionics Systems Specialist',
    tagline: 'Engineering and securing mission-critical flight networks, radar telemetry, and cockpit electronics.',
    variations: ['Avionics Systems Engineer', 'Air Traffic Systems Technician', 'Airline Flight-Ops IT Engineer', 'Aerospace Cybersecurity Analyst'],
    skills: ['Avionics & Radar Telemetry', 'ARINC / Aircraft Networks', 'Linux & Real-Time Systems', 'Aviation Safety Compliance'],
    howToAchieve: [
      'Earn a degree or diploma in Aviation Electronics (Avionics), Computer Engineering, or Information Technology.',
      'Obtain key credentials such as CompTIA Network+/Security+ and an Avionics Technician or FCC GROL license.',
      'Apply for entry-level airport IT operations, airline ground-systems support, or MRO avionics maintenance roles.'
    ]
  },
  it_support: {
    title: 'IT Support & Systems Administrator',
    tagline: 'Keeping organizations running smoothly by solving hardware, network, and cloud infrastructure issues.',
    variations: ['IT Support Specialist (Tier 1–3)', 'Network & Cloud Administrator', 'Enterprise Helpdesk Lead', 'IT Security Operations Tech'],
    skills: ['Windows / Linux / macOS Admin', 'TCP/IP & Wi-Fi Networking', 'Active Directory & Cloud IAM', 'Root-Cause Troubleshooting'],
    howToAchieve: [
      'Build a home lab practicing OS installation, basic networking, and user permissions, then pass CompTIA A+ and Network+.',
      'Document hands-on troubleshooting projects and ticketing workflows to showcase clear customer communication.',
      'Start in an entry-level IT Helpdesk or Desktop Support role and advance toward Systems or Cloud Administration.'
    ]
  },
  software_eng: {
    title: 'Software & Automation Engineer',
    tagline: 'Designing scalable web applications, backend APIs, and intelligent automation pipelines.',
    variations: ['Full-Stack Web Developer', 'Backend & Cloud Engineer', 'AI / ML Integration Engineer', 'DevOps Automation Engineer'],
    skills: ['JavaScript / Python', 'APIs & Databases', 'Git & Automated Testing', 'Cloud Deployment'],
    howToAchieve: [
      'Master one core programming stack (such as JavaScript/TypeScript or Python) along with SQL databases and Git.',
      'Build and deploy 3 real-world, full-stack applications that solve practical automation or workflow problems.',
      'Contribute to open-source projects or internships and practice technical problem-solving for junior developer roles.'
    ]
  },
  design: {
    title: 'Product Designer (UX/UI)',
    tagline: 'Shaping intuitive digital products through user research, wireframing, and visual design systems.',
    variations: ['UI/UX Product Designer', 'Design Systems Architect', 'UX Researcher', 'Brand & Interactive Designer'],
    skills: ['Figma & Prototyping', 'User Research & Usability Testing', 'Design Systems', 'Accessibility (WCAG)'],
    howToAchieve: [
      'Learn visual hierarchy, typography, accessibility, and interactive component workflows in Figma.',
      'Redesign 3 real apps or websites from user interviews to clickable prototypes, documenting your problem-solving process.',
      'Publish an online case-study portfolio and take on freelance or internship UX projects.'
    ]
  },
  data: {
    title: 'Data Analyst & Business Intelligence Specialist',
    tagline: 'Turning raw datasets into clear forecasts, dashboards, and high-impact business decisions.',
    variations: ['Data Analyst', 'Business Intelligence (BI) Developer', 'Financial & Risk Analyst', 'Operations Research Analyst'],
    skills: ['SQL & Data Warehousing', 'Python / R Analytics', 'Tableau / Power BI', 'Statistical Modeling'],
    howToAchieve: [
      'Master advanced SQL queries, spreadsheet modeling, and a BI visualization tool like Power BI or Tableau.',
      'Analyze 3 public datasets and publish interactive dashboards explaining concrete business recommendations.',
      'Target junior Data Analyst, Operations Analyst, or Marketing Analytics roles across finance, tech, or healthcare.'
    ]
  },
  healthcare: {
    title: 'Clinical Healthcare & Patient Care Specialist',
    tagline: 'Delivering direct patient care, clinical diagnostics, and life-saving health education.',
    variations: ['Registered Nurse (RN)', 'Physical / Occupational Therapist', 'Physician Assistant (PA)', 'Clinical Lab Technologist'],
    skills: ['Patient Assessment & Triage', 'Clinical Safety & Pharmacology', 'Anatomy & Physiology', 'Empathetic Communication'],
    howToAchieve: [
      'Complete prerequisite science coursework (Anatomy, Physiology, Biology) and enroll in an accredited nursing or allied health program.',
      'Complete supervised hospital clinical rotations across emergency, surgical, or outpatient departments.',
      'Pass your national licensing board exam (such as the NCLEX-RN) and apply for hospital residency or clinic roles.'
    ]
  },
  engineering: {
    title: 'Mechanical & Robotics Systems Engineer',
    tagline: 'Designing, testing, and maintaining physical machinery, vehicles, and automated hardware.',
    variations: ['Mechanical Design Engineer', 'Robotics & Mechatronics Tech', 'Aerospace Maintenance Engineer', 'Industrial Automation Specialist'],
    skills: ['CAD & Mechanical Design', 'Thermodynamics & Mechanics', 'Diagnostics & Calibration', 'Preventive Maintenance'],
    howToAchieve: [
      'Earn a degree or technical certification in Mechanical Engineering, Mechatronics, or Industrial Maintenance.',
      'Gain hands-on experience in CAD modeling, electronics diagnostics, or workshop fabrication through labs or apprenticeships.',
      'Pass fundamentals exams (such as the FE exam) or technician certifications to join manufacturing, energy, or robotics teams.'
    ]
  },
  business: {
    title: 'Product & Operations Strategist',
    tagline: 'Aligning teams, budgets, and customer insights to launch and scale high-impact initiatives.',
    variations: ['Technical Product Manager', 'Management Consultant', 'Operations & Supply Chain Lead', 'Venture & Growth Strategist'],
    skills: ['Strategic Prioritization', 'Financial & ROI Modeling', 'Stakeholder Leadership', 'Agile Execution'],
    howToAchieve: [
      'Build a foundation in business operations, financial metrics, and user discovery through coursework or project leadership.',
      'Lead a cross-functional initiative—such as launching a campus organization, small business, or digital product—from idea to metrics.',
      'Start as a Business Analyst, Associate Product Manager (APM), or Operations Coordinator.'
    ]
  },
  policy_comms: {
    title: 'Legal, Policy & Strategic Communications Specialist',
    tagline: 'Crafting persuasive arguments, regulatory guidance, and clear narratives that shape decisions.',
    variations: ['Corporate / Privacy Counsel', 'Public Policy Analyst', 'Technical & Investigative Writer', 'Public Affairs Strategist'],
    skills: ['Legal & Regulatory Research', 'Persuasive Writing', 'Contract & Risk Analysis', 'Public Speaking'],
    howToAchieve: [
      'Earn a Bachelor’s degree in Political Science, Journalism, Economics, or Pre-Law, focusing on research and writing.',
      'Build a writing portfolio of policy briefs, articles, or legal research memos through internships or publications.',
      'Pursue law school (JD), a Master of Public Policy, or entry-level roles in compliance, journalism, or corporate communications.'
    ]
  },
  environment: {
    title: 'Environmental & Sustainability Specialist',
    tagline: 'Protecting ecosystems and helping organizations transition to clean energy and sustainable operations.',
    variations: ['Environmental Scientist', 'Renewable Energy Analyst', 'Corporate Sustainability Lead', 'Conservation & GIS Specialist'],
    skills: ['Environmental Impact Assessment', 'GIS Mapping & Field Sampling', 'Carbon & Energy Auditing', 'Regulatory Compliance'],
    howToAchieve: [
      'Earn a degree in Environmental Science, Ecology, Civil/Environmental Engineering, or Sustainability Management.',
      'Gain practical field experience with GIS mapping, water/soil sampling, or campus energy audits.',
      'Obtain sustainability credentials (such as LEED Green Associate) and join environmental consultancies or clean-energy firms.'
    ]
  }
};

const likertLabels = [
  { score: 1, label: 'Hate it' },
  { score: 2, label: 'Dislike it' },
  { score: 3, label: 'Neutral' },
  { score: 4, label: 'Like it' },
  { score: 5, label: 'Love it' }
];
