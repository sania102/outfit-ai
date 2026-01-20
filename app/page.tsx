'use client';

import { useUser } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import axios from 'axios';

export default function Home() {
  const { user, isLoaded } = useUser();
  const router = useRouter();
  const [checkingProfile, setCheckingProfile] = useState(true);

  useEffect(() => {
    const checkProfile = async () => {
      if (!isLoaded) return;

      if (!user) {
        setCheckingProfile(false);
        return;
      }

      try {
        // Try to get profile
        const res = await axios.get('/api/profile/get', {
          params: { clerkId: user.id },
        });

        const complete = res.data.profileSetupComplete;

        if (complete) {
          router.push('/dashboard');
        } else {
          router.push('/profile/setup');
        }
      } catch (e: any) {
        // If user doesn't exist, create them
        if (e.response?.status === 404) {
          try {
            await axios.post('/api/profile/setup', {
              clerkId: user.id,
              email: user.primaryEmailAddress?.emailAddress,
              firstName: user.firstName || '',
              lastName: user.lastName || '',
              height: '',
              weight: '',
              bodyType: '',
              skinTone: '',
              stylePreference: '',
              colorPreference: '',
            });
            router.push('/profile/setup');
          } catch (createErr) {
            console.error('Error creating user:', createErr);
            router.push('/profile/setup');
          }
        } else {
          router.push('/profile/setup');
        }
      } finally {
        setCheckingProfile(false);
      }
    };

    checkProfile();
  }, [isLoaded, user, router]);

  if (checkingProfile && isLoaded && user) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        <div className="spinner"></div>
        <p style={{ marginLeft: '20px', color: '#6b7280' }}>Loading your profile...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(to bottom right, #4f46e5, #ec4899)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px',
      }}>
        <div style={{
          textAlign: 'center',
          color: 'white',
          maxWidth: '600px',
        }}>
          <h1 style={{
            fontSize: '48px',
            fontWeight: 'bold',
            marginBottom: '16px',
          }}>
            Outfit AI
          </h1>
          <p style={{
            fontSize: '24px',
            marginBottom: '32px',
            opacity: 0.9,
          }}>
            Get Personalized Outfit Recommendations with AI
          </p>
          <p style={{
            fontSize: '18px',
            marginBottom: '48px',
            opacity: 0.8,
          }}>
            Upload your wardrobe, tell us your style preferences, and let AI create the perfect outfits for any occasion.
          </p>

          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="/sign-up" style={{
              display: 'inline-block',
              padding: '16px 32px',
              backgroundColor: 'white',
              color: 'white',
              fontWeight: '600',
              borderRadius: '8px',
              textDecoration: 'none',
              cursor: 'pointer',
            }}>
              Get Started
            </a>
            <a href="/sign-in" style={{
              display: 'inline-block',
              padding: '16px 32px',
              border: '2px solid white',
              color: 'white',
              fontWeight: '600',
              borderRadius: '8px',
              textDecoration: 'none',
              cursor: 'pointer',
              backgroundColor: 'transparent',
            }}>
              Sign In
            </a>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
