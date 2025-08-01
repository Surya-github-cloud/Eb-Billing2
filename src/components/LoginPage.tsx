import React, { useState } from 'react';
import { User } from '../types';
import { ICONS } from '../data/icons';
import { userCredentials } from '../data/mockData';

interface LoginPageProps {
    onLogin: (user: User) => void;
}

const LoginPage = ({ onLogin }: LoginPageProps) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const credentials = userCredentials[email];
        if (credentials && credentials.password === password) {
            onLogin(credentials);
        } else {
            setError('Invalid email or password.');
        }
    };

    return (
        <div style={{ display: 'flex', width: '100%', height: '100vh', background: 'var(--white-color)' }}>
            <div style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '40px' }}>
                <div style={{ maxWidth: '400px', width: '100%' }}>
                    <h2 style={{ fontSize: '32px', fontWeight: '600', marginBottom: '10px' }}>Login</h2>
                    <p style={{ color: 'var(--grey-font-color)', marginBottom: '30px' }}>Enter your email and password to log in.</p>
                    
                    {error && <p style={{ color: 'var(--error-color)', marginBottom: '15px' }}>{error}</p>}
                    
                    <form onSubmit={handleSubmit}>
                        <div style={{ marginBottom: '20px' }}>
                            <label htmlFor="email" style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Email*</label>
                            <input type="email" id="email" value={email} onChange={e => setEmail(e.target.value)} required placeholder="mail@example.com" style={{ width: '100%', padding: '12px', border: '1px solid var(--border-color)', borderRadius: '8px' }}/>
                        </div>
                        <div style={{ marginBottom: '20px', position: 'relative' }}>
                            <label htmlFor="password" style={{ display: 'block', marginBottom: '8px', fontWeight: '500' }}>Password*</label>
                            <input type={showPassword ? 'text' : 'password'} id="password" value={password} onChange={e => setPassword(e.target.value)} required placeholder="Min. 8 characters" style={{ width: '100%', padding: '12px', border: '1px solid var(--border-color)', borderRadius: '8px' }}/>
                            <span onClick={() => setShowPassword(!showPassword)} style={{ position: 'absolute', right: '15px', top: '42px', cursor: 'pointer', color: 'var(--grey-font-color)'}}>
                                {showPassword ? ICONS.eyeOff : ICONS.eye}
                            </span>
                        </div>
                        <button type="submit" style={{
                            width: '100%',
                            padding: '14px',
                            background: 'var(--primary-color)',
                            color: 'var(--white-color)',
                            border: 'none',
                            borderRadius: '8px',
                            fontSize: '16px',
                            fontWeight: '600',
                            cursor: 'pointer',
                            transition: 'background 0.2s ease'
                        }}
                        onMouseOver={(e) => e.currentTarget.style.background = 'var(--primary-dark-color)'}
                        onMouseOut={(e) => e.currentTarget.style.background = 'var(--primary-color)'}
                        >
                            Login
                        </button>
                    </form>
                     <div style={{textAlign: 'center', marginTop: '20px', fontSize: '14px', color: 'var(--grey-font-color)'} as React.CSSProperties}>
                        Use one of the following to log in: <br/>
                        <code style={{background: '#f0f0f0', padding: '2px 4px', borderRadius: '4px'}}>superadmin@martex.com</code><br/>
                        <code style={{background: '#f0f0f0', padding: '2px 4px', borderRadius: '4px'}}>admin@martex.com</code><br/>
                        <code style={{background: '#f0f0f0', padding: '2px 4px', borderRadius: '4px'}}>billing@martex.com</code><br/>
                        <code style={{background: '#f0f0f0', padding: '2px 4px', borderRadius: '4px'}}>engineer@martex.com</code><br/>
                        <code style={{background: '#f0f0f0', padding: '2px 4px', borderRadius: '4px'}}>consumer@martex.com</code><br/>
                        (password: <code style={{background: '#f0f0f0', padding: '2px 4px', borderRadius: '4px'}}>password123</code>)
                    </div>
                </div>
            </div>
            <div style={{
                flex: 1,
                background: 'linear-gradient(45deg, var(--secondary-color), var(--primary-color))',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                flexDirection: 'column',
                color: 'var(--white-color)',
                borderTopLeftRadius: '30px',
                borderBottomLeftRadius: '30px'
            }}>
                <h1 style={{ fontSize: '48px', fontWeight: 'bold', letterSpacing: '2px', marginBottom: '10px' }}>NEABILLING</h1>
                <p>Electricity Billing Management</p>
            </div>
        </div>
    );
};

export default LoginPage;
