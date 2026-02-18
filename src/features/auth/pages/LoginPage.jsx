// src/features/auth/pages/LoginPage.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Library, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

export default function LoginPage() {
  const navigate = useNavigate();
  const { login, isLoading, error } = useAuth();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const result = await login(email, password);
    
    if (result.success) {
      // Role অনুযায়ী redirect
      if (result.role === 'librarian') {
        navigate('/dashboard');
      } else {
        navigate('/my-books');
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 
                    flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-md">

        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-blue-600 rounded-2xl 
                          flex items-center justify-center mx-auto mb-4
                          shadow-lg shadow-blue-200">
            <Library className="h-9 w-9 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">
            NIYD Library
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            National Institute of Youth Development
          </p>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 
                          text-sm rounded-lg p-3 mb-4">
            ❌ {error}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Email */}
          <div>
            <label className="text-sm font-medium text-gray-700">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="example@niyd.gov.bd"
              required
              className="mt-1 w-full h-11 px-4 rounded-lg border 
                         border-gray-200 text-sm focus:outline-none 
                         focus:ring-2 focus:ring-blue-500 transition-all"
            />
          </div>

          {/* Password */}
          <div>
            <label className="text-sm font-medium text-gray-700">
              Password
            </label>
            <div className="relative mt-1">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full h-11 px-4 pr-11 rounded-lg border 
                           border-gray-200 text-sm focus:outline-none 
                           focus:ring-2 focus:ring-blue-500 transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 
                           text-gray-400 hover:text-gray-600"
              >
                {showPassword 
                  ? <EyeOff className="h-4 w-4" /> 
                  : <Eye className="h-4 w-4" />
                }
              </button>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full h-11 bg-blue-600 text-white rounded-lg 
                       font-medium hover:bg-blue-700 transition-colors
                       disabled:opacity-50 disabled:cursor-not-allowed
                       flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <>
                <span className="w-4 h-4 border-2 border-white 
                                 border-t-transparent rounded-full animate-spin" />
                প্রবেশ করছে...
              </>
            ) : (
              'প্রবেশ করুন'
            )}
          </button>

        </form>

      </div>
    </div>
  );
}