'use client';

import { useUser } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';

const steps = [
  'Gender',
  'Height',
  'Weight',
  'Body Type',
  'Skin Tone',
  'Style Preference',
  'Color Preference',
];

export default function ProfileSetupPage() {
  const { user } = useUser();
  const router = useRouter();

  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    gender: '',
    height: '',
    weight: '',
    bodyType: '',
    skinTone: '',
    stylePreference: '',
    colorPreference: '',
  });

  const totalSteps = steps.length;
  const progress = ((step + 1) / totalSteps) * 100;

  const updateField = (key: string, value: string, autoNext = true) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (autoNext && step < totalSteps - 1) {
      setTimeout(() => setStep(step + 1), 300);
    }
  };

  const handleNext = () => {
    if (step < totalSteps - 1) setStep(step + 1);
  };

  const handlePrev = () => {
    if (step > 0) setStep(step - 1);
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);
      await axios.post('/api/profile/save', {
        clerkId: user?.id,
        ...form,
      });
      router.push('/dashboard');
    } catch (err) {
      alert('Error saving profile');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={container}>
      {/* Progress Bar */}
      <div style={progressWrapper}>
        <div style={{ ...progressBar, width: `${progress}%` }} />
      </div>

      {/* Card */}
      <div style={card}>
        <AnimatePresence mode="wait">
          {step === 0 && (
            <StepWrapper key="gender">
              <h2 style={title}>Select your gender</h2>
              <div style={optionGrid}>
                {['Male', 'Female', 'Other'].map((g) => (
                  <OptionCard
                    key={g}
                    label={g}
                    selected={form.gender === g}
                    onClick={() => updateField('gender', g)}
                  />
                ))}
              </div>
            </StepWrapper>
          )}

          {step === 1 && (
            <StepWrapper key="height">
              <h2 style={title}>What is your height?</h2>
              <input
                type="text"
                placeholder="e.g. 165 cm"
                value={form.height}
                onChange={(e) => setForm({ ...form, height: e.target.value })}
                style={input}
              />
              <div style={navRow}>
                <NavButton onClick={handlePrev} label="Previous" />
                <NavButton onClick={handleNext} label="Next" primary />
              </div>
            </StepWrapper>
          )}

          {step === 2 && (
            <StepWrapper key="weight">
              <h2 style={title}>What is your weight?</h2>
              <input
                type="text"
                placeholder="e.g. 55 kg"
                value={form.weight}
                onChange={(e) => setForm({ ...form, weight: e.target.value })}
                style={input}
              />
              <div style={navRow}>
                <NavButton onClick={handlePrev} label="Previous" />
                <NavButton onClick={handleNext} label="Next" primary />
              </div>
            </StepWrapper>
          )}

          {step === 3 && (
            <StepWrapper key="bodyType">
              <h2 style={title}>Select your body type</h2>
              <div style={optionGrid}>
                {['Slim', 'Athletic', 'Curvy', 'Plus Size'].map((b) => (
                  <OptionCard
                    key={b}
                    label={b}
                    selected={form.bodyType === b}
                    onClick={() => updateField('bodyType', b)}
                  />
                ))}
              </div>
              <NavButton onClick={handlePrev} label="Previous" />
            </StepWrapper>
          )}

          {step === 4 && (
            <StepWrapper key="skinTone">
              <h2 style={title}>Select your skin tone</h2>
              <div style={optionGrid}>
                {['Fair', 'Light', 'Medium', 'Tan', 'Deep'].map((s) => (
                  <OptionCard
                    key={s}
                    label={s}
                    selected={form.skinTone === s}
                    onClick={() => updateField('skinTone', s)}
                  />
                ))}
              </div>
              <NavButton onClick={handlePrev} label="Previous" />
            </StepWrapper>
          )}

          {step === 5 && (
            <StepWrapper key="style">
              <h2 style={title}>Your style preference</h2>
              <div style={optionGrid}>
                {['Casual', 'Formal', 'Streetwear', 'Ethnic', 'Minimal'].map((s) => (
                  <OptionCard
                    key={s}
                    label={s}
                    selected={form.stylePreference === s}
                    onClick={() => updateField('stylePreference', s)}
                  />
                ))}
              </div>
              <NavButton onClick={handlePrev} label="Previous" />
            </StepWrapper>
          )}

          {step === 6 && (
            <StepWrapper key="color">
              <h2 style={title}>Color preference</h2>
              <div style={optionGrid}>
                {['Black', 'White', 'Pastel', 'Bold', 'Neutral'].map((c) => (
                  <OptionCard
                    key={c}
                    label={c}
                    selected={form.colorPreference === c}
                    onClick={() => updateField('colorPreference', c, false)}
                  />
                ))}
              </div>
              <div style={navRow}>
                <NavButton onClick={handlePrev} label="Previous" />
                <NavButton
                  onClick={handleSubmit}
                  label={loading ? 'Saving...' : 'Finish'}
                  primary
                />
              </div>
            </StepWrapper>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ================= STYLES & COMPONENTS ================= */

const container: any = {
  minHeight: '100vh',
  background: '#f8fafc',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '24px',
};

const progressWrapper: any = {
  width: '100%',
  maxWidth: '500px',
  height: '6px',
  background: '#e5e7eb',
  borderRadius: '999px',
  overflow: 'hidden',
  marginBottom: '24px',
};

const progressBar: any = {
  height: '100%',
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  transition: 'width 0.3s ease',
};

const card: any = {
  width: '100%',
  maxWidth: '500px',
  background: 'white',
  borderRadius: '20px',
  padding: '40px 32px',
  boxShadow: '0 20px 60px rgba(0,0,0,0.08)',
};

const title: any = {
  fontSize: '26px',
  fontWeight: '700',
  color: '#0f172a',
  marginBottom: '24px',
  textAlign: 'center',
};

const input: any = {
  width: '100%',
  padding: '14px 16px',
  borderRadius: '10px',
  border: '1px solid #e5e7eb',
  fontSize: '16px',
  marginBottom: '24px',
};

const optionGrid: any = {
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: '16px',
};

const navRow: any = {
  display: 'flex',
  justifyContent: 'space-between',
  marginTop: '24px',
};

function StepWrapper({ children }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
    >
      {children}
    </motion.div>
  );
}

function OptionCard({ label, selected, onClick }: any) {
  return (
    <div
      onClick={onClick}
      style={{
        padding: '18px',
        borderRadius: '12px',
        border: selected ? '2px solid #667eea' : '1px solid #e5e7eb',
        background: selected ? '#eef2ff' : 'white',
        cursor: 'pointer',
        textAlign: 'center',
        fontWeight: '600',
        color: '#0f172a',
        transition: 'all 0.25s ease',
      }}
    >
      {label}
    </div>
  );
}

function NavButton({ label, onClick, primary = false }: any) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: '12px 22px',
        borderRadius: '10px',
        border: primary ? 'none' : '1px solid #e5e7eb',
        background: primary
          ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
          : 'white',
        color: primary ? 'white' : '#0f172a',
        fontWeight: '600',
        cursor: 'pointer',
      }}
    >
      {label}
    </button>
  );
}
