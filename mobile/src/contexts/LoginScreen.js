// mobile/src/screens/LoginScreen.js
import React, { useState, useContext } from 'react';
import { View, TextInput, Button, Alert, StyleSheet } from 'react-native';
import { AuthContext } from '../contexts/AuthContext';

export default function LoginScreen() {
  const [phone, setPhone] = useState('+573001234567');
  const [code, setCode] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const { requestOTP, login } = useContext(AuthContext);

  const handleSendOTP = async () => {
    try {
      await requestOTP(phone);
      setOtpSent(true);
      Alert.alert('Éxito', 'OTP enviado (revisa la consola del backend)');
    } catch (err) {
      Alert.alert('Error', 'No se pudo enviar el OTP');
    }
  };

  const handleVerify = async () => {
    try {
      await login(phone, code);
    } catch (err) {
      Alert.alert('Error', 'Código inválido');
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Celular (ej: +573001234567)"
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
      />
      {!otpSent ? (
        <Button title="Enviar OTP" onPress={handleSendOTP} />
      ) : (
        <>
          <TextInput
            style={styles.input}
            placeholder="Código OTP"
            value={code}
            onChangeText={setCode}
            keyboardType="number-pad"
          />
          <Button title="Verificar" onPress={handleVerify} />
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20 },
  input: { borderWidth: 1, padding: 10, marginBottom: 10, borderRadius: 5 },
});