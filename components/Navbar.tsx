'use client';

import { useUser } from '@clerk/nextjs';
import { usePathname } from 'next/navigation';
import Link from 'next/link';

export default function Navbar() {
  const { user } = useUser();
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  return (
    <nav style={{
      backgroundColor: 'white',
      borderBottom: '1px solid #e5e7eb',
      padding: '16px 0',
      boxShadow: '0 2px 4px rgba(0, 0, 0, 0.05)',
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 24px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}>
        {/* Logo */}
        <Link href="/dashboard" style={{
          fontSize: '24px',
          fontWeight: 'bold',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          textDecoration: 'none',
        }}>
          Outfit AI
        </Link>

        {/* Navigation Links */}
        <div style={{
          display: 'flex',
          gap: '32px',
          alignItems: 'center',
        }}>
          <Link href="/dashboard" style={{
            textDecoration: 'none',
            color: isActive('/dashboard') ? '#667eea' : '#6b7280',
            fontWeight: isActive('/dashboard') ? '600' : '500',
            fontSize: '15px',
            borderBottom: isActive('/dashboard') ? '2px solid #667eea' : 'none',
            paddingBottom: '4px',
            transition: 'all 0.2s ease',
          }}>
            Dashboard
          </Link>

          <Link href="/wardrobe" style={{
            textDecoration: 'none',
            color: isActive('/wardrobe') ? '#667eea' : '#6b7280',
            fontWeight: isActive('/wardrobe') ? '600' : '500',
            fontSize: '15px',
            borderBottom: isActive('/wardrobe') ? '2px solid #667eea' : 'none',
            paddingBottom: '4px',
            transition: 'all 0.2s ease',
          }}>
            Wardrobe
          </Link>

          {/* 🔹 NEW LINK ADDED HERE */}
          <Link href="/generate-outfits" style={{
            textDecoration: 'none',
            color: isActive('/generate-outfits') ? '#667eea' : '#6b7280',
            fontWeight: isActive('/generate-outfits') ? '600' : '500',
            fontSize: '15px',
            borderBottom: isActive('/generate-outfits') ? '2px solid #667eea' : 'none',
            paddingBottom: '4px',
            transition: 'all 0.2s ease',
          }}>
            Generate Outfits
          </Link>

          <Link href="/profile" style={{
            textDecoration: 'none',
            color: isActive('/profile') ? '#667eea' : '#6b7280',
            fontWeight: isActive('/profile') ? '600' : '500',
            fontSize: '15px',
            borderBottom: isActive('/profile') ? '2px solid #667eea' : 'none',
            paddingBottom: '4px',
            transition: 'all 0.2s ease',
          }}>
            Profile
          </Link>

          {/* User Avatar & Name */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            paddingLeft: '32px',
            borderLeft: '1px solid #e5e7eb',
          }}>
            {user?.imageUrl ? (
              <img
                src={user.imageUrl}
                alt={user.firstName || 'User'}
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  objectFit: 'cover',
                }}
              />
            ) : (
              <div style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                backgroundColor: '#667eea',
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 'bold',
              }}>
                {user?.firstName?.[0]?.toUpperCase()}
              </div>
            )}
            <span style={{
              fontSize: '14px',
              color: '#1f2937',
              fontWeight: '500',
            }}>
              {user?.firstName}
            </span>
          </div>
        </div>
      </div>
    </nav>
  );
}
