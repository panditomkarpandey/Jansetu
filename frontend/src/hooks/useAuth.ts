import { useEffect } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth, getToken } from '../services/firebase';
import { useAuthStore } from '../store/authStore';

export const useAuth = () => {
  const { user, isAuthenticated, isLoading, fetchMe, setToken, logout } = useAuthStore();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        const token = await firebaseUser.getIdToken();
        setToken(token);
        await fetchMe();
      } else {
        logout();
      }
    });
    return unsubscribe;
  }, []);

  return { user, isAuthenticated, isLoading, logout };
};
