import AuthScreen from '@/auth/authorization';
import { AuthProvider, useAuth } from '../context/AuthContext';
import AdminEventsScreen from './(adminScreens)/EventsScreen';

function LayoutContent() {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <AuthScreen />;
  }

  return <AdminEventsScreen />;
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <LayoutContent />
    </AuthProvider>
  );
}