import type { ReactNode } from 'react';
import { Header } from './Header';

type AppLayoutProps = {
  children: ReactNode;
};

export function AppLayout({ children }: AppLayoutProps) {
  return (
    <div className="min-h-svh">
      <Header />
      <main className="mx-auto max-w-6xl px-4 py-10">{children}</main>
    </div>
  );
}
