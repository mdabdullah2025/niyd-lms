import { useState } from 'react';
import { supabase } from '../../../lib/supabase';
import { useAuthStore } from '../../../store/authStore';

export function useAuth() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const { setUser, setProfile, logout } = useAuthStore();

  const login = async (email, password) => {
    try {
      setIsLoading(true);
      setError(null);
      const { data, error } = await supabase.auth.signInWithPassword({
        email, password,
      });
      if (error) throw error;
      const { data: profile } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', data.user.id)
        .single();
      setUser(data.user);
      setProfile(profile);
      return { success: true, role: profile?.role };
    } catch (err) {
      setError(err.message);
      return { success: false };
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (email, password, fullName, role = 'member') => {
    try {
      setIsLoading(true);
      setError(null);
      const { data, error } = await supabase.auth.signUp({ email, password });
      if (error) throw error;
      const { error: profileError } = await supabase
        .from('profiles')
        .insert({ id: data.user.id, full_name: fullName, email, role });
      if (profileError) throw profileError;
      return { success: true };
    } catch (err) {
      setError(err.message);
      return { success: false };
    } finally {
      setIsLoading(false);
    }
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    logout();
  };

  return { login, register, signOut, isLoading, error };
}
// ```

// ---

// ## সব হলে Structure এরকম হবে:
// ```
// ✅ features/auth/hooks/useAuth.js
// ✅ features/auth/pages/LoginPage.jsx
// ✅ features/auth/components/ProtectedRoute.jsx
// ✅ features/dashboard/pages/DashboardPage.jsx
// ✅ features/books/pages/BooksPage.jsx
// ✅ features/members/pages/MembersPage.jsx
// ✅ features/transactions/pages/TransactionsPage.jsx