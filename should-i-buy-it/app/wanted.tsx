/*
Bouton : définir une date pour retenter le questionnaire avec envoi de notification : icône cloche
*/

import React, { useState } from "react";
import { StyleSheet, View, TouchableOpacity , FlatList, Alert, TextInput, Button  } from "react-native";
import { RefreshCw, X } from "lucide-react-native";
import { useRouter } from "expo-router";
import { ThemedText } from "@/components/themed-text";
import PurchaseCard from "@/components/purchase";
import { usePurchases } from "./context/purchaseContext";
import uuid from "react-native-uuid";

export default function NewPurchaseScreen() {
  const { purchases, removePurchase, addPurchase  } = usePurchases();
  const wantedPurchases = purchases.filter((p) => p.type === "ENVIE");
  const [showAdd, setShowAdd] = useState<boolean>(false);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const router = useRouter();

  function addToList()
  {
    addPurchase({
        id: uuid.v4().toString(),
        name,
        price: Number(price),
        date: new Date().toISOString(),
        type: "ENVIE",
      });
  }

  return (
    <View style={styles.container}>
        <View style={styles.titleContainer}>
          <ThemedText type="big" style={styles.title}>Liste d'envies</ThemedText>
        </View>
        <TouchableOpacity
          style={styles.CTA}
            onPress={() => setShowAdd(true)}
        >
        <ThemedText type="CTA">Ajouter</ThemedText>
        </TouchableOpacity>

        {showAdd? (
        <View style={styles.modal}>
            <TextInput
                style={styles.input}
                placeholder="Nom de l'achat"
                value={name}
                onChangeText={setName}
            />
            <TextInput
                style={styles.input}
                placeholder="Prix (€). ex: 50.45"
                value={price}
                keyboardType="numeric"
                onChangeText={setPrice}
            />
            <Button title="Ajouter à la liste" onPress={() => {addToList(); setShowAdd(false)}} />
            <Button title="Annuler" onPress={() => {setShowAdd(false)}} />
        </View>) : ("")}
            
        <FlatList
            data={wantedPurchases}
            style={styles.list}
            contentContainerStyle={{alignItems: 'center'}}
            keyExtractor={(item) => item.date}
            renderItem={({ item }) => (
                <View style={styles.item}>
                    <PurchaseCard name={item.name} price={String(item.price)} date={new Date(item.date).toLocaleDateString()}></PurchaseCard>
                    <View style={styles.actions}>
                        {/* Tenter le questionnaire */}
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
    height: '100%',
    overflow: 'scroll',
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
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 15,
    borderRadius: 8,
  },
  modal: {
    width: "80%",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    backgroundColor: "#fff",
    textAlign: "center",
    padding: 10,
    margin: 10,
    position: "relative",
    zIndex: 2,
    gap: 3,
  },
  CTA: {
    width: '85%',
    borderWidth: 2,
    borderColor: '#e4976aff',
    borderRadius: 8,
    textAlign: 'center',
    padding: 10,
    position: 'absolute',
    bottom: 10,
  },
});