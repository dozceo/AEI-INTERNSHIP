import React, { useState } from "react";
import { useFormContext } from "react-hook-form";
import { SFX } from "../lib/sound";

export const Step5Behavioral = ({ role }: { role: string }) => {
  const { register, formState: { errors }, watch } = useFormContext();
  const behErrors = errors.behavioral as any;
  
  const questions = {
    Technical: [
      { id: "q1", title: "Complex Problem Solving", desc: "Tell us about a complex problem you solved. What made it hard? What did you do? What was the outcome?" },
      { id: "q2", title: "Learning a New Technology Quickly", desc: "Describe a time when you had to learn a new technology quickly. How did you approach it? What was the result?" },
      { id: "q3", title: "Handling Project Failure", desc: "Tell us about a time when a project didn't go as planned. How did you handle it? What did you learn?" }
    ],
    Operations: [
      { id: "q1", title: "Event Organization & Challenge Handling", desc: "Tell us about an event or project you organized. What unexpected challenges did you face? How did you handle them?" },
      { id: "q2", title: "Persuasion & Getting Buy-in", desc: "Describe a situation where you had to convince someone or get buy-in for an idea. How did you approach it? What was the result?" },
      { id: "q3", title: "Team Coordination", desc: "Tell us about a time you coordinated multiple people/teams. How did you ensure everyone was aligned? What was the outcome?" }
    ],
    Management: [
      { id: "q1", title: "Helping Someone Improve", desc: "Tell us about a time you helped someone improve significantly. What was your approach? How did you know they improved?" },
      { id: "q2", title: "Adapting Your Teaching Style", desc: "Describe a situation where you had to adapt your teaching/communication style for different people. Why did you adapt? What was the result?" },
      { id: "q3", title: "Supporting Struggling Students", desc: "Tell us about a time when a student/mentee was struggling. How did you support them? What happened next?" }
    ]
  };

  const currentQuestions = questions[role as keyof typeof questions] || questions.Technical;

  return (
    <div className="space-y-10">
      <div className="glass-card p-6 border-l-4 border-l-[var(--color-accent)]">
        <p className="font-bold text-white mb-2 font-alt tracking-wide">THE STAR METHOD</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-4 text-sm text-[var(--color-text-muted)]">
          <div><strong className="text-[var(--color-neon)]">S</strong>ituation (Context)</div>
          <div><strong className="text-[var(--color-neon)]">T</strong>ask (Responsibility)</div>
          <div><strong className="text-[var(--color-neon)]">A</strong>ction (What you did)</div>
          <div><strong className="text-[var(--color-neon)]">R</strong>esult (Outcome)</div>
        </div>
      </div>

      {currentQuestions.map((q) => {
        const value = watch(`behavioral.${q.id}`) || "";
        return (
          <div key={q.id} className="space-y-2">
            <div className={`field ${behErrors?.[q.id] ? 'error' : ''}`}>
              <textarea 
                {...register(`behavioral.${q.id}`)} 
                id={q.id} 
                placeholder=" " 
                rows={4}
                onChange={(e) => {
                  register(`behavioral.${q.id}`).onChange(e);
                  SFX.type();
                }}
              />
              <label htmlFor={q.id}>{q.title} *</label>
            </div>
            <div className="flex justify-between items-start px-1">
              <p className="text-xs text-[var(--color-text-dim)] max-w-[80%]">{q.desc}</p>
              <span className={`text-xs font-mono ${value.length < 50 ? 'text-red-400' : 'text-[var(--color-neon)]'}`}>
                {value.length}/500
              </span>
            </div>
            {behErrors?.[q.id] && <p className="text-sm text-red-400 pl-1">{behErrors[q.id]?.message}</p>}
          </div>
        );
      })}
    </div>
  );
};

export const Step6Competencies = ({ role }: { role: string }) => {
  const { register, formState: { errors }, watch } = useFormContext();
  const compErrors = errors.competencies as any;
  
  const competencies = {
    Technical: [
      { id: "c1", title: "Problem Solving", left: "Beginner", right: "Expert" },
      { id: "c2", title: "Coding Ability", left: "Beginner", right: "Expert" },
      { id: "c3", title: "Learning Speed", left: "Slow", right: "Very Fast" },
      { id: "c4", title: "Attention to Detail", left: "Careless", right: "Meticulous" },
      { id: "c5", title: "Communication", left: "Poor", right: "Excellent" }
    ],
    Operations: [
      { id: "c1", title: "Leadership", left: "Beginner", right: "Natural Leader" },
      { id: "c2", title: "Communication", left: "Struggles", right: "Excellent" },
      { id: "c3", title: "Execution / Getting Things Done", left: "Procrastinator", right: "Ships Fast" },
      { id: "c4", title: "Networking / Relationship Building", left: "Shy", right: "Great Connector" },
      { id: "c5", title: "Problem Solving", left: "Struggles", right: "Creative Solutions" }
    ],
    Management: [
      { id: "c1", title: "Teaching / Mentoring", left: "Can't teach", right: "Natural teacher" },
      { id: "c2", title: "Strategic Thinking", left: "Tactical only", right: "Big picture thinker" },
      { id: "c3", title: "Analytics / Data", left: "Not my thing", right: "Love data" },
      { id: "c4", title: "Communication", left: "Struggles", right: "Crystal clear" },
      { id: "c5", title: "Empathy / Understanding Others", left: "Difficulty", right: "Very Empathetic" }
    ]
  };

  const currentCompetencies = competencies[role as keyof typeof competencies] || competencies.Technical;

  return (
    <div className="space-y-10">
      <div className="text-center space-y-2 mb-8">
        <p className="text-[var(--color-text-muted)]">Rate yourself honestly. There's no "right" answer.</p>
        <p className="text-sm text-[var(--color-neon)] font-mono">We value self-awareness over false confidence.</p>
      </div>

      {currentCompetencies.map((c) => {
        const val = watch(`competencies.${c.id}`) || "3";
        const percent = ((parseInt(val) - 1) / 4) * 100;
        
        return (
          <div key={c.id} className="space-y-4">
            <div className="flex justify-between items-end">
              <label className="text-lg font-medium text-white">{c.title} *</label>
              <span className="text-2xl font-alt font-bold text-[var(--color-neon)]">{val}<span className="text-sm text-[var(--color-text-dim)]">/5</span></span>
            </div>
            
            <div className="relative pt-2 pb-6">
              <input 
                type="range" 
                min="1" max="5" step="1"
                {...register(`competencies.${c.id}`)}
                className="skill-slider"
                style={{ background: `linear-gradient(to right, var(--color-accent) ${percent}%, rgba(255,255,255,0.1) ${percent}%)` }}
                onChange={(e) => {
                  register(`competencies.${c.id}`).onChange(e);
                  SFX.type();
                }}
              />
              <div className="flex justify-between text-xs text-[var(--color-text-dim)] mt-2 font-mono uppercase tracking-wider">
                <span>{c.left}</span>
                <span>{c.right}</span>
              </div>
            </div>
            {compErrors?.[c.id] && <p className="text-sm text-red-400">{compErrors[c.id]?.message}</p>}
          </div>
        );
      })}
    </div>
  );
};
