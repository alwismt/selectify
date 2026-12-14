import { useCallback, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { EmailVerificationScreen } from '../screens/EmailVerificationScreen';
import { ForgotPasswordScreen } from '../screens/ForgotPasswordScreen';
import { LoginScreen } from '../screens/LoginScreen';
import { OtpVerificationScreen } from '../screens/OtpVerificationScreen';
import { RegisterScreen } from '../screens/RegisterScreen';
import { ResetPasswordScreen } from '../screens/ResetPasswordScreen';
import { WelcomeScreen } from '../screens/WelcomeScreen';
import type { AuthNavigationProps, AuthScreenName } from '../types';
import { authTheme } from '../theme';

export function AuthNavigator({ onAuthenticated }: { onAuthenticated: () => void }) {
  const [stack, setStack] = useState<AuthScreenName[]>(['Welcome']);
  const active = stack[stack.length - 1];

  const navigate = useCallback((screen: AuthScreenName) => {
    setStack(current => [...current, screen]);
  }, []);

  const goBack = useCallback(() => {
    setStack(current => current.length > 1 ? current.slice(0, -1) : current);
  }, []);

  const props: AuthNavigationProps = { navigate, goBack, onAuthenticated };
  let screen;
  switch (active) {
    case 'Login':
      screen = <LoginScreen {...props} />;
      break;
    case 'Register':
      screen = <RegisterScreen {...props} />;
      break;
    case 'ForgotPassword':
      screen = <ForgotPasswordScreen {...props} />;
      break;
    case 'ResetPassword':
      screen = <ResetPasswordScreen {...props} />;
      break;
    case 'EmailVerification':
      screen = <EmailVerificationScreen {...props} />;
      break;
    case 'OtpVerification':
      screen = <OtpVerificationScreen {...props} />;
      break;
    default:
      screen = <WelcomeScreen {...props} />;
  }

  return <View style={styles.root}>{screen}</View>;
}

const styles = StyleSheet.create({
  root: { flex: 1, minHeight: 0, backgroundColor: authTheme.colors.white },
});
