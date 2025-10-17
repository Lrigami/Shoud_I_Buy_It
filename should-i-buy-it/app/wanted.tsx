/*
Bouton : définir une date pour retenter le questionnaire avec envoi de notification : icône cloche
*/

import React, { useState } from "react";
import { StyleSheet, View, TouchableOpacity , FlatList, Alert, TextInput, KeyboardAvoidingView, Platform  } from "react-native";
import { RefreshCw, Trash2, Plus } from "lucide-react-native";
import { useRouter } from "expo-router";
import { ThemedText } from "@/components/themed-text";
import PurchaseCard from "@/components/purchase";
import { usePurchases } from "./context/purchaseContext";
import uuid from "react-native-uuid";
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function NewPurchaseScreen() {
  const { purchases, removePurchase, addPurchase  } = usePurchases();
  const wantedPurchases = purchases.filter((p) => p.type === "ENVIE");
  const [showAdd, setShowAdd] = useState<boolean>(false);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const router = useRouter();
  const theme = useColorScheme();

  function addToList()
  {
    addPurchase({
        id: uuid.v4().toString(),
        name,
        price: Number(price),
        date: new Date().toISOString(),
        type: "ENVIE",
      });
    setName("");
    setPrice("");
  }

  return (
    <View style={styles.container}>
        <View style={styles.titleContainer} backgroundColor={theme == "light" ? "hsla(129, 33%, 80%, 1.00)" : "hsla(129, 33%, 35%, 1.00)"}>
          <ThemedText type="big">Liste d'envies</ThemedText>
        </View>

        {showAdd? (
          <KeyboardAvoidingView
              behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
              style={styles.avoiding}>
                <View style={theme == "light" ? styles.modal_light : styles.modal_dark}>
                    <TextInput
                        style={theme == "light" ? styles.input_light : styles.input_dark}
                        placeholder="Nom de l'achat"
                        placeholderTextColor={theme == "light" ? "#1a1a1aff" : "#8a8a8aff"}
                        value={name}
                        onChangeText={setName}
                    />
                    <TextInput
                        style={theme == "light" ? styles.input_light : styles.input_dark}
                        placeholder="Prix (€). ex: 50.45"
                        placeholderTextColor={theme == "light" ? "#1a1a1aff" : "#8a8a8aff"}
                        value={price}
                        keyboardType="numeric"
                        onChangeText={setPrice}
                    />
                    <TouchableOpacity style={theme == "light" ? styles.CTA_modal_light : styles.CTA_modal_dark} onPress={() => {addToList(); setShowAdd(false)}}>
                      <ThemedText type="subtitle">Ajouter à la liste</ThemedText>
                    </TouchableOpacity>
                    <TouchableOpacity style={theme == "light" ? styles.CTA_secondary_light : styles.CTA_secondary_dark} onPress={() => {setShowAdd(false); setName(""); setPrice("")}}>
                      <ThemedText type="subtitle">Annuler</ThemedText>
                    </TouchableOpacity>
                </View>
            </KeyboardAvoidingView>) : ("")}
            
        <FlatList
            data={wantedPurchases}
            style={styles.list}
            contentContainerStyle={{alignItems: 'center'}}
            keyExtractor={(item) => item.date}
            renderItem={({ item }) => (
                <View style={theme == "light" ? styles.item_light : styles.item_dark}>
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

        <TouchableOpacity
          style={theme == "light" ? styles.CTA_light : styles.CTA_dark}
            onPress={() => setShowAdd(true)}
        >
          <Plus size={40} color={theme == "light" ? "#1a1a1aff" : "#ECEDEE"}/>
          <ThemedText type="CTA" >Ajouter</ThemedText>
        </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  avoiding:{
    alignItems: "center",
  }, 
  container: {
    alignItems: "center",
    justifyContent: 'center',
    width: '100%',
    height: '100%',
    marginBottom: 250,
  },
  titleContainer: {
    width: '100%',
    padding: 20,
    paddingTop: 50,
    paddingBottom: 30,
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
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginBottom: 15,
    borderRadius: 8,
  },
  modal_light: {
    width: 298,
    borderWidth: 1,
    borderColor: "#FD7E14",
    borderRadius: 8,
    backgroundColor: "#fff",
    textAlign: "center",
    alignItems: "center",
    padding: 10,
    margin: 10,
    marginTop: 20,
    position: 'absolute',
    zIndex: 2,
    gap: 3,
  },
  modal_dark: {
    width: 298,
    borderWidth: 1,
    borderColor: "hsla(27, 98%, 35%, 1.00)",
    borderRadius: 8,
    backgroundColor: "#363636ff",
    textAlign: "center",
    alignItems: "center",
    padding: 10,
    margin: 10,
    marginTop: 20,
    position: "absolute",
    zIndex: 2,
    gap: 3,
  },
  CTA_light: {
    borderWidth: 2,
    borderColor: "#FD7E14",
    backgroundColor: "#FD7E14",
    width: 250,
    borderRadius: 50,
    textAlign: 'center',
    padding: 10,
    flexDirection: 'row',
    gap: 16,
    justifyContent: 'center',
    position: 'fixed',
    bottom: 70,
    zIndex: 3,
  },
  CTA_dark: {
    borderWidth: 2,
    borderColor: "hsla(27, 98%, 35%, 1.00)",
    backgroundColor: "hsla(27, 98%, 35%, 1.00)",
    width: 250,
    borderRadius: 50,
    textAlign: 'center',
    padding: 10,
    flexDirection: 'row',
    gap: 16,
    justifyContent: "center",
    position: 'fixed',
    bottom: 70,
    zIndex: 3,
  },
  CTA_modal_light: {
    borderWidth: 2,
    borderColor: "#FD7E14",
    backgroundColor: "#FD7E14",
    width: 250,
    borderRadius: 50,
    textAlign: 'center',
    padding: 10,
    marginBottom: 10,
    flexDirection: 'row',
    gap: 16,
    justifyContent: 'center',
  },
  CTA_modal_dark: {
    borderWidth: 2,
    borderColor: "hsla(27, 98%, 35%, 1.00)",
    backgroundColor: "hsla(27, 98%, 35%, 1.00)",
    width: 250,
    borderRadius: 50,
    textAlign: 'center',
    padding: 10,
    marginBottom: 10,
    flexDirection: 'row',
    gap: 16,
    justifyContent: "center",
  },
  CTA_secondary_light: {
    borderWidth: 2,
    borderColor: "#FD7E14",
    width: 250,
    borderRadius: 50,
    textAlign: 'center',
    padding: 10,
    flexDirection: 'row',
    gap: 16,
    justifyContent: 'center',
  },
  CTA_secondary_dark: {
    borderWidth: 2,
    borderColor: "hsla(27, 98%, 35%, 1.00)",
    width: 250,
    borderRadius: 50,
    textAlign: 'center',
    padding: 10,
    flexDirection: 'row',
    gap: 16,
    justifyContent: "center",
  },
  input_light: {
    height: 40,
    width: '95%',
    margin: 12,
    borderWidth: 1,
    padding: 10,
    borderColor: '#e4976aff',
    borderRadius: 8,
    color: '#1a1a1aff',
  },
  input_dark: {
    height: 40,
    width: "95%",
    margin: 12,
    borderWidth: 1,
    padding: 10,
    borderColor: "hsla(27, 98%, 35%, 1.00)",
    borderRadius: 8,
    color: "#d8d8d8ff"
  },
});