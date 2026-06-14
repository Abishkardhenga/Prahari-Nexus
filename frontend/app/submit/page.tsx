'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import ComplaintForm from '@/components/ComplaintForm';
import DashboardLayout from '@/components/DashboardLayout';

export default function SubmitPage() {
  const router = useRouter();
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSuccess = () => {
    setShowSuccess(true);
    setTimeout(() => {
      router.push('/dashboard');
    }, 3000);
  };

  return (
    <DashboardLayout>
    <div className="bg-gray-50">
      <main className="max-w-[1200px] mx-auto px-6 py-8">
        {/* Page Header */}
        <div className="mb-6 pb-5 border-b-2 border-gray-200">
          <h1 className="text-2xl font-bold text-[#1E3A5F] mb-1">File New Report</h1>
          <p className="text-sm text-gray-600">Submit incident reports for analysis and intelligence linking</p>
        </div>

        {/* Success Banner */}
        {showSuccess && (
          <div className="mb-6 bg-green-50 border-2 border-green-200 p-6">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-10 h-10 bg-green-600 text-white flex items-center justify-center text-xl font-bold">
                ✓
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-green-900 mb-2">
                  Report Filed Successfully
                </h3>
                <p className="text-sm text-green-800 mb-3 leading-relaxed">
                  Your report has been recorded in the system. AI entity extraction is now processing the case details.
                  You will be redirected to the Case Dashboard shortly.
                </p>
                <button
                  onClick={() => router.push('/dashboard')}
                  className="px-4 py-2 bg-green-600 text-white text-xs font-bold uppercase border-2 border-green-600 hover:bg-green-700"
                >
                  Go to Dashboard Now
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Form Section */}
          <div className="lg:col-span-2">
            <ComplaintForm onSuccess={handleSuccess} />
          </div>

          {/* Information Panel */}
          <div className="space-y-6">
            {/* Instructions */}
            <div className="bg-white border-2 border-gray-200 p-5">
              <h3 className="text-sm font-bold text-gray-900 mb-4 pb-3 border-b border-gray-200 uppercase tracking-wide">
                Submission Guidelines
              </h3>
              <ol className="space-y-3 text-sm text-gray-700">
                <li className="flex gap-2">
                  <span className="flex-shrink-0 w-5 h-5 bg-[#1E3A5F] text-white text-xs font-bold flex items-center justify-center">1</span>
                  <span className="leading-relaxed">Complete all mandatory fields marked with *</span>
                </li>
                <li className="flex gap-2">
                  <span className="flex-shrink-0 w-5 h-5 bg-[#1E3A5F] text-white text-xs font-bold flex items-center justify-center">2</span>
                  <span className="leading-relaxed">Provide specific details: names, phone numbers, account details</span>
                </li>
                <li className="flex gap-2">
                  <span className="flex-shrink-0 w-5 h-5 bg-[#1E3A5F] text-white text-xs font-bold flex items-center justify-center">3</span>
                  <span className="leading-relaxed">AI will automatically extract and categorize entities</span>
                </li>
                <li className="flex gap-2">
                  <span className="flex-shrink-0 w-5 h-5 bg-[#1E3A5F] text-white text-xs font-bold flex items-center justify-center">4</span>
                  <span className="leading-relaxed">System will link case with related reports automatically</span>
                </li>
              </ol>
            </div>

            {/* Best Practices */}
            <div className="bg-blue-50 border-2 border-blue-200 p-5">
              <h3 className="text-sm font-bold text-blue-900 mb-4 pb-3 border-b border-blue-300 uppercase tracking-wide">
                For Accurate Analysis
              </h3>
              <ul className="space-y-2 text-xs text-blue-900">
                <li className="flex items-start gap-2">
                  <span className="flex-shrink-0 text-blue-600 font-bold mt-0.5">▪</span>
                  <span>Include full names of persons involved</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="flex-shrink-0 text-blue-600 font-bold mt-0.5">▪</span>
                  <span>Provide complete phone numbers with country code</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="flex-shrink-0 text-blue-600 font-bold mt-0.5">▪</span>
                  <span>Specify account numbers and financial institutions</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="flex-shrink-0 text-blue-600 font-bold mt-0.5">▪</span>
                  <span>Mention exact locations and addresses</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="flex-shrink-0 text-blue-600 font-bold mt-0.5">▪</span>
                  <span>Include dates and times when available</span>
                </li>
              </ul>
            </div>

            {/* Security Notice */}
            <div className="bg-gray-100 border-2 border-gray-300 p-5">
              <div className="flex items-start gap-3">
                <svg className="w-5 h-5 text-gray-700 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                <div>
                  <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wide mb-1">Data Security</h4>
                  <p className="text-xs text-gray-700 leading-relaxed">
                    All submitted reports are encrypted and stored securely.
                    Access is restricted to authorized personnel only.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
    </DashboardLayout>
  );
}
