import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-[1200px] mx-auto px-6 py-16">
        {/* Official Header */}
        <div className="text-center mb-12 pb-8 border-b-2 border-gray-200">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-[#1E3A5F] mb-6">
            <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-[#1E3A5F] mb-3 tracking-tight">
            Nepal Police Intelligence Analysis System
          </h1>
          <p className="text-base text-gray-700 max-w-3xl mx-auto leading-relaxed">
            Centralized platform for case management, pattern analysis, and intelligence linking.
            Designed for Nepal Police officers and authorized government personnel.
          </p>
        </div>

        {/* System Modules */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {/* Case Dashboard */}
          <Link
            href="/dashboard"
            className="group bg-white border-2 border-gray-200 p-6 hover:border-[#1E3A5F] transition-all"
          >
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 bg-gray-100 flex items-center justify-center border border-gray-300">
                <svg className="w-6 h-6 text-[#1E3A5F]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-gray-900 mb-1">Case Dashboard</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Access and review all filed reports. Filter by status, district, and investigation stage.
                </p>
              </div>
            </div>
            <div className="pt-3 border-t border-gray-200">
              <span className="text-sm font-semibold text-[#1E3A5F] group-hover:underline">
                Access Dashboard →
              </span>
            </div>
          </Link>

          {/* New Report */}
          <Link
            href="/submit"
            className="group bg-white border-2 border-gray-200 p-6 hover:border-[#1E3A5F] transition-all"
          >
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 bg-gray-100 flex items-center justify-center border border-gray-300">
                <svg className="w-6 h-6 text-[#1E3A5F]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-gray-900 mb-1">File New Report</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Submit new incident reports. AI-powered entity extraction and automatic case linking.
                </p>
              </div>
            </div>
            <div className="pt-3 border-t border-gray-200">
              <span className="text-sm font-semibold text-[#1E3A5F] group-hover:underline">
                Create Report →
              </span>
            </div>
          </Link>

          {/* Intelligence Graph */}
          <Link
            href="/network"
            className="group bg-white border-2 border-gray-200 p-6 hover:border-[#1E3A5F] transition-all"
          >
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 bg-gray-100 flex items-center justify-center border border-gray-300">
                <svg className="w-6 h-6 text-[#1E3A5F]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                </svg>
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-gray-900 mb-1">Intelligence Graph</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Visualize connections between cases. Identify patterns and linked incidents.
                </p>
              </div>
            </div>
            <div className="pt-3 border-t border-gray-200">
              <span className="text-sm font-semibold text-[#1E3A5F] group-hover:underline">
                View Network →
              </span>
            </div>
          </Link>
        </div>

        {/* System Capabilities */}
        <div className="bg-white border-2 border-gray-200 p-8">
          <h2 className="text-xl font-bold text-gray-900 mb-6 pb-3 border-b border-gray-200">
            System Capabilities
          </h2>
          <div className="grid md:grid-cols-2 gap-x-12 gap-y-6">
            <div className="flex gap-3">
              <div className="flex-shrink-0 w-5 h-5 text-[#2F6B4F] mt-0.5">
                <svg fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 text-sm mb-1">AI Entity Extraction</h4>
                <p className="text-sm text-gray-600">Automatic extraction of persons, phone numbers, accounts, and locations</p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="flex-shrink-0 w-5 h-5 text-[#2F6B4F] mt-0.5">
                <svg fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 text-sm mb-1">Pattern Recognition</h4>
                <p className="text-sm text-gray-600">Identify relationships between cases through shared entities</p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="flex-shrink-0 w-5 h-5 text-[#2F6B4F] mt-0.5">
                <svg fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 text-sm mb-1">Graph Database</h4>
                <p className="text-sm text-gray-600">Neo4j-powered relationship mapping for complex case networks</p>
              </div>
            </div>

            <div className="flex gap-3">
              <div className="flex-shrink-0 w-5 h-5 text-[#2F6B4F] mt-0.5">
                <svg fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 text-sm mb-1">District Coverage</h4>
                <p className="text-sm text-gray-600">Multi-district case tracking across Nepal provinces</p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Notice */}
        <div className="mt-12 text-center">
          <div className="inline-block bg-gray-100 border border-gray-300 px-6 py-3">
            <p className="text-xs text-gray-700 font-medium">
              <span className="text-[#8B3A3A]">⚠</span> RESTRICTED SYSTEM · AUTHORIZED PERSONNEL ONLY · NEPAL POLICE
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
