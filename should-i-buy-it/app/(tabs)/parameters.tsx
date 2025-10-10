import { StyleSheet, TextInput } from 'react-native';
import React, { useState } from "react";
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useSettings } from "../context/settingsContext";

export default function Paramters() {
  const [username, setUsername] = useState('User');
  const { hourlyWage, setHourlyWage } = useSettings();

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#fffde3ff', dark: '#296881ff' }}
      headerImage={
        <ThemedText style={styles.reactLogo}>
          Paramètres
        </ThemedText>
      }>

      <ThemedView style={styles.titleContainer}>
        <ThemedText type="subtitle">Nom d'utilisateur&nbsp;:&nbsp;</ThemedText>
        <TextInput
          style={styles.input}
          onChangeText={setUsername}
          value={username}
        />
      </ThemedView>

      <ThemedView style={styles.stepContainer}>
        <ThemedText>
          Taux horaire&nbsp;:&nbsp;
        </ThemedText>
        <TextInput
          value={hourlyWage.toString()}
          onChangeText={(text) => setHourlyWage(Number(text))}
        />
      </ThemedView>

      <ThemedView style={styles.stepContainer}>
        <ThemedText type="defaultSemiBold">Thème de l'application&nbsp;:&nbsp;</ThemedText>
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
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
  input: {
    height: 40,
    margin: 12,
    borderWidth: 1,
    padding: 10,
  },
});
