import { createBrowserRouter, Navigate } from 'react-router-dom';
import AppLayout from '../components/layout/AppLayout';
import LoginPage from '../features/auth/pages/LoginPage';
import DashboardPage from '../features/dashboard/pages/DashboardPage';
import BooksPage from '../features/books/pages/BooksPage';
import MembersPage from '../features/members/pages/MembersPage';
import TransactionsPage from '../features/transactions/pages/TransactionsPage';

export const router = createBrowserRouter([
  {
    path: '/login',
    element: <LoginPage />,
  },
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { 
        index: true, 
        element: <Navigate to="/dashboard" replace /> 
      },
      { 
        path: 'dashboard', 
        element: <DashboardPage /> 
      },
      { 
        path: 'books', 
        element: <BooksPage /> 
      },
      { 
        path: 'members', 
        element: <MembersPage /> 
      },
      { 
        path: 'transactions', 
        element: <TransactionsPage /> 
      },
    ],
  },
]);