'use client';

import { useUser } from '@clerk/nextjs';
import { useEffect, useState } from 'react';
import { StatCard } from '@/components/DashboardStats';
import Link from 'next/link';

export default function DashboardPage() {
  const { user } = useUser();
  const [stats, setStats] = useState({
    wardrobeItems: 0,
    outfitsCreated: 0,
    favoriteOutfits: 0,
  });
  const [recentItems, setRecentItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await fetch('/api/wardrobe/get?clerkId=' + user?.id);
        const data = await res.json();

        setStats({
          wardrobeItems: data.items.length,
          outfitsCreated: 0,
          favoriteOutfits: 0,
        });

        setRecentItems(data.items.slice(0, 4));
      } catch (err) {
        console.error('Error fetching data:', err);
      } finally {
        setLoading(false);
      }
    };

    if (user?.id) {
      fetchData();
    }
  }, [user?.id]);

  const recentActivities = [
    { icon: '👗', title: 'Added new blouse to wardrobe', time: '2 hours ago' },
    { icon: '🤖', title: 'Received outfit recommendation', time: '1 day ago' },
    { icon: '📅', title: 'Planned weekly outfits', time: '3 days ago' },
    { icon: '⭐', title: 'Rated outfit suggestion', time: '5 days ago' }
  ];

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', fontSize: '14px' }}>
      
      
      {/* Header */}
      <div style={{
        background: 'white',
        padding: '1.5rem 2rem',
        borderBottom: '1px solid #e5e7eb'
      }}>
        <h1 style={{
          fontSize: '1.75rem',
          color: '#333',
          marginBottom: '0.25rem',
          fontWeight: '700'
        }}>
          Welcome back, {user?.firstName || user?.fullName || 'User'}! 👋
        </h1>
        <p style={{
          color: '#666',
          fontSize: '0.95rem'
        }}>
          Ready to discover your next perfect outfit?
        </p>
      </div>

      {/* Main Content */}
      <div style={{
        padding: '1.5rem',
        maxWidth: '1400px',
        margin: '0 auto'
      }}>
        {/* Stats Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '1rem',
          marginBottom: '2rem'
        }}>
          <div style={{
            background: 'white',
            padding: '1.25rem',
            borderRadius: '12px',
            boxShadow: '0 2px 12px rgba(0, 0, 0, 0.08)',
            textAlign: 'center'
          }}>
            <div style={{
              fontSize: '2rem',
              fontWeight: '800',
              color: '#6366f1',
              marginBottom: '0.25rem'
            }}>
              {stats.wardrobeItems}
            </div>
            <div style={{
              color: '#666',
              fontWeight: '600',
              fontSize: '0.85rem'
            }}>
              Items in Wardrobe
            </div>
          </div>

          <div style={{
            background: 'white',
            padding: '1.25rem',
            borderRadius: '12px',
            boxShadow: '0 2px 12px rgba(0, 0, 0, 0.08)',
            textAlign: 'center'
          }}>
            <div style={{
              fontSize: '2rem',
              fontWeight: '800',
              color: '#6366f1',
              marginBottom: '0.25rem'
            }}>
              {stats.outfitsCreated}
            </div>
            <div style={{
              color: '#666',
              fontWeight: '600',
              fontSize: '0.85rem'
            }}>
              Outfits Created
            </div>
          </div>

          <div style={{
            background: 'white',
            padding: '1.25rem',
            borderRadius: '12px',
            boxShadow: '0 2px 12px rgba(0, 0, 0, 0.08)',
            textAlign: 'center'
          }}>
            <div style={{
              fontSize: '2rem',
              fontWeight: '800',
              color: '#6366f1',
              marginBottom: '0.25rem'
            }}>
              8
            </div>
            <div style={{
              color: '#666',
              fontWeight: '600',
              fontSize: '0.85rem'
            }}>
              Recommendations This Week
            </div>
          </div>

          <div style={{
            background: 'white',
            padding: '1.25rem',
            borderRadius: '12px',
            boxShadow: '0 2px 12px rgba(0, 0, 0, 0.08)',
            textAlign: 'center'
          }}>
            <div style={{
              fontSize: '2rem',
              fontWeight: '800',
              color: '#6366f1',
              marginBottom: '0.25rem'
            }}>
              4.8
            </div>
            <div style={{
              color: '#666',
              fontWeight: '600',
              fontSize: '0.85rem'
            }}>
              Average Rating
            </div>
          </div>
        </div>

        {/* Action Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          gap: '1.5rem',
          marginBottom: '2rem'
        }}>
          <Link href="/wardrobe" style={{ textDecoration: 'none' }}>
            <div style={{
              background: 'white',
              padding: '1.5rem',
              borderRadius: '12px',
              boxShadow: '0 2px 12px rgba(0, 0, 0, 0.08)',
              textAlign: 'center',
              transition: 'transform 0.2s',
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-3px)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <div style={{
                width: '60px',
                height: '60px',
                background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                borderRadius: '50%',
                margin: '0 auto 1rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.5rem',
                color: 'white'
              }}>
                📸
              </div>
              <h3 style={{
                fontSize: '1.1rem',
                marginBottom: '0.5rem',
                color: '#333',
                fontWeight: '600'
              }}>
                Upload Clothes
              </h3>
              <p style={{
                color: '#666',
                marginBottom: '1rem',
                lineHeight: '1.5',
                fontSize: '0.85rem'
              }}>
                Add new items to your virtual wardrobe by uploading photos of your clothes.
              </p>
              <button style={{
                background: '#6366f1',
                color: 'white',
                padding: '0.6rem 1.25rem',
                borderRadius: '8px',
                fontWeight: '600',
                border: 'none',
                cursor: 'pointer',
                transition: 'background 0.2s',
                fontSize: '0.85rem'
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = '#5b5bd6'}
              onMouseLeave={(e) => e.currentTarget.style.background = '#6366f1'}
              >
                Manage Wardrobe
              </button>
            </div>
          </Link>

          <Link href="/generate-outfits" style={{ textDecoration: 'none' }}>
            <div style={{
              background: 'white',
              padding: '1.5rem',
              borderRadius: '12px',
              boxShadow: '0 2px 12px rgba(0, 0, 0, 0.08)',
              textAlign: 'center',
              transition: 'transform 0.2s',
              cursor: 'pointer'
            }}
            onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-3px)'}
            onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <div style={{
                width: '60px',
                height: '60px',
                background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                borderRadius: '50%',
                margin: '0 auto 1rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.5rem',
                color: 'white'
              }}>
                🤖
              </div>
              <h3 style={{
                fontSize: '1.1rem',
                marginBottom: '0.5rem',
                color: '#333',
                fontWeight: '600'
              }}>
                Get Recommendations
              </h3>
              <p style={{
                color: '#666',
                marginBottom: '1rem',
                lineHeight: '1.5',
                fontSize: '0.85rem'
              }}>
                Tell us about your event and get personalized outfit suggestions from your wardrobe.
              </p>
              <button style={{
                background: '#6366f1',
                color: 'white',
                padding: '0.6rem 1.25rem',
                borderRadius: '8px',
                fontWeight: '600',
                border: 'none',
                cursor: 'pointer',
                transition: 'background 0.2s',
                fontSize: '0.85rem'
              }}
              onMouseEnter={(e) => e.currentTarget.style.background = '#5b5bd6'}
              onMouseLeave={(e) => e.currentTarget.style.background = '#6366f1'}
              >
                Get Outfit Ideas
              </button>
            </div>
          </Link>

          <div style={{
            background: 'white',
            padding: '1.5rem',
            borderRadius: '12px',
            boxShadow: '0 2px 12px rgba(0, 0, 0, 0.08)',
            textAlign: 'center',
            transition: 'transform 0.2s',
            cursor: 'pointer'
          }}
          onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-3px)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
          >
            <div style={{
              width: '60px',
              height: '60px',
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
              borderRadius: '50%',
              margin: '0 auto 1rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.5rem',
              color: 'white'
            }}>
              📅
            </div>
            <h3 style={{
              fontSize: '1.1rem',
              marginBottom: '0.5rem',
              color: '#333',
              fontWeight: '600'
            }}>
              Plan Weekly Looks
            </h3>
            <p style={{
              color: '#666',
              marginBottom: '1rem',
              lineHeight: '1.5',
              fontSize: '0.85rem'
            }}>
              Plan your outfits for the week ahead with our calendar integration.
            </p>
            <button style={{
              background: '#6366f1',
              color: 'white',
              padding: '0.6rem 1.25rem',
              borderRadius: '8px',
              fontWeight: '600',
              border: 'none',
              cursor: 'pointer',
              transition: 'background 0.2s',
              fontSize: '0.85rem'
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = '#5b5bd6'}
            onMouseLeave={(e) => e.currentTarget.style.background = '#6366f1'}
            onClick={() => alert('Coming soon!')}
            >
              Plan Outfits
            </button>
          </div>
        </div>

        {/* Recent Activity */}
        <div style={{
          background: 'white',
          padding: '1.5rem',
          borderRadius: '12px',
          boxShadow: '0 2px 12px rgba(0, 0, 0, 0.08)'
        }}>
          <h2 style={{
            fontSize: '1.1rem',
            marginBottom: '1rem',
            color: '#333',
            fontWeight: '600'
          }}>
            Recent Activity
          </h2>
          {recentActivities.map((activity, index) => (
            <div key={index} style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              padding: '0.75rem 0',
              borderBottom: index === recentActivities.length - 1 ? 'none' : '1px solid #f3f4f6'
            }}>
              <div style={{
                width: '36px',
                height: '36px',
                background: '#f3f4f6',
                borderRadius: '50%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1rem',
                flexShrink: 0
              }}>
                {activity.icon}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{
                  fontWeight: '600',
                  color: '#333',
                  fontSize: '0.85rem'
                }}>
                  {activity.title}
                </div>
                <div style={{
                  fontSize: '0.75rem',
                  color: '#666'
                }}>
                  {activity.time}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}