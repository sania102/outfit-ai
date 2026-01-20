'use client';

import { useState } from 'react';
import { useUser } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';
import axios from 'axios';

export default function ProfileSetupWizard() {
  const { user } = useUser();
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    height: '',
    weight: '',
    bodyType: '',
    skinTone: '',
    stylePreference: '',
    colorPreference: '',
  });

  const bodyTypes = ['Slim', 'Athletic', 'Curvy', 'Average', 'Hourglass'];
  const skinTones = ['Fair', 'Medium', 'Olive', 'Dark'];
  const stylePreferences = ['Formal', 'Casual', 'Party', 'Sports', 'Mix'];
  const colorPreferences = ['Neutral', 'Bright', 'Pastel', 'Dark', 'Colorful'];

  const handleInputChange = (value: string) => {
    const stepFields: Record<number, string> = {
      1: 'height',
      2: 'weight',
      3: 'bodyType',
      4: 'skinTone',
      5: 'stylePreference',
      6: 'colorPreference',
    };
    const field = stepFields[currentStep];
    setFormData({ ...formData, [field]: value });
  };

  const handleAutoAdvance = (value: string) => {
    const stepFields: Record<number, string> = {
      1: 'height',
      2: 'weight',
      3: 'bodyType',
      4: 'skinTone',
      5: 'stylePreference',
      6: 'colorPreference',
    };
    const field = stepFields[currentStep];
    
    // For other steps: auto-advance immediately on selection
    setFormData({ ...formData, [field]: value });
    if (currentStep < 6) {
      setTimeout(() => setCurrentStep(currentStep + 1), 300);
    }
  };

  const handleNext = () => {
    if (currentStep < 6) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    setError('');

    try {
      await axios.post('/api/profile/setup', {
        clerkId: user?.id,
        email: user?.primaryEmailAddress?.emailAddress,
        firstName: user?.firstName || '',
        lastName: user?.lastName || '',
        height: formData.height,
        weight: formData.weight,
        bodyType: formData.bodyType,
        skinTone: formData.skinTone,
        stylePreference: formData.stylePreference,
        colorPreference: formData.colorPreference,
      });

      router.push('/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Error saving profile');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const stepTitles = [
    'What is your height?',
    'What is your weight?',
    'What is your body type?',
    'What is your skin tone?',
    'What is your style preference?',
    'What are your color preferences?',
  ];

  const stepDescriptions = [
    'Enter your height ',
    'Enter your weight ',
    'Choose the body type that best describes you',
    'Select your skin tone',
    'What style appeals to you the most?',
    'What color palettes do you prefer?',
  ];

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
    }}>
      <div style={{
        backgroundColor: 'white',
        borderRadius: '16px',
        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
        padding: '48px',
        maxWidth: '500px',
        width: '100%',
      }}>
        {/* Progress Bar */}
        <div style={{ marginBottom: '32px' }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            marginBottom: '16px',
          }}>
            {[1, 2, 3, 4, 5, 6].map((step) => (
              <div
                key={step}
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  backgroundColor: step <= currentStep ? '#667eea' : '#e5e7eb',
                  color: step <= currentStep ? 'white' : '#9ca3af',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 'bold',
                  fontSize: '14px',
                  transition: 'all 0.3s ease',
                }}
              >
                {step <= currentStep ? '✓' : step}
              </div>
            ))}
          </div>
          <div style={{
            height: '4px',
            backgroundColor: '#e5e7eb',
            borderRadius: '2px',
            overflow: 'hidden',
          }}>
            <div style={{
              height: '100%',
              backgroundColor: '#667eea',
              width: `${(currentStep / 6) * 100}%`,
              transition: 'width 0.3s ease',
            }}></div>
          </div>
        </div>

        {/* Step Title */}
        <h2 style={{
          fontSize: '28px',
          fontWeight: 'bold',
          marginBottom: '8px',
          color: '#1f2937',
        }}>
          {stepTitles[currentStep - 1]}
        </h2>
        <p style={{
          fontSize: '14px',
          color: '#6b7280',
          marginBottom: '32px',
        }}>
          {stepDescriptions[currentStep - 1]}
        </p>

        {/* Error Message */}
        {error && (
          <div style={{
            backgroundColor: '#fee2e2',
            color: '#991b1b',
            padding: '12px 16px',
            borderRadius: '8px',
            marginBottom: '24px',
            fontSize: '14px',
          }}>
            {error}
          </div>
        )}

        {/* Step Content */}
        <div style={{ marginBottom: '32px' }}>
          {currentStep === 1 && (
            <input
              type="number"
              placeholder="e.g., 170"
              value={formData.height}
              onChange={(e) => handleInputChange(e.target.value)}
              style={{
                width: '100%',
                padding: '12px 16px',
                border: '2px solid #e5e7eb',
                borderRadius: '8px',
                fontSize: '16px',
                fontFamily: 'inherit',
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = '#667eea';
                e.currentTarget.style.outline = 'none';
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = '#e5e7eb';
              }}
            />
          )}

          {currentStep === 2 && (
            <input
              type="number"
              placeholder="e.g., 70"
              value={formData.weight}
              onChange={(e) => handleInputChange(e.target.value)}
              style={{
                width: '100%',
                padding: '12px 16px',
                border: '2px solid #e5e7eb',
                borderRadius: '8px',
                fontSize: '16px',
                fontFamily: 'inherit',
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = '#667eea';
                e.currentTarget.style.outline = 'none';
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = '#e5e7eb';
              }}
            />
          )}

          {currentStep === 3 && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              {bodyTypes.map((type) => (
                <button
                  key={type}
                  onClick={() => handleAutoAdvance(type)}
                  style={{
                    padding: '12px 16px',
                    border: formData.bodyType === type ? '2px solid #667eea' : '2px solid #e5e7eb',
                    borderRadius: '8px',
                    backgroundColor: formData.bodyType === type ? '#f3f4f6' : 'white',
                    cursor: 'pointer',
                    fontWeight: formData.bodyType === type ? '600' : '500',
                    color: formData.bodyType === type ? '#667eea' : '#6b7280',
                    transition: 'all 0.2s ease',
                  }}
                >
                  {type}
                </button>
              ))}
            </div>
          )}

          {currentStep === 4 && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              {skinTones.map((tone) => (
                <button
                  key={tone}
                  onClick={() => handleAutoAdvance(tone)}
                  style={{
                    padding: '12px 16px',
                    border: formData.skinTone === tone ? '2px solid #667eea' : '2px solid #e5e7eb',
                    borderRadius: '8px',
                    backgroundColor: formData.skinTone === tone ? '#f3f4f6' : 'white',
                    cursor: 'pointer',
                    fontWeight: formData.skinTone === tone ? '600' : '500',
                    color: formData.skinTone === tone ? '#667eea' : '#6b7280',
                    transition: 'all 0.2s ease',
                  }}
                >
                  {tone}
                </button>
              ))}
            </div>
          )}

          {currentStep === 5 && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              {stylePreferences.map((style) => (
                <button
                  key={style}
                  onClick={() => handleAutoAdvance(style)}
                  style={{
                    padding: '12px 16px',
                    border: formData.stylePreference === style ? '2px solid #667eea' : '2px solid #e5e7eb',
                    borderRadius: '8px',
                    backgroundColor: formData.stylePreference === style ? '#f3f4f6' : 'white',
                    cursor: 'pointer',
                    fontWeight: formData.stylePreference === style ? '600' : '500',
                    color: formData.stylePreference === style ? '#667eea' : '#6b7280',
                    transition: 'all 0.2s ease',
                  }}
                >
                  {style}
                </button>
              ))}
            </div>
          )}

          {currentStep === 6 && (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              {colorPreferences.map((color) => (
                <button
                  key={color}
                  onClick={() => handleAutoAdvance(color)}
                  style={{
                    padding: '12px 16px',
                    border: formData.colorPreference === color ? '2px solid #667eea' : '2px solid #e5e7eb',
                    borderRadius: '8px',
                    backgroundColor: formData.colorPreference === color ? '#f3f4f6' : 'white',
                    cursor: 'pointer',
                    fontWeight: formData.colorPreference === color ? '600' : '500',
                    color: formData.colorPreference === color ? '#667eea' : '#6b7280',
                    transition: 'all 0.2s ease',
                  }}
                >
                  {color}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Buttons */}
        <div style={{ display: 'flex', gap: '12px' }}>
          {currentStep > 1 && (
            <button
              onClick={handlePrevious}
              style={{
                flex: 1,
                padding: '12px 24px',
                border: '2px solid #e5e7eb',
                backgroundColor: 'white',
                color: '#6b7280',
                borderRadius: '8px',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#f3f4f6';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'white';
              }}
            >
              Previous
            </button>
          )}

          {/* Show Next button for Height (step 1) and Weight (step 2) */}
          {(currentStep === 1 || currentStep === 2) && (
            <button
              onClick={handleNext}
              disabled={
                (currentStep === 1 && formData.height.length < 2) ||
                (currentStep === 2 && formData.weight.length < 2)
              }
              style={{
                flex: 1,
                padding: '12px 24px',
                backgroundColor:
                  (currentStep === 1 && formData.height.length >= 2) ||
                  (currentStep === 2 && formData.weight.length >= 2)
                    ? '#667eea'
                    : '#d1d5db',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                fontWeight: '600',
                cursor:
                  (currentStep === 1 && formData.height.length >= 2) ||
                  (currentStep === 2 && formData.weight.length >= 2)
                    ? 'pointer'
                    : 'not-allowed',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => {
                if (
                  (currentStep === 1 && formData.height.length >= 2) ||
                  (currentStep === 2 && formData.weight.length >= 2)
                ) {
                  e.currentTarget.style.backgroundColor = '#5568d3';
                }
              }}
              onMouseLeave={(e) => {
                if (
                  (currentStep === 1 && formData.height.length >= 2) ||
                  (currentStep === 2 && formData.weight.length >= 2)
                ) {
                  e.currentTarget.style.backgroundColor = '#667eea';
                }
              }}
            >
              Next
            </button>
          )}

          {currentStep === 6 && (
            <button
              onClick={handleSubmit}
              disabled={loading}
              style={{
                flex: 1,
                padding: '12px 24px',
                backgroundColor: !loading ? '#667eea' : '#d1d5db',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                fontWeight: '600',
                cursor: !loading ? 'pointer' : 'not-allowed',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => {
                if (!loading) {
                  e.currentTarget.style.backgroundColor = '#5568d3';
                }
              }}
              onMouseLeave={(e) => {
                if (!loading) {
                  e.currentTarget.style.backgroundColor = '#667eea';
                }
              }}
            >
              {loading ? 'Completing...' : 'Complete Profile'}
            </button>
          )}
        </div>

        <p style={{
          textAlign: 'center',
          color: '#9ca3af',
          fontSize: '14px',
          marginTop: '16px',
        }}>
          Step {currentStep} of 6
        </p>
      </div>
    </div>
  );
}
