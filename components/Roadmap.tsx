import React, { useState } from 'react';
import { ROADMAP_STEPS } from '../constants';
import { CheckCircle2, Lock, ArrowRight, BookOpen, Code } from 'lucide-react';

const Roadmap: React.FC = () => {
  const [expandedStep, setExpandedStep] = useState<number | null>(1);

  const toggleStep = (id: number) => {
    if (expandedStep === id) {
      setExpandedStep(null);
    } else {
      setExpandedStep(id);
    }
  };

  return (
    <div className="space-y-4">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-100">The Transition Path</h2>
        <p className="text-slate-400">From Spring Boot to Low Latency Trading Engines.</p>
      </div>

      {ROADMAP_STEPS.map((step) => {
        const isOpen = expandedStep === step.id;
        const isLocked = step.status === 'locked';

        return (
          <div 
            key={step.id} 
            className={`
              relative border rounded-xl transition-all duration-300 overflow-hidden
              ${isOpen ? 'bg-slate-800/50 border-cyan-500/50 ring-1 ring-cyan-500/20' : 'bg-slate-900 border-slate-800 hover:border-slate-700'}
              ${isLocked ? 'opacity-75' : 'opacity-100'}
            `}
          >
            <button 
              onClick={() => !isLocked && toggleStep(step.id)}
              disabled={isLocked}
              className="w-full flex items-center justify-between p-4 text-left focus:outline-none"
            >
              <div className="flex items-center gap-4">
                <div className={`
                  w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg
                  ${step.status === 'completed' ? 'bg-emerald-500/20 text-emerald-400' : 
                    step.status === 'active' ? 'bg-cyan-500/20 text-cyan-400' : 'bg-slate-800 text-slate-500'}
                `}>
                  {step.status === 'completed' ? <CheckCircle2 size={20} /> : 
                   isLocked ? <Lock size={18} /> : step.id}
                </div>
                <div>
                  <h3 className={`font-semibold ${isOpen ? 'text-cyan-400' : 'text-slate-200'}`}>{step.title}</h3>
                  <p className="text-xs text-slate-500 truncate max-w-[250px] sm:max-w-md">{step.description}</p>
                </div>
              </div>
              <ArrowRight 
                size={20} 
                className={`text-slate-500 transition-transform duration-300 ${isOpen ? 'rotate-90' : ''} ${isLocked ? 'opacity-0' : ''}`} 
              />
            </button>

            {isOpen && !isLocked && (
              <div className="p-4 pt-0 border-t border-slate-700/50 mt-2 animate-in fade-in slide-in-from-top-2">
                <div className="bg-blue-950/30 border-l-2 border-blue-500 p-3 rounded-r mb-4">
                  <h4 className="text-blue-400 text-xs font-bold uppercase mb-1 flex items-center gap-2">
                    <Code size={12}/> Java Context
                  </h4>
                  <p className="text-slate-300 text-sm italic">"{step.javaContext}"</p>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <h4 className="text-slate-400 text-xs font-bold uppercase mb-2">Key Concepts</h4>
                    <ul className="space-y-1">
                      {step.keyTopics.map((topic, idx) => (
                        <li key={idx} className="text-slate-300 text-sm flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full"></span>
                          {topic}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-slate-400 text-xs font-bold uppercase mb-2">Recommended Resources</h4>
                     <ul className="space-y-1">
                      {step.resources.map((res, idx) => (
                        <li key={idx} className="text-slate-300 text-sm flex items-start gap-2">
                          <BookOpen size={14} className="mt-0.5 text-slate-500 shrink-0"/>
                          <span>{res}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default Roadmap;