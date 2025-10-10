import React, { useState } from "react";
import { View, TextInput, Button, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { ThemedText } from "@/components/themed-text";

export default function NewPurchaseScreen() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const router = useRouter();

  const handleStart = () => {
    if (!name || !price) return;
    router.push({
      pathname: "/questionScreen",
      params: { name, price },
    });
  };

  return (
    <View style={styles.container}>
      <ThemedText type="title">Nouvel achat</ThemedText>
      <TextInput
        style={styles.input}
        placeholder="Nom de l'achat"
        value={name}
        onChangeText={setName}
      />
      <TextInput
        style={styles.input}
        placeholder="Prix (€). ex: 50.45"
        value={price}
        keyboardType="numeric"
        onChangeText={setPrice}
      />
      <Button title="Commencer le questionnaire" onPress={handleStart} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 15,
    borderRadius: 8,
  },
});
