/*
Bouton : définir une date pour retenter le questionnaire avec envoi de notification : icône cloche
*/

import React from "react";
import { StyleSheet, View, TouchableOpacity , FlatList, Alert  } from "react-native";
import { FolderSync, RefreshCw, Bell, Trash2 } from "lucide-react-native";
import { useRouter } from "expo-router";
import { ThemedText } from "@/components/themed-text";
import PurchaseCard from "@/components/purchase";
import { usePurchases } from "./context/purchaseContext";
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function ThinkAbout() {
    const { purchases, updatePurchase, removePurchase  } = usePurchases();
    const thinkAboutPurchases = purchases.filter((p) => p.type === "REFLECHIR");
    const router = useRouter();
    const theme = useColorScheme();

  return (
    <View style={styles.container}>
      <View style={styles.titleContainer} backgroundColor={theme == "light" ? "hsla(129, 33%, 80%, 1.00)" : "hsla(129, 33%, 35%, 1.00)"}>        
        <ThemedText type="big">A réfléchir</ThemedText>
      </View>

        <FlatList
            data={thinkAboutPurchases}
            style={styles.list}
            contentContainerStyle={{alignItems: 'center'}}
            keyExtractor={(item) => item.date}
            renderItem={({ item }) => (
                <View style={theme == "light" ? styles.item_light : styles.item_dark}>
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
                                        { text: "Abandonnés", onPress: () => updatePurchase(item.date, { type: "NONACHAT" }) },
                                        { text: "Annuler", style: "cancel" },
                                    ]
                                );
                            }}>
                            <FolderSync size={24} color="#008d52ff"/>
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
                            <RefreshCw size={24} color="#008d52ff" />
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
                            <Trash2 size={24} color="#FD7E14" />
                        </TouchableOpacity>

                        {/* Définir notification */}
                        {/* <TouchableOpacity onPress={() => scheduleNotification(item)}>
                            <Bell size={24} color="orange" />
                        </TouchableOpacity> */}
                    </View>
                </View>
            )}
        />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: 'center',
    width: '100%',
    marginBottom: 110,
  },
  titleContainer: {
    width: '100%',
    padding: 20,
    paddingTop: 50,
    paddingBottom: 30,
    backgroundColor: '#e4976aff',
    alignItems: "center",
    marginBottom: 10,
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
  item_light: {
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
    padding: 5,
  },
  item_dark: {
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: '#363636ff',
    borderWidth: 1,
    borderColor: "#363636ff",
    borderRadius: 10,
    width: 300,
    margin: 10,
    justifyContent: "center",
    height: 'auto',
    padding: 5,
  },
  actions: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 10,
    gap: 28,
  },
});