import React from 'react';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';

interface MainLayoutProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

export const MainLayout: React.FC<MainLayoutProps> = ({ title, subtitle, children }) => {
  return (
    <div className="flex min-h-screen bg-[#080808] text-[#FFFDFB]">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 bg-[#080808]">
        <TopBar title={title} subtitle={subtitle} />
        <main className="flex-1 p-6 md:p-8 max-w-container-max w-full mx-auto bg-[#080808]">
          {children}
        </main>
      </div>
    </div>
  );
};
