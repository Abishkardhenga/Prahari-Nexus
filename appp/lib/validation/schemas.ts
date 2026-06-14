import { z } from 'zod';

// Helper to check if age is 18+
const isAdult = (dob: string) => {
  const birthDate = new Date(dob);
  const today = new Date();
  const age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();

  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
    return age - 1 >= 18;
  }
  return age >= 18;
};

// Complainant Information Schema
export const complainantSchema = z.object({
  fullName: z.string().min(2, 'Full name is required'),
  dateOfBirth: z.string().refine((dob) => isAdult(dob), {
    message: 'You must be 18 years or older to file a complaint'
  }),
  gender: z.enum(['Male', 'Female', 'Other']),
  idType: z.enum(['Citizenship', 'National ID', 'Passport', 'Birth Certificate']),
  idNumber: z.string().min(5, 'ID number is required'),
  province: z.string().min(1, 'Province is required'),
  district: z.string().min(1, 'District is required'),
  municipality: z.string().min(1, 'Municipality/VDC is required'),
  wardNumber: z.string().min(1, 'Ward number is required'),
  temporaryAddress: z.string().optional(),
  phoneNumber: z.string()
    .regex(/^98\d{8}$/, 'Phone number must be in format 98XXXXXXXX'),
  email: z.string().email('Valid email is required'),
  occupation: z.string().optional()
});

// Incident Details Schema
export const incidentSchema = z.object({
  dateOfIncident: z.string().min(1, 'Date of incident is required'),
  timeOfIncident: z.string().optional(),
  crimeCategory: z.string().min(1, 'Crime category is required'),
  platform: z.string().min(1, 'Platform is required'),
  platformOther: z.string().optional(),
  description: z.string()
    .min(100, 'Description must be at least 100 characters')
    .max(2000, 'Description must not exceed 2000 characters'),
  isOngoing: z.boolean(),
  reportedElsewhere: z.boolean(),
  reportedWhereDetails: z.string().optional()
});

// Suspect Information Schema (all optional)
export const suspectSchema = z.object({
  fullName: z.string().optional(),
  phoneNumber: z.string().optional(),
  email: z.string().email().optional().or(z.literal('')),
  socialMediaUrl: z.string().optional(),
  address: z.string().optional(),
  otherInfo: z.string().optional()
});

// Financial Loss Schema
export const financialLossSchema = z.object({
  amount: z.number().min(1, 'Amount must be greater than 0'),
  dateOfTransaction: z.string().min(1, 'Transaction date is required'),
  transactionMethod: z.string().min(1, 'Transaction method is required'),
  transactionId: z.string().optional(),
  bankWalletName: z.string().optional(),
  recipientAccount: z.string().optional()
});

// Evidence Schema
export const evidenceSchema = z.object({
  uri: z.string(),
  name: z.string(),
  type: z.string(),
  size: z.number().max(5 * 1024 * 1024, 'File size must be less than 5MB'),
  label: z.string().optional()
});

// Complete Complaint Form Schema
export const complaintFormSchema = z.object({
  complainant: complainantSchema,
  incident: incidentSchema,
  suspect: suspectSchema.optional(),
  financialLoss: financialLossSchema.optional(),
  evidence: z.array(evidenceSchema).max(10, 'Maximum 10 files allowed')
});

export type ComplainantFormData = z.infer<typeof complainantSchema>;
export type IncidentFormData = z.infer<typeof incidentSchema>;
export type SuspectFormData = z.infer<typeof suspectSchema>;
export type FinancialLossFormData = z.infer<typeof financialLossSchema>;
