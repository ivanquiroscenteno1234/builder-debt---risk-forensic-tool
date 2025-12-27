
import React from 'react';

interface AppLayoutProps {
  sidebar: React.ReactNode;
  mainContent: React.ReactNode;
}

const AppLayout: React.FC<AppLayoutProps> = ({ sidebar, mainContent }) => {
  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-slate-950 text-slate-200">
      <style>{`
        @media print {
          .no-print { display: none !important; }
          #forensic-report { background-color: #020617 !important; border: none !important; }
        }
        .no-print { transition: all 0.2s; }
      `}</style>
      {sidebar}
      {mainContent}
    </div>
  );
};

export default AppLayout;