
import React, { useState } from 'react';
import { Text, TextInput, View, Button, StyleSheet, ScrollView, Alert } from 'react-native';

export default function App() {
  const [form, setForm] = useState({
    sentimento: '',
    energia: '',
    foco: '',
    orgulho: '',
    lembrar: ''
  });

  const handleChange = (key, value) => {
    setForm({ ...form, [key]: value });
  };

  const handleSubmit = () => {
    Alert.alert("Respostas salvas", JSON.stringify(form, null, 2));
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Diário de Autoenvolvimento</Text>
      <Text style={styles.label}>Hoje eu me senti...</Text>
      <TextInput style={styles.input} onChangeText={text => handleChange('sentimento', text)} placeholder="Escreva aqui..." />
      <Text style={styles.label}>O que mais me deu energia foi...</Text>
      <TextInput style={styles.input} onChangeText={text => handleChange('energia', text)} placeholder="Escreva aqui..." />
      <Text style={styles.label}>O que me tirou o foco foi...</Text>
      <TextInput style={styles.input} onChangeText={text => handleChange('foco', text)} placeholder="Escreva aqui..." />
      <Text style={styles.label}>Uma coisa que me orgulho hoje é...</Text>
      <TextInput style={styles.input} onChangeText={text => handleChange('orgulho', text)} placeholder="Escreva aqui..." />
      <Text style={styles.label}>Para amanhã, quero me lembrar de...</Text>
      <TextInput style={styles.input} onChangeText={text => handleChange('lembrar', text)} placeholder="Escreva aqui..." />
      <View style={styles.buttonContainer}>
        <Button title="SALVAR RESPOSTAS" onPress={handleSubmit} color="#2196F3" />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, backgroundColor: '#fff', flexGrow: 1 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  label: { fontWeight: 'bold', marginTop: 10 },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 10, borderRadius: 5, marginBottom: 10 },
  buttonContainer: { marginTop: 20 }
});
