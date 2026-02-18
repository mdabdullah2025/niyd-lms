// src/lib/constants.js
export const ROLES = {
  LIBRARIAN: 'librarian',
  MEMBER: 'member'
};

export const LIBRARIAN_NAV = [
  { name: 'ড্যাশবোর্ড', path: '/dashboard', icon: 'LayoutDashboard' },
  { name: 'বই ম্যানেজমেন্ট', path: '/books', icon: 'Book' },
  { name: 'সদস্যবৃন্দ', path: '/members', icon: 'Users' },
  { name: 'লেনদেন', path: '/transactions', icon: 'History' },
];

export const MEMBER_NAV = [
  { name: 'ড্যাশবোর্ড', path: '/dashboard', icon: 'LayoutDashboard' },
  { name: 'বই খুঁজুন', path: '/books', icon: 'Search' },
];