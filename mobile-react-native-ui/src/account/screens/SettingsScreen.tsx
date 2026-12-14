import { Fingerprint, Globe2, LockKeyhole, Mail, Phone, ShieldCheck, UserRound, WalletCards } from 'lucide-react-native';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { spacing } from '../../theme';
import { AccountCard, MenuRow } from '../components/AccountPrimitives';
import { AccountScreen } from '../components/AccountScreen';

export function SettingsScreen() {
  const [biometric, setBiometric] = useState(true);
  const [twoFactor, setTwoFactor] = useState(false);
  return (
    <AccountScreen title="Account Settings">
      <View style={styles.groups}>
        <AccountCard>
          <MenuRow icon={UserRound} label="Personal Information" />
          <MenuRow icon={LockKeyhole} label="Change Password" />
          <MenuRow icon={Mail} label="Email Address" detail="jonas@selectify.com" />
          <MenuRow icon={Phone} label="Phone Number" detail="+353 87 123 4567" />
          <MenuRow icon={Globe2} label="Language" detail="English" />
          <MenuRow icon={WalletCards} label="Currency" detail="EUR (€)" last />
        </AccountCard>
        <AccountCard>
          <MenuRow icon={Fingerprint} label="Biometric Login" detail="Use Face ID / Touch ID to login" toggle value={biometric} onValueChange={setBiometric} />
          <MenuRow icon={ShieldCheck} label="Two-Factor Authentication" detail="Add an extra layer of security" toggle value={twoFactor} onValueChange={setTwoFactor} last />
        </AccountCard>
      </View>
    </AccountScreen>
  );
}

const styles = StyleSheet.create({ groups: { gap: spacing.lg } });
