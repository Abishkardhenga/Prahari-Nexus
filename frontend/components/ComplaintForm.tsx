'use client';

import { useState } from 'react';
import { getApiUrl } from '@/lib/api';

const NEPAL_DISTRICTS = [
  'Kathmandu', 'Pokhara', 'Biratnagar', 'Chitwan', 'Lalitpur',
  'Bhaktapur', 'Dharan', 'Butwal', 'Hetauda', 'Janakpur'
];

interface ComplaintFormProps {
  onSuccess?: () => void;
}

export default function ComplaintForm({ onSuccess }: ComplaintFormProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [district, setDistrict] = useState('Kathmandu');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess(false);

    try {
      const response = await fetch(`${getApiUrl()}/api/complaints`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, description, district })
      });

      if (!response.ok) throw new Error('Failed to submit report');

      setSuccess(true);
      setTitle('');
      setDescription('');
      setDistrict('Kathmandu');

      if (onSuccess) onSuccess();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'System error - Please try again');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white border-2 border-gray-200 p-6 space-y-6">
      {/* Form Header */}
      <div className="pb-4 border-b-2 border-gray-200">
        <h2 className="text-lg font-bold text-[#1E3A5F] mb-1">Report Submission Form</h2>
        <p className="text-xs text-gray-600">All fields marked with * are mandatory</p>
      </div>

      {/* Title Field */}
      <div>
        <label className="block text-sm font-bold text-gray-900 mb-2">
          Incident Title *
        </label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          className="w-full px-4 py-2.5 border-2 border-gray-300 text-sm text-gray-900 focus:border-[#1E3A5F] focus:outline-none"
          placeholder="Brief description of the incident"
        />
        <p className="text-xs text-gray-600 mt-1">Provide a concise summary of the case</p>
      </div>

      {/* Description Field */}
      <div>
        <label className="block text-sm font-bold text-gray-900 mb-2">
          Detailed Description *
        </label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
          rows={8}
          className="w-full px-4 py-2.5 border-2 border-gray-300 text-sm text-gray-900 leading-relaxed focus:border-[#1E3A5F] focus:outline-none font-mono"
          placeholder="Include: Names, phone numbers, account numbers, locations, dates, and other relevant details..."
        />
        <p className="text-xs text-gray-600 mt-1">
          Be specific. Include all identifiable information (persons, phones, accounts, locations).
          AI will automatically extract entities from this text.
        </p>
      </div>

      {/* District Field */}
      <div>
        <label className="block text-sm font-bold text-gray-900 mb-2">
          District *
        </label>
        <select
          value={district}
          onChange={(e) => setDistrict(e.target.value)}
          className="w-full px-4 py-2.5 border-2 border-gray-300 text-sm font-semibold text-gray-900 bg-white focus:border-[#1E3A5F] focus:outline-none"
        >
          {NEPAL_DISTRICTS.map(d => (
            <option key={d} value={d}>{d}</option>
          ))}
        </select>
        <p className="text-xs text-gray-600 mt-1">Select the district where the incident occurred</p>
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border-2 border-red-200 px-4 py-3">
          <p className="text-sm font-semibold text-red-900">⚠ {error}</p>
        </div>
      )}

      {/* Success Message */}
      {success && (
        <div className="bg-green-50 border-2 border-green-200 px-4 py-3">
          <p className="text-sm font-semibold text-green-900">
            ✓ Report submitted successfully. AI entity extraction in progress.
          </p>
        </div>
      )}

      {/* Submit Button */}
      <div className="pt-4 border-t-2 border-gray-200">
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-[#1E3A5F] text-white px-6 py-3 text-sm font-bold uppercase border-2 border-[#1E3A5F] hover:bg-[#152B47] disabled:bg-gray-400 disabled:border-gray-400 disabled:cursor-not-allowed transition-colors"
        >
          {loading ? 'Submitting Report...' : 'Submit Official Report'}
        </button>
      </div>
    </form>
  );
}
