'use client';

interface StatCardProps {
  icon: string;
  label: string;
  value: string | number;
  change?: string;
  trend?: 'up' | 'down';
  color?: string;
}

export function StatCard({ icon, label, value, change, trend, color = '#667eea' }: StatCardProps) {
  return (
    <div style={{
      backgroundColor: 'white',
      borderRadius: '12px',
      padding: '24px',
      boxShadow: 'none',
      border: '1px solid #e2e8f0',
      transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
      cursor: 'default',
      position: 'relative',
      overflow: 'hidden',
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.borderColor = color;
      e.currentTarget.style.boxShadow = `0 12px 24px ${color}15`;
      e.currentTarget.style.transform = 'translateY(-4px)';
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.borderColor = '#e2e8f0';
      e.currentTarget.style.boxShadow = 'none';
      e.currentTarget.style.transform = 'translateY(0)';
    }}>
      {/* Gradient Background */}
      <div style={{
        position: 'absolute',
        top: 0,
        right: 0,
        width: '100px',
        height: '100px',
        background: `linear-gradient(135deg, ${color}10 0%, ${color}00 70%)`,
        borderRadius: '50%',
        pointerEvents: 'none',
      }}></div>

      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'start',
        marginBottom: '16px',
        position: 'relative',
        zIndex: 1,
      }}>
        <div style={{
          fontSize: '32px',
          backgroundColor: `${color}15`,
          padding: '12px',
          borderRadius: '10px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '56px',
          height: '56px',
          transition: 'all 0.3s ease',
        }}>
          {icon}
        </div>
        {change && (
          <div style={{
            padding: '6px 12px',
            backgroundColor: trend === 'up' ? '#dcfce7' : '#fee2e2',
            color: trend === 'up' ? '#166534' : '#991b1b',
            borderRadius: '6px',
            fontSize: '11px',
            fontWeight: '700',
            letterSpacing: '0.5px',
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
          }}>
            <span>{trend === 'up' ? '↑' : '↓'}</span>
            {change}
          </div>
        )}
      </div>
      <p style={{
        color: '#94a3b8',
        fontSize: '11px',
        marginBottom: '12px',
        fontWeight: '700',
        textTransform: 'uppercase',
        letterSpacing: '1px',
        margin: '0 0 12px 0',
      }}>
        {label}
      </p>
      <p style={{
        fontSize: '36px',
        fontWeight: '700',
        color: '#0f172a',
        margin: 0,
        letterSpacing: '-1px',
      }}>
        {value}
      </p>
    </div>
  );
}
