import { Stack } from "expo-router";

export default function Layout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Accueil" }} />
      <Stack.Screen name="taches" options={{ title: "Tâches" }} />
      <Stack.Screen name="formulaire" options={{ title: "Formulaire" }} />
      <Stack.Screen name="detail" options={{ title: "Détail" }} />
      <Stack.Screen name="echeances" options={{ title: "Échéances" }} />
      <Stack.Screen name="explore" options={{ title: "Explore" }} />
    </Stack>
  );
}
