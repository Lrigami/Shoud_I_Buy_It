/*
Récupérer tous les achats catégorisés comme "no-purchase" et afficher autant de composant <purchase> correspondant avec tous les paramètres nécessaires (nom, prix, date)
Bouton : déplacer vers une autre liste : icône flèche
Bouton : retenter le questionnaire : icône flèche qui tourne sur elle-même
*/

import React from "react";
import { StyleSheet, View, Button, FlatList  } from "react-native";
import { ThemedText } from "@/components/themed-text";
import PurchaseCard from "@/components/purchase";
import { usePurchases } from "./context/purchaseContext";

export default function NotPurchased() {
    const { purchases } = usePurchases();
    const noPurchases = purchases.filter((p) => p.type === "NON-ACHAT");

  return (
    <View style={styles.container}>
        <ThemedText>A réfléchir&nbsp;:</ThemedText>
        <FlatList
            data={noPurchases}
            keyExtractor={(item) => item.date.toString()}
            renderItem={({ item }) => (
                <View>
                    <PurchaseCard name={item.name} price={String(item.price)} date={item.date}></PurchaseCard>
                </View>
            )}
        />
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
