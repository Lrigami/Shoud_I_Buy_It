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

type Props = {
  name: string;
  price: string;
  date: Date;
};

export default function PurchaseCard({ name, price, date }: Readonly<Props>) {
  return (
    <View style={styles.container}>
      <ThemedText style={styles.subtext}>{name}</ThemedText>
      <ThemedText style={styles.subtext}>{price}€</ThemedText>
      <ThemedText style={styles.subtext}>{String(date)}</ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  subtext: {
    fontSize: 14,
    textAlign: "center",
    marginBottom: 20,
    color: "#666",
  },
});
