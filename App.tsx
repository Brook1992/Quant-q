import React, { useState } from 'react';
import { LayoutDashboard, Map, BrainCircuit, Menu, X, Github, Code2 } from 'lucide-react';
import Roadmap from './components/Roadmap';
import SkillRadar from './components/SkillRadar';
import ChatInterface from './components/ChatInterface';
import { AppView } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.DASHBOARD);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const renderContent = () => {
    switch (currentView) {
      case AppView.DASHBOARD:
        return (
          <div className="grid lg:grid-cols-3 gap-6 h-full">
             <div className="lg:col-span-2 space-y-6">
                <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
                  <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">
                    Hello, <span className="text-cyan-400">Java Developer</span>
                  </h1>
                  <p className="text-slate-400 leading-relaxed">
                    Transitioning to Quant is a journey from <span className="text-slate-200 font-mono">@Service</span> to <span className="text-slate-200 font-mono">Strategy</span>, from <span className="text-slate-200 font-mono">HttpServletRequest</span> to <span className="text-slate-200 font-mono">MarketDataTick</span>.
                    Your JVM knowledge is your secret weapon for execution. We'll build the math and finance on top of it.
                  </p>
                </div>
                <Roadmap />
             </div>
             <div className="flex flex-col gap-6">
                <SkillRadar />
                <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6 flex-1">
                   <h3 className="text-slate-100 font-semibold mb-4">Why Java for Quant?</h3>
                   <ul className="space-y-3 text-sm text-slate-400">
                      <li className="flex gap-2">
                        <div className="mt-1 w-2 h-2 rounded-full bg-emerald-500"></div>
                        <span className="flex-1"><strong className="text-slate-200">Determinism:</strong> Unlike Python, Java's strong typing prevents many runtime errors in live trading.</span>
                      </li>
                      <li className="flex gap-2">
                        <div className="mt-1 w-2 h-2 rounded-full bg-emerald-500"></div>
                        <span className="flex-1"><strong className="text-slate-200">Concurrency:</strong> Java's memory model and concurrency utilities (JUC) are superior for handling multiple data streams.</span>
                      </li>
                      <li className="flex gap-2">
                        <div className="mt-1 w-2 h-2 rounded-full bg-emerald-500"></div>
                        <span className="flex-1"><strong className="text-slate-200">Ecosystem:</strong> Mature libraries for FIX protocol (QuickFIX/J) and low-latency messaging (Aeron).</span>
                      </li>
                   </ul>
                </div>
             </div>
          </div>
        );
      case AppView.ROADMAP:
        return (
           <div className="max-w-4xl mx-auto">
             <Roadmap />
           </div>
        );
      case AppView.MENTOR:
        return (
          <div className="h-[calc(100vh-8rem)]">
            <ChatInterface />
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Mobile Header */}
      <div className="md:hidden bg-slate-950 border-b border-slate-800 p-4 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-2 font-bold text-cyan-400">
          <Code2 size={24} />
          <span>QuantPath</span>
        </div>
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-slate-300">
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Sidebar Navigation */}
      <nav className={`
        fixed inset-y-0 left-0 z-40 w-64 bg-slate-950 border-r border-slate-800 transform transition-transform duration-300 ease-in-out
        md:relative md:translate-x-0
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="p-6 border-b border-slate-800 flex items-center gap-2 font-bold text-xl text-cyan-400 tracking-tight">
          <Code2 size={28} />
          <span>QuantPath</span>
        </div>

        <div className="p-4 space-y-2">
          <NavButton 
            icon={<LayoutDashboard size={20} />} 
            label="Dashboard" 
            isActive={currentView === AppView.DASHBOARD}
            onClick={() => { setCurrentView(AppView.DASHBOARD); setIsMobileMenuOpen(false); }}
          />
          <NavButton 
            icon={<Map size={20} />} 
            label="Roadmap Details" 
            isActive={currentView === AppView.ROADMAP}
            onClick={() => { setCurrentView(AppView.ROADMAP); setIsMobileMenuOpen(false); }}
          />
          <NavButton 
            icon={<BrainCircuit size={20} />} 
            label="AI Mentor" 
            isActive={currentView === AppView.MENTOR}
            onClick={() => { setCurrentView(AppView.MENTOR); setIsMobileMenuOpen(false); }}
          />
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-slate-800">
          <div className="flex items-center gap-3 text-slate-500 text-sm">
            <Github size={16} />
            <span>Java-to-Quant v1.0</span>
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 bg-slate-950 p-4 md:p-8 overflow-auto h-screen md:h-auto">
        {renderContent()}
      </main>

      {/* Overlay for mobile menu */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </div>
  );
};

interface NavButtonProps {
  icon: React.ReactNode;
  label: string;
  isActive: boolean;
  onClick: () => void;
}

const NavButton: React.FC<NavButtonProps> = ({ icon, label, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`
      w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all
      ${isActive 
        ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20' 
        : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'}
    `}
  >
    {icon}
    <span>{label}</span>
  </button>
);

export default App;