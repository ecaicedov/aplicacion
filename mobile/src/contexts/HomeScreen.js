// mobile/src/screens/HomeScreen.js
import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { AuthContext } from '../contexts/AuthContext';

export default function HomeScreen({ navigation }) {
  const { user, logout } = React.useContext(AuthContext);

  return (
    <View style={styles.container}>
      <Text>¡Hola, cliente!</Text>
      <Button
        title="Crear pedido"
        onPress={() => navigation.navigate('CreateOrder')}
      />
      <Button title="Cerrar sesión" onPress={logout} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
});