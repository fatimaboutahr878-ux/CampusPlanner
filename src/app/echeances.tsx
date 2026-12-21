import { FlatList, StyleSheet, Text, View } from "react-native";
import { tachesInitiales } from "../../data/taches";

export default function Echeances() {
  const aujourdhui = new Date().toISOString().split("T")[0];
  const triees = [...tachesInitiales].sort((a, b) =>
    a.dateLimite.localeCompare(b.dateLimite),
  );

  return (
    <View style={styles.container}>
      <Text style={styles.titre}>Échéances</Text>
      <Text style={styles.sous}>
        Triées par date - les plus proches d'abord
      </Text>
      <FlatList
        data={triees}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => {
          const retard = !item.termine && item.dateLimite < aujourdhui;
          return (
            <View
              style={[
                styles.tache,
                retard && { borderColor: "red", borderWidth: 2 },
              ]}
            >
              <Text style={styles.tacheTitre}>
                {item.titre} {item.termine ? "✅" : ""}
              </Text>
              <Text>
                {item.module} - {item.dateLimite}
              </Text>
              {retard && (
                <Text style={{ color: "red", fontWeight: "bold" }}>
                  EN RETARD
                </Text>
              )}
            </View>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#f5f5f5" },
  titre: { fontSize: 26, fontWeight: "bold", marginTop: 10 },
  sous: { color: "#666", marginBottom: 12 },
  tache: {
    backgroundColor: "white",
    padding: 12,
    borderRadius: 10,
    marginBottom: 8,
  },
  tacheTitre: { fontWeight: "bold", fontSize: 16 },
});
