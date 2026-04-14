/**
 * Run once after deployment:
 *   npx ts-node-dev --transpile-only src/scripts/seed.ts
 *
 * Or via HTTP after deploy:
 *   curl https://your-backend.onrender.com/api/schemes/seed
 *   curl https://your-backend.onrender.com/api/mla/seed
 */
import '../config/env';
import { prisma } from '../config/database';

async function seed() {
  console.log('🌱 Seeding database...');

  // Check if already seeded
  const schemeCount = await prisma.scheme.count();
  const mlaCount    = await prisma.mLA.count();

  if (schemeCount > 0 && mlaCount > 0) {
    console.log(`✅ Already seeded (${schemeCount} schemes, ${mlaCount} MLAs). Skipping.`);
    await prisma.$disconnect();
    return;
  }

  if (schemeCount === 0) {
    await prisma.scheme.createMany({
      data: [
        {
          name: 'PM Kisan Samman Nidhi', nameHi: 'पीएम किसान सम्मान निधि',
          description: 'Income support of ₹6,000/year for small and marginal farmers',
          ministry: 'Ministry of Agriculture', minAge: 18, maxIncome: 200000,
          occupation: ['farmer'], caste: [], category: 'agriculture',
          benefits: '₹6,000/year in 3 installments of ₹2,000 directly to bank',
          applyUrl: 'https://pmkisan.gov.in', lifeEvents: [], isActive: true,
        },
        {
          name: 'Pradhan Mantri Awas Yojana (Gramin)', nameHi: 'प्रधानमंत्री आवास योजना',
          description: 'Housing subsidy for rural poor to construct pucca houses',
          ministry: 'Ministry of Rural Development', maxIncome: 120000,
          occupation: [], caste: ['SC', 'ST', 'OBC', 'GENERAL'], category: 'housing',
          benefits: '₹1.2 lakh (plains) or ₹1.3 lakh (hills/NE) for house construction',
          applyUrl: 'https://pmayg.nic.in', lifeEvents: [], isActive: true,
        },
        {
          name: 'Ayushman Bharat PM-JAY', nameHi: 'आयुष्मान भारत',
          description: 'Health insurance cover of ₹5 lakh per family per year',
          ministry: 'Ministry of Health', maxIncome: 100000,
          occupation: [], caste: [], category: 'health',
          benefits: '₹5 lakh health cover per family at 1,500+ hospitals pan-India',
          applyUrl: 'https://pmjay.gov.in', lifeEvents: ['illness', 'hospitalization'], isActive: true,
        },
        {
          name: 'Sukanya Samriddhi Yojana', nameHi: 'सुकन्या समृद्धि योजना',
          description: 'Government savings scheme for girl child education and marriage',
          ministry: 'Ministry of Finance', gender: 'FEMALE', maxAge: 10,
          occupation: [], caste: [], category: 'savings',
          benefits: '8.2% p.a. interest, tax-free maturity corpus at age 21',
          applyUrl: 'https://india.gov.in/sukanya-samriddhi-yojana', lifeEvents: ['newborn', 'child'], isActive: true,
        },
        {
          name: 'PM SVANidhi (Street Vendor Credit)', nameHi: 'पीएम स्वनिधि',
          description: 'Working capital micro-loans for street vendors and hawkers',
          ministry: 'Ministry of Housing & Urban Affairs', maxIncome: 100000,
          occupation: ['vendor', 'street vendor', 'hawker'], caste: [], category: 'livelihood',
          benefits: '₹10,000 → ₹20,000 → ₹50,000 escalating loans, subsidised interest',
          applyUrl: 'https://pmsvanidhi.mohua.gov.in', lifeEvents: [], isActive: true,
        },
        {
          name: 'National Scholarship Portal', nameHi: 'राष्ट्रीय छात्रवृत्ति पोर्टल',
          description: 'Centralised scholarship portal for SC/ST/OBC/minority students',
          ministry: 'Ministry of Education', maxAge: 25, minAge: 15, maxIncome: 250000,
          occupation: ['student'], caste: ['SC', 'ST', 'OBC', 'MINORITY'], category: 'education',
          benefits: 'Up to ₹20,000/year depending on course and category',
          applyUrl: 'https://scholarships.gov.in', lifeEvents: ['education'], isActive: true,
        },
        {
          name: 'PM Mudra Yojana', nameHi: 'प्रधानमंत्री मुद्रा योजना',
          description: 'Collateral-free micro loans for small business and self-employed',
          ministry: 'Ministry of Finance', minAge: 18, maxIncome: 500000,
          occupation: ['self-employed', 'vendor', 'farmer'], caste: [], category: 'livelihood',
          benefits: 'Shishu: ₹50k | Kishore: ₹5L | Tarun: ₹10L — no collateral',
          applyUrl: 'https://mudra.org.in', lifeEvents: [], isActive: true,
        },
        {
          name: 'Old Age Pension (NSAP)', nameHi: 'वृद्धावस्था पेंशन',
          description: 'Monthly pension for senior citizens from BPL households',
          ministry: 'Ministry of Rural Development', minAge: 60, maxIncome: 60000,
          occupation: ['retired'], caste: [], category: 'pension',
          benefits: '₹200–₹500/month depending on age; states may top up further',
          applyUrl: 'https://nsap.nic.in', lifeEvents: ['retirement'], isActive: true,
        },
      ],
    });
    console.log('✅ Schemes seeded');
  }

  if (mlaCount === 0) {
    await prisma.mLA.createMany({
      data: [
        { name: 'Rajesh Kumar Singh',  constituency: 'Patna Sahib',       party: 'BJP',   state: 'Bihar',         civicScore: 78, resolvedCount: 234, pendingCount: 45 },
        { name: 'Priya Sharma',        constituency: 'Lakhimpur',          party: 'SP',    state: 'Uttar Pradesh', civicScore: 65, resolvedCount: 189, pendingCount: 78 },
        { name: 'Mohammed Iqbal',      constituency: 'Dharavi',            party: 'INC',   state: 'Maharashtra',   civicScore: 82, resolvedCount: 312, pendingCount: 23 },
        { name: 'Lakshmi Devi',        constituency: 'Bangalore South',    party: 'JD(S)', state: 'Karnataka',     civicScore: 71, resolvedCount: 156, pendingCount: 34 },
        { name: 'Arjun Nair',          constituency: 'Thiruvananthapuram', party: 'LDF',   state: 'Kerala',        civicScore: 88, resolvedCount: 445, pendingCount: 12 },
        { name: 'Sunita Yadav',        constituency: 'Varanasi Cantt',     party: 'BSP',   state: 'Uttar Pradesh', civicScore: 59, resolvedCount: 98,  pendingCount: 102 },
        { name: 'Deepak Patel',        constituency: 'Surat East',         party: 'BJP',   state: 'Gujarat',       civicScore: 75, resolvedCount: 267, pendingCount: 56 },
        { name: 'Meena Kumari',        constituency: 'Ranchi',             party: 'JMM',   state: 'Jharkhand',     civicScore: 67, resolvedCount: 143, pendingCount: 67 },
        { name: 'Kiran Bedi',          constituency: 'Puducherry North',   party: 'BJP',   state: 'Puducherry',    civicScore: 84, resolvedCount: 289, pendingCount: 18 },
        { name: 'Ravi Shankar',        constituency: 'Bhopal North',       party: 'BJP',   state: 'Madhya Pradesh',civicScore: 70, resolvedCount: 198, pendingCount: 42 },
      ],
    });
    console.log('✅ MLAs seeded');
  }

  console.log('🎉 Seeding complete!');
  await prisma.$disconnect();
}

seed().catch(async (e) => {
  console.error('❌ Seed failed:', e);
  await prisma.$disconnect();
  process.exit(1);
});
