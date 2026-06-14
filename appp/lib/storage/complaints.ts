import AsyncStorage from '@react-native-async-storage/async-storage';
import { SavedComplaint } from '../../types';

const COMPLAINTS_KEY = '@complaints';
const DRAFTS_KEY = '@drafts';

// Save submitted complaint
export const saveComplaint = async (complaint: SavedComplaint): Promise<void> => {
  try {
    const existing = await getComplaints();
    const updated = [complaint, ...existing];
    await AsyncStorage.setItem(COMPLAINTS_KEY, JSON.stringify(updated));
  } catch (error) {
    console.error('Error saving complaint:', error);
    throw error;
  }
};

// Get all submitted complaints
export const getComplaints = async (): Promise<SavedComplaint[]> => {
  try {
    const data = await AsyncStorage.getItem(COMPLAINTS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error getting complaints:', error);
    return [];
  }
};

// Get single complaint by ID
export const getComplaintById = async (id: string): Promise<SavedComplaint | null> => {
  try {
    const complaints = await getComplaints();
    return complaints.find(c => c.id === id) || null;
  } catch (error) {
    console.error('Error getting complaint:', error);
    return null;
  }
};

// Draft management
export const saveDraft = async (draft: any, draftId?: string): Promise<string> => {
  try {
    const id = draftId || `draft_${Date.now()}`;
    const draftData = {
      id,
      data: draft,
      savedAt: new Date().toISOString()
    };

    const existing = await getDrafts();
    const filtered = existing.filter(d => d.id !== id);
    const updated = [draftData, ...filtered].slice(0, 5); // Keep max 5 drafts

    await AsyncStorage.setItem(DRAFTS_KEY, JSON.stringify(updated));
    return id;
  } catch (error) {
    console.error('Error saving draft:', error);
    throw error;
  }
};

// Get all drafts
export const getDrafts = async (): Promise<any[]> => {
  try {
    const data = await AsyncStorage.getItem(DRAFTS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error getting drafts:', error);
    return [];
  }
};

// Delete draft
export const deleteDraft = async (draftId: string): Promise<void> => {
  try {
    const existing = await getDrafts();
    const filtered = existing.filter(d => d.id !== draftId);
    await AsyncStorage.setItem(DRAFTS_KEY, JSON.stringify(filtered));
  } catch (error) {
    console.error('Error deleting draft:', error);
    throw error;
  }
};

// Generate reference number
export const generateReferenceNumber = (): string => {
  const timestamp = Date.now();
  const random = Math.floor(Math.random() * 1000);
  return `NCB${timestamp}${random}`;
};
