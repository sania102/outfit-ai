'use client';

interface QuickActionProps {
  icon: string;
  title: string;
  description: string;
  action: () => void;
  color: string;
}

function QuickActionCard({ icon, title, description, action, color }: QuickActionProps) {
  return (
    <button
      onClick={action}
      style={{
        backgroundColor: 'white',
        border: '1px solid #e2e8f0',
        borderRadius: '12px',
        padding: '24px',
        cursor: 'pointer',
        textAlign: 'left',
        transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        position: 'relative',
        overflow: 'hidden',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-6px)';
        e.currentTarget.style.borderColor = color;
        e.currentTarget.style.boxShadow = `0 16px 32px ${color}20`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.borderColor = '#e2e8f0';
        e.currentTarget.style.boxShadow = 'none';
      }}
    >
      {/* Gradient Background */}
      <div style={{
        position: 'absolute',
        top: 0,
        right: 0,
        width: '120px',
        height: '120px',
        background: `linear-gradient(135deg, ${color}08 0%, ${color}00 70%)`,
        borderRadius: '50%',
        pointerEvents: 'none',
      }}></div>

      <div style={{
        fontSize: '36px',
        marginBottom: '16px',
        position: 'relative',
        zIndex: 1,
        backgroundColor: `${color}15`,
        width: '60px',
        height: '60px',
        borderRadius: '12px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'all 0.3s ease',
      }}>
        {icon}
      </div>
      <h4 style={{
        fontSize: '15px',
        fontWeight: '700',
        color: '#0f172a',
        marginBottom: '6px',
        margin: '0 0 6px 0',
        position: 'relative',
        zIndex: 1,
      }}>
        {title}
      </h4>
      <p style={{
        fontSize: '13px',
        color: '#64748b',
        margin: 0,
        position: 'relative',
        zIndex: 1,
      }}>
        {description}
      </p>
    </button>
  );
}

export default function QuickActions() {
  const actions = [
    {
      icon: '📤',
      title: 'Upload Clothes',
      description: 'Add items to your wardrobe',
      action: () => console.log('Upload'),
      color: '#667eea',
    },
    {
      icon: '✨',
      title: 'Get Recommendations',
      description: 'AI-powered outfit suggestions',
      action: () => console.log('Generate'),
      color: '#f59e0b',
    },
    {
      icon: '💾',
      title: 'Save Outfit',
      description: 'Keep your favorite combinations',
      action: () => console.log('Save'),
      color: '#ec4899',
    },
    {
      icon: '🔗',
      title: 'Share Outfit',
      description: 'Share with friends & family',
      action: () => console.log('Share'),
      color: '#10b981',
    },
  ];

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
      gap: '16px',
      marginBottom: '32px',
    }}>
      {actions.map((action, idx) => (
        <QuickActionCard key={idx} {...action} />
      ))}
    </div>
  );
}
