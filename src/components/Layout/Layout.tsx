import React, { useState } from 'react';
import Header from './Header';
import Footer from './Footer';
import ProjectFlow from '../ProjectFlow/ProjectFlow';
import DeveloperFlow from '../DeveloperFlow/DeveloperFlow';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isProjectFlowOpen, setIsProjectFlowOpen] = useState(false);
  const [isDeveloperFlowOpen, setIsDeveloperFlowOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      <Header
        onOpenProjectFlow={() => setIsProjectFlowOpen(true)}
        onOpenDeveloperFlow={() => setIsDeveloperFlowOpen(true)}
      />
      <main>
        {children}
      </main>
      <Footer />

      {/* Modals at app level - above header */}
      <ProjectFlow
        isOpen={isProjectFlowOpen}
        onClose={() => setIsProjectFlowOpen(false)}
      />
      <DeveloperFlow
        isOpen={isDeveloperFlowOpen}
        onClose={() => setIsDeveloperFlowOpen(false)}
      />
    </div>
  );
};

export default Layout;