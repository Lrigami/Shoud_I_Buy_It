import React from "react";
import { Button, StyleSheet, View } from "react-native";
import { ThemedText } from "@/components/themed-text";

type Props = {
  text: string;
  subtext?: string;
  name?: string;
  price?: string;
  onYes: () => void;
  onNo: () => void;
};

export default function QuestionCard({ text, subtext, onYes, onNo }: Readonly<Props>) {
  return (
    <View style={styles.container}>
      <ThemedText style={styles.question}>{text}</ThemedText>
      {subtext && <ThemedText style={styles.subtext}>{subtext}</ThemedText>}
      <Button title="Oui" onPress={onYes} />
      <Button title="Non" onPress={onNo} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  question: {
    fontSize: 20,
    textAlign: "center",
    marginBottom: 10,
  },
  subtext: {
    fontSize: 14,
    textAlign: "center",
    marginBottom: 20,
    color: "#666",
  },
});
