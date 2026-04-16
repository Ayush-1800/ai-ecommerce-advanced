import React, { useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ProductProvider } from './context/ProductContext';
import { CartProvider } from './context/CartContext';
import { NavigationProvider } from './context/NavigationContext';
import LoginScreen from './components/Auth/LoginScreen';
import AdminDashboard from './components/Admin/AdminDashboard';
import UserInterface from './components/User/UserInterface';
import './App.css';

const AppContent = () => {
  const { userType } = useAuth();
  const [userActivities, setUserActivities] = useState([]);

  if (!userType) {
    return <LoginScreen setUserActivities={setUserActivities} />;
  }

  if (userType === 'admin') {
    return <AdminDashboard userActivities={userActivities} setUserActivities={setUserActivities} />;
  }

  return <UserInterface userActivities={userActivities} setUserActivities={setUserActivities} />;
};

function App() {
  return (
    <AuthProvider>
      <ProductProvider>
        <CartProvider>
          <NavigationProvider>
            <AppContent />
          </NavigationProvider>
        </CartProvider>
      </ProductProvider>
    </AuthProvider>
  );
}

export default App;