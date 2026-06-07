// ============================================================
// lib/data.ts — All static data for NeuroRehab India
// ============================================================

export interface Hospital {
  id: string
  name: string
  city: string
  state: string
  affordability: 'excellent' | 'good'
  affordabilityLabel: string
  accreditation: 'JCI' | 'NABH'
  technologies: string[]
  conditions: string[]
  conditionKeys: string[]
  cityKey: string
  techKeys: string[]
  internationalPatients: string
  bestFor: string
}

export interface Condition {
  id: string
  title: string
  description: string
  technologies: string[]
  icon: 'stroke' | 'spinal' | 'tbi' | 'parkinsons' | 'mobility' | 'surgical' | 'ms' | 'cerebralpalsy'
}

export interface Technology {
  id: string
  num: string
  name: string
  description: string
  tags: string
  dark?: boolean
}

export interface WhyItem {
  title: string
  description: string
  icon: string
}

export interface FAQItem {
  question: string
  answer: string
}

export interface Testimonial {
  initials: string
  name: string
  origin: string
  text: string
  condition: string
}

// ---- HOSPITALS ----
export const hospitals: Hospital[] = [
  {
    id: 'kokilaben',
    name: 'Kokilaben Dhirubhai Ambani Neuro Rehab Centre',
    city: 'Mumbai',
    state: 'Maharashtra',
    affordability: 'excellent',
    affordabilityLabel: 'Excellent Value',
    accreditation: 'JCI',
    technologies: ['Lokomat Pro', 'Ekso GT', 'Armeo Power', 'FES System', 'VR Therapy'],
    conditions: ['Stroke', 'SCI', 'TBI', "Parkinson's"],
    conditionKeys: ['stroke', 'sci', 'tbi', 'parkinsons'],
    cityKey: 'mumbai',
    techKeys: ['exoskeleton', 'lokomat', 'armeo', 'fes', 'vr'],
    internationalPatients: '✓ Dedicated Services',
    bestFor: 'Complex Neuro Cases',
  },
  {
    id: 'medanta',
    name: 'Medanta Neuro Rehabilitation Institute',
    city: 'Gurugram (Delhi NCR)',
    state: 'Haryana',
    affordability: 'good',
    affordabilityLabel: 'Good Value',
    accreditation: 'JCI',
    technologies: ['Lokomat Nanos', 'ReWalk', 'FES Bikes', 'VR Rehab'],
    conditions: ['Stroke', 'TBI', "Parkinson's"],
    conditionKeys: ['stroke', 'tbi', 'parkinsons'],
    cityKey: 'delhi',
    techKeys: ['exoskeleton', 'lokomat', 'fes', 'vr'],
    internationalPatients: '✓ Full Support',
    bestFor: 'Stroke & Brain Injury',
  },
  {
    id: 'manipal',
    name: 'Manipal Advanced Robotics Neurorehab Center',
    city: 'Bangalore',
    state: 'Karnataka',
    affordability: 'excellent',
    affordabilityLabel: 'Excellent Value',
    accreditation: 'NABH',
    technologies: ['Lokomat Pro F', 'Armeo Spring', 'Indego Exo', 'FES Therapy'],
    conditions: ['Stroke', 'SCI', 'TBI'],
    conditionKeys: ['stroke', 'sci', 'tbi'],
    cityKey: 'bangalore',
    techKeys: ['exoskeleton', 'lokomat', 'armeo', 'fes'],
    internationalPatients: '✓ Dedicated Team',
    bestFor: 'SCI Rehabilitation',
  },
  {
    id: 'apollo',
    name: 'Apollo Robotic Neuro Rehabilitation Centre',
    city: 'Hyderabad',
    state: 'Telangana',
    affordability: 'excellent',
    affordabilityLabel: 'Excellent Value',
    accreditation: 'JCI',
    technologies: ['Lokomat', 'Armeo', 'FES Cycling', 'VR Games'],
    conditions: ['Stroke', 'TBI', "Parkinson's", 'SCI'],
    conditionKeys: ['stroke', 'tbi', 'parkinsons', 'sci'],
    cityKey: 'hyderabad',
    techKeys: ['lokomat', 'armeo', 'fes', 'vr'],
    internationalPatients: '✓ Full Services',
    bestFor: 'Comprehensive Cases',
  },
  {
    id: 'fortis',
    name: 'Fortis Advanced Neurorehab Institute',
    city: 'Chennai',
    state: 'Tamil Nadu',
    affordability: 'good',
    affordabilityLabel: 'Good Value',
    accreditation: 'NABH',
    technologies: ['EksoGT', 'Lokomat', 'Armeo'],
    conditions: ['Stroke', 'SCI', "Parkinson's"],
    conditionKeys: ['stroke', 'sci', 'parkinsons'],
    cityKey: 'chennai',
    techKeys: ['exoskeleton', 'lokomat', 'armeo'],
    internationalPatients: '✓ Coordinator Available',
    bestFor: 'Stroke Recovery',
  },
  {
    id: 'hinduja',
    name: 'Hinduja National Hospital Neuro Rehab',
    city: 'Mumbai',
    state: 'Maharashtra',
    affordability: 'excellent',
    affordabilityLabel: 'Excellent Value',
    accreditation: 'NABH',
    technologies: ['ReWalk', 'Lokomat', 'FES', 'VR Integration'],
    conditions: ['SCI', 'TBI', 'Stroke'],
    conditionKeys: ['sci', 'tbi', 'stroke'],
    cityKey: 'mumbai',
    techKeys: ['exoskeleton', 'fes', 'lokomat', 'vr'],
    internationalPatients: '✓ Full Protocol',
    bestFor: 'SCI & TBI Cases',
  },
]

// ---- CONDITIONS ----
export const conditions: Condition[] = [
  {
    id: 'stroke',
    title: 'Stroke Rehabilitation',
    description:
      'Advanced robotic therapy for stroke survivors to regain motor function, mobility, and independence through neuroplasticity-driven recovery programs.',
    technologies: ['Exoskeleton Training', 'Robotic Gait', 'FES Therapy'],
    icon: 'stroke',
  },
  {
    id: 'sci',
    title: 'Spinal Cord Injury',
    description:
      'Robotic rehabilitation for SCI patients to maximize functional recovery, improve quality of life, and enhance independence through cutting-edge exoskeleton programs.',
    technologies: ['Exoskeletons', 'Lokomat', 'Functional Electrical Stim'],
    icon: 'spinal',
  },
  {
    id: 'tbi',
    title: 'Traumatic Brain Injury',
    description:
      'Comprehensive robotic and cognitive rehabilitation for TBI patients, addressing motor, balance, cognitive, and sensory deficits across all injury severities.',
    technologies: ['Balance Robotics', 'Cognitive Rehab', 'AI Systems'],
    icon: 'tbi',
  },
  {
    id: 'parkinsons',
    title: "Parkinson's Disease",
    description:
      "Robotic-assisted gait training and neuromodulation therapies to address tremors, rigidity, and gait freezing, improving mobility and daily function for Parkinson's patients.",
    technologies: ['Gait Robotics', 'Neuromodulation', 'Balance Systems'],
    icon: 'parkinsons',
  },
  {
    id: 'ms',
    title: 'Multiple Sclerosis',
    description:
      'Specialized robotic rehabilitation programs to manage MS symptoms, improve balance, maintain mobility, and enhance quality of life through targeted therapeutic interventions.',
    technologies: ['Balance Systems', 'FES Therapy', 'Robotic Gait'],
    icon: 'ms',
  },
  {
    id: 'cerebralpalsy',
    title: 'Cerebral Palsy',
    description:
      'Robotic-assisted therapy programs designed for children and adults with cerebral palsy, focusing on improving motor control, gait patterns, and functional independence.',
    technologies: ['Lokomat', 'Upper Limb Robotics', 'FES'],
    icon: 'cerebralpalsy',
  },
  {
    id: 'other',
    title: 'Other Neurological Conditions',
    description:
      'Specialized programs for peripheral neuropathy, post-surgical neurological recovery, and other conditions affecting movement and daily function.',
    technologies: ['Upper Limb Robotics', 'Robotic Gait', 'Balance Training'],
    icon: 'surgical',
  },
]

// ---- TECHNOLOGIES ----
export const technologies: Technology[] = [
  {
    id: 'gait',
    num: '01',
    name: 'Robotic Gait Training (Lokomat)',
    description:
      'Lokomat and similar systems provide precise, repetitive gait cycle training with real-time biofeedback — accelerating neuroplasticity-based recovery for walking ability.',
    tags: 'Stroke · SCI · TBI',
  },
  {
    id: 'exoskeleton',
    num: '02',
    name: 'Exoskeleton Rehabilitation',
    description:
      'Wearable robotic exoskeletons (EksoGT, ReWalk, Indego) enable complete, full-body motor retraining — allowing patients with paralysis to stand, step, and regain function.',
    tags: "SCI · Stroke · Parkinson's",
  },
  {
    id: 'upper',
    num: '03',
    name: 'Upper Limb Robotics',
    description:
      'Armeo, Amadeo, and Tyromotion systems deliver high-intensity upper extremity rehabilitation, restoring fine motor control, grip, and arm function after neurological injury.',
    tags: 'Stroke · TBI · SCI',
  },
  {
    id: 'balance',
    num: '04',
    name: 'Balance & Mobility Systems',
    description:
      'Advanced computerized balance platforms and dynamic stability training systems to restore postural control, prevent falls, and rebuild confidence in movement.',
    tags: "Parkinson's · TBI · Stroke",
  },
  {
    id: 'fes',
    num: '05',
    name: 'Functional Electrical Stimulation',
    description:
      'FES therapy uses precise electrical impulses to re-activate paralyzed or weakened muscles, restoring voluntary movement and improving motor recovery significantly.',
    tags: 'SCI · Stroke · MS',
  },
  {
    id: 'neuromod',
    num: '06',
    name: 'Neuromodulation',
    description:
      'Transcranial magnetic stimulation (TMS), transcranial direct current stimulation (tDCS), and deep brain stimulation to enhance neurological recovery and reduce symptoms.',
    tags: "Parkinson's · TBI · Stroke",
  },
  {
    id: 'vr',
    num: '07',
    name: 'VR Rehabilitation',
    description:
      'Immersive VR environments combined with robotic systems to enhance motivation, engagement, and cognitive rehabilitation outcomes across neurological conditions.',
    tags: 'All Conditions',
  },
  {
    id: 'ai',
    num: '08',
    name: 'AI-Assisted Rehabilitation',
    description:
      'Adaptive AI systems that personalize therapy protocols in real-time based on patient performance data — maximizing session efficiency and accelerating measurable recovery outcomes.',
    tags: 'Emerging Technology',
    dark: true,
  },
]

// ---- WHY INDIA ----
export const whyItems: WhyItem[] = [
  {
    title: 'Advanced Rehabilitation Technology',
    description:
      'Top Indian centers operate the exact same robotic systems — such as Lokomat, Ekso, and Armeo — used in leading international rehabilitation hospitals.',
    icon: 'shield',
  },
  {
    title: 'Internationally Recognized Specialists',
    description:
      'Patients receive care from global neuro-rehabilitation specialists, many of whom bring clinical expertise and credentials from the US, UK, and Europe.',
    icon: 'user',
  },
  {
    title: 'Significant Cost Efficiency',
    description:
      'Advanced robotic rehabilitation in India costs 60–80% less than equivalent programs in Western countries, allowing for longer and more intensive recovery periods.',
    icon: 'dollar',
  },
  {
    title: 'Comprehensive Ecosystem',
    description:
      'India offers an integrated care experience featuring fast admissions, English-speaking medical teams, and dedicated support services for international patients.',
    icon: 'home',
  },
]

// ---- TESTIMONIALS ----
export const testimonials: Testimonial[] = [
  {
    initials: 'AR',
    name: 'Amara R.',
    origin: 'Lagos, Nigeria',
    text: "After my husband's stroke, we felt completely lost. NeuroRehab India helped us compare hospitals in detail, answered every question, and within two weeks we were in Mumbai. The robotic gait training sessions were beyond anything we had access to back home. Six months later, he is walking independently again.",
    condition: 'Stroke Recovery',
  },
  {
    initials: 'SK',
    name: 'Sarah K.',
    origin: 'Manchester, United Kingdom',
    text: 'My son had a spinal cord injury and we were quoted astronomical prices in the UK. The team helped us find a Bangalore center with EksoGT exoskeleton therapy. The cost was a fraction of what we would have paid, the care was extraordinary, and the international patient support was impeccable throughout our stay.',
    condition: 'Spinal Cord Injury',
  },
  {
    initials: 'KA',
    name: 'Khalid A.',
    origin: 'Dubai, UAE',
    text: 'As a Parkinson\'s patient from Dubai, I was skeptical about traveling to India for rehabilitation. The team walked me through every option, arranged the hospital consultation directly, and coordinated my entire journey. The neuromodulation and robotic gait program at the Hyderabad center changed my quality of life dramatically.',
    condition: "Parkinson's",
  },
]

// ---- FAQ ----
export const faqs: FAQItem[] = [
  {
    question: 'What is robotic neuro rehabilitation?',
    answer:
      "Robotic neuro rehabilitation uses advanced robotic systems — including exoskeletons, robotic arms, and computerized gait trainers — to assist patients in performing repetitive, precise therapeutic movements. These systems leverage neuroplasticity (the brain's ability to rewire itself) to restore motor function, mobility, and independence following neurological injury or disease. Technologies like Lokomat, EksoGT, Armeo, and FES have clinical evidence supporting significant improvements in recovery outcomes.",
  },
  {
    question: 'Which conditions benefit most from robotic rehabilitation?',
    answer:
      "Robotic rehabilitation shows the strongest clinical evidence for stroke survivors, spinal cord injury patients, traumatic brain injury cases, and Parkinson's disease. It is also beneficial for multiple sclerosis, cerebral palsy, and post-surgical neurological recovery. The suitability depends on the specific diagnosis, injury level, time since onset, and individual rehabilitation goals — factors our team evaluates when matching you to hospitals.",
  },
  {
    question: 'How long does a robotic rehabilitation program typically take?',
    answer:
      'Program durations vary significantly based on the condition, severity, and goals. Focused intensive programs typically run 3–6 weeks. Comprehensive neurological rehabilitation programs commonly extend to 8–16 weeks. Some patients benefit from multiple shorter visits. Our team helps you understand realistic expectations based on your specific case, and hospital neurologists provide detailed assessments and timelines during the consultation process.',
  },
  {
    question: 'Is India genuinely affordable for advanced robotic rehabilitation?',
    answer:
      'Yes, significantly. Advanced robotic rehabilitation programs in India — using the same technologies as leading Western centers — typically cost 60–80% less than equivalent programs in the USA, UK, Germany, or Australia. This difference reflects lower operational costs, not lower quality. Many Indian centers operate the latest generation Lokomat, EksoGT, and Armeo systems staffed by internationally trained specialists, at a fraction of Western pricing.',
  },
  {
    question: 'What support do international patients receive?',
    answer:
      'Our platform provides end-to-end coordination including: hospital identification and comparison, medical report review, consultation coordination, visa and medical visa support, accommodation assistance, airport transfer coordination, dedicated patient coordinator during the stay, and post-discharge follow-up support. Our partner hospitals also have dedicated international patient desks providing translation, currency, dietary, and cultural support throughout the stay.',
  },
  {
    question: 'How do I compare hospitals through your platform?',
    answer:
      'You can use our interactive hospital comparison tool above to filter centers by condition, city, and available technology. For a more personalized comparison, simply submit your inquiry with your medical details and rehabilitation goals. Our team will provide a curated shortlist of the most suitable hospitals with detailed comparisons of technologies, specialist profiles, international services, and indicative costs — specific to your case.',
  },
  {
    question: 'Do you provide travel and visa coordination?',
    answer:
      "Yes. We assist with India's Medical Visa application process, including the required hospital invitation letter from your chosen rehabilitation center. We also help coordinate accommodation near the hospital, airport transfers, and any specific accessibility or caregiver needs. India's e-Medical Visa process is straightforward for most nationalities, and our team provides complete guidance through the application.",
  },
  {
    question: 'Are robotic therapies appropriate for stroke recovery?',
    answer:
      'Robotic therapies are among the most evidence-supported interventions for stroke motor recovery. Lokomat gait training, upper limb robotics, and FES therapy have demonstrated significant improvements in walking ability, arm function, and independence in stroke rehabilitation research. The key factors are the time since stroke, deficit profile, and overall medical status — all of which hospital neurologists assess before designing a program. Generally, robotic rehab is most impactful when combined with conventional therapy in an integrated program.',
  },
]
