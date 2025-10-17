import React from "react";
import { TouchableOpacity, StyleSheet, View } from "react-native";
import { ThemedText } from "@/components/themed-text";
import { useColorScheme } from '@/hooks/use-color-scheme';

type Props = {
  text: string;
  subtext?: string;
  name?: string;
  price?: string;
  onYes: () => void;
  onNo: () => void;
};

export default function QuestionCard({ text, subtext, onYes, onNo }: Readonly<Props>) {
  const theme = useColorScheme();

  return (
    <View style={styles.container}>
      <ThemedText style={styles.question}>{text}</ThemedText>
      {subtext && <ThemedText style={styles.subtext}>{subtext}</ThemedText>}
      <View style={styles.btnContainer}>
        <TouchableOpacity onPress={onYes} style={theme == "light" ? styles.CTA_light : styles.CTA_dark}>
          <ThemedText type="subtitle">Oui</ThemedText>
        </TouchableOpacity>
        <TouchableOpacity onPress={onNo} style={theme == "light" ? styles.CTA_light : styles.CTA_dark}>
          <ThemedText type="subtitle">Non</ThemedText>
        </TouchableOpacity>
      </View>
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
    fontSize: 24,
    textAlign: "center",
    marginBottom: 20,
  },
  subtext: {
    fontSize: 14,
    textAlign: "center",
    marginBottom: 20,
    color: "#666",
  },
  btnContainer: {
    flexDirection: "row",
    gap: 16,
  },
  button: {
    width: 100,
    height: 40,
    borderWidth: 2,
    borderColor: '#e4976aff',
    borderRadius: 8,
    textAlign: 'center',
    paddingRight: 10,
    paddingLeft: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  CTA_light: {
    borderWidth: 2,
    borderColor: "#FD7E14",
    width: 100,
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
    width: 100,
    borderRadius: 50,
    textAlign: 'center',
    padding: 10,
    flexDirection: 'row',
    gap: 8,
    justifyContent: "center",
    marginTop: 15,
  }
});
