import { z } from 'zod';

export const phoneSchema = z
  .string()
  .regex(/^[6-9]\d{9}$/, 'Enter a valid 10-digit Indian mobile number');

export const complaintSchema = z.object({
  title: z.string().min(5, 'Title must be at least 5 characters').max(200),
  description: z.string().min(10, 'Description must be at least 10 characters').max(2000),
  email: z.string().email('Please enter a valid email address'),
  ward: z.string().min(1, 'Ward is required'),
  district: z.string().min(1, 'District is required'),
  state: z.string().min(1, 'State is required'),
  address: z.string().max(500).optional(),
});

export const profileSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(100).optional(),
  email: z.string().email('Invalid email address').optional().or(z.literal('')),
  state: z.string().optional(),
  district: z.string().optional(),
  ward: z.string().optional(),
  pincode: z.string().regex(/^\d{6}$/, 'Enter a valid 6-digit pincode').optional().or(z.literal('')),
  age: z.number().min(1).max(120).optional(),
  income: z.string().optional(),
  occupation: z.string().optional(),
  caste: z.string().optional(),
  gender: z.enum(['MALE', 'FEMALE', 'OTHER']).optional(),
  lifeEvents: z.array(z.string()).optional(),
  language: z.enum(['en', 'hi', 'ta', 'bn']).optional(),
});

export const rtiSchema = z.object({
  subject: z.string().min(5, 'Subject must be at least 5 characters').max(200),
  department: z.string().min(3, 'Department name required').max(200),
  state: z.string().min(2, 'State is required'),
  details: z.string().min(20, 'Please provide at least 20 characters of detail').max(2000),
});

export const INDIAN_STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
  'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
  'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
  'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  'Delhi', 'Jammu & Kashmir', 'Ladakh', 'Puducherry', 'Chandigarh',
];

export const LIFE_EVENTS = [
  'newborn', 'child', 'student', 'marriage', 'pregnancy', 'illness',
  'hospitalization', 'job loss', 'retirement', 'disability', 'education',
  'death in family', 'natural disaster',
];

export const CATEGORIES = [
  'ROADS', 'WATER', 'ELECTRICITY', 'GARBAGE', 'DRAINAGE',
  'STREETLIGHTS', 'PARKS', 'HEALTH', 'EDUCATION', 'SAFETY', 'OTHER',
];

export const CATEGORY_LABELS: Record<string, string> = {
  ROADS: '🛣️ Roads',
  WATER: '💧 Water',
  ELECTRICITY: '⚡ Electricity',
  GARBAGE: '🗑️ Garbage',
  DRAINAGE: '🌊 Drainage',
  STREETLIGHTS: '💡 Streetlights',
  PARKS: '🌳 Parks',
  HEALTH: '🏥 Health',
  EDUCATION: '📚 Education',
  SAFETY: '🛡️ Safety',
  OTHER: '📋 Other',
};
