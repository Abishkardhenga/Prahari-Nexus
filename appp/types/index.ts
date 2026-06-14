// Complaint Form Types
export interface ComplainantInfo {
  fullName: string;
  dateOfBirth: string;
  gender: 'Male' | 'Female' | 'Other';
  idType: 'Citizenship' | 'National ID' | 'Passport' | 'Birth Certificate';
  idNumber: string;
  province: string;
  district: string;
  municipality: string;
  wardNumber: string;
  temporaryAddress?: string;
  phoneNumber: string;
  email: string;
  occupation?: string;
}

export interface IncidentDetails {
  dateOfIncident: string;
  timeOfIncident?: string;
  crimeCategory: string;
  platform: string;
  platformOther?: string;
  description: string;
  isOngoing: boolean;
  reportedElsewhere: boolean;
  reportedWhereDetails?: string;
}

export interface SuspectInfo {
  fullName?: string;
  phoneNumber?: string;
  email?: string;
  socialMediaUrl?: string;
  address?: string;
  otherInfo?: string;
}

export interface FinancialLoss {
  amount: number;
  dateOfTransaction: string;
  transactionMethod: string;
  transactionId?: string;
  bankWalletName?: string;
  recipientAccount?: string;
}

export interface EvidenceFile {
  uri: string;
  name: string;
  type: string;
  size: number;
  label?: string;
}

export interface ComplaintForm {
  complainant: ComplainantInfo;
  incident: IncidentDetails;
  suspect?: SuspectInfo;
  financialLoss?: FinancialLoss;
  evidence: EvidenceFile[];
}

export interface SavedComplaint extends ComplaintForm {
  id: string;
  referenceNumber: string;
  submittedAt: string;
  status: 'Submitted' | 'Under Review' | 'Investigation' | 'Resolved' | 'Closed';
  pdfUri?: string;
}
