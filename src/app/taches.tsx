import { Link } from "expo-router";
import { useState } from "react";
import {
    FlatList,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { tachesInitiales } from "../../data/taches";

export default function Taches() {
  const [recherche, setRecherche] = useState("");
  const [filtreEtat, setFiltreEtat] = useState("toutes"); // toutes | a-faire | terminees
  const [filtrePriorite, setFiltrePriorite] = useState("toutes"); // toutes | basse | moyenne | haute

  const tachesFiltrees = tachesInitiales.filter((t) => {
    if (recherche && !t.titre.toLowerCase().includes(recherche.toLowerCase()))
      return false;
    if (filtreEtat === "a-faire" && t.termine) return false;
    if (filtreEtat === "terminees" && !t.termine) return false;
    if (filtrePriorite !== "toutes" && t.priorite !== filtrePriorite)
      return false;
    return true;
  });

  return (
    <View style={styles.container}>
      <Text style={styles.titre}>Tâches</Text>

      <TextInput
        style={styles.search}
        placeholder="Rechercher par titre..."
        value={recherche}
        onChangeText={setRecherche}
      />

      <View style={styles.row}>
        {["toutes", "a-faire", "terminees"].map((e) => (
          <TouchableOpacity
            key={e}
            onPress={() => setFiltreEtat(e)}
            style={[styles.filtre, filtreEtat === e && styles.filtreActif]}
          >
            <Text style={filtreEtat === e ? styles.filtreTextActif : {}}>
              {e === "toutes"
                ? "Toutes"
                : e === "a-faire"
                  ? "À faire"
                  : "Terminées"}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.row}>
        {["toutes", "basse", "moyenne", "haute"].map((p) => (
          <TouchableOpacity
            key={p}
            onPress={() => setFiltrePriorite(p)}
            style={[styles.filtre, filtrePriorite === p && styles.filtreActif]}
          >
            <Text style={filtrePriorite === p ? styles.filtreTextActif : {}}>
              {p === "toutes" ? "Toutes prio" : p}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {tachesFiltrees.length === 0 ? (
        <Text style={styles.vide}>Aucun résultat</Text>
      ) : (
        <FlatList
          data={tachesFiltrees}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <Link href={`/detail?id=${item.id}`} asChild>
              <TouchableOpacity style={styles.tache}>
                <Text style={styles.tacheTitre}>
                  {item.titre} {item.termine ? "✅" : ""}
                </Text>
                <Text>
                  {item.module} - {item.dateLimite} - {item.priorite}
                </Text>
              </TouchableOpacity>
            </Link>
          )}
        />
      )}

      <Link href="/formulaire" asChild>
        <TouchableOpacity style={styles.bouton}>
          <Text style={styles.boutonText}>+ Nouvelle tâche</Text>
        </TouchableOpacity>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#f5f5f5" },
  titre: { fontSize: 26, fontWeight: "bold", marginTop: 20, marginBottom: 10 },
  search: {
    backgroundColor: "white",
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
  },
  row: { flexDirection: "row", flexWrap: "wrap", gap: 6, marginBottom: 10 },
  filtre: {
    backgroundColor: "white",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
  },
  filtreActif: { backgroundColor: "#4CAF50" },
  filtreTextActif: { color: "white", fontWeight: "bold" },
  tache: {
    backgroundColor: "white",
    padding: 12,
    borderRadius: 10,
    marginBottom: 8,
  },
  tacheTitre: { fontWeight: "bold", fontSize: 16 },
  vide: { textAlign: "center", marginTop: 40, color: "#888", fontSize: 16 },
  bouton: {
    backgroundColor: "#4CAF50",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },
  boutonText: { color: "white", fontWeight: "bold" },
});
