import React, { useState, useEffect } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, AnimatePresence } from "motion/react";
import { doc, getDoc, setDoc, serverTimestamp, collection, getDocs } from "firebase/firestore";
import { onAuthStateChanged } from "firebase/auth";
import { auth, db, signInWithGoogle, logout } from "./firebase";
import { handleFirestoreError, OperationType } from "./lib/firestore-errors";
import { ErrorBoundary } from "./components/ErrorBoundary";
import { Starfield } from "./components/Starfield";
import { CursorGlow } from "./components/CursorGlow";
import { SFX } from "./lib/sound";
import { 
  basicInfoSchema, roleSelectionSchema, technicalExperienceSchema, 
  operationsExperienceSchema, managementExperienceSchema, 
  behavioralSchema, competenciesSchema, commitmentSchema, ApplicationData, fullApplicationSchema
} from "./lib/schemas";

import { Step1Welcome, Step2BasicInfo, Step3Role } from "./components/FormSteps1";
import { Step4Experience } from "./components/FormSteps2";
import { Step5Behavioral, Step6Competencies } from "./components/FormSteps3";
import { Step7Commitment, Step8Success } from "./components/FormSteps4";

const STEPS = [
  { id: "welcome", title: "Welcome" },
  { id: "basic", title: "Act I — Who Are You?" },
  { id: "role", title: "Act II — Choose Your Battleground" },
  { id: "experience", title: "Act III — Rate Your Superpower" },
  { id: "behavioral", title: "Act IV — Convince Us in 3 Questions" },
  { id: "competencies", title: "Act IV — Core Competencies" },
  { id: "commitment", title: "Act V — Almost There" },
  { id: "success", title: "Success" }
];

function ApplicationForm() {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [user, setUser] = useState(auth.currentUser);
  const [loadingAuth, setLoadingAuth] = useState(true);
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showAIWarning, setShowAIWarning] = useState(false);
  const [hasSeenAIWarning, setHasSeenAIWarning] = useState(false);

  const methods = useForm<any>({
    resolver: zodResolver(fullApplicationSchema),
    mode: "onChange",
    defaultValues: {
      basic: {
        fullName: "", email: "", whatsapp: "", linkedin: "", college: "", department: "", year: ""
      },
      role: { role: undefined },
      experience: {},
      behavioral: {},
      competencies: {},
      commitment: {
        whyJoin: "", biggestStrength: "", needsImprovement: "", hours: "", confirmations: []
      }
    }
  });

  const { handleSubmit, trigger, watch, reset } = methods;
  const selectedRole = watch("role.role");

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        try {
          const docRef = doc(db, "applications", currentUser.uid);
          const docSnap = await getDoc(docRef);
          if (docSnap.exists()) {
            setHasSubmitted(true);
            setCurrentStepIndex(STEPS.length - 1);
          } else {
            reset((prev: any) => ({
              ...prev,
              basic: {
                ...(prev?.basic || {}),
                email: currentUser.email || "",
                fullName: currentUser.displayName || ""
              }
            }));
          }
        } catch (error) {
          handleFirestoreError(error, OperationType.GET, "applications");
        }
      }
      setLoadingAuth(false);
    });
    return () => unsubscribe();
  }, [reset]);

  const handleNext = async () => {
    const stepId = STEPS[currentStepIndex].id;
    let isValid = true;

    if (stepId !== "welcome" && stepId !== "success") {
      const fieldsToValidate = stepId === "role" ? "role" : stepId;
      isValid = await trigger(fieldsToValidate as any);

      if (stepId === "experience") {
        const expData = methods.getValues("experience");
        const role = methods.getValues("role.role");
        let expSchema;
        if (role === "Technical") expSchema = technicalExperienceSchema;
        else if (role === "Operations") expSchema = operationsExperienceSchema;
        else if (role === "Management") expSchema = managementExperienceSchema;
        
        if (expSchema) {
          const result = expSchema.safeParse(expData);
          if (!result.success) {
            isValid = false;
            result.error.issues.forEach(issue => {
              methods.setError(`experience.${issue.path.join(".")}` as any, {
                type: "manual",
                message: issue.message
              });
            });
            SFX.error();
          } else {
            methods.clearErrors("experience");
          }
        }
      } else if (!isValid) {
        SFX.error();
      }
    }

    if (isValid) {
      if (currentStepIndex === 1 && !hasSeenAIWarning) {
        SFX.error(); // Use error sound to grab attention
        setShowAIWarning(true);
        return;
      }

      SFX.next();
      setCurrentStepIndex((prev) => Math.min(prev + 1, STEPS.length - 1));
    }
  };

  const handlePrev = () => {
    SFX.back();
    setCurrentStepIndex((prev) => Math.max(prev - 1, 0));
  };

  const onSubmit = async (data: any) => {
    if (!user) return;
    setIsSubmitting(true);
    try {
      const applicationData = {
        userId: user.uid,
        status: "submitted",
        createdAt: serverTimestamp(),
        fullName: data.basic.fullName,
        email: data.basic.email,
        whatsapp: data.basic.whatsapp,
        linkedin: data.basic.linkedin || null,
        college: data.basic.college,
        department: data.basic.department,
        year: data.basic.year,
        role: data.role.role,
        experience: data.experience,
        behavioral: data.behavioral,
        competencies: data.competencies,
        commitment: data.commitment
      };

      await setDoc(doc(db, "applications", user.uid), applicationData);
      setHasSubmitted(true);
      SFX.success();
      setCurrentStepIndex(STEPS.length - 1);
    } catch (error) {
      console.error("Submission error:", error);
      SFX.error();
      handleFirestoreError(error, OperationType.CREATE, "applications");
    } finally {
      setIsSubmitting(false);
    }
  };

  const [csvData, setCsvData] = useState<string | null>(null);

  const exportToCSV = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "applications"));
      const apps: any[] = [];
      querySnapshot.forEach((doc) => {
        apps.push({ id: doc.id, ...doc.data() });
      });

      if (apps.length === 0) {
        alert("No applications found.");
        return;
      }

      const headers = [
        "ID", "Full Name", "Email", "WhatsApp", "Role", "College", "Department", "Year", "Status", "Created At",
        "Experience (JSON)", "Behavioral (JSON)", "Competencies (JSON)", "Commitment (JSON)"
      ];
      const csvRows = [headers.join(",")];

      apps.forEach(app => {
        const row = [
          app.id,
          `"${app.fullName || ''}"`,
          `"${app.email || ''}"`,
          `"${app.whatsapp || ''}"`,
          `"${app.role || ''}"`,
          `"${app.college || ''}"`,
          `"${app.department || ''}"`,
          `"${app.year || ''}"`,
          app.status || '',
          app.createdAt?.toDate ? app.createdAt.toDate().toISOString() : '',
          `"${JSON.stringify(app.experience || {}).replace(/"/g, '""')}"`,
          `"${JSON.stringify(app.behavioral || {}).replace(/"/g, '""')}"`,
          `"${JSON.stringify(app.competencies || {}).replace(/"/g, '""')}"`,
          `"${JSON.stringify(app.commitment || {}).replace(/"/g, '""')}"`
        ];
        csvRows.push(row.join(","));
      });

      const csvContent = csvRows.join("\n");
      setCsvData(csvContent);

      try {
        const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.setAttribute("href", url);
        link.setAttribute("download", "edtech_applications.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      } catch (e) {
        console.error("Download failed, showing modal instead", e);
      }
    } catch (error) {
      console.error("Error exporting CSV:", error);
      alert("Error exporting data. Check console or permissions.");
    }
  };

  if (loadingAuth) {
    return <div className="min-h-screen flex items-center justify-center"><div className="animate-pulse text-[var(--color-neon)] font-medium">Loading...</div></div>;
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
        <Starfield />
        <CursorGlow />
        <div className="hero-bg-grid"></div>
        <div className="glass-card w-full max-w-md text-center p-8 relative z-10">
          <h1 className="text-3xl font-alt font-bold mb-2">Internship <span className="gradient-text">Application</span></h1>
          <p className="text-[var(--color-text-muted)] mb-8">Internship Selection Portal</p>
          <button onClick={() => { SFX.click(); signInWithGoogle(); }} className="cta-btn w-full justify-center">
            <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
              <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
            Sign in with Google
            <div className="btn-shine"></div>
          </button>
        </div>
      </div>
    );
  }

  const currentStep = STEPS[currentStepIndex];
  const isFirstStep = currentStepIndex === 0;
  const isLastStep = currentStepIndex === STEPS.length - 1;
  const isSubmitStep = currentStepIndex === STEPS.length - 2;

  // Calculate progress for the 6 main steps (indices 1 to 6)
  const progress = Math.max(0, Math.min(100, ((currentStepIndex - 1) / (STEPS.length - 3)) * 100));

  return (
    <div className="min-h-screen py-6 sm:py-12 px-4 sm:px-6 lg:px-8 relative pb-28 sm:pb-12">
      <Starfield />
      <CursorGlow />
      <div className="hero-bg-grid"></div>

      {csvData && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
          <div className="glass-card p-6 w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-white">Exported Data (CSV)</h2>
              <button className="nav-btn secondary" onClick={() => { SFX.click(); setCsvData(null); }}>Close</button>
            </div>
            <p className="text-sm text-[var(--color-text-muted)] mb-4">
              If the download didn't start automatically, you can copy the CSV data below:
            </p>
            <textarea 
              className="flex-1 w-full bg-black/50 border border-[var(--color-border)] rounded p-4 text-sm text-[var(--color-text-main)] font-mono whitespace-pre overflow-auto"
              readOnly
              value={csvData}
            />
            <div className="mt-4 flex justify-end">
              <button className="cta-btn" onClick={() => {
                SFX.click();
                navigator.clipboard.writeText(csvData);
                alert("Copied to clipboard!");
              }}>
                Copy to Clipboard
                <div className="btn-shine"></div>
              </button>
            </div>
          </div>
        </div>
      )}

      <AnimatePresence>
        {showAIWarning && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="glass-card max-w-md w-full p-8 text-center relative overflow-hidden shadow-2xl"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-500 to-orange-500"></div>
              <div className="w-16 h-16 mx-auto bg-red-500/10 rounded-full flex items-center justify-center mb-6 border border-red-500/20">
                <span className="text-3xl">🤖</span>
              </div>
              <h3 className="text-2xl font-alt font-bold text-white mb-4">Strict AI Policy</h3>
              <p className="text-[var(--color-text-main)] mb-6 leading-relaxed">
                Before we proceed, please note: We run <strong className="text-red-400">strict, top-level AI plagiarism checks</strong> on all applications. 
              </p>
              <p className="text-[var(--color-text-muted)] text-sm mb-8">
                If your answers are flagged as AI-generated (ChatGPT, Claude, etc.), your chances of selection will drop drastically. We want to hear <em className="text-white not-italic font-medium">your</em> authentic voice and thought process.
              </p>
              <button 
                type="button"
                onClick={() => {
                  SFX.click();
                  setHasSeenAIWarning(true);
                  setShowAIWarning(false);
                  SFX.next();
                  setCurrentStepIndex(2);
                }} 
                className="cta-btn w-full justify-center"
                style={{ background: 'linear-gradient(180deg, #ef4444, #b91c1c)', borderColor: 'rgba(255,255,255,0.2)', boxShadow: '0 4px 15px rgba(239,68,68,0.3)' }}
              >
                I Understand, No AI
                <div className="btn-shine"></div>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-3xl mx-auto relative z-10">
        
        <div id="topnav" className="flex justify-between items-center mb-8 rounded-full">
          <div className="nav-logo">
            <span className="logo-mark">⚡</span>
            <span className="logo-text">Internship <em>Portal</em></span>
          </div>
          <div className="flex items-center gap-4">
            {user.email === "mrharisankar78@gmail.com" && (
              <button onClick={() => { SFX.click(); exportToCSV(); }} className="nav-btn secondary text-xs py-1 px-3">Export CSV</button>
            )}
            <div className="nav-status hidden sm:flex">
              <div className="status-dot"></div>
              <span>{user.email}</span>
            </div>
            <button onClick={() => { SFX.click(); logout(); }} className="nav-btn secondary text-xs py-1 px-3">Sign Out</button>
          </div>
        </div>

        {!isLastStep && !isFirstStep && (
          <div className="progress-bar-wrap mt-12">
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${progress}%` }}></div>
            </div>
            <div className="progress-steps">
              {STEPS.slice(1, -1).map((step, idx) => {
                const stepNum = idx + 1;
                const isActive = currentStepIndex === stepNum;
                const isDone = currentStepIndex > stepNum;
                return (
                  <div key={step.id} className={`pstep ${isActive ? 'active' : ''} ${isDone ? 'done' : ''}`}>
                    <div className="pstep-dot"></div>
                    <span className="pstep-label hidden sm:block">Act {stepNum}</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div className={`glass-card ${isFirstStep ? 'mt-12 sm:mt-24' : 'mt-6 sm:mt-8'}`}>
          {currentStep.id !== "welcome" && (
            <div className="p-5 sm:p-8 border-b border-[var(--color-border)]">
              <span className="step-num">Step {currentStepIndex} of {STEPS.length - 2}</span>
              <h2 className="text-xl sm:text-2xl font-bold text-white">{currentStep.title}</h2>
            </div>
          )}
          
          <div className="p-5 sm:p-8 pb-24 sm:pb-8">
            <FormProvider {...methods}>
              <form onSubmit={handleSubmit(onSubmit)}>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentStep.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                  >
                    {currentStep.id === "welcome" && <Step1Welcome onNext={handleNext} />}
                    {currentStep.id === "basic" && <Step2BasicInfo />}
                    {currentStep.id === "role" && <Step3Role />}
                    {currentStep.id === "experience" && <Step4Experience role={selectedRole || 'Technical'} />}
                    {currentStep.id === "behavioral" && <Step5Behavioral role={selectedRole || 'Technical'} />}
                    {currentStep.id === "competencies" && <Step6Competencies role={selectedRole || 'Technical'} />}
                    {currentStep.id === "commitment" && <Step7Commitment />}
                    {currentStep.id === "success" && <Step8Success />}
                  </motion.div>
                </AnimatePresence>

                {!isFirstStep && !isLastStep && (
                  <div className="form-nav">
                    <button type="button" className="nav-btn secondary flex-1 sm:flex-none justify-center" onClick={handlePrev}>
                      Back
                    </button>
                    
                    {isSubmitStep ? (
                      <button type="submit" disabled={isSubmitting} className="submit-btn cta-btn flex-[2] sm:flex-none justify-center">
                        {isSubmitting ? "Launching..." : "🚀 Launch"}
                        <div className="btn-shine"></div>
                      </button>
                    ) : (
                      <button type="button" onClick={handleNext} className="cta-btn flex-[2] sm:flex-none justify-center">
                        Continue
                        <div className="btn-shine"></div>
                      </button>
                    )}
                  </div>
                )}
              </form>
            </FormProvider>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <ApplicationForm />
    </ErrorBoundary>
  );
}
