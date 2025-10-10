import { Text, View } from "react-native";
import { results } from "../results";
import { useLocalSearchParams } from "expo-router";

export default function ResultScreen() {
  const { resultId } = useLocalSearchParams<{ resultId: string }>();
  const result = resultId ? results[resultId] : null;

  return (
    <View>
      {result ? (
        <>
          <Text>{result.name}</Text>
          <Text>{result.text}</Text>
        </>
      ) : (
        <Text>Résultat inconnu</Text>
      )}
    </View>
  );
}
