export const SITE = {
  url: 'https://krccollege.com',
  name: "Krishna Reddy's Sri Chaitanya Academy",
  short: 'KRC Academy',
  legal: 'Krishna Reddy Chaitanya',
  group: 'BVK Group',
  tagline: 'Our result is our commitment',
  teluguLine: 'సాధారణ విద్యార్థులతో అసాధారణ ఫలితాలు',
  teluguMeaning: 'Extraordinary results, from ordinary students',
  phone: '+91 98485 49321',
  phoneHref: 'tel:+919848549321',
  admissionLines: ['72880 33330', '72880 33331', '72880 33332'],
  whatsapp: '919848549321',
  email: 'krcvijayawada5@gmail.com',
  address: {
    street: '121/2, Dedipya Road, Near PVP Siddhartha Engineering College',
    locality: 'Kanuru',
    city: 'Vijayawada',
    region: 'Andhra Pradesh',
    postal: '520007',
    country: 'IN',
  },
  social: {
    instagram: 'https://www.instagram.com/krishnareddychaitanya_official/',
    facebook: 'https://www.facebook.com/krishnareddychaitanyaofficial/',
    linkedin: 'https://www.linkedin.com/in/krishnareddychaitanya/',
  },
  batch: '2026–27',
  ogImage: '/images/og-krc.jpg',
}

export const waLink = (text: string) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`

export const NAV = [
  { to: '/programs', label: 'Programs' },
  { to: '/results', label: 'Results' },
  { to: '/campus-life', label: 'Campus life' },
  { to: '/after-10th', label: 'After 10th' },
  { to: '/blog', label: 'Blog' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export const STATS = [
  { value: '99.78', label: 'Top JEE Main 2024 percentile, G. Nischal' },
  { value: '6', label: 'IIT seats in JEE 2025 (phase 1)' },
  { value: '1000+', label: 'Students trained' },
  { value: '20+ yrs', label: 'BVK Group in education' },
]

export const TOPPERS_2024 = [
  { name: 'G. Nischal', score: '99.78', img: '/images/toppers/nischal.webp' },
  { name: 'Manideep Reddy', score: '99.56', img: '/images/toppers/manideep.webp' },
  { name: 'Gokul', score: '99.45', img: '/images/toppers/gokul.webp' },
  { name: 'Dharshini', score: '99.42', img: '/images/toppers/dharshini.webp' },
  { name: 'Thejas', score: '99.33', img: '/images/toppers/thejas.webp' },
  { name: 'Hashipha', score: '99.31', img: '/images/toppers/hashipha.webp' },
  { name: 'Taraka Ram', score: '99.03', img: '/images/toppers/taraka-ram.webp' },
]

export const TOPPERS_2023 = [
  { name: 'Ranga Chetan Ram Tilak', score: '99.30' },
  { name: 'Yakkala Bharadwaj', score: '98.88' },
  { name: 'Tumati Balaji', score: '98.80' },
  { name: 'Vallabhaneni Vasista', score: '98.60' },
  { name: 'Hari Kishan Adusumilli', score: '98.47' },
  { name: 'Pittu Yugandhar Reddy', score: '98.44' },
  { name: 'Janakanuru Venkata Sai Jithane', score: '98.07' },
  { name: 'M. Venkata Lakshmi', score: '97.87' },
  { name: 'Tubati Rakesh', score: '97.67' },
  { name: 'Yaswitha Nandu Yalamanchali', score: '97.07' },
  { name: 'S. C. Darshan', score: '97.06' },
  { name: 'Desireddy Sreelakshmi', score: '96.92' },
  { name: 'Gowtham B', score: '96.82' },
  { name: 'Karanam Deepak Sharath Chandra', score: '96.05' },
  { name: 'Varshitha Reddy Puthalapattu', score: '96.05' },
  { name: 'Nalabothu Naga Charan', score: '95.72' },
  { name: 'Dasari Pranathi', score: '95.37' },
  { name: 'Atluri Vipul', score: '95.36' },
  { name: 'Abhishek Reddy A', score: '95.21' },
  { name: 'N. Rushitha', score: '95.12' },
  { name: 'Bandaru Jessy Robert', score: '95.03' },
]

export const SEATS_2025 = [
  { group: 'IITs', count: 6, places: 'Kharagpur, Roorkee, Guwahati, Dhanbad, Gandhinagar, Patna' },
  { group: 'NITs', count: 7, places: 'Calicut, Warangal, Patna, Puducherry, Andhra Pradesh' },
  { group: 'IIITs', count: 9, places: 'Hyderabad, Kancheepuram, Raichur, Jabalpur' },
  { group: 'More', count: 16, places: 'IIEST Shibpur, SASTRA, VIT-AP, JNTU Kakinada, AP & TS EAPCET ranks' },
]

export const RESULT_POSTERS = [
  { src: '/images/results/jee-main-2025.webp', title: 'JEE Main 2025, phase 1', w: 1600, h: 1066 },
  { src: '/images/results/jee-main-2024.webp', title: 'JEE Main 2024', w: 977, h: 1600 },
  { src: '/images/results/jee-main-2024-session-1.webp', title: 'JEE Main 2024, session 1', w: 1600, h: 1072 },
  { src: '/images/results/jee-main-2023.webp', title: 'JEE Main 2023, session 1', w: 1591, h: 1600 },
  { src: '/images/results/jee-main-2022.webp', title: 'JEE Main 2022', w: 1130, h: 1600 },
  { src: '/images/results/jee-main-2021.webp', title: 'JEE Main 2021', w: 788, h: 1600 },
]

export type Clip = { slug: string; title: string; event: string; poster: string; src: string; preview: string }
const v = (slug: string, title: string, event: string): Clip => ({ slug, title, event, src: `/videos/${slug}.mp4`, preview: `/videos/${slug}-preview.mp4`, poster: `/videos/${slug}-poster.jpg` })
export const CLIPS: Clip[] = [
  v('farewell-2024-group', 'The 2022–24 batch, one last photo', 'Farewell 2024'),
  v('orientation-2', 'First week: meeting the faculty', 'Orientation'),
  v('farewell-2024-speech-2', 'Teachers send the batch off', 'Farewell 2024'),
  v('inauguration-pooja', 'Lighting the lamp for a new block', 'Inauguration'),
  v('orientation-4', 'Parents and students, same room', 'Orientation'),
  v('farewell-2024-felicitation', 'Felicitating the class mentors', 'Farewell 2024'),
  v('farewell-2024-gifts', 'Mementos for every student', 'Farewell 2024'),
  v('orientation-1', 'The academic plan, explained to parents', 'Orientation'),
  v('inauguration-1', 'Management and students at the opening', 'Inauguration'),
  v('farewell-2024-speech-1', 'What two years at KRC looked like', 'Farewell 2024'),
  v('orientation-3', 'Q&A with the principal', 'Orientation'),
  v('farewell-2024-speech-3', 'Student voices', 'Farewell 2024'),
  v('farewell-2024-speech-4', 'Advice for the next batch', 'Farewell 2024'),
]

export const PROGRAMS = [
  {
    slug: 'iit-jee-academy',
    name: 'IIT-JEE Academy',
    who: 'For Class 10 students aiming at IITs and NITs',
    summary: 'Intermediate MPC with JEE Main and Advanced preparation built into the same two-year timetable, so board exams and entrance exams are studied once, not twice.',
    points: [
      'Physics, Chemistry and Mathematics taught to JEE Advanced depth',
      'Weekly topic tests and grand mock tests in the real JEE pattern',
      'Rank analysis after every test, shared with parents',
      'Doubt-clearing hours every evening with subject faculty',
    ],
    image: '/images/site/students-lecture',
  },
  {
    slug: 'integrated-school-program',
    name: 'Integrated School Program',
    who: 'For students who want strong boards and a competitive head start',
    summary: 'Board syllabus for Classes 11 and 12 taught alongside foundation-level competitive preparation, for students who want both marks and options.',
    points: [
      'Board syllabus completed early, then revised for exams',
      'JEE Main and EAPCET (AP & TS) preparation in parallel',
      'Small batches with a mentor for every group',
      'Lab sessions for practical understanding of every concept',
    ],
    image: '/images/site/students-girls',
  },
]

export const SUBJECTS = [
  { name: 'Physics', text: 'Mechanics, thermodynamics and modern physics, from first principles to multi-concept JEE problems.' },
  { name: 'Chemistry', text: 'Physical, organic and inorganic chemistry, with lab sessions so reactions are seen, not just memorised.' },
  { name: 'Mathematics', text: 'Algebra, calculus and coordinate geometry, with speed and accuracy drills for the exam hall.' },
  { name: 'Test practice', text: 'Topic tests, cumulative tests and full mock tests under real JEE timing, every single week.' },
]

/* Campus photos: only the main Kanuru campus is a real KRC photo. The other four are
   placeholder building photos (Unsplash) until the college sends its own. Swap the files in
   public/images/campuses/ and keep the same names, or change `image` here. */
export const CAMPUSES = [
  { slug: 'main-kanuru', name: 'KRC Co-Campus', area: 'Kanuru', kind: 'Main campus', tags: ['Main campus', 'Kanuru'], text: 'Our main campus on Dedipya Road, near PVP Siddhartha Engineering College. This is where most parents start their campus visit.', image: '/images/campuses/main-kanuru', video: '/videos/campus-aerial.mp4' },
  { slug: 'girls-bharathi-nagar', name: 'Girls Residential & Semi-Residential Campus', area: 'Bharathi Nagar', kind: 'Girls', tags: ['Girls only', 'Residential', 'Semi-residential'], text: 'A separate, supervised campus for girls, with hostel rooms, study halls and round-the-clock security.', image: '/images/campuses/girls-bharathi-nagar' },
  { slug: 'boys-iit-narayanapuram', name: 'Boys IIT Residential & Semi-Residential Campus', area: 'Narayanapuram Colony', kind: 'Boys, IIT stream', tags: ['Boys only', 'IIT stream', 'Residential'], text: 'The residential campus for boys in the IIT stream, built around long, supervised study hours.', image: '/images/campuses/boys-iit-narayanapuram' },
  { slug: 'boys-nit-kanuru', name: 'Boys NIT Residential & Semi-Residential Campus', area: 'Near St. Theresa School, Kanuru', kind: 'Boys, NIT stream', tags: ['Boys only', 'NIT stream', 'Residential'], text: 'Residential campus for boys preparing for JEE Main, NITs and EAPCET, close to the main campus.', image: '/images/campuses/boys-nit-kanuru' },
  { slug: 'day-scholars-kanuru', name: "Day Scholars' Campus", area: 'Opp. Nagarjuna Hospital Road, Kanuru', kind: 'Day scholars', tags: ['Day scholars', 'Bus routes'], text: 'For students who live at home in Vijayawada, with GPS-tracked buses from across the city.', image: '/images/campuses/day-scholars-kanuru' },
]

export const FACILITIES = [
  { name: 'Air-conditioned smart classrooms', text: 'Projectors, digital boards and small batches so every student is seen.', image: '/images/site/classroom' },
  { name: 'Science laboratories', text: 'Physics and chemistry labs for two-hour practical sessions.', image: '/images/site/science-lab' },
  { name: 'GPS-tracked transport', text: 'Buses covering the main points in and around Vijayawada.', image: '/images/site/transport' },
  { name: 'Canteen and dining', text: 'Clean, nutritious meals planned around long study days.', image: '/images/site/canteen' },
]

export const LEADERS = [
  { name: 'Shri B. V. Krishna Reddy', role: 'Founder, BVK Group', text: 'Has led the BVK Group in education for more than two decades, and founded KRC to bring that discipline to IIT-JEE preparation in Vijayawada.', image: '/images/site/founder-bv-krishna-reddy' },
  { name: 'Md. Ibrahim', role: 'Director', text: 'More than a decade of IIT-JEE teaching and academic leadership. Runs the test system and the daily rhythm that KRC students follow.', image: '/images/site/director-ibrahim' },
]

export const TESTIMONIALS = [
  { quote: 'Cracking the IIT-JEE felt within reach thanks to KRC. Their mentors and integrated approach helped me secure an All India Rank in 2025.', name: 'Yaswanth', role: 'KRC student, JEE 2025' },
  { quote: 'KRC helped me see Physics beyond formulas. The mentors taught me how to think, not just memorise, and that built my confidence for JEE Main.', name: 'Aditya Kollipara', role: 'KRC student' },
  { quote: 'The structured tests and detailed analysis kept me disciplined. I could see steady improvement every week, and that made all the difference.', name: 'N. Sneha Reddy', role: 'KRC student' },
  { quote: 'The structured schedule and personal attention made the difference. I scored 99.3 percentile in JEE Main and topped my district.', name: 'KRC alumnus', role: 'JEE Main' },
]

export const FAQS = [
  { q: 'Which is the best intermediate college in Vijayawada for IIT-JEE?', a: 'Parents should compare published results, batch size and how tests are analysed. KRC Academy in Kanuru, Vijayawada publishes its JEE Main results every year: in 2024 our top student scored 99.78 percentile, and in JEE 2025 phase 1 our students secured seats in 6 IITs and 7 NITs.' },
  { q: 'What should my child do after Class 10 to prepare for IIT-JEE?', a: 'Choose intermediate MPC (Maths, Physics, Chemistry) with integrated JEE coaching, so board exams and JEE are prepared for together over two years. Starting in Class 11 gives enough time to cover the full JEE syllabus twice before the exam.' },
  { q: 'Do you offer hostel (residential) facilities for boys and girls?', a: 'Yes. KRC has separate residential and semi-residential campuses for girls in Bharathi Nagar and for boys in Narayanapuram Colony and Kanuru, with 24/7 security and supervised study hours.' },
  { q: 'Is transport available from other parts of Vijayawada?', a: 'Yes. GPS-tracked buses connect the major points in and around Vijayawada to our campuses. Call us with your area and we will share the nearest pick-up point.' },
  { q: 'We live in Guntur, Eluru or Machilipatnam. Can my child join?', a: 'Yes. Our residential campuses for boys and girls are meant for students from outside Vijayawada, including Guntur, Tenali, Mangalagiri, Eluru, Machilipatnam, Gudivada and Nuzvid. Call us to arrange a campus and hostel visit.' },
  { q: 'When do admissions open and how do we apply?', a: `Admissions for the ${'2026–27'} batch are open now. Visit the campus, see the results for yourself, and meet the faculty. You can book a visit on this website, call 98485 49321, or send us a WhatsApp message.` },
  { q: 'Can an average student crack JEE with the right guidance?', a: 'Our own line is "extraordinary results from ordinary students". With a fixed daily routine, weekly tests and a mentor who reviews every test with the student, steady students improve a great deal over two years.' },
]

export const AFTER10_STEPS = [
  { title: 'Choose MPC in intermediate', text: 'Maths, Physics and Chemistry is the only group that keeps IIT-JEE, NIT, EAPCET and BITSAT open. Decide this before Class 10 results.' },
  { title: 'Pick an integrated JEE program', text: 'Most of the intermediate MPC syllabus is also the JEE syllabus. Studying both together in one timetable saves a full year of separate coaching.' },
  { title: 'Use the summer after Class 10', text: 'A bridge course in May covers the jump from Class 10 to Class 11 maths and physics, so the first month of intermediate is not a shock.' },
  { title: 'Finish the syllabus by Class 12 December', text: 'Complete the full JEE syllabus by the end of Class 12 first term, then spend January to April on mock tests and revision.' },
  { title: 'Write JEE Main twice', text: 'JEE Main is held in January and April. Use the first attempt to learn and the second to improve. The top 2.5 lakh qualify for JEE Advanced.' },
]
