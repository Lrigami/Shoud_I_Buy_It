import { StyleSheet } from 'react-native';

import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Link } from 'expo-router';
import { Fonts } from '@/constants/theme';

export default function TabTwoScreen() {
  return (
    <ParallaxScrollView
          headerBackgroundColor={{ light: '#fffde3ff', dark: '#296881ff' }}
          headerImage={
            // Uncomment and use the Image component if needed
            // <Image
            //   source={require('@/assets/images/partial-react-logo.png')}
            //   style={styles.reactLogo}
            // />
            <ThemedText style={styles.reactLogo}>
              Should I Buy it?
            </ThemedText>
          }>

      <ThemedView style={styles.titleContainer}>
        <Link href="../noPurchases">
          <Link.Trigger>
            <ThemedText type="title" style={{ fontFamily: Fonts.rounded, }}> Achats abandonnés </ThemedText>
          </Link.Trigger>
        </Link>
      </ThemedView>

      <ThemedView style={styles.titleContainer}>
        <Link href="../toThinkAbout">
          <Link.Trigger>
            <ThemedText type="title" style={{ fontFamily: Fonts.rounded, }}> En réflexion </ThemedText>
          </Link.Trigger>
        </Link>
      </ThemedView>

      <ThemedView style={styles.titleContainer}>
        <Link href="../purchases">
          <Link.Trigger>
            <ThemedText type="title" style={{ fontFamily: Fonts.rounded, }}> Achats </ThemedText>
          </Link.Trigger>
        </Link>
      </ThemedView>

    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    color: '#808080',
    bottom: -90,
    left: -35,
    position: 'absolute',
  },
  titleContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
});
