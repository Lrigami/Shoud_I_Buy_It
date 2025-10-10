import React, { useState } from "react";
import { View, StyleSheet, Text } from "react-native";
import { questions } from "../questions";
import QuestionCard from "@/components/QuestionCard";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useSettings } from "./context/settingsContext";

export default function QuestionScreen() {
  const [current, setCurrent] = useState("Q1");
  const question = questions[current];
  const { name, price } = useLocalSearchParams<{ name: string; price: string }>();
  const router = useRouter();
  const { hourlyWage } = useSettings();

  if (current === "Q10" && price) {
    const hours = (Number(price) / hourlyWage).toFixed(1);
    question.text = `Cet achat (${name}) vaut ${price} €, soit environ ${hours} heures de travail. Penses-tu qu'il en vaille la peine ?`;
  }

  const handleAnswer = (answer: string) => {
    const next = question.options[answer];
    if (!next) return;

    if (next.startsWith("Q")) {
      setCurrent(next);
    } else if (next.startsWith("R")) {
      router.push({
        pathname: "/resultScreen",
        params: { resultId: next, name, price },
      });
    }
  };

  if (!question) {
    return (
      <View style={styles.container}>
        <Text>Erreur : question introuvable ({current})</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <QuestionCard
        text={question.text}
        subtext={question.subtext}
        onYes={() => handleAnswer("oui")}
        onNo={() => handleAnswer("non")}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },
});
