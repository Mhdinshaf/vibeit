import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Loader2, Mail, Key, ShieldCheck } from 'lucide-react';

const AdminLogin = () => {
  const [email, setEmail] = useState('mwaseer03@gmail.com');
  const [password, setPassword] = useState('allah2003@');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem('token', data.token);
        navigate('/admin');
      } else {
        setError(data.message || 'Login failed');
      }
    } catch (err) {
      setError('Cannot connect to server. Ensure backend is running.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 relative -mt-20 px-4">
      {/* Container */}
      <div 
        className="w-full bg-white rounded-2xl shadow-xl relative overflow-hidden border border-gray-100"
        style={{ maxWidth: '28rem', padding: '2.5rem 2rem' }}
      >
        {/* Decorative Top Accent */}
        <div className="absolute top-0 left-0 right-0 h-1" style={{ backgroundColor: 'var(--blue-500)' }}></div>

        {/* Back Link */}
        <div style={{ marginBottom: '1.5rem' }}>
          <Link 
            to="/" 
            className="inline-flex items-center gap-1 transition-colors font-medium text-sm hover:text-blue-600"
            style={{ color: 'var(--blue-500)', textDecoration: 'none' }}
          >
            <ArrowLeft size={16} /> Back to Storefront
          </Link>
        </div>
        
        {/* Header Section */}
        <div className="text-center" style={{ marginBottom: '2rem' }}>
          <div 
            className="inline-flex items-center justify-center rounded-full shadow-sm"
            style={{ 
              width: '5rem', height: '5rem', backgroundColor: 'var(--blue-50)', 
              color: 'var(--blue-500)', border: '1px solid var(--blue-100)', marginBottom: '1.25rem' 
            }}
          >
            <ShieldCheck size={40} strokeWidth={1.5} />
          </div>
          <h1 className="font-bold text-gray-900" style={{ fontSize: '1.75rem', marginBottom: '0.25rem', letterSpacing: '-0.025em' }}>Admin Control</h1>
          <p className="text-gray-500" style={{ fontSize: '1rem' }}>Secure sign-in for VibeIt.LK</p>
        </div>

        {/* Error State */}
        {error && (
          <div 
            className="flex items-center font-semibold text-danger rounded-lg"
            style={{ 
              backgroundColor: '#fef2f2', border: '1px solid #fecaca', 
              padding: '1rem', marginBottom: '1.5rem', fontSize: '0.875rem', gap: '0.75rem' 
            }}
          >
            <span style={{ display: 'block', width: '0.5rem', height: '0.5rem', backgroundColor: 'var(--danger)', borderRadius: '9999px', flexShrink: 0 }}></span>
            {error}
          </div>
        )}

        {/* Form elements */}
        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label className="text-sm font-bold text-gray-700">Email Address</label>
            <div className="relative">
              <Mail className="absolute text-gray-400" size={20} style={{ top: '50%', transform: 'translateY(-50%)', left: '1rem' }} />
              <input 
                type="email" 
                required 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-gray-200 rounded-lg text-gray-800 transition-all font-medium focus:outline-none"
                style={{ 
                  backgroundColor: 'var(--gray-50)', padding: '0.875rem 1rem 0.875rem 2.75rem', 
                  fontSize: '1rem' 
                }}
                onFocus={(e) => { e.target.style.backgroundColor = 'var(--white)'; e.target.style.boxShadow = '0 0 0 2px var(--blue-500)'; }}
                onBlur={(e) => { e.target.style.backgroundColor = 'var(--gray-50)'; e.target.style.boxShadow = 'none'; }}
                placeholder="developer@vibeit.lk"
              />
            </div>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label className="text-sm font-bold text-gray-700">Password</label>
            <div className="relative">
              <Key className="absolute text-gray-400" size={20} style={{ top: '50%', transform: 'translateY(-50%)', left: '1rem' }} />
              <input 
                type="password" 
                required 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-gray-200 rounded-lg text-gray-800 transition-all font-medium focus:outline-none"
                style={{ 
                  backgroundColor: 'var(--gray-50)', padding: '0.875rem 1rem 0.875rem 2.75rem', 
                  fontSize: '1rem' 
                }}
                onFocus={(e) => { e.target.style.backgroundColor = 'var(--white)'; e.target.style.boxShadow = '0 0 0 2px var(--blue-500)'; }}
                onBlur={(e) => { e.target.style.backgroundColor = 'var(--gray-50)'; e.target.style.boxShadow = 'none'; }}
                placeholder="•••••••••"
              />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="btn btn-primary w-full flex items-center justify-center"
            style={{ padding: '1rem', marginTop: '0.5rem', fontWeight: 'bold', fontSize: '1rem', gap: '0.5rem' }}
          >
            {loading ? (
              <><Loader2 size={20} className="animate-spin" /> Authorizing...</>
            ) : 'Sign In Securely'}
          </button>
        </form>

        <p className="text-center text-gray-400 font-medium" style={{ marginTop: '2rem', fontSize: '0.875rem' }}>
          Protected by <span style={{ color: 'var(--blue-500)', fontWeight: 'bold' }}>VibeIt Security</span>
        </p>

      </div>
    </div>
  );
};

export default AdminLogin;
