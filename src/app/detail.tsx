import { router, useLocalSearchParams } from "expo-router";
import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { tachesInitiales } from "../../data/taches";

export default function Detail() {
  const { id } = useLocalSearchParams();
  const tache = tachesInitiales.find((t) => t.id === id);
  const aujourdhui = new Date().toISOString().split("T")[0];

  if (!tache)
    return (
      <View style={styles.container}>
        <Text>Tâche introuvable</Text>
      </View>
    );

  const enRetard = !tache.termine && tache.dateLimite < aujourdhui;

  return (
    <View style={styles.container}>
      <Text style={styles.titre}>{tache.titre}</Text>
      <Text style={styles.info}>Module: {tache.module}</Text>
      <Text style={styles.info}>Date limite: {tache.dateLimite}</Text>
      <Text style={styles.info}>Priorité: {tache.priorite}</Text>
      <Text style={styles.info}>
        Statut: {tache.termine ? "✅ Terminée" : "⏳ À faire"}
      </Text>
      {enRetard && <Text style={styles.retard}>⚠️ EN RETARD</Text>}

      <TouchableOpacity
        style={[styles.bouton, { backgroundColor: "#2196F3" }]}
        onPress={() =>
          Alert.alert(
            "Info",
            "Fonctionnalité Terminer / Rouvrir - à relier au serveur",
          )
        }
      >
        <Text style={styles.boutonText}>
          {tache.termine ? "Rouvrir la tâche" : "Marquer comme terminée"}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.bouton, { backgroundColor: "#FF9800" }]}
        onPress={() => router.push("/formulaire")}
      >
        <Text style={styles.boutonText}>Modifier</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.bouton, { backgroundColor: "#F44336" }]}
        onPress={() => {
          Alert.alert("Confirmation", "Voulez-vous supprimer cette tâche ?", [
            { text: "Annuler" },
            {
              text: "Supprimer",
              onPress: () => {
                Alert.alert("Supprimée");
                router.back();
              },
            },
          ]);
        }}
      >
        <Text style={styles.boutonText}>Supprimer</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#f5f5f5" },
  titre: { fontSize: 26, fontWeight: "bold", marginTop: 10, marginBottom: 12 },
  info: {
    fontSize: 16,
    backgroundColor: "white",
    padding: 12,
    borderRadius: 10,
    marginBottom: 8,
  },
  retard: { color: "red", fontWeight: "bold", fontSize: 16, marginVertical: 8 },
  bouton: {
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },
  boutonText: { color: "white", fontWeight: "bold" },
});
