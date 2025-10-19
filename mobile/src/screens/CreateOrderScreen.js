// mobile/src/screens/CreateOrderScreen.js
import React, { useState } from 'react';
import { View, TextInput, Button, Alert, StyleSheet } from 'react-native';
import api from '../api/api';

export default function CreateOrderScreen() {
  const [details, setDetails] = useState('2 litros de leche');
  const [address, setAddress] = useState('Calle 123 #45-67');
  const [type, setType] = useState('normal'); // o 'urgent'

  const createOrder = async () => {
    try {
      await api.post('/api/orders', {
        order_details: details,
        delivery_address: address,
        type,
        payment_method: 'wompi',
      });
      Alert.alert('Éxito', 'Pedido creado');
    } catch (err) {
      Alert.alert('Error', 'No se pudo crear el pedido');
      console.error(err);
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Detalles del pedido"
        value={details}
        onChangeText={setDetails}
      />
      <TextInput
        style={styles.input}
        placeholder="Dirección de entrega"
        value={address}
        onChangeText={setAddress}
      />
      <Button
        title={type === 'normal' ? 'Normal ($2,500)' : 'Urgente ($5,000)'}
        onPress={() => setType(type === 'normal' ? 'urgent' : 'normal')}
      />
      <Button title="Crear pedido" onPress={createOrder} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  input: { borderWidth: 1, padding: 10, marginBottom: 10, borderRadius: 5 },
});