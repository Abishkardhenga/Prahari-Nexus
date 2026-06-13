'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navigation() {
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  const navLinks = [
    { href: '/dashboard', label: 'Case Dashboard' },
    { href: '/submit', label: 'New Report' },
    { href: '/network', label: 'Intelligence Graph' },
  ];

  return (
    <nav className="bg-white border-b-2 border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="flex justify-between items-center h-16">
          {/* Official Header */}
          <Link href="/" className="flex items-center gap-4 group">
            <div className="flex items-center gap-3">
              {/* Nepal Police Badge */}
              <div className="w-10 h-10 bg-[#1E3A5F] flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-semibold text-[#1E3A5F] tracking-wide uppercase">Nepal Police</span>
                <span className="text-xs text-gray-600 font-medium">Intelligence Analysis System</span>
              </div>
            </div>
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-5 py-2 text-sm font-medium transition-colors border-b-2 ${
                  isActive(link.href)
                    ? 'text-[#1E3A5F] border-[#1E3A5F] bg-[#E8EDF3]'
                    : 'text-gray-700 border-transparent hover:text-[#1E3A5F] hover:bg-gray-50'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* User Info */}
          <div className="flex items-center gap-3 px-4 py-1.5 bg-gray-50 border border-gray-200">
            <div className="w-7 h-7 bg-[#1E3A5F] rounded-sm flex items-center justify-center">
              <span className="text-xs font-semibold text-white">OP</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-semibold text-gray-900">Officer Portal</span>
              <span className="text-[10px] text-gray-600">ID: NP-2024-001</span>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
