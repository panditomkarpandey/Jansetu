import { Request, Response } from 'express';
import { prisma } from '../config/database';
import { AuthRequest } from '../middleware/auth.middleware';
import { apiResponse } from '../utils/apiResponse';
import { matchSchemes } from '../services/ai.service';
import { logger } from '../utils/logger';

export const getSchemes = async (req: Request, res: Response) => {
  try {
    const { state, category, gender } = req.query;
    const where: any = { isActive: true };
    if (state) where.OR = [{ state: state as string }, { state: null }];
    if (category) where.category = category;
    if (gender) where.OR = [{ gender: gender as string }, { gender: null }];

    const schemes = await prisma.scheme.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });
    return apiResponse.success(res, schemes);
  } catch (err) {
    logger.error('getSchemes error', err);
    return apiResponse.error(res, 'Failed to fetch schemes');
  }
};

export const matchSchemesForUser = async (req: AuthRequest, res: Response) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user!.id },
      select: { age: true, income: true, occupation: true, caste: true, gender: true, state: true, lifeEvents: true },
    });

    if (!user) return apiResponse.error(res, 'User not found', 404);

    const schemes = await prisma.scheme.findMany({
      where: {
        isActive: true,
        OR: [{ state: user.state }, { state: null }],
      },
    });

    if (schemes.length === 0) return apiResponse.success(res, []);

    const matches = await matchSchemes(user, schemes);

    // Enrich with full scheme data
    interface SchemeRecord {
      id: string; name: string; nameHi?: string | null; description: string;
      ministry: string; state?: string | null; minAge?: number | null;
      maxAge?: number | null; maxIncome?: number | null; occupation: string[];
      caste: string[]; gender?: string | null; category: string; benefits: string;
      applyUrl?: string | null; lifeEvents: string[]; isActive: boolean; createdAt: Date;
    }
    type EnrichedScheme = SchemeRecord & { aiScore: number; aiReason: string };
    const schemeMap = new Map<string, SchemeRecord>(
      (schemes as SchemeRecord[]).map((s: SchemeRecord) => [s.id, s])
    );
    const enriched: EnrichedScheme[] = (matches as { id: string; score: number; reason: string }[])
      .map((m) => {
        const scheme = schemeMap.get(m.id);
        if (!scheme) return null;
        return { ...scheme, aiScore: m.score, aiReason: m.reason };
      })
      .filter((s): s is EnrichedScheme => s !== null)
      .sort((a, b) => b.aiScore - a.aiScore);

    return apiResponse.success(res, enriched);
  } catch (err) {
    logger.error('matchSchemesForUser error', err);
    return apiResponse.error(res, 'Failed to match schemes');
  }
};

export const getSchemeById = async (req: Request, res: Response) => {
  try {
    const scheme = await prisma.scheme.findUnique({ where: { id: req.params.id } });
    if (!scheme) return apiResponse.error(res, 'Scheme not found', 404);
    return apiResponse.success(res, scheme);
  } catch (err) {
    logger.error('getSchemeById error', err);
    return apiResponse.error(res, 'Failed to fetch scheme');
  }
};

export const seedSchemes = async (_req: Request, res: Response) => {
  try {
    const count = await prisma.scheme.count();
    if (count > 0) return apiResponse.success(res, { message: 'Schemes already seeded', count });

    await prisma.scheme.createMany({
      data: [
        {
          name: 'PM Kisan Samman Nidhi',
          nameHi: 'पीएम किसान सम्मान निधि',
          description: 'Income support of ₹6,000/year for small and marginal farmers',
          ministry: 'Ministry of Agriculture',
          minAge: 18,
          maxIncome: 200000,
          occupation: ['farmer'],
          caste: [],
          category: 'agriculture',
          benefits: '₹6,000 per year in 3 installments directly to bank account',
          applyUrl: 'https://pmkisan.gov.in',
          lifeEvents: [],
          isActive: true,
        },
        {
          name: 'Pradhan Mantri Awas Yojana (Gramin)',
          nameHi: 'प्रधानमंत्री आवास योजना',
          description: 'Housing subsidy for rural poor to build pucca houses',
          ministry: 'Ministry of Rural Development',
          maxIncome: 120000,
          occupation: [],
          caste: ['SC', 'ST', 'OBC', 'GENERAL'],
          category: 'housing',
          benefits: '₹1.2 lakh for plain areas, ₹1.3 lakh for hilly/NE states',
          applyUrl: 'https://pmayg.nic.in',
          lifeEvents: [],
          isActive: true,
        },
        {
          name: 'Ayushman Bharat PM-JAY',
          nameHi: 'आयुष्मान भारत',
          description: 'Health insurance cover of ₹5 lakh per family per year',
          ministry: 'Ministry of Health',
          maxIncome: 100000,
          occupation: [],
          caste: [],
          category: 'health',
          benefits: '₹5 lakh health cover per family, 1,500+ hospitals',
          applyUrl: 'https://pmjay.gov.in',
          lifeEvents: ['illness', 'hospitalization'],
          isActive: true,
        },
        {
          name: 'Sukanya Samriddhi Yojana',
          nameHi: 'सुकन्या समृद्धि योजना',
          description: 'Savings scheme for girl child with high interest rate',
          ministry: 'Ministry of Finance',
          gender: 'FEMALE',
          maxAge: 10,
          occupation: [],
          caste: [],
          category: 'savings',
          benefits: '7.6% interest, tax benefits under 80C, maturity at 21 years',
          applyUrl: 'https://india.gov.in/sukanya-samriddhi-yojana',
          lifeEvents: ['newborn', 'child'],
          isActive: true,
        },
        {
          name: 'PM SVANidhi (Street Vendors)',
          nameHi: 'पीएम स्वनिधि',
          description: 'Micro-credit for street vendors affected by COVID-19',
          ministry: 'Ministry of Housing & Urban Affairs',
          maxIncome: 100000,
          occupation: ['vendor', 'street vendor', 'hawker'],
          caste: [],
          category: 'livelihood',
          benefits: '₹10,000 working capital loan, reduced interest rates',
          applyUrl: 'https://pmsvanidhi.mohua.gov.in',
          lifeEvents: [],
          isActive: true,
        },
        {
          name: 'National Scholarship Portal',
          nameHi: 'राष्ट्रीय छात्रवृत्ति पोर्टल',
          description: 'Centralized scholarships for students from minority and SC/ST communities',
          ministry: 'Ministry of Education',
          maxAge: 25,
          minAge: 15,
          maxIncome: 250000,
          occupation: ['student'],
          caste: ['SC', 'ST', 'OBC', 'MINORITY'],
          category: 'education',
          benefits: 'Varies by scheme — up to ₹20,000/year',
          applyUrl: 'https://scholarships.gov.in',
          lifeEvents: ['education'],
          isActive: true,
        },
      ],
    });

    return apiResponse.success(res, { message: 'Schemes seeded successfully' });
  } catch (err) {
    logger.error('seedSchemes error', err);
    return apiResponse.error(res, 'Failed to seed schemes');
  }
};
