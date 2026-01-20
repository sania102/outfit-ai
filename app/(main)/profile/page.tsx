'use client';

import { useUser, SignOutButton } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import axios from 'axios';

export default function ProfilePage() {
  const { user } = useUser();
  const router = useRouter();
  const [profileData, setProfileData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axios.get('/api/profile/get', {
          params: { clerkId: user?.id },
        });
        setProfileData(res.data);
      } catch (err) {
        console.error('Error fetching profile:', err);
      } finally {
        setLoading(false);
      }
    };

    if (user?.id) {
      fetchProfile();
    }
  }, [user?.id]);

  if (loading) {
    return (
      <div>
       
        <div style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <div className="spinner"></div>
        </div>
      </div>
    );
  }

  return (
    <div>
      
      <div style={{
        minHeight: '100vh',
        backgroundColor: '#f9fafb',
        padding: '40px 24px',
      }}>
        <div style={{
          maxWidth: '800px',
          margin: '0 auto',
        }}>
          {/* Header Card */}
          <div style={{
            backgroundColor: 'white',
            borderRadius: '16px',
            padding: '32px',
            marginBottom: '24px',
            boxShadow: '0 4px 6px rgba(0, 0, 0, 0.07)',
          }}>
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'start',
              marginBottom: '24px',
            }}>
              <div style={{
                display: 'flex',
                gap: '20px',
                alignItems: 'start',
              }}>
                {/* Avatar */}
                {user?.imageUrl ? (
                  <img
                    src={user.imageUrl}
                    alt={user.firstName}
                    style={{
                      width: '80px',
                      height: '80px',
                      borderRadius: '50%',
                      objectFit: 'cover',
                    }}
                  />
                ) : (
                  <div style={{
                    width: '80px',
                    height: '80px',
                    borderRadius: '50%',
                    backgroundColor: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    color: 'white',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 'bold',
                    fontSize: '32px',
                  }}>
                    {user?.firstName?.[0]?.toUpperCase()}
                  </div>
                )}

                {/* User Info */}
                <div>
                  <h1 style={{
                    fontSize: '28px',
                    fontWeight: 'bold',
                    marginBottom: '8px',
                    color: '#1f2937',
                  }}>
                    {user?.firstName} {user?.lastName}
                  </h1>
                  <p style={{
                    color: '#6b7280',
                    marginBottom: '4px',
                  }}>
                    {user?.primaryEmailAddress?.emailAddress}
                  </p>
                  <p style={{
                    color: '#9ca3af',
                    fontSize: '14px',
                  }}>
                    Member since {new Date(user?.createdAt || '').toLocaleDateString()}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div style={{
                display: 'flex',
                gap: '12px',
              }}>
                <button
                  onClick={() => router.push('/profile/setup')}
                  style={{
                    padding: '10px 20px',
                    backgroundColor: '#667eea',
                    color: 'white',
                    border: 'none',
                    borderRadius: '8px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    fontSize: '14px',
                    transition: 'all 0.2s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#5568d3';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = '#667eea';
                  }}
                >
                  Edit Profile
                </button>

                <SignOutButton redirectUrl="/">
                  <button
                    style={{
                      padding: '10px 20px',
                      backgroundColor: '#ef4444',
                      color: 'white',
                      border: 'none',
                      borderRadius: '8px',
                      fontWeight: '600',
                      cursor: 'pointer',
                      fontSize: '14px',
                      transition: 'all 0.2s ease',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = '#dc2626';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = '#ef4444';
                    }}
                  >
                    Log Out
                  </button>
                </SignOutButton>
              </div>
            </div>
          </div>

          {/* Profile Details Card */}
          {profileData && (
            <div style={{
              backgroundColor: 'white',
              borderRadius: '16px',
              padding: '32px',
              boxShadow: '0 4px 6px rgba(0, 0, 0, 0.07)',
            }}>
              <h2 style={{
                fontSize: '20px',
                fontWeight: 'bold',
                marginBottom: '24px',
                color: '#1f2937',
              }}>
                Style Preferences
              </h2>

              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '24px',
              }}>
                {/* Height */}
                <div>
                  <label style={{
                    display: 'block',
                    fontSize: '12px',
                    fontWeight: '600',
                    color: '#6b7280',
                    marginBottom: '8px',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px',
                  }}>
                    Height
                  </label>
                  <p style={{
                    fontSize: '18px',
                    fontWeight: 'bold',
                    color: '#1f2937',
                  }}>
                    {profileData.height}
                  </p>
                </div>

                {/* Weight */}
                <div>
                  <label style={{
                    display: 'block',
                    fontSize: '12px',
                    fontWeight: '600',
                    color: '#6b7280',
                    marginBottom: '8px',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px',
                  }}>
                    Weight
                  </label>
                  <p style={{
                    fontSize: '18px',
                    fontWeight: 'bold',
                    color: '#1f2937',
                  }}>
                    {profileData.weight}
                  </p>
                </div>

                {/* Body Type */}
                <div>
                  <label style={{
                    display: 'block',
                    fontSize: '12px',
                    fontWeight: '600',
                    color: '#6b7280',
                    marginBottom: '8px',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px',
                  }}>
                    Body Type
                  </label>
                  <p style={{
                    fontSize: '18px',
                    fontWeight: 'bold',
                    color: '#1f2937',
                  }}>
                    {profileData.bodyType}
                  </p>
                </div>

                {/* Skin Tone */}
                <div>
                  <label style={{
                    display: 'block',
                    fontSize: '12px',
                    fontWeight: '600',
                    color: '#6b7280',
                    marginBottom: '8px',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px',
                  }}>
                    Skin Tone
                  </label>
                  <p style={{
                    fontSize: '18px',
                    fontWeight: 'bold',
                    color: '#1f2937',
                  }}>
                    {profileData.skinTone}
                  </p>
                </div>

                {/* Style Preference */}
                <div>
                  <label style={{
                    display: 'block',
                    fontSize: '12px',
                    fontWeight: '600',
                    color: '#6b7280',
                    marginBottom: '8px',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px',
                  }}>
                    Style Preference
                  </label>
                  <p style={{
                    fontSize: '18px',
                    fontWeight: 'bold',
                    color: '#1f2937',
                  }}>
                    {profileData.stylePreference}
                  </p>
                </div>

                {/* Color Preference */}
                <div>
                  <label style={{
                    display: 'block',
                    fontSize: '12px',
                    fontWeight: '600',
                    color: '#6b7280',
                    marginBottom: '8px',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px',
                  }}>
                    Color Preference
                  </label>
                  <p style={{
                    fontSize: '18px',
                    fontWeight: 'bold',
                    color: '#1f2937',
                  }}>
                    {profileData.colorPreference}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
