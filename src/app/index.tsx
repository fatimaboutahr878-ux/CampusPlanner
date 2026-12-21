import { Link } from "expo-router";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { tachesInitiales } from "../../data/taches";

export default function Accueil() {
  const taches = tachesInitiales;
  const total = taches.length;
  const terminees = taches.filter((t) => t.termine).length;
  const restantes = total - terminees;

  const aujourdhui = new Date().toISOString().split("T")[0];
  const enRetard = taches.filter(
    (t) => !t.termine && t.dateLimite < aujourdhui,
  ).length;
  const taux = total === 0 ? 0 : (100 * terminees) / total;

  const prochaines = [...taches]
    .filter((t) => !t.termine)
    .sort((a, b) => a.dateLimite.localeCompare(b.dateLimite))
    .slice(0, 3);

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.titre}>CampusPlanner 🎓</Text>
      <Text style={styles.sousTitre}>Organise tes devoirs et examens</Text>

      <View style={styles.row}>
        <View style={styles.carte}>
          <Text style={styles.nombre}>{total}</Text>
          <Text>Total</Text>
        </View>
        <View style={styles.carte}>
          <Text style={styles.nombre}>{terminees}</Text>
          <Text>Terminées</Text>
        </View>
      </View>
      <View style={styles.row}>
        <View style={styles.carte}>
          <Text style={styles.nombre}>{restantes}</Text>
          <Text>Restantes</Text>
        </View>
        <View style={[styles.carte, { backgroundColor: "#ffe0e0" }]}>
          <Text style={[styles.nombre, { color: "red" }]}>{enRetard}</Text>
          <Text>En retard</Text>
        </View>
      </View>

      <View style={styles.tauxBox}>
        <Text style={styles.tauxText}>Taux d'avancement: {taux}%</Text>
        <View style={styles.barreFond}>
          <View style={[styles.barre, { width: `${taux}%` }]} />
        </View>
      </View>

      <Text style={styles.section}>Prochaines échéances</Text>
      {prochaines.map((t) => (
        <View key={t.id} style={styles.tache}>
          <Text style={styles.tacheTitre}>{t.titre}</Text>
          <Text>
            {t.module} - {t.dateLimite} - {t.priorite}
          </Text>
          {t.dateLimite < aujourdhui && (
            <Text style={{ color: "red", fontWeight: "bold" }}>EN RETARD</Text>
          )}
        </View>
      ))}

      <Link href="/taches" asChild>
        <TouchableOpacity style={styles.bouton}>
          <Text style={styles.boutonText}>Voir toutes les tâches →</Text>
        </TouchableOpacity>
      </Link>

      <Link href="/echeances" asChild>
        <TouchableOpacity style={styles.boutonOrange}>
          <Text style={styles.boutonText}>📅 Voir Échéances →</Text>
        </TouchableOpacity>
      </Link>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#f5f5f5" },
  titre: { fontSize: 28, fontWeight: "bold", marginTop: 20 },
  sousTitre: { fontSize: 14, color: "#666", marginBottom: 16 },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  carte: {
    backgroundColor: "white",
    flex: 1,
    margin: 4,
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  nombre: { fontSize: 24, fontWeight: "bold" },
  tauxBox: {
    backgroundColor: "white",
    padding: 16,
    borderRadius: 12,
    marginVertical: 10,
  },
  tauxText: { fontWeight: "bold", marginBottom: 8 },
  barreFond: {
    height: 12,
    backgroundColor: "#e0e0e0",
    borderRadius: 6,
    overflow: "hidden",
  },
  barre: { height: 12, backgroundColor: "#4CAF50" },
  section: { fontSize: 18, fontWeight: "bold", marginTop: 16, marginBottom: 8 },
  tache: {
    backgroundColor: "white",
    padding: 12,
    borderRadius: 10,
    marginBottom: 8,
  },
  tacheTitre: { fontWeight: "bold", fontSize: 16 },
  bouton: {
    backgroundColor: "#4CAF50",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },
  boutonOrange: {
    backgroundColor: "#FF9800",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },
  boutonText: { color: "white", fontWeight: "bold" },
});
