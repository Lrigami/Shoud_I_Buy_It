import { StyleSheet, View, Image } from 'react-native';
import { useState, useEffect } from 'react';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { Plus } from "lucide-react-native";
import { Link } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { usePurchases } from "../context/purchaseContext";
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function HomeScreen() {
  const [total, setTotal] = useState(0);
  const { purchases } = usePurchases();
  const noPurchases = purchases.filter((p) => p.type === "NONACHAT");
  const theme = useColorScheme();

  useEffect(() => {
    const totalAmount = noPurchases.reduce((acc, p) => acc + p.price, 0).toFixed(2);
    setTotal(Number(totalAmount));
  }, [noPurchases]);

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: "hsla(129, 33%, 80%, 1.00)", dark: 'hsla(129, 33%, 65%, 1.00)' }}
      headerImage={
        <View style={styles.header}>
          {theme == "light" ? 
            (<Image
              source={require('@/assets/images/money-jar-orange.png')}
              style={styles.logo}
            />) : (
            <Image
              source={require('@/assets/images/money-jar-orange-dark.png')}
              style={styles.logo}
            />
            )}
          <ThemedText style={styles.headerText}>
            Should I Buy it?
          </ThemedText>
        </View>
      }>

      <ThemedView style={styles.container}>
        <Link href="../newPurchase">
          <Link.Trigger>
            <View style={theme == "light" ? styles.CTA_light : styles.CTA_dark}>
              <Plus size={40} color={theme == "light" ? "#1a1a1aff" : "#ECEDEE"}/>
              <ThemedText type="CTA">Nouvel achat</ThemedText>
            </View>
          </Link.Trigger>
        </Link>
      </ThemedView>

      <ThemedView style={styles.savedContainer}>
        <View style={theme == "light" ? styles.saved_light : styles.saved_dark}>
          <ThemedText type="big">
            {total}€
          </ThemedText>
          <ThemedText type="defaultSemiBold">
            économisés
          </ThemedText>
        </View>
      </ThemedView>

    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  header: {
    bottom: 0,
    left: 0,
    flexDirection: 'column',
    height: '100%',
    width: '100%',
  },
  container: {
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 20,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  logo: {
    height: 100,
    width: 100,
    bottom: 0,
    right: 0,
    position: 'absolute',
  },
  headerText: {
    position: 'absolute',
    fontSize: 80,
    fontWeight: 'bold',
    lineHeight: 80,
    color: '#fff',
    textDecorationColor: '#000',
    textShadowColor: "#517056",
    textShadowRadius: 2,
    textShadowOffset: { width: 1, height: 1},
    zIndex: 4,
    top: 60,
    height: '100%',
  },
  savedContainer: {
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
  },
  saved_light: {
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    width: 250,
    height: 250,
    borderRadius: '100%',
    borderWidth: 5,
    borderColor: '#9dcea4ff',
  }, 
  saved_dark: {
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    width: 250,
    height: 250,
    borderRadius: '100%',
    borderWidth: 5,
    borderColor: 'hsla(129, 33%, 50%, 1.00)',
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
  }
});
