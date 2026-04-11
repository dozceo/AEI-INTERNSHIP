import React, { useEffect } from "react";
import { useFormContext } from "react-hook-form";
import { motion } from "motion/react";
import { SFX } from "../lib/sound";

export const Step7Commitment = () => {
  const { register, formState: { errors }, watch } = useFormContext();
  const commitErrors = errors.commitment as any;
  
  return (
    <div className="space-y-10">
      <div className="space-y-1">
        <div className={`field ${commitErrors?.whyJoin ? 'error' : ''}`}>
          <textarea 
            {...register("commitment.whyJoin")} 
            id="whyJoin" 
            placeholder=" " 
            rows={3} 
            onChange={(e) => {
              register("commitment.whyJoin").onChange(e);
              SFX.type();
            }}
          />
          <label htmlFor="whyJoin">Why Do You Want to Join Our Firm? *</label>
        </div>
        <div className="flex justify-between items-start px-1">
          <p className="text-xs text-[var(--color-text-dim)]">Max 150 words</p>
        </div>
        {commitErrors?.whyJoin && <p className="text-sm text-red-400 pl-1">{commitErrors.whyJoin.message}</p>}
      </div>
      
      <div className="space-y-1">
        <div className={`field ${commitErrors?.biggestStrength ? 'error' : ''}`}>
          <textarea 
            {...register("commitment.biggestStrength")} 
            id="biggestStrength" 
            placeholder=" " 
            rows={3} 
            onChange={(e) => {
              register("commitment.biggestStrength").onChange(e);
              SFX.type();
            }}
          />
          <label htmlFor="biggestStrength">What's Your Biggest Strength for This Role? *</label>
        </div>
        {commitErrors?.biggestStrength && <p className="text-sm text-red-400 pl-1">{commitErrors.biggestStrength.message}</p>}
      </div>
      
      <div className="space-y-1">
        <div className={`field ${commitErrors?.needsImprovement ? 'error' : ''}`}>
          <textarea 
            {...register("commitment.needsImprovement")} 
            id="needsImprovement" 
            placeholder=" " 
            rows={3} 
            onChange={(e) => {
              register("commitment.needsImprovement").onChange(e);
              SFX.type();
            }}
          />
          <label htmlFor="needsImprovement">What's One Thing You Need to Improve in This Role? *</label>
        </div>
        <div className="flex justify-between items-start px-1">
          <p className="text-xs text-[var(--color-text-dim)]">Honesty shows self-awareness</p>
        </div>
        {commitErrors?.needsImprovement && <p className="text-sm text-red-400 pl-1">{commitErrors.needsImprovement.message}</p>}
      </div>
      
      <div className="space-y-1">
        <div className={`field ${commitErrors?.hours ? 'error' : ''}`}>
          <select 
            {...register("commitment.hours")} 
            id="hours" 
            className="appearance-none cursor-pointer"
            onChange={(e) => {
              register("commitment.hours").onChange(e);
              SFX.select();
            }}
          >
            <option value="" disabled hidden></option>
            <option value="10-15 hours/week">10-15 hours/week</option>
            <option value="15-20 hours/week">15-20 hours/week</option>
            <option value="20-25 hours/week">20-25 hours/week</option>
            <option value="25+ hours/week (full-time focus)">25+ hours/week (full-time focus)</option>
            <option value="Flexible, depends on week">Flexible, depends on week</option>
          </select>
          <label htmlFor="hours">
            How Many Hours/Week Can You Commit? *
          </label>
        </div>
        <div className="flex justify-end px-1 mt-1">
          <span className="text-[10px] bg-[var(--color-accent)]/20 text-[var(--color-neon)] px-2 py-0.5 rounded-full border border-[var(--color-accent)]/30">✨ More hours = Higher chance</span>
        </div>
        {commitErrors?.hours && <p className="text-sm text-red-400 pl-1">{commitErrors.hours.message}</p>}
      </div>
      
      <div className="space-y-4 pt-6 border-t border-[var(--color-border)]">
        <div>
          <h3 className="text-lg font-medium text-white mb-1">Commitment Confirmations *</h3>
          <p className="text-sm text-[var(--color-text-muted)]">Check all that apply (all required to proceed)</p>
        </div>
        
        <label className="flex items-start space-x-4 cursor-pointer group p-3 rounded-lg hover:bg-[var(--color-surface)] transition-colors border border-transparent hover:border-[var(--color-border)]">
          <div className="relative flex items-center justify-center mt-0.5">
            <input 
              type="checkbox" 
              value="learning" 
              {...register("commitment.confirmations")} 
              className="peer sr-only" 
              onChange={(e) => {
                register("commitment.confirmations").onChange(e);
                SFX.click();
              }}
            />
            <div className="w-5 h-5 border-2 border-[var(--color-text-muted)] rounded peer-checked:bg-[var(--color-accent)] peer-checked:border-[var(--color-accent)] transition-all flex items-center justify-center group-hover:border-[var(--color-neon)]">
              <svg className="w-3 h-3 text-white opacity-0 peer-checked:opacity-100 transition-opacity" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
          </div>
          <span className="text-sm text-[var(--color-text-main)] leading-relaxed">I'm ready for rapid learning: I'll handle new tools, ambiguity, and iterate quickly based on feedback</span>
        </label>
        
        <label className="flex items-start space-x-4 cursor-pointer group p-3 rounded-lg hover:bg-[var(--color-surface)] transition-colors border border-transparent hover:border-[var(--color-border)]">
          <div className="relative flex items-center justify-center mt-0.5">
            <input 
              type="checkbox" 
              value="duration" 
              {...register("commitment.confirmations")} 
              className="peer sr-only" 
              onChange={(e) => {
                register("commitment.confirmations").onChange(e);
                SFX.click();
              }}
            />
            <div className="w-5 h-5 border-2 border-[var(--color-text-muted)] rounded peer-checked:bg-[var(--color-accent)] peer-checked:border-[var(--color-accent)] transition-all flex items-center justify-center group-hover:border-[var(--color-neon)]">
              <svg className="w-3 h-3 text-white opacity-0 peer-checked:opacity-100 transition-opacity" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
          </div>
          <span className="text-sm text-[var(--color-text-main)] leading-relaxed">I'll commit for at least 6 months: I understand this is a long-term commitment</span>
        </label>
        
        {commitErrors?.confirmations && <p className="text-sm text-red-400 pl-1">{commitErrors.confirmations.message}</p>}
      </div>
    </div>
  );
};

const Confetti = () => {
  const colors = ['#7c3aed', '#f59e0b', '#3b82f6', '#ec4899', '#10b981'];
  
  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {[...Array(50)].map((_, i) => {
        const color = colors[Math.floor(Math.random() * colors.length)];
        const left = Math.random() * 100;
        const delay = Math.random() * 0.5;
        const duration = 1.5 + Math.random() * 2;
        
        return (
          <motion.div
            key={i}
            initial={{ 
              y: -50, 
              x: `${left}vw`, 
              opacity: 1, 
              rotate: 0,
              scale: Math.random() * 0.5 + 0.5
            }}
            animate={{ 
              y: '100vh', 
              x: `${left + (Math.random() * 20 - 10)}vw`,
              opacity: 0,
              rotate: Math.random() * 360 * 2
            }}
            transition={{ 
              duration, 
              delay, 
              ease: "easeOut" 
            }}
            className="absolute w-3 h-3 rounded-sm"
            style={{ backgroundColor: color }}
          />
        );
      })}
    </div>
  );
};

export const Step8Success = () => {
  useEffect(() => {
    SFX.success();
  }, []);

  return (
    <div className="text-center space-y-8 py-8 sm:py-12 relative">
      <Confetti />
      
      <motion.div 
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.2 }}
        className="w-24 h-24 bg-[var(--color-accent)]/20 text-[var(--color-neon)] border-2 border-[var(--color-accent)]/50 rounded-full flex items-center justify-center mx-auto text-4xl shadow-[0_0_30px_rgba(124,58,237,0.3)]"
      >
        ✓
      </motion.div>
      
      <div className="space-y-2">
        <h2 className="text-3xl font-alt font-bold text-white tracking-wide">APPLICATION <span className="gradient-text">RECEIVED</span></h2>
        <p className="text-[var(--color-text-muted)] text-lg">Your audition has been recorded.</p>
      </div>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="text-left bg-[var(--color-surface)] border border-[var(--color-border)] p-8 rounded-xl backdrop-blur-md max-w-lg mx-auto relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-[var(--color-accent)] to-transparent"></div>
        
        <p className="font-bold text-white mb-4 tracking-wide text-sm font-mono uppercase">📌 Next Steps Protocol</p>
        <ol className="space-y-4 text-[var(--color-text-main)]">
          <li className="flex gap-3">
            <span className="text-[var(--color-neon)] font-mono">01</span>
            <div>
              <strong className="text-white block">WhatsApp Screening</strong>
              <span className="text-sm text-[var(--color-text-dim)]">15 min technical/domain screening within 24 hours.</span>
            </div>
          </li>
          <li className="flex gap-3">
            <span className="text-[var(--color-neon)] font-mono">02</span>
            <div>
              <strong className="text-white block">Culture Fit Interview</strong>
              <span className="text-sm text-[var(--color-text-dim)]">30 min with founder (if screening passes).</span>
            </div>
          </li>
          <li className="flex gap-3">
            <span className="text-[var(--color-neon)] font-mono">03</span>
            <div>
              <strong className="text-white block">Final Decision</strong>
              <span className="text-sm text-[var(--color-text-dim)]">Within 2 days of interview.</span>
            </div>
          </li>
        </ol>
        
        <div className="mt-8 pt-4 border-t border-[var(--color-border)] text-center">
          <p className="text-sm text-[var(--color-text-dim)]">Check your WhatsApp for the next steps link.</p>
        </div>
      </motion.div>
    </div>
  );
};
