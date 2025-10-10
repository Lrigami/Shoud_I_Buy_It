/*
Récupérer tous les achats catégorisés comme "purchased" et afficher autant de composant <purchase> correspondant avec tous les paramètres nécessaires (nom, prix, date)
*/

import React from "react";
import { StyleSheet, View, FlatList  } from "react-native";
import { ThemedText } from "@/components/themed-text";
import PurchaseCard from "@/components/purchase";
import { usePurchases } from "./context/purchaseContext";

export default function NotPurchased() {
    const { purchases } = usePurchases();
    const okPurchases = purchases.filter((p) => p.type === "ACHAT");

  return (
    <View style={styles.container}>
        <ThemedText>A réfléchir&nbsp;:</ThemedText>
        <FlatList
            data={okPurchases}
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