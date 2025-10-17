import { StyleSheet, View, Image } from 'react-native';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Link } from 'expo-router';
import { Fonts } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function TabTwoScreen() {
    const theme = useColorScheme();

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

      <ThemedView style={styles.titleContainer}>
        <Link href="../noPurchases">
          <Link.Trigger>
            <View style={theme == "light" ? styles.CTA_light : styles.CTA_dark}>
              <ThemedText type="CTA" style={{ fontFamily: Fonts.rounded, }}> Achats abandonnés </ThemedText>
            </View>
          </Link.Trigger>
        </Link>
      </ThemedView>

      <ThemedView style={styles.titleContainer}>
        <Link href="../toThinkAbout">
          <Link.Trigger>
            <View style={theme == "light" ? styles.CTA_light : styles.CTA_dark}>
              <ThemedText type="CTA" style={{ fontFamily: Fonts.rounded, }}> En réflexion </ThemedText>
            </View>
          </Link.Trigger>
        </Link>
      </ThemedView>

      <ThemedView style={styles.titleContainer}>
        <Link href="../purchases">
          <Link.Trigger>
            <View style={theme == "light" ? styles.CTA_light : styles.CTA_dark}>
              <ThemedText type="CTA" style={{ fontFamily: Fonts.rounded, }}> Achats réalisés </ThemedText>
            </View>
          </Link.Trigger>
        </Link>
      </ThemedView>

      <ThemedView style={styles.titleContainer}>
        <Link href="../wanted">
          <Link.Trigger>
            <View style={theme == "light" ? styles.CTA_light : styles.CTA_dark}>
              <ThemedText type="CTA" style={{ fontFamily: Fonts.rounded, }}> Liste d'envies </ThemedText>
            </View>
          </Link.Trigger>
        </Link>
      </ThemedView>

    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    gap: 8,
    margin: 5,
  },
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
  saved: {
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    width: 250,
    height: 250,
    borderRadius: '100%',
    backgroundColor: '#9dcea4ff',
  }, 
  CTA_light: {
    width: '100%',
    borderWidth: 2,
    borderColor: '#e4976aff',
    borderRadius: 8,
    textAlign: 'center',
    padding: 10,
  },
  CTA_dark: {
    width: '100%',
    borderWidth: 2,
    borderRadius: 8,
    textAlign: 'center',
    padding: 10,
    borderColor: "hsla(27, 98%, 35%, 1.00)",
  }
});
