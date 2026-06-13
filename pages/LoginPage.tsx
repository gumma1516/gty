import React, { useState } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { UserRole } from '../types';
import Card from '../components/common/Card';
import { StethoscopeIcon } from '../components/icons/Icons';

const LoginPage: React.FC = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const { role } = (location.state as { role: UserRole }) || { role: null };

  if (!role) {
      // Redirect to home if accessed directly without a role
      navigate('/');
      return null;
  }

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const success = login(role, username, password);
    if (!success) {
      setError('Invalid credentials. Please try again.');
    }
  };
  
  const inputClasses = "block w-full p-2 border border-slate-600 bg-slate-700 text-slate-200 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm";
  const labelClasses = "block text-sm font-medium text-slate-300 mb-1";

  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <div className="w-full max-w-md">
        <div className="flex justify-center mb-6">
            <div className="flex items-center space-x-3">
                <div className="bg-primary p-2 rounded-lg">
                    <StethoscopeIcon className="h-6 w-6 text-white" />
                </div>
                <h1 className="text-xl font-bold text-text-primary">IntegraCare</h1>
            </div>
        </div>
        <Card>
            <form onSubmit={handleLogin} className="space-y-6">
                <div className="text-center">
                    <h2 className="text-xl font-bold text-text-primary">Login</h2>
                    <p className="text-text-secondary">Accessing the <span className="font-semibold text-primary">{role}</span> dashboard.</p>
                </div>
                {error && <p className="text-center text-sm text-red-400 bg-red-900/50 p-3 rounded-md">{error}</p>}
                <div>
                    <label htmlFor="username" className={labelClasses}>User ID</label>
                    <input
                        id="username"
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                        className={inputClasses}
                        placeholder="Enter your user ID"
                    />
                </div>
                <div>
                    <label htmlFor="password" className={labelClasses}>Password</label>
                    <input
                        id="password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        className={inputClasses}
                        placeholder="Enter your password"
                    />
                </div>
                <div>
                    <button type="submit" className="w-full flex justify-center bg-primary text-white py-2 px-4 rounded-md hover:bg-primary-light transition">
                        Login
                    </button>
                </div>
                <div className="text-center">
                    <Link to="/" className="text-sm text-primary hover:underline">
                        Back to Home
                    </Link>
                </div>
            </form>
        </Card>
      </div>
    </div>
  );
};

export default LoginPage;
