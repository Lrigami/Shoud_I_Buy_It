import React from "react";
import { StyleSheet, View, FlatList, TouchableOpacity, Alert } from "react-native";
import { ArrowRight, X } from "lucide-react-native";
import { ThemedText } from "@/components/themed-text";
import PurchaseCard from "@/components/purchase";
import { usePurchases } from "./context/purchaseContext";

export default function Purchased() {
    const { purchases, updatePurchase, removePurchase } = usePurchases();
    const okPurchases = purchases.filter((p) => p.type === "ACHAT");

  return (
    <View style={styles.container}>
        <View style={styles.titleContainer}>
          <ThemedText type="big" style={styles.title}>Achats réalisés</ThemedText>
        </View>
        <FlatList
            data={okPurchases}
            style={styles.list}
            contentContainerStyle={{alignItems: 'center'}}
            keyExtractor={(item) => item.date}
            renderItem={({ item }) => (
                <View style={styles.item}>
                    <PurchaseCard name={item.name} price={String(item.price)} date={new Date(item.date).toLocaleDateString()}></PurchaseCard>
                    <View style={styles.actions}>
                        {/* Déplacer vers liste ACHAT */}
                        <TouchableOpacity 
                            onPress={() => {
                              Alert.alert(
                                "Déplacer l'achat",
                                "Choisis une nouvelle liste",
                                [
                                    { text: "A réfléchir", onPress: () => updatePurchase(item.date, { type: "REFLECHIR" }) },
                                    { text: "Abandonnés", onPress: () => updatePurchase(item.date, { type: "NONACHAT" }) },
                                    { text: "Annuler", style: "cancel" },
                                ]
                              );
                            }}>
                            <ArrowRight size={24} color="green" />
                        </TouchableOpacity>

                        <TouchableOpacity
                            onPress={() => {
                              Alert.alert(
                                `Supprimer cet élément ?`,
                                "Cette action est irréversible.",
                                [
                                  { text: "Oui", onPress: () => removePurchase(item.date) },
                                  { text: "Non", style: "cancel" },
                                ]
                              );
                            }}>
                            <X size={24} color="red" />
                        </TouchableOpacity>
                    </View>
                </View>
            )}
        />
    </View>
  );
}

export const screenOptions = {
  headerShown: false,
};

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: 'center',
    width: '100%',
  },
  titleContainer: {
    width: '100%',
    padding: 20,
    paddingTop: 50,
    paddingBottom: 30,
    backgroundColor: '#e4976aff',
    alignItems: "center",
  },
  title: {
    color: '#fff',
  },
  subtext: {
    fontSize: 14,
    textAlign: "center",
    marginBottom: 20,
    color: "#666",
  },
  list: {
    width: '100%',
    flexDirection: 'column',
    gap: 8,
  },
  item: {
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: "#fff",
    borderRadius: 10,
    width: 300,
    margin: 10,
    justifyContent: "center",
    height: 'auto',
  },
  actions: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 10,
    gap: 28,
  },
});