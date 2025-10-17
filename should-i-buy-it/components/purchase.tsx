/*
Pour le composant achat il va falloir plusieurs propriétés :
- le nom
- le prix
- la date à laquelle j'ai effectué le questionnaire en dernier
- type (acheté, réflexion, non achat) pour pouvoir les placer dans les bonnes listes, et pouvoir adapter les boutons (boutons à mettre dans les pages des listes directement)

Il va falloir enregistrer tout cela dans un fichier JSON purchases.json avec ces propriétés à chaque fois, et les récupérer ici dans le composant pour pouvoir les passer en paramètres et afficher le tout correctement
*/

import React from "react";
import { StyleSheet, View } from "react-native";
import { ThemedText } from "@/components/themed-text";
import { useColorScheme } from '@/hooks/use-color-scheme';

type Props = {
  name: string;
  price: string;
  date: string;
};

export default function PurchaseCard({ name, price, date }: Readonly<Props>) {
  const theme = useColorScheme();

  return (
    <View style={styles.container}>
      <ThemedText style={theme == "light" ? styles.title_light : styles.title_dark}>{name}</ThemedText>
      <ThemedText style={theme == "light" ? styles.subtext_light : styles.subtext_dark}>{price}€</ThemedText>
      <ThemedText style={theme == "light" ? styles.date_light : styles.date_dark}>{date}</ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
  },
  title_light: {
    fontSize: 22,
    textAlign: 'center',
  },
  title_dark: {
    fontSize: 22,
    textAlign: 'center',
  },
  subtext_light: {
    fontSize: 18,
    textAlign: "center",
    marginBottom: 5,
  },
  subtext_dark: {
    fontSize: 18,
    textAlign: "center",
    marginBottom: 5,
  },
  date_light: {
    fontSize: 14,
    color: "#666",
  },
  date_dark: {
    fontSize: 14,
    color: "#666",
  },
});
