import React, { useState } from "react";
import { View, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform } from "react-native";
import { useRouter } from "expo-router";
import { ThemedText } from "@/components/themed-text";
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function NewPurchaseScreen() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const router = useRouter();
  const theme = useColorScheme();

  const handleStart = () => {
    if (!name || !price) return;
    router.push({
      pathname: "/questionScreen",
      params: { name, price },
    });
  };

  return (
    <KeyboardAvoidingView
    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    style={styles.avoiding}>
      <View style={styles.container}>
        <ThemedText type="title">Nouvel achat</ThemedText>
        <TextInput
          style={theme == "light" ? styles.input_light : styles.input_dark}
          placeholder="Nom de l'achat"
          placeholderTextColor={theme == "light" ? "#1a1a1aff" : "#8a8a8aff"}
          value={name}
          onChangeText={setName}
        />
        <TextInput
          style={theme == "light" ? styles.input_light : styles.input_dark}
          placeholder="Prix (€). ex: 50.45"
          placeholderTextColor={theme == "light" ? "#1a1a1aff" : "#8a8a8aff"}
          value={price}
          keyboardType="numeric"
          onChangeText={setPrice}
        />
        <TouchableOpacity onPress={handleStart} style={theme == "light" ? styles.CTA_light : styles.CTA_dark}>
          <ThemedText type="CTA">Commencer</ThemedText>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  avoiding: {
    flex: 1,
  },
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    gap: 5,
  },
  input_light: {
    width: '100%',
    height: 40,
    margin: 12,
    borderWidth: 1,
    padding: 10,
    borderColor: '#e4976aff',
    borderRadius: 8,
    color: '#1a1a1aff',
  },
  input_dark: {
    width: "100%",
    height: 40,
    margin: 12,
    borderWidth: 1,
    padding: 10,
    borderColor: "hsla(27, 98%, 35%, 1.00)",
    borderRadius: 8,
    color: "#d8d8d8ff",
  },
  CTA_light: {
    borderWidth: 2,
    borderColor: "#FD7E14",
    backgroundColor: "#FD7E14",
    width: 250,
    borderRadius: 50,
    textAlign: 'center',
    padding: 10,
    flexDirection: 'row',
    gap: 8,
    justifyContent: 'center',
    marginTop: 15,
  },
  CTA_dark: {
    borderWidth: 2,
    borderColor: "hsla(27, 98%, 35%, 1.00)",
    backgroundColor: "hsla(27, 98%, 35%, 1.00)",
    width: 250,
    borderRadius: 50,
    textAlign: 'center',
    padding: 10,
    flexDirection: 'row',
    gap: 8,
    justifyContent: "center",
    marginTop: 15,
  }
});
