import { initializeApp } from 'firebase/app';
import {
  getAuth,
  RecaptchaVerifier,
  signInWithPhoneNumber,
  ConfirmationResult,
  signOut,
} from 'firebase/auth';

const app = initializeApp({
  apiKey:     import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId:  import.meta.env.VITE_FIREBASE_PROJECT_ID,
});

export const auth = getAuth(app);

export const setupRecaptcha = (containerId: string): RecaptchaVerifier => {
  // Clear any existing verifier
  const existing = document.getElementById(containerId);
  if (existing) existing.innerHTML = '';

  return new RecaptchaVerifier(auth, containerId, {
    size: 'invisible',
    callback: () => {},
    'expired-callback': () => {},
  });
};

export const sendOTP = async (
  phone: string,
  recaptcha: RecaptchaVerifier
): Promise<ConfirmationResult> => {
  const formattedPhone = phone.startsWith('+') ? phone : `+91${phone}`;
  return signInWithPhoneNumber(auth, formattedPhone, recaptcha);
};

export const verifyOTP = async (
  confirmation: ConfirmationResult,
  otp: string
): Promise<{ token: string; uid: string }> => {
  const result = await confirmation.confirm(otp);
  const token = await result.user.getIdToken();
  return { token, uid: result.user.uid };
};

export const logout = () => signOut(auth);

export const getToken = async (): Promise<string | null> => {
  const user = auth.currentUser;
  if (!user) return null;
  return user.getIdToken();
};
