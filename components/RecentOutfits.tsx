'use client';

export default function RecentOutfits() {
  return (
    <div style={{
      backgroundColor: 'white',
      borderRadius: '12px',
      padding: '24px',
      boxShadow: 'none',
      border: '1px solid #e2e8f0',
      transition: 'all 0.3s ease',
    }}>
      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>

      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '24px',
      }}>
        <h3 style={{
          fontSize: '16px',
          fontWeight: '700',
          color: '#0f172a',
          margin: 0,
        }}>
          Recent Outfits
        </h3>
        <a href="#" style={{
          fontSize: '13px',
          color: '#667eea',
          fontWeight: '700',
          textDecoration: 'none',
          transition: 'all 0.2s ease',
          display: 'flex',
          alignItems: 'center',
          gap: '4px',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.color = '#5568d3';
          e.currentTarget.style.transform = 'translateX(4px)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.color = '#667eea';
          e.currentTarget.style.transform = 'translateX(0)';
        }}>
          View All <span>→</span>
        </a>
      </div>

      {/* Empty State */}
      <div style={{
        padding: '48px 24px',
        textAlign: 'center',
        background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)',
        borderRadius: '12px',
        border: '2px dashed #cbd5e1',
        animation: 'fadeIn 0.4s ease-in-out',
      }}>
        <p style={{
          fontSize: '48px',
          marginBottom: '12px',
          animation: 'pulse 2s ease-in-out infinite',
        }}>
          ✨
        </p>
        <h4 style={{
          fontSize: '15px',
          fontWeight: '700',
          color: '#0f172a',
          marginBottom: '8px',
          margin: '0 0 8px 0',
        }}>
          No Outfits Yet
        </h4>
        <p style={{
          color: '#64748b',
          marginBottom: '16px',
          fontSize: '13px',
          margin: '0 0 16px 0',
        }}>
          Upload your wardrobe items to get AI-generated outfit recommendations
        </p>
        <button style={{
          padding: '10px 24px',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          border: 'none',
          borderRadius: '8px',
          fontWeight: '700',
          cursor: 'pointer',
          fontSize: '13px',
          transition: 'all 0.3s ease',
          boxShadow: '0 4px 12px rgba(102, 126, 234, 0.3)',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-2px)';
          e.currentTarget.style.boxShadow = '0 8px 20px rgba(102, 126, 234, 0.4)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = '0 4px 12px rgba(102, 126, 234, 0.3)';
        }}>
          Generate Outfit
        </button>
      </div>
    </div>
  );
}
