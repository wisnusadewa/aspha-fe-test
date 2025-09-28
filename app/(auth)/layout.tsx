'use client';

import { useRouter } from 'next/navigation';
import { ReactNode, useEffect } from 'react';

const layout = ({ children }: { children: ReactNode }) => {
  const router = useRouter();

  useEffect(() => {
    const loggedIn = localStorage.getItem('isLoggedIn') === 'true';
    if (loggedIn) {
      router.push('/');
    }
  }, [router]);

  return <div className="min-h-screen flex justify-center items-center">{children}</div>;
};

export default layout;
