import { SignIn } from '@clerk/nextjs';

export default function SignInPage() {
  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'linear-gradient(to bottom right, #4f46e5, #ec4899)',
      padding: '20px'
    }}>
      <div style={{
        backgroundColor: 'white',
        borderRadius: '16px',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
        padding: '32px',
        maxWidth: '448px',
        width: '100%'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <h1 style={{
            fontSize: '36px',
            fontWeight: 'bold',
            marginBottom: '8px',
            background: 'linear-gradient(to right, #4f46e5, #ec4899)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}>
            Outfit AI
          </h1>
          <p style={{ color: '#4b5563' }}>Sign in to your account</p>
        </div>

        <SignIn
          appearance={{
            elements: {
              rootBox: 'w-full',
              card: 'shadow-none bg-transparent',
              formButtonPrimary: 'btn-primary w-full',
              formFieldInput: 'input-field',
              footer: 'text-center',
            },
          }}
          redirectUrl="/dashboard"
        />

        <div style={{ marginTop: '24px', textAlign: 'center' }}>
          <p style={{ color: '#4b5563' }}>
            Don't have an account?{' '}
            <a href="/sign-up" style={{
              color: '#4f46e5',
              fontWeight: 600,
              textDecoration: 'none'
            }}>
              Sign up
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
