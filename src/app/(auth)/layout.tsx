import * as React from 'react';

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen w-full bg-background flex items-center justify-center p-3 sm:p-6 lg:p-10">
      {children}
    </div>
  );
}
