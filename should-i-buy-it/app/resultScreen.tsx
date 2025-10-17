import { View, StyleSheet } from "react-native";
import { useLocalSearchParams, Link } from "expo-router";
import { results } from "../results";
import { usePurchases } from "./context/purchaseContext";
import { useEffect } from "react";
import { ThemedText } from "@/components/themed-text";
import { useColorScheme } from '@/hooks/use-color-scheme';
import uuid from "react-native-uuid";

export default function ResultScreen() {
  const { resultId, name, price, id } = useLocalSearchParams<{ resultId: string; name: string; price: string; id?:string }>();
  const theme = useColorScheme();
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
    <View style={styles.container}>
      <ThemedText style={styles.result}>{result.name}</ThemedText>
      <ThemedText style={styles.text}>{result.text}</ThemedText>
      <Link href="/(tabs)" style={styles.btnContainer}>
        <Link.Trigger >
          <View style={theme == "light" ? styles.CTA_light : styles.CTA_dark}>          
            <ThemedText type="CTA" >Accueil</ThemedText>
          </View>
        </Link.Trigger>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 50,
    padding: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  result: {
    fontSize: 32,
    textAlign: "center",
    lineHeight: 50,
    marginBottom: 20,
    color: '#c4581aff',
  },
  text: {
    fontSize: 18,
    textAlign: "justify",
    marginBottom: 20,
    lineHeight: 30,
  },
  btnContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 15,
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
    gap: 8,
    justifyContent: 'center',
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
    gap: 8,
    justifyContent: "center",
  }
});