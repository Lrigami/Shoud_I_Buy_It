import { Text, View, Button } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { results } from "../results";
import { usePurchases } from "./context/purchaseContext";

export default function ResultScreen() {
  const { resultId, name, price } = useLocalSearchParams<{ resultId: string; name: string; price: string }>();
  const { addPurchase } = usePurchases();
  const result = results[resultId];

  const handleSave = () => {
    if (!name || !price || !resultId) return;
    addPurchase({
      id: Number(usePurchases.length + 1),
      name,
      price: Number(price),
      date: new Date(), //.toISOString(),
      type: result.type
    });
    alert("Achat sauvegardé !");
  };

  if (!result) {
    return <Text>Résultat inconnu</Text>;
  }

  return (
    <View>
      <Text>{result.name}</Text>
      <Text>{result.text}</Text>
      <Button title="Sauvegarder cet achat" onPress={handleSave} />
    </View>
  );
}