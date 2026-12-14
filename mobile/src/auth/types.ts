export type AuthScreenName =
  | 'Welcome'
  | 'Login'
  | 'Register'
  | 'ForgotPassword'
  | 'ResetPassword'
  | 'EmailVerification'
  | 'OtpVerification';

export interface AuthNavigationProps {
  navigate: (screen: AuthScreenName) => void;
  goBack: () => void;
  onAuthenticated: () => void;
}

export type SocialProvider = 'Apple' | 'Google' | 'Facebook';
