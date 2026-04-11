import React from "react";
import { useFormContext } from "react-hook-form";
import { SFX } from "../lib/sound";

export const Step1Welcome = ({ onNext }: { onNext: () => void }) => (
  <div className="space-y-8 text-center py-4">
    <div className="inline-flex items-center justify-center px-4 py-1.5 rounded-full border border-[var(--color-accent)]/30 bg-[var(--color-accent)]/10 text-[var(--color-neon)] text-xs font-mono tracking-widest uppercase mb-4">
      <span className="w-2 h-2 rounded-full bg-[var(--color-neon)] mr-2 animate-pulse"></span>
      2026 Internship Cohort
    </div>
    
    <h1 className="text-3xl sm:text-4xl md:text-5xl font-alt font-bold leading-tight text-white mb-6">
      Build the <span className="gradient-text">Future</span><br />
      of <span className="gradient-text">Learning Intelligence</span>
    </h1>
    
    <div className="space-y-4 text-[var(--color-text-muted)] max-w-xl mx-auto text-lg leading-relaxed">
      <p>We are looking for the ambitious few who want to architect what's next in education.</p>
      <p className="text-sm">We are selecting an elite group of exceptional students to:</p>
      <ul className="list-none space-y-2 text-sm text-[var(--color-text-main)] font-mono">
        <li><span className="text-[var(--color-neon)] mr-2">▹</span>Organize 100+ school events</li>
        <li><span className="text-[var(--color-neon)] mr-2">▹</span>Train 1000+ students</li>
        <li><span className="text-[var(--color-neon)] mr-2">▹</span>Validate our evaluation system</li>
        <li><span className="text-[var(--color-neon)] mr-2">▹</span>Build a product that changes education forever</li>
      </ul>
    </div>
    
    <div className="pt-8">
      <button type="button" onClick={() => { SFX.click(); onNext(); }} className="cta-btn w-full sm:w-auto mx-auto justify-center">
        Start Your Application
        <span className="ml-2">→</span>
        <div className="btn-shine"></div>
      </button>
      <p className="text-xs text-[var(--color-text-dim)] mt-4 font-mono uppercase tracking-widest">~10 min · Honest answers only</p>
    </div>
  </div>
);

export const Step2BasicInfo = () => {
  const { register, formState: { errors } } = useFormContext();
  const basicErrors = errors.basic as any;
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="space-y-1">
          <div className={`field ${basicErrors?.fullName ? 'error' : ''}`}>
            <input {...register("basic.fullName")} id="fullName" placeholder=" " />
            <label htmlFor="fullName">Full Name *</label>
          </div>
          {basicErrors?.fullName && <p className="text-sm text-red-400 pl-1">{basicErrors.fullName.message}</p>}
        </div>
        <div className="space-y-1">
          <div className={`field ${basicErrors?.email ? 'error' : ''}`}>
            <input {...register("basic.email")} type="email" id="email" placeholder=" " />
            <label htmlFor="email">Email Address *</label>
          </div>
          {basicErrors?.email && <p className="text-sm text-red-400 pl-1">{basicErrors.email.message}</p>}
        </div>
        <div className="space-y-1">
          <div className={`field ${basicErrors?.whatsapp ? 'error' : ''}`}>
            <input {...register("basic.whatsapp")} id="whatsapp" placeholder=" " />
            <label htmlFor="whatsapp">WhatsApp Number *</label>
          </div>
          {basicErrors?.whatsapp && <p className="text-sm text-red-400 pl-1">{basicErrors.whatsapp.message}</p>}
        </div>
        <div className="space-y-1">
          <div className={`field ${basicErrors?.linkedin ? 'error' : ''}`}>
            <input {...register("basic.linkedin")} id="linkedin" placeholder=" " />
            <label htmlFor="linkedin">
              LinkedIn Profile <span className="optional">(Optional)</span>
              <span className="ml-2 text-[10px] bg-[var(--color-accent)]/20 text-[var(--color-neon)] px-2 py-0.5 rounded-full border border-[var(--color-accent)]/30">✨ Boosts chances</span>
            </label>
          </div>
          {basicErrors?.linkedin && <p className="text-sm text-red-400 pl-1">{basicErrors.linkedin.message}</p>}
        </div>
        <div className="space-y-1 md:col-span-2">
          <div className={`field ${basicErrors?.college ? 'error' : ''}`}>
            <input {...register("basic.college")} id="college" placeholder=" " />
            <label htmlFor="college">College/University *</label>
          </div>
          {basicErrors?.college && <p className="text-sm text-red-400 pl-1">{basicErrors.college.message}</p>}
        </div>
        <div className="space-y-1 md:col-span-2">
          <div className={`field ${basicErrors?.department ? 'error' : ''}`}>
            <select {...register("basic.department")} id="department" className="appearance-none cursor-pointer">
              <option value="" disabled hidden></option>
              <option value="Architecture (B.Arch)">Architecture (B.Arch)</option>
              <option value="Applied Electronics & Instrumentation (AEI)">Applied Electronics & Instrumentation (AEI)</option>
              <option value="Civil Engineering (CE)">Civil Engineering (CE)</option>
              <option value="Computer Science & Engineering (CSE)">Computer Science & Engineering (CSE)</option>
              <option value="Electrical & Electronics Engineering (EEE)">Electrical & Electronics Engineering (EEE)</option>
              <option value="Electronics & Communication Engineering (ECE)">Electronics & Communication Engineering (ECE)</option>
              <option value="Industrial Engineering (IE)">Industrial Engineering (IE)</option>
              <option value="Mechanical Engineering (ME)">Mechanical Engineering (ME)</option>
              <option value="Master of Computer Applications (MCA)">Master of Computer Applications (MCA)</option>
              <option value="Business Administration (MBA)">Business Administration (MBA)</option>
              <option value="Other Engineering">Other Engineering</option>
              <option value="Non-Engineering/Commerce/Humanities">Non-Engineering/Commerce/Humanities</option>
              <option value="Other">Other</option>
            </select>
            <label htmlFor="department">Department *</label>
          </div>
          {basicErrors?.department && <p className="text-sm text-red-400 pl-1">{basicErrors.department.message}</p>}
        </div>
        <div className="space-y-1 md:col-span-2">
          <div className={`field ${basicErrors?.year ? 'error' : ''}`}>
            <select {...register("basic.year")} id="year" className="appearance-none cursor-pointer">
              <option value="" disabled hidden></option>
              <option value="1st Year">1st Year</option>
              <option value="2nd Year">2nd Year</option>
              <option value="3rd Year">3rd Year</option>
              <option value="4th Year">4th Year</option>
              <option value="Post-Graduation">Post-Graduation</option>
              <option value="Other">Other</option>
            </select>
            <label htmlFor="year">Current Year/Semester *</label>
          </div>
          {basicErrors?.year && <p className="text-sm text-red-400 pl-1">{basicErrors.year.message}</p>}
        </div>
      </div>
    </div>
  );
};

export const Step3Role = () => {
  const { register, formState: { errors }, watch, setValue } = useFormContext();
  const roleErrors = errors.role as any;
  const selectedRole = watch("role.role");

  const handleSelectRole = (role: string) => {
    setValue("role.role", role, { shouldValidate: true });
    SFX.select();
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div 
          className={`pick-card ${selectedRole === 'Technical' ? 'selected' : ''}`}
          onClick={() => handleSelectRole('Technical')}
        >
          <div className="pick-check">✓</div>
          <div className="pick-icon">🚀</div>
          <div className="pick-label">Technical</div>
          <p className="text-xs text-[var(--color-text-dim)] font-mono mt-1">EdTech & Product</p>
        </div>
        
        <div 
          className={`pick-card ${selectedRole === 'Operations' ? 'selected' : ''}`}
          onClick={() => handleSelectRole('Operations')}
        >
          <div className="pick-check">✓</div>
          <div className="pick-icon">🎯</div>
          <div className="pick-label">Operations</div>
          <p className="text-xs text-[var(--color-text-dim)] font-mono mt-1">School Outreach</p>
        </div>
        
        <div 
          className={`pick-card ${selectedRole === 'Management' ? 'selected' : ''}`}
          onClick={() => handleSelectRole('Management')}
        >
          <div className="pick-check">✓</div>
          <div className="pick-icon">📊</div>
          <div className="pick-label">Management</div>
          <p className="text-xs text-[var(--color-text-dim)] font-mono mt-1">CET Strategy</p>
        </div>
      </div>
      
      {/* Hidden input to register the value */}
      <input type="hidden" {...register("role.role")} />
      
      {roleErrors?.role && <p className="text-sm text-red-400 text-center">{roleErrors.role.message}</p>}
    </div>
  );
};
