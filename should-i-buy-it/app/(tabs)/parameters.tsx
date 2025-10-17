import { StyleSheet, TextInput, View, Image } from 'react-native';
import React, { useState } from "react";
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useSettings } from "../context/settingsContext";
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function Paramters() {
  const [username, setUsername] = useState('User');
  const { hourlyWage, setHourlyWage} = useSettings();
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

      <ThemedView>
        <ThemedText type="big">Nom d'utilisateur&nbsp;:&nbsp;</ThemedText>
        <TextInput
          placeholder='Username'
          placeholderTextColor={theme == "light" ? "#1a1a1aff" : "#8a8a8aff"}
          style={theme == "light" ? styles.input_light : styles.input_dark}
          onChangeText={setUsername}
          value={username}
        />
      </ThemedView>

      <ThemedView>
        <ThemedText type="big">
          Taux horaire&nbsp;:&nbsp;
        </ThemedText>
        <TextInput
          placeholder='9.4'
          placeholderTextColor={theme == "light" ? "#1a1a1aff" : "#8a8a8aff"}
          style={theme == "light" ? styles.input_light : styles.input_dark}
          value={hourlyWage.toString()}
          onChangeText={(text) => setHourlyWage(Number(text))}
        />
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  input_light: {
    height: 40,
    margin: 12,
    borderWidth: 1,
    padding: 10,
    borderColor: '#e4976aff',
    borderRadius: 8,
    color: '#1a1a1aff',
  },
  input_dark: {
    height: 40,
    margin: 12,
    borderWidth: 1,
    padding: 10,
    borderColor: "hsla(27, 98%, 35%, 1.00)",
    borderRadius: 8,
    color: "#d8d8d8ff"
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
  CTA: {
    width: '100%',
    borderWidth: 2,
    borderColor: '#FD7E14',
    borderRadius: 8,
    textAlign: 'center',
    padding: 10,
  },
});
