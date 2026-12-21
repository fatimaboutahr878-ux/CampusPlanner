import { router } from "expo-router";
import { useState } from "react";
import {
    Alert,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

export default function Formulaire() {
  const [titre, setTitre] = useState("");
  const [module, setModule] = useState("");
  const [dateLimite, setDateLimite] = useState("2026-12-30");
  const [priorite, setPriorite] = useState("moyenne");
  const [erreur, setErreur] = useState("");

  const sauvegarder = () => {
    // Validation - hiya li talb prof
    if (!titre.trim() || !module.trim()) {
      setErreur("Titre et module obligatoires");
      return;
    }
    if (isNaN(Date.parse(dateLimite))) {
      setErreur("Date invalide. Exemple: 2026-12-30");
      return;
    }
    setErreur("");
    Alert.alert("Succès", `Tâche "${titre}" ajoutée !`, [
      { text: "OK", onPress: () => router.back() },
    ]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titre}>Nouvelle tâche</Text>

      {erreur !== "" && <Text style={styles.erreur}>{erreur}</Text>}

      <Text style={styles.label}>Titre *</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex: TP React Native"
        value={titre}
        onChangeText={setTitre}
      />

      <Text style={styles.label}>Module *</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex: Dev Mobile"
        value={module}
        onChangeText={setModule}
      />

      <Text style={styles.label}>Date limite (AAAA-MM-JJ) *</Text>
      <TextInput
        style={styles.input}
        placeholder="2026-12-30"
        value={dateLimite}
        onChangeText={setDateLimite}
      />

      <Text style={styles.label}>Priorité</Text>
      <View style={styles.row}>
        {["basse", "moyenne", "haute"].map((p) => (
          <TouchableOpacity
            key={p}
            onPress={() => setPriorite(p)}
            style={[styles.prio, priorite === p && styles.prioActif]}
          >
            <Text style={priorite === p ? styles.prioTextActif : {}}>{p}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.bouton} onPress={sauvegarder}>
        <Text style={styles.boutonText}>Sauvegarder</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#f5f5f5" },
  titre: { fontSize: 24, fontWeight: "bold", marginTop: 10, marginBottom: 16 },
  label: { fontWeight: "bold", marginTop: 12, marginBottom: 4 },
  input: { backgroundColor: "white", padding: 12, borderRadius: 10 },
  erreur: {
    backgroundColor: "#ffe0e0",
    color: "red",
    padding: 10,
    borderRadius: 8,
    fontWeight: "bold",
  },
  row: { flexDirection: "row", gap: 8 },
  prio: {
    backgroundColor: "white",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
  },
  prioActif: { backgroundColor: "#4CAF50" },
  prioTextActif: { color: "white", fontWeight: "bold" },
  bouton: {
    backgroundColor: "#4CAF50",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 24,
  },
  boutonText: { color: "white", fontWeight: "bold", fontSize: 16 },
});
