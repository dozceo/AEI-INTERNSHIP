import React from "react";
import { useFormContext } from "react-hook-form";

export const Step4Experience = ({ role }: { role: string }) => {
  const { register, formState: { errors } } = useFormContext();
  const expErrors = errors.experience as any;
  
  if (role === "Technical") {
    return (
      <div className="space-y-10">
        <div className="space-y-1">
          <div className={`field ${expErrors?.github ? 'error' : ''}`}>
            <input {...register("experience.github")} id="github" placeholder=" " />
            <label htmlFor="github">
              GitHub / Portfolio Link <span className="optional">(Optional)</span>
              <span className="ml-2 text-[10px] bg-[var(--color-accent)]/20 text-[var(--color-neon)] px-2 py-0.5 rounded-full border border-[var(--color-accent)]/30">✨ Boosts chances</span>
            </label>
          </div>
          {expErrors?.github && <p className="text-sm text-red-400 pl-1">{expErrors.github.message}</p>}
        </div>
        <div className="space-y-1">
          <div className={`field ${expErrors?.languages ? 'error' : ''}`}>
            <textarea {...register("experience.languages")} id="languages" placeholder=" " rows={3} />
            <label htmlFor="languages">Programming Languages & Proficiency *</label>
          </div>
          {expErrors?.languages && <p className="text-sm text-red-400 pl-1">{expErrors.languages.message}</p>}
        </div>
        <div className="space-y-1">
          <div className={`field ${expErrors?.mlExperience ? 'error' : ''}`}>
            <select {...register("experience.mlExperience")} id="mlExperience" className="appearance-none cursor-pointer">
              <option value="" disabled hidden></option>
              <option value="No, but I'm ready to learn">No, but I'm ready to learn</option>
              <option value="Yes, small academic projects">Yes, small academic projects</option>
              <option value="Yes, production-level systems">Yes, production-level systems</option>
              <option value="Yes, multiple large projects">Yes, multiple large projects</option>
            </select>
            <label htmlFor="mlExperience">ML/Data Experience *</label>
          </div>
          {expErrors?.mlExperience && <p className="text-sm text-red-400 pl-1">{expErrors.mlExperience.message}</p>}
        </div>
        <div className="space-y-1">
          <div className={`field ${expErrors?.dbExperience ? 'error' : ''}`}>
            <select {...register("experience.dbExperience")} id="dbExperience" className="appearance-none cursor-pointer">
              <option value="" disabled hidden></option>
              <option value="No experience">No experience</option>
              <option value="Basic SQL knowledge">Basic SQL knowledge</option>
              <option value="Firebase/NoSQL experience">Firebase/NoSQL experience</option>
              <option value="Multiple database systems">Multiple database systems</option>
              <option value="Advanced database architecture">Advanced database architecture</option>
            </select>
            <label htmlFor="dbExperience">Database Experience *</label>
          </div>
          {expErrors?.dbExperience && <p className="text-sm text-red-400 pl-1">{expErrors.dbExperience.message}</p>}
        </div>
      </div>
    );
  }

  if (role === "Operations") {
    return (
      <div className="space-y-10">
        <div className="space-y-1">
          <div className={`field ${expErrors?.schools ? 'error' : ''}`}>
            <textarea {...register("experience.schools")} id="schools" placeholder=" " rows={3} />
            <label htmlFor="schools">List 5 Schools/Colleges You Can Reach Out To *</label>
          </div>
          {expErrors?.schools && <p className="text-sm text-red-400 pl-1">{expErrors.schools.message}</p>}
        </div>
        <div className="space-y-1">
          <div className={`field ${expErrors?.eventExperience ? 'error' : ''}`}>
            <select {...register("experience.eventExperience")} id="eventExperience" className="appearance-none cursor-pointer">
              <option value="" disabled hidden></option>
              <option value="No, but I'm organized and can learn">No, but I'm organized and can learn</option>
              <option value="Yes, organized small events (10-50 people)">Yes, organized small events (10-50 people)</option>
              <option value="Yes, organized medium events (50-100 people)">Yes, organized medium events (50-100 people)</option>
              <option value="Yes, organized large events (100+ people)">Yes, organized large events (100+ people)</option>
            </select>
            <label htmlFor="eventExperience">Event Organization Experience *</label>
          </div>
          {expErrors?.eventExperience && <p className="text-sm text-red-400 pl-1">{expErrors.eventExperience.message}</p>}
        </div>
        <div className="space-y-1">
          <div className={`field ${expErrors?.logistics ? 'error' : ''}`}>
            <select {...register("experience.logistics")} id="logistics" className="appearance-none cursor-pointer">
              <option value="" disabled hidden></option>
              <option value="I can handle it solo">I can handle it solo</option>
              <option value="I can lead with support">I can lead with support</option>
              <option value="I can support execution">I can support execution</option>
              <option value="I need guidance but will deliver">I need guidance but will deliver</option>
            </select>
            <label htmlFor="logistics">Can You Handle Logistics for 100+ Student Event? *</label>
          </div>
          {expErrors?.logistics && <p className="text-sm text-red-400 pl-1">{expErrors.logistics.message}</p>}
        </div>
        <div className="space-y-1">
          <div className={`field ${expErrors?.communicationStyle ? 'error' : ''}`}>
            <textarea {...register("experience.communicationStyle")} id="communicationStyle" placeholder=" " rows={3} />
            <label htmlFor="communicationStyle">Your Communication Style *</label>
          </div>
          {expErrors?.communicationStyle && <p className="text-sm text-red-400 pl-1">{expErrors.communicationStyle.message}</p>}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      <div className="space-y-1">
        <div className={`field ${expErrors?.tracking ? 'error' : ''}`}>
          <textarea {...register("experience.tracking")} id="tracking" placeholder=" " rows={3} />
          <label htmlFor="tracking">How Would You Track Student Improvement Over 6 Weeks? *</label>
        </div>
        {expErrors?.tracking && <p className="text-sm text-red-400 pl-1">{expErrors.tracking.message}</p>}
      </div>
      <div className="space-y-1">
        <div className={`field ${expErrors?.cetExperience ? 'error' : ''}`}>
          <select {...register("experience.cetExperience")} id="cetExperience" className="appearance-none cursor-pointer">
            <option value="" disabled hidden></option>
            <option value="Yes, as a student/topper (scored above 95 percentile)">Yes, as a student/topper (scored above 95 percentile)</option>
            <option value="Yes, as a tutor/mentor">Yes, as a tutor/mentor</option>
            <option value="No, but I understand the syllabus well">No, but I understand the syllabus well</option>
            <option value="Currently preparing for entrance exam">Currently preparing for entrance exam</option>
            <option value="No direct experience but ready to learn">No direct experience but ready to learn</option>
          </select>
          <label htmlFor="cetExperience">CET / Entrance Exam Experience *</label>
        </div>
        {expErrors?.cetExperience && <p className="text-sm text-red-400 pl-1">{expErrors.cetExperience.message}</p>}
      </div>
      <div className="space-y-1">
        <div className={`field ${expErrors?.teachingExperience ? 'error' : ''}`}>
          <select {...register("experience.teachingExperience")} id="teachingExperience" className="appearance-none cursor-pointer">
            <option value="" disabled hidden></option>
            <option value="No formal experience">No formal experience</option>
            <option value="Yes, informally (peers, friends, juniors)">Yes, informally (peers, friends, juniors)</option>
            <option value="Yes, formal tutoring">Yes, formal tutoring</option>
            <option value="Yes, group classes/workshops">Yes, group classes/workshops</option>
            <option value="Yes, online courses/mentoring">Yes, online courses/mentoring</option>
          </select>
          <label htmlFor="teachingExperience">Teaching / Mentoring Experience *</label>
        </div>
        {expErrors?.teachingExperience && <p className="text-sm text-red-400 pl-1">{expErrors.teachingExperience.message}</p>}
      </div>
      <div className="space-y-1">
        <div className={`field ${expErrors?.measureSuccess ? 'error' : ''}`}>
          <textarea {...register("experience.measureSuccess")} id="measureSuccess" placeholder=" " rows={3} />
          <label htmlFor="measureSuccess">How Do You Measure Success in a Course? *</label>
        </div>
        {expErrors?.measureSuccess && <p className="text-sm text-red-400 pl-1">{expErrors.measureSuccess.message}</p>}
      </div>
    </div>
  );
};
