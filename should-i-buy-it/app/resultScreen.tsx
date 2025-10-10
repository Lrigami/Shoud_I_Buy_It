import { View } from "react-native";
import { useLocalSearchParams, Link } from "expo-router";
import { results } from "../results";
import { usePurchases } from "./context/purchaseContext";
import { useEffect } from "react";
import { ThemedText } from "@/components/themed-text";
import uuid from "react-native-uuid";

export default function ResultScreen() {
  const { resultId, name, price, id } = useLocalSearchParams<{ resultId: string; name: string; price: string; id?:string }>();
  
  const { addPurchase, updatePurchase } = usePurchases();
  const result = results[resultId];

  useEffect(() => {
  if (result && name && price) {
    if (id) {
      updatePurchase(id, {
        name,
        price: Number(price),
        date: new Date().toISOString(),
        type: result.type,
      });
    } else {
      addPurchase({
        id: uuid.v4().toString(),
        name,
        price: Number(price),
        date: new Date().toISOString(),
        type: result.type,
      });
    }
  }
}, [result, name, price, id]);

  if (!result) {
    return <ThemedText>Résultat inconnu</ThemedText>;
  }

  return (
    <View>
      <ThemedText>{result.name}</ThemedText>
      <ThemedText>{result.text}</ThemedText>
      <Link href="/(tabs)">
        <Link.Trigger>
          <ThemedText type="subtitle">Retour à l'accueil</ThemedText>
        </Link.Trigger>
      </Link>
    </View>
  );
}