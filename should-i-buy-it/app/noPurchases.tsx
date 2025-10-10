import React from "react";
import { StyleSheet, View, TouchableOpacity, FlatList, Alert  } from "react-native";
import { ArrowRight, RefreshCw } from "lucide-react-native";
import { useRouter } from "expo-router";
import { ThemedText } from "@/components/themed-text";
import PurchaseCard from "@/components/purchase";
import { usePurchases } from "./context/purchaseContext";

export default function NotPurchased() {
    const { purchases, updatePurchase } = usePurchases();
    const noPurchases = purchases.filter((p) => p.type === "NONACHAT");
    const router = useRouter();

  return (
    <View style={styles.container}>
        <ThemedText>Achats abandonnés&nbsp;:</ThemedText>
        <FlatList
            data={noPurchases}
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
                                    { text: "Achats effectués", onPress: () => updatePurchase(item.date, { type: "ACHAT" }) },
                                    { text: "A réfléchir", onPress: () => updatePurchase(item.date, { type: "REFLECHIR" }) },
                                    { text: "Abandonnés", onPress: () => updatePurchase(item.date, { type: "NONACHAT" }) },
                                    { text: "Annuler", style: "cancel" },
                                ]
                            );
                        }}>
                            <ArrowRight size={24} color="green" />
                        </TouchableOpacity>

                        {/* Retenter questionnaire */}
                        <TouchableOpacity
                            onPress={() =>
                            router.push({
                                pathname: "/questionScreen",
                                params: { name: item.name, price: String(item.price) },
                            })
                            }
                        >
                            <RefreshCw size={24} color="blue" />
                        </TouchableOpacity>
                    </View>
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
  item: {
    marginBottom: 20,
  },
  actions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 16,
    marginTop: 8,
  },
});
