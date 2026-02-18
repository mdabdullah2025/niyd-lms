import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useAuthStore = create(
  persist(
    (set) => ({
      // State
      user: null,
      profile: null,
      isLoading: false,

      // Actions — এগুলো functions হিসেবে define করা হচ্ছে
      setUser: (user) => set({ user }),
      setProfile: (profile) => set({ profile }),
      setLoading: (isLoading) => set({ isLoading }),
      logout: () => set({ user: null, profile: null }),
    }),
    {
      name: 'niyd-auth',
    }
  )
);
// ```

// **Ctrl + S** চাপুন!

// ---

// ## তারপর Browser এ:
// ```
// ১. Hard Refresh করুন: Ctrl + Shift + R
// ২. আবার Login করুন:
//    Email: admin@niyd.gov.bd
//    Password: Admin123456