/**
 * Seed Data Script
 * Populates the database with legal knowledge entries and sample lawyers.
 * Run: node utils/seedData.js
 */
require('dotenv').config();
const mongoose = require('mongoose');
const LegalKnowledge = require('../models/LegalKnowledge');
const Lawyer = require('../models/Lawyer');

// ─── Legal Knowledge Base ──────────────────────────────────────
const legalKnowledgeData = [
    // Traffic Violations
    {
        category: 'Traffic Violation',
        title: 'Driving Without License',
        section: 'Section 181 of Motor Vehicles Act, 1988',
        description: 'Driving a motor vehicle without a valid driving license or in contravention of the conditions of the license.',
        content: 'Under Section 181 of the Motor Vehicles Act, 1988, driving without a valid license is punishable with a fine up to ₹5,000 for the first offence and up to ₹10,000 for subsequent offences. The vehicle may also be impounded. A valid license is mandatory and must be carried while driving. Learner\'s license holders must follow specific restrictions.',
        keywords: ['driving', 'license', 'traffic', 'motor vehicle', 'fine', 'impound'],
        penalties: 'Fine up to ₹5,000 (first offence), ₹10,000 (repeat). Vehicle impoundment possible.',
        applicability: 'All motor vehicle drivers in India'
    },
    {
        category: 'Traffic Violation',
        title: 'Drunk Driving / DUI',
        section: 'Section 185 of Motor Vehicles Act, 1988',
        description: 'Driving a motor vehicle under the influence of alcohol or drugs with blood alcohol level exceeding 30mg per 100ml of blood.',
        content: 'Section 185 of the Motor Vehicles Act penalizes drunk driving. The permissible blood alcohol level is 30mg per 100ml. First-time offenders face imprisonment up to 6 months and/or fine up to ₹10,000. Repeat offenders face up to 2 years imprisonment and/or fine up to ₹15,000. The license can be suspended or revoked. Police can conduct breath analyzer tests at checkpoints.',
        keywords: ['drunk', 'driving', 'alcohol', 'dui', 'breathalyzer', 'intoxication'],
        penalties: 'First offence: Up to 6 months imprisonment and/or ₹10,000 fine. Repeat: Up to 2 years and/or ₹15,000.',
        applicability: 'All motor vehicle drivers in India'
    },
    {
        category: 'Traffic Violation',
        title: 'Over Speeding',
        section: 'Section 183 of Motor Vehicles Act, 1988',
        description: 'Driving a motor vehicle at a speed exceeding the prescribed limits.',
        content: 'Under Section 183, exceeding speed limits results in fines ranging from ₹1,000 to ₹2,000 for light motor vehicles and ₹2,000 to ₹4,000 for medium/heavy vehicles. Speed limits are set by state governments and can vary. Speed cameras and radar guns are used for enforcement. Repeated violations can lead to license suspension.',
        keywords: ['speeding', 'speed limit', 'traffic', 'challan', 'fine', 'over speed'],
        penalties: 'LMV: ₹1,000-₹2,000. Medium/heavy vehicles: ₹2,000-₹4,000. License suspension for repeat offences.',
        applicability: 'All motor vehicle drivers in India'
    },

    // IPC Common Sections
    {
        category: 'Criminal',
        title: 'Cheating',
        section: 'Section 420 IPC (now Section 316 BNS)',
        description: 'Cheating and dishonestly inducing delivery of property. Covers fraud, scams, and deceptive practices.',
        content: 'Section 420 IPC (Section 316 of Bharatiya Nyaya Sanhita) deals with cheating and dishonestly inducing delivery of property. Punishment includes imprisonment up to 7 years and a fine. Elements: (1) Deception of any person, (2) Fraudulently or dishonestly inducing that person to deliver property, (3) Intentional inducement. Common cases include financial fraud, property fraud, online scams, and business fraud. FIR can be filed at any police station.',
        keywords: ['cheating', 'fraud', 'scam', '420', 'dishonest', 'property', 'money'],
        penalties: 'Imprisonment up to 7 years and fine.',
        applicability: 'All persons in India'
    },
    {
        category: 'Criminal',
        title: 'Criminal Intimidation & Threats',
        section: 'Section 506 IPC (now Section 351 BNS)',
        description: 'Criminal intimidation – threatening another person with injury to person, property, or reputation.',
        content: 'Section 506 IPC (Section 351 BNS) criminalizes threatening another person with injury. Simple criminal intimidation carries up to 2 years imprisonment and/or fine. If the threat is to cause death or grievous hurt, or to cause fire/destruction, punishment can extend to 7 years. Evidence like messages, recordings, or witnesses strengthens the case. An FIR should be filed immediately.',
        keywords: ['threat', 'intimidation', 'threatening', 'blackmail', 'injury', 'violence'],
        penalties: 'Simple: Up to 2 years and/or fine. Aggravated (death threats): Up to 7 years.',
        applicability: 'All persons in India'
    },
    {
        category: 'Criminal',
        title: 'Assault and Criminal Force',
        section: 'Section 352 IPC (now Section 74 BNS)',
        description: 'Using criminal force or assault on any person without grave provocation.',
        content: 'Section 352 IPC deals with assault or criminal force otherwise than on grave provocation. Punishment includes imprisonment up to 3 months, or fine up to ₹500, or both. For serious assault causing grievous hurt (Sections 325-326 IPC / Sections 115-117 BNS), punishment can extend to 7-10 years. Medical reports are crucial evidence. FIR must be filed, and victim can also file a private complaint.',
        keywords: ['assault', 'attack', 'beating', 'hit', 'physical', 'violence', 'hurt', 'injury'],
        penalties: 'Simple assault: Up to 3 months. Grievous hurt: Up to 7-10 years.',
        applicability: 'All persons in India'
    },
    {
        category: 'Criminal',
        title: 'Theft',
        section: 'Section 379 IPC (now Section 303 BNS)',
        description: 'Theft – dishonestly taking moveable property out of the possession of another person without consent.',
        content: 'Section 379 IPC (Section 303 BNS) covers theft. Punishment is imprisonment up to 3 years, or fine, or both. Aggravated forms like house-breaking theft (Section 454-457 IPC) carry higher penalties up to 10 years. Key evidence includes CCTV footage, witness testimony, and recovery of stolen property. An FIR should be filed at the nearest police station immediately.',
        keywords: ['theft', 'stolen', 'robbery', 'steal', 'burglary', 'property', 'missing'],
        penalties: 'Simple theft: Up to 3 years. House-breaking: Up to 10 years.',
        applicability: 'All persons in India'
    },

    // Cybercrime
    {
        category: 'Cybercrime',
        title: 'Identity Theft & Data Breach',
        section: 'Section 66C of IT Act, 2000',
        description: 'Fraudulently or dishonestly making use of electronic signature, password, or any other unique identification feature of another person.',
        content: 'Section 66C of the Information Technology Act, 2000 deals with identity theft in cyberspace. Punishment includes imprisonment up to 3 years and fine up to ₹1 lakh. This covers unauthorized use of others\' passwords, digital signatures, biometric data, or any unique identification. Victims should file a complaint at cybercrime.gov.in or the nearest cyber cell. Preserve all digital evidence including screenshots, emails, and transaction records.',
        keywords: ['identity theft', 'hacking', 'password', 'cyber', 'online fraud', 'data breach', 'phishing'],
        penalties: 'Imprisonment up to 3 years and fine up to ₹1 lakh.',
        applicability: 'All cyber activities in India'
    },
    {
        category: 'Cybercrime',
        title: 'Online Fraud & Phishing',
        section: 'Section 66D of IT Act, 2000',
        description: 'Cheating by personation using computer resources – fake websites, phishing emails, online impersonation.',
        content: 'Section 66D of IT Act covers cheating by personation through electronic communication. Punishment includes imprisonment up to 3 years and fine up to ₹1 lakh. This applies to creating fake websites, sending phishing emails, impersonating banks or government agencies online, and UPI/payment fraud. Report to cybercrime.gov.in, national helpline 1930, and your bank immediately. Do not share OTP with anyone.',
        keywords: ['online fraud', 'phishing', 'fake website', 'upi fraud', 'bank fraud', 'impersonation', 'otp'],
        penalties: 'Imprisonment up to 3 years and fine up to ₹1 lakh.',
        applicability: 'All online transactions and communications in India'
    },
    {
        category: 'Cybercrime',
        title: 'Cyber Stalking & Online Harassment',
        section: 'Section 354D IPC & Section 67 IT Act',
        description: 'Using electronic communication to follow, monitor, or harass a person, including sending obscene material.',
        content: 'Cyber stalking is covered under Section 354D IPC (for women) and Section 67 of IT Act. Punishment ranges from 1-3 years for stalking and up to 3-5 years for publishing obscene material. This includes repeated unwanted emails, social media harassment, tracking someone online, sharing private photos without consent (revenge porn). Victims should document everything, report to cybercrime.gov.in, and file an FIR. Section 66E IT Act specifically covers violation of privacy.',
        keywords: ['stalking', 'cyber stalking', 'online harassment', 'social media', 'revenge porn', 'privacy', 'obscene'],
        penalties: 'Stalking: 1-3 years. Obscene material: 3-5 years. Privacy violation (66E): 3 years.',
        applicability: 'All electronic communications in India'
    },

    // Harassment
    {
        category: 'Harassment',
        title: 'Sexual Harassment at Workplace',
        section: 'POSH Act, 2013 (Prevention of Sexual Harassment)',
        description: 'Sexual harassment of women at workplace – physical contact, demand for sexual favours, sexually coloured remarks, showing pornography.',
        content: 'The Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act, 2013 (POSH Act) mandates every employer with 10+ employees to constitute an Internal Complaints Committee (ICC). Sexual harassment includes unwelcome physical contact, sexual advances, demand for sexual favours, sexually coloured remarks, showing pornography, and any unwelcome sexual conduct. Victim can complain to ICC within 3 months. Employer failing to constitute ICC faces fine up to ₹50,000. False complaints are also punishable.',
        keywords: ['sexual harassment', 'workplace', 'posh', 'icc', 'employer', 'unwelcome', 'advances'],
        penalties: 'Disciplinary action, termination. Employer fine: ₹50,000 for non-compliance. Criminal prosecution possible.',
        applicability: 'All workplaces in India with 10+ employees'
    },
    {
        category: 'Harassment',
        title: 'Domestic Violence',
        section: 'Protection of Women from Domestic Violence Act, 2005',
        description: 'Physical, sexual, verbal, emotional, and economic abuse against women in domestic relationships.',
        content: 'The Protection of Women from Domestic Violence Act, 2005 covers physical, sexual, verbal, emotional, and economic abuse. The victim (aggrieved person) can file a complaint with the Magistrate, police, or Protection Officer. Remedies include: Protection Orders, Residence Orders, Monetary Relief, Custody Orders, and Compensation. The Magistrate must dispose of the case within 60 days. The law also covers live-in relationships. A woman can stay in the shared household regardless of property ownership.',
        keywords: ['domestic violence', 'abuse', 'wife', 'husband', 'family', 'beating', 'emotional abuse', 'dowry'],
        penalties: 'Breach of protection order: 1 year imprisonment and/or ₹20,000 fine. Criminal charges under IPC also applicable.',
        applicability: 'Women in domestic relationships in India'
    },
    {
        category: 'Harassment',
        title: 'Eve Teasing & Street Harassment',
        section: 'Section 354A-D IPC (now Sections 74-78 BNS)',
        description: 'Sexual harassment, stalking, voyeurism, and outraging modesty of women in public places.',
        content: 'Sections 354A-D of IPC (Sections 74-78 of BNS) cover various forms of harassment against women: (A) Sexual harassment - demand of sexual favours, showing pornography, making sexually coloured remarks (1-3 years), (B) Assault with intent to disrobe (3-7 years), (C) Voyeurism - watching/capturing private images (1-3 years first offence, 3-7 years repeat), (D) Stalking - following, monitoring, contacting despite disinterest (up to 3 years first offence). Victims should call 112/100 or Women Helpline 181.',
        keywords: ['eve teasing', 'molestation', 'harassment', 'women', 'stalking', 'voyeurism', 'public place'],
        penalties: 'Ranges from 1-7 years depending on the specific offence.',
        applicability: 'All persons in India'
    },

    // FIR Rights
    {
        category: 'FIR Rights',
        title: 'Right to File FIR (Zero FIR)',
        section: 'Section 154 CrPC (now Section 173 BNSS)',
        description: 'Every person has the right to file an FIR. Police cannot refuse to register an FIR for cognizable offences. Zero FIR can be filed at any police station.',
        content: 'Under Section 154 CrPC (Section 173 BNSS), the police are bound to register an FIR when information of a cognizable offence is given. Key rights: (1) FIR can be filed at ANY police station (Zero FIR concept), (2) FIR can be filed by anyone, not just the victim, (3) Police cannot refuse to register FIR for cognizable offences, (4) Free copy of FIR must be given to the informant, (5) FIR can be filed online through state police portals, (6) If police refuse, complaint can be sent to SP/Magistrate under Section 156(3). Women complainants have the right to have their statements recorded at their residence.',
        keywords: ['fir', 'police', 'complaint', 'zero fir', 'report', 'cognizable', 'police station'],
        penalties: 'Police officer refusing FIR can face departmental action and prosecution.',
        applicability: 'All persons in India'
    },
    {
        category: 'FIR Rights',
        title: 'Rights During Arrest',
        section: 'Article 22 of Constitution & Section 41 CrPC',
        description: 'Fundamental rights of a person during and after arrest including right to know grounds of arrest, right to bail, and right to legal counsel.',
        content: 'Constitutional and legal rights during arrest: (1) Right to know the grounds of arrest (Article 22(1)), (2) Right to consult and be defended by a lawyer of choice (Article 22(1)), (3) Right to be produced before Magistrate within 24 hours (Article 22(2)), (4) Right against self-incrimination (Article 20(3)), (5) Right to free legal aid if unable to afford (Article 39A, NALSA), (6) Right to inform family/friend about arrest (Section 41D CrPC), (7) Women cannot be arrested after sunset and before sunrise except by female officer with Magistrate\'s order, (8) Right to medical examination, (9) No handcuffing except in extreme cases (Supreme Court guidelines).',
        keywords: ['arrest', 'rights', 'bail', 'lawyer', 'police', 'custody', 'detained', 'handcuff'],
        penalties: 'Illegal arrest/detention: Compensation under Article 21. Writ of Habeas Corpus available.',
        applicability: 'All persons in India'
    },
    {
        category: 'FIR Rights',
        title: 'Right to Bail',
        section: 'Sections 436-439 CrPC (now Sections 478-483 BNSS)',
        description: 'Rights regarding bail – bailable offences grant bail as a matter of right; non-bailable offences require court discretion.',
        content: 'Bail rights in India: (1) Bailable offences (Section 436 CrPC / 478 BNSS) – bail is a RIGHT, police must grant it, (2) Non-bailable offences (Section 437 CrPC / 480 BNSS) – discretion of court, (3) Anticipatory bail (Section 438 CrPC / 482 BNSS) – can be sought before arrest if apprehension exists, (4) Default bail (Section 167(2) CrPC / 187 BNSS) – if chargesheet not filed within 60/90 days, accused gets RIGHT to bail, (5) For women and children, court must consider granting bail unless there are compelling reasons, (6) Bail cannot be denied merely as punishment.',
        keywords: ['bail', 'release', 'jail', 'custody', 'bailable', 'anticipatory bail', 'default bail'],
        penalties: 'Denial of legitimate bail rights can be challenged in Higher Court.',
        applicability: 'All arrested/accused persons in India'
    },

    // Consumer Rights
    {
        category: 'Consumer Rights',
        title: 'Consumer Protection',
        section: 'Consumer Protection Act, 2019',
        description: 'Protection against unfair trade practices, defective goods, deficient services, and misleading advertisements.',
        content: 'The Consumer Protection Act, 2019 provides for: (1) Right against unfair trade practices, (2) Right against defective goods and deficient services, (3) Consumer can file complaint online at edaakhil.nic.in, (4) District Commission handles claims up to ₹1 crore, State Commission up to ₹10 crore, National Commission above ₹10 crore, (5) E-commerce platforms are also covered, (6) Product liability provisions, (7) Central Consumer Protection Authority (CCPA) can impose penalties on misleading advertisements. Filing fee is nominal.',
        keywords: ['consumer', 'product', 'defective', 'refund', 'service', 'complaint', 'warranty', 'e-commerce'],
        penalties: 'Varies. Compensation, refund, replacement. Misleading ads: Up to ₹10 lakh fine.',
        applicability: 'All consumers in India'
    },

    // Property Dispute
    {
        category: 'Property Dispute',
        title: 'Property and Land Disputes',
        section: 'Transfer of Property Act, 1882 & Registration Act, 1908',
        description: 'Laws governing property ownership, transfer, registration, encroachment, and title disputes.',
        content: 'Property disputes in India are governed by multiple laws: (1) All property transfers above ₹100 must be registered (Registration Act Sec 17), (2) Always verify title through EC (Encumbrance Certificate), (3) Property can be transferred through sale, gift, lease, mortgage, or exchange, (4) Adverse possession claims after 12 years (private) or 30 years (government), (5) Succession governed by personal laws (Hindu Succession, Muslim Personal Law, etc.), (6) Specific Relief Act provides for recovery of possession, (7) RERA governs real estate transactions. Always engage a lawyer for property verification.',
        keywords: ['property', 'land', 'house', 'real estate', 'encroachment', 'title', 'ownership', 'tenant', 'landlord'],
        penalties: 'Fraud: Under IPC. Encroachment: Eviction and damages. Forgery: Up to 7 years.',
        applicability: 'All property transactions in India'
    },

    // Dowry
    {
        category: 'Dowry',
        title: 'Dowry Prohibition',
        section: 'Dowry Prohibition Act, 1961 & Section 498A IPC',
        description: 'Giving or taking dowry is a criminal offence. Cruelty by husband or relatives for dowry is punishable.',
        content: 'The Dowry Prohibition Act, 1961 makes demanding, giving, and taking dowry a criminal offence punishable with minimum 5 years imprisonment and ₹15,000 fine or value of dowry (whichever is higher). Section 498A IPC covers cruelty by husband or relatives towards wife for dowry demand – punishable with up to 3 years imprisonment. If dowry death occurs within 7 years of marriage, Section 304B IPC applies (7 years to life imprisonment). Gifts given without demand are not dowry. Both families can be prosecuted.',
        keywords: ['dowry', 'marriage', 'bride', 'cruelty', 'in-laws', 'demand', 'wedding'],
        penalties: 'Dowry: Min 5 years + fine. Cruelty: Up to 3 years. Dowry death: 7 years to life.',
        applicability: 'All marriages in India'
    },

    // Labour Rights
    {
        category: 'Labour Rights',
        title: 'Employee Rights & Wrongful Termination',
        section: 'Industrial Disputes Act, 1947 & Labour Codes 2020',
        description: 'Rights of employees regarding wages, working conditions, termination, and dispute resolution.',
        content: 'Key employee rights: (1) Minimum wages as per state notification, (2) Working hours – max 48 hours/week, (3) Overtime at 2x rate, (4) Notice period before termination (1-3 months for regular employees), (5) Retrenchment compensation – 15 days wages per year of service, (6) No termination during maternity leave or trade union activity, (7) Gratuity after 5 years of service (Payment of Gratuity Act), (8) PF and ESI benefits, (9) Prevention of sexual harassment (POSH Act), (10) Equal remuneration for equal work regardless of gender.',
        keywords: ['employee', 'salary', 'work', 'fired', 'terminated', 'wages', 'overtime', 'job', 'employer'],
        penalties: 'Compensation, reinstatement, back wages. Employer penalties for non-compliance.',
        applicability: 'All employees and employers in India'
    },

    // Accident/Insurance
    {
        category: 'Motor Accident',
        title: 'Motor Accident Claims',
        section: 'Motor Vehicles Act Section 166 & Third Party Insurance',
        description: 'Rights of accident victims to claim compensation through Motor Accident Claims Tribunal (MACT).',
        content: 'Motor accident claims in India: (1) Every motor vehicle must have third-party insurance (Section 146), (2) Victim or legal heir can file claim before MACT, (3) No-fault liability for death/permanent disability – claimant entitled to ₹50,000 (death) or ₹25,000 (permanent disability) without proving fault, (4) Fault-based claims have no upper limit – based on income, age, disability, (5) Hit-and-run cases: Government-established Solatium Scheme provides compensation, (6) Claims must be filed within 6 months (extendable by MACT), (7) Structured formula: Annual income × multiplier (based on age) + loss of consortium, medical expenses, funeral expenses.',
        keywords: ['accident', 'vehicle', 'insurance', 'compensation', 'injury', 'hit and run', 'claim', 'mact'],
        penalties: 'Driving without insurance: Up to ₹2,000 fine and/or 3 months imprisonment.',
        applicability: 'All motor vehicle accidents in India'
    },

    // Defamation
    {
        category: 'Defamation',
        title: 'Defamation Law',
        section: 'Section 499-500 IPC (now Section 356 BNS) & Civil Defamation',
        description: 'Making or publishing false imputation about a person to harm their reputation – criminal and civil remedies.',
        content: 'Defamation in India has both criminal and civil aspects: Criminal defamation (Section 500 IPC / 356 BNS) – imprisonment up to 2 years and/or fine. Civil defamation – suit for damages in civil court. Elements: (1) False statement of fact (not opinion), (2) Published to third party, (3) Damages reputation. Exceptions: (Section 499) Truth for public good, fair comment on public matters, court proceedings, parliamentary proceedings. Social media posts can also constitute defamation. Truth is a defense only if publication is for public good.',
        keywords: ['defamation', 'reputation', 'false', 'slander', 'libel', 'social media', 'public image'],
        penalties: 'Criminal: Up to 2 years imprisonment and/or fine. Civil: Monetary damages.',
        applicability: 'All persons in India'
    },

    // RTI
    {
        category: 'Right to Information',
        title: 'Right to Information Act',
        section: 'RTI Act, 2005',
        description: 'Every citizen has the right to request information from public authorities. Promotes transparency in governance.',
        content: 'The RTI Act, 2005 empowers citizens to: (1) Request information from any public authority, (2) Fee: ₹10 for RTI application, (3) Response must be provided within 30 days, (4) First Appeal within 30 days of response/non-response, (5) Second Appeal to Central/State Information Commission, (6) BPL applicants are exempt from fees, (7) Information relating to national security, cabinet papers, trade secrets, and personal privacy can be denied, (8) Penalty on officer: ₹250/day up to ₹25,000 for delay/wrong denial. File online at rtionline.gov.in for central govt departments.',
        keywords: ['rti', 'information', 'government', 'transparency', 'public authority', 'disclosure'],
        penalties: 'Penalty on PIO: ₹250/day for delay, maximum ₹25,000.',
        applicability: 'All citizens of India against public authorities'
    }
];

// ─── Lawyer Data ───────────────────────────────────────────────
const lawyerData = [
    {
        name: 'Adv. Priya Sharma',
        specialization: 'Criminal',
        location: 'Delhi',
        experience_years: 15,
        rating: 4.9,
        contact_email: 'priya.sharma@legalmail.in',
        phone: '+91 98765 43210',
        verified: true,
        bio: 'Senior criminal defense lawyer with 15+ years of experience in High Court. Specializes in IPC matters, bail applications, and criminal appeals.'
    },
    {
        name: 'Adv. Rajesh Kumar',
        specialization: 'Cybercrime',
        location: 'Bangalore',
        experience_years: 10,
        rating: 4.7,
        contact_email: 'rajesh.k@legalmail.in',
        phone: '+91 98765 43211',
        verified: true,
        bio: 'Expert in cyber law, IT Act cases, and digital forensics. Has handled 200+ cybercrime cases including identity theft and online fraud.'
    },
    {
        name: 'Adv. Ananya Patel',
        specialization: 'Harassment',
        location: 'Mumbai',
        experience_years: 12,
        rating: 4.8,
        contact_email: 'ananya.p@legalmail.in',
        phone: '+91 98765 43212',
        verified: true,
        bio: 'Specialist in women\'s rights, POSH Act, and domestic violence cases. Has represented 500+ clients in harassment matters.'
    },
    {
        name: 'Adv. Mohammed Faisal',
        specialization: 'Traffic Violation',
        location: 'Hyderabad',
        experience_years: 8,
        rating: 4.5,
        contact_email: 'faisal.m@legalmail.in',
        phone: '+91 98765 43213',
        verified: true,
        bio: 'Motor vehicles law expert handling accident claims, traffic violations, and DUI defense. Active in MACT proceedings.'
    },
    {
        name: 'Adv. Sneha Reddy',
        specialization: 'Consumer Rights',
        location: 'Hyderabad',
        experience_years: 9,
        rating: 4.6,
        contact_email: 'sneha.r@legalmail.in',
        phone: '+91 98765 43214',
        verified: true,
        bio: 'Consumer court specialist with extensive experience in product liability, e-commerce disputes, and service deficiency matters.'
    },
    {
        name: 'Adv. Vikram Singh',
        specialization: 'Property Dispute',
        location: 'Delhi',
        experience_years: 20,
        rating: 4.9,
        contact_email: 'vikram.s@legalmail.in',
        phone: '+91 98765 43215',
        verified: true,
        bio: 'Leading property lawyer in North India handling land disputes, title verification, RERA matters, and succession cases.'
    },
    {
        name: 'Adv. Kavitha Nair',
        specialization: 'Family Law',
        location: 'Chennai',
        experience_years: 14,
        rating: 4.7,
        contact_email: 'kavitha.n@legalmail.in',
        phone: '+91 98765 43216',
        verified: true,
        bio: 'Family law specialist covering divorce, custody, maintenance, and domestic violence protection orders.'
    },
    {
        name: 'Adv. Arjun Mehta',
        specialization: 'Criminal',
        location: 'Mumbai',
        experience_years: 18,
        rating: 4.8,
        contact_email: 'arjun.m@legalmail.in',
        phone: '+91 98765 43217',
        verified: true,
        bio: 'Top criminal lawyer with Supreme Court practice handling serious criminal offences, white collar crimes, and NDPS cases.'
    },
    {
        name: 'Adv. Deepa Gupta',
        specialization: 'Labour Rights',
        location: 'Pune',
        experience_years: 11,
        rating: 4.5,
        contact_email: 'deepa.g@legalmail.in',
        phone: '+91 98765 43218',
        verified: false,
        bio: 'Employment law expert handling wrongful termination, wage disputes, POSH compliance, and industrial disputes.'
    },
    {
        name: 'Adv. Sanjay Deshmukh',
        specialization: 'Criminal',
        location: 'Pune',
        experience_years: 16,
        rating: 4.6,
        contact_email: 'sanjay.d@legalmail.in',
        phone: '+91 98765 43219',
        verified: true,
        bio: 'Experienced criminal defense attorney specializing in IPC, POCSO, and economic offences.'
    },
    {
        name: 'Adv. Nisha Jain',
        specialization: 'Cybercrime',
        location: 'Delhi',
        experience_years: 7,
        rating: 4.4,
        contact_email: 'nisha.j@legalmail.in',
        phone: '+91 98765 43220',
        verified: true,
        bio: 'Young dynamic lawyer specializing in IT Act, data protection, privacy law, and cyber fraud cases.'
    },
    {
        name: 'Adv. Ravi Shankar',
        specialization: 'Motor Accident',
        location: 'Chennai',
        experience_years: 13,
        rating: 4.7,
        contact_email: 'ravi.s@legalmail.in',
        phone: '+91 98765 43221',
        verified: true,
        bio: 'MACT specialist with expertise in motor accident compensation claims, insurance disputes, and personal injury law.'
    },
    {
        name: 'Adv. Pooja Malhotra',
        specialization: 'Harassment',
        location: 'Delhi',
        experience_years: 10,
        rating: 4.6,
        contact_email: 'pooja.m@legalmail.in',
        phone: '+91 98765 43222',
        verified: true,
        bio: 'Women\'s rights advocate handling workplace harassment, eve-teasing, stalking, and domestic violence matters.'
    },
    {
        name: 'Adv. Aditya Verma',
        specialization: 'Consumer Rights',
        location: 'Bangalore',
        experience_years: 6,
        rating: 4.3,
        contact_email: 'aditya.v@legalmail.in',
        phone: '+91 98765 43223',
        verified: false,
        bio: 'Consumer dispute resolution expert specializing in tech product liability, e-commerce, and startup legal issues.'
    },
    {
        name: 'Adv. Meera Iyer',
        specialization: 'Dowry',
        location: 'Bangalore',
        experience_years: 12,
        rating: 4.8,
        contact_email: 'meera.i@legalmail.in',
        phone: '+91 98765 43224',
        verified: true,
        bio: 'Family and dowry case specialist with extensive experience in Dowry Prohibition Act, Section 498A, and matrimonial disputes.'
    }
];

// ─── Seed Function ─────────────────────────────────────────────
async function seedDatabase() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('✅ Connected to MongoDB for seeding');

        // Clear existing data
        await LegalKnowledge.deleteMany({});
        await Lawyer.deleteMany({});
        console.log('🗑️  Cleared existing seed data');

        // Insert legal knowledge
        const insertedLaws = await LegalKnowledge.insertMany(legalKnowledgeData);
        console.log(`📚 Seeded ${insertedLaws.length} legal knowledge entries`);

        // Insert lawyers
        const insertedLawyers = await Lawyer.insertMany(lawyerData);
        console.log(`👨‍⚖️  Seeded ${insertedLawyers.length} lawyer profiles`);

        console.log('\n✅ Database seeding completed successfully!');
        console.log(`   Legal Knowledge: ${insertedLaws.length} entries`);
        console.log(`   Lawyers: ${insertedLawyers.length} profiles`);

        process.exit(0);
    } catch (error) {
        console.error('❌ Seeding failed:', error.message);
        process.exit(1);
    }
}

seedDatabase();
