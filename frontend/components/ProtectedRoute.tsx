'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { getStoredToken, getStoredUser, verifyToken, clearAuth, User } from '@/lib/auth';

interface ProtectedRouteProps {
  children: React.ReactNode;
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const checkAuth = async () => {
      // Allow login page without authentication
      if (pathname === '/login') {
        setIsLoading(false);
        return;
      }

      const token = getStoredToken();
      const storedUser = getStoredUser();

      if (!token || !storedUser) {
        clearAuth();
        router.push('/login');
        return;
      }

      // Verify token with backend
      const { valid, user: verifiedUser } = await verifyToken(token);

      if (!valid) {
        clearAuth();
        router.push('/login');
        return;
      }

      setUser(verifiedUser || storedUser);
      setIsAuthenticated(true);
      setIsLoading(false);
    };

    checkAuth();
  }, [pathname, router]);

  // Show loading spinner while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-blue-500 border-r-transparent"></div>
          <p className="mt-4 text-slate-400">Loading...</p>
        </div>
      </div>
    );
  }

  // If on login page or authenticated, render children
  if (pathname === '/login' || isAuthenticated) {
    return <>{children}</>;
  }

  return null;
}
