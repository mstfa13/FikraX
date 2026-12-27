
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, RotateCcw, Activity, Cpu, BarChart2, Code, Layout, Rocket, Search } from 'lucide-react';

// --- PROCESS FLOW DIAGRAM ---
export const ProcessFlowDiagram: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);
  const steps = [
    { title:'Discover', icon:<Search size={18}/>, desc:'Walk us through one task. We map the handoffs, agree on the outcome and identify the first problem worth solving.' },
    { title:'Design', icon:<Layout size={18}/>, desc:'You review the scope, milestones and acceptance checks. Where useful, you can try a prototype before we commit to the full build.' },
    { title:'Build', icon:<Code size={18}/>, desc:'We connect compatible systems and deliver usable features in stages. At each milestone, your team tests a real task against the agreed checks.' },
    { title:'Launch & Support', icon:<Rocket size={18}/>, desc:'We plan the rollout with you, deploy the system and train users. You receive documentation and agree on support coverage and escalation contacts before launch.' }
  ];
  return (
    <div className="flex flex-col items-center p-5 sm:p-8 bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-stone-100 my-8 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-nobel-gold/30 to-transparent"></div>
      <h3 className="font-serif text-2xl mb-12 text-stone-900 tracking-tight">The FikraX Method</h3>
      
      <div className="grid grid-cols-2 sm:grid-cols-4 items-start w-full gap-5 sm:gap-2 relative">
        {/* Connection Line */}
        <div className="absolute top-7 left-0 w-full h-[1px] bg-stone-100 hidden md:block"></div>
        
        {steps.map((step, i) => (
          <button type="button" aria-pressed={activeStep===i} key={i} className="flex flex-col items-center relative z-10 flex-1 group cursor-pointer" onClick={() => setActiveStep(i)}>
            <motion.div 
              className={`w-14 h-14 rounded-full flex items-center justify-center transition-all duration-700 ${activeStep === i ? 'bg-stone-900 text-nobel-gold shadow-xl scale-110' : 'bg-white text-stone-300 border border-stone-100 group-hover:border-stone-200'}`}
              animate={activeStep === i ? { y: -8 } : { y: 0 }}
            >
              {step.icon}
            </motion.div>
            <h4 className={`mt-6 text-[10px] font-bold uppercase tracking-[0.2em] transition-colors duration-500 ${activeStep === i ? 'text-stone-900' : 'text-stone-600'}`}>{step.title}</h4>
            
            {activeStep === i && (
              <motion.div 
                layoutId="active-dot"
                className="w-1 h-1 bg-nobel-gold rounded-full mt-2"
              />
            )}
          </button>
        ))}
      </div>
      
      <div aria-live="polite" className="mt-8 min-h-36 w-full">
        <AnimatePresence initial={false}>
          <motion.div 
            key={activeStep}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center"
          >
            <p className="text-stone-500 text-sm leading-relaxed max-w-md text-center font-light italic">
              {steps[activeStep].desc}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

// --- TECH STACK DIAGRAM ---
export const TechStackDiagram: React.FC = () => {
  const stacks = [
    { name: 'Frontend', techs: ['React', 'Next.js', 'Tailwind', 'Three.js'] },
    { name: 'Backend', techs: ['Node.js', 'Go', 'Python', 'PostgreSQL'] },
    { name: 'AI/Data', techs: ['Gemini', 'TensorFlow', 'BigQuery', 'Redis'] },
    { name: 'Mobile', techs: ['React Native', 'Swift', 'Kotlin'] },
  ];

  return (
    <div className="flex flex-col p-5 sm:p-10 bg-stone-950 text-stone-100 rounded-2xl border border-stone-800/50 my-8 shadow-2xl relative overflow-hidden">
      <div className="absolute -top-24 -right-24 w-48 h-48 bg-nobel-gold/10 blur-[80px] rounded-full"></div>
      <h3 className="font-serif text-2xl mb-8 text-white tracking-tight">Our Technology Stack</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
        {stacks.map((stack, i) => (
          <div key={i} className="p-6 bg-stone-900/40 rounded-xl border border-stone-800/50 hover:border-nobel-gold/30 transition-all duration-500 group">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-stone-500 mb-4 group-hover:text-nobel-gold transition-colors">{stack.name}</h4>
            <div className="flex flex-wrap gap-2">
              {stack.techs.map((tech, j) => (
                <span key={j} className="text-[10px] px-2.5 py-1 bg-stone-950 rounded-md border border-stone-800 text-stone-400 font-mono group-hover:text-stone-200 transition-colors">{tech}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// --- GROWTH METRIC DIAGRAM ---
export const GrowthMetricDiagram: React.FC = () => {
    const [metric, setMetric] = useState<'revenue' | 'users' | 'efficiency'>('revenue');
    
    const data = {
        revenue: { label: 'Revenue Growth', value: '+140%', base: 40, growth: 56, color: '#C5A059' },
        users: { label: 'User Retention', value: '85%', base: 30, growth: 55, color: '#888' },
        efficiency: { label: 'Process Speed', value: '3x Faster', base: 20, growth: 40, color: '#C5A059' }
    };

    return (
        <div className="flex flex-col gap-5 items-center p-5 sm:p-8 bg-white rounded-2xl my-8 border border-stone-100 shadow-[0_8px_30px_rgb(0,0,0,0.02)]">
            <div className="flex-1">
                <div className="inline-block mb-4 px-3 py-1 bg-stone-50 text-stone-400 text-[10px] font-bold tracking-[0.2em] uppercase rounded-full">Illustration · Sample data</div>
                <h3 className="font-serif text-3xl mb-4 text-stone-900 tracking-tight">Measuring Success</h3>
                <p className="text-stone-500 text-sm mb-10 leading-relaxed font-light">
                    Choose a metric to see how revenue, retention and processing speed can change over time.
                </p>
                <div className="flex flex-col gap-3">
                    {(['revenue', 'users', 'efficiency'] as const).map((m) => (
                        <button 
                            key={m}
                            onClick={() => setMetric(m)} 
                            className={`px-6 py-4 rounded-xl text-left text-xs font-bold uppercase tracking-[0.15em] transition-all duration-300 border ${metric === m ? 'bg-stone-900 text-nobel-gold border-stone-900 shadow-xl translate-x-2' : 'bg-transparent text-stone-400 border-stone-50 hover:border-stone-200'}`}
                        >
                            {data[m].label}
                        </button>
                    ))}
                </div>
            </div>
            
            <div className="relative w-full max-w-64 aspect-square bg-stone-50 rounded-2xl border border-stone-100 p-12 flex flex-col justify-center items-center text-center overflow-hidden">
                <div className="absolute inset-0 opacity-5 pointer-events-none">
                    <div className="w-full h-full border-[1px] border-stone-900 rounded-full scale-150"></div>
                    <div className="w-full h-full border-[1px] border-stone-900 rounded-full scale-125 absolute top-0 left-0"></div>
                </div>

                <motion.div 
                    key={metric}
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', damping: 20 }}
                    className="relative z-10"
                >
                    <div className="text-6xl font-serif text-stone-900 mb-2 tracking-tighter">{data[metric].value}</div>
                    <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-nobel-gold">{data[metric].label}</div>
                </motion.div>
                
                {/* Abstract visualization */}
                <div className="absolute bottom-0 left-0 w-full flex items-end justify-center px-12 gap-4 opacity-10">
                    <motion.div 
                        initial={{ height: 0 }}
                        animate={{ height: `${data[metric].base}%` }}
                        className="flex-1 bg-stone-400 rounded-t-lg"
                    />
                    <motion.div 
                        initial={{ height: 0 }}
                        animate={{ height: `${data[metric].base + data[metric].growth}%` }}
                        className="flex-1 bg-nobel-gold rounded-t-lg"
                    />
                </div>
            </div>
        </div>
    )
}
