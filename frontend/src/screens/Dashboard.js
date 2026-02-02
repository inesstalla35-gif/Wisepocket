import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

/* ================== COULEURS ================== */
const colors = {
  primary: "#007BFF",
  background: "#F4F6F8",
  card: "#FFFFFF",
  success: "#28A745",
  danger: "#DC3545",
  warning: "#FFC107",
  text: "#000",
  secondary: "#555",
};

/* ================== DONNÉES (EXEMPLE) ================== */
const incomeTotal = 500000;
const expenseTotal = 280000;
const savedTotal = incomeTotal - expenseTotal;

const expensesByCategory = [
  { name: "Alimentation", amount: 90000 },
  { name: "Transport", amount: 50000 },
  { name: "Logement", amount: 100000 },
  { name: "Loisirs", amount: 40000 },
];

const goals = [
  { title: "Voyage Canada", saved: 150000, target: 400000 },
  { title: "Urgence", saved: 80000, target: 150000 },
];

/* ================== COMPOSANT ================== */
const DashboardScreen = () => {
  const savingRate = Math.round((savedTotal / incomeTotal) * 100);

  return (
    <ScrollView contentContainerStyle={styles.container}>

      {/* ====== EN-TÊTE ====== */}
      <View style={styles.headerCard}>
        <Ionicons name="wallet-outline" size={36} color="#FFF" />
        <Text style={styles.headerTitle}>Tableau de bord</Text>
        <Text style={styles.headerSubtitle}>
          Vue complète de vos finances
        </Text>
      </View>

      {/* ====== RÉSUMÉ GLOBAL ====== */}
      <View style={styles.row}>
        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Revenus</Text>
          <Text style={[styles.statValue, { color: colors.success }]}>
            {incomeTotal} FCFA
          </Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statLabel}>Dépenses</Text>
          <Text style={[styles.statValue, { color: colors.danger }]}>
            {expenseTotal} FCFA
          </Text>
        </View>
      </View>

      <View style={styles.statCardFull}>
        <Text style={styles.statLabel}>Épargne totale</Text>
        <Text style={[styles.statValue, { color: colors.primary }]}>
          {savedTotal} FCFA
        </Text>
        <Text style={styles.smallText}>
          Taux d’épargne : {savingRate}%
        </Text>
      </View>

      {/* ====== DÉPENSES PAR CATÉGORIE ====== */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>📉 Dépenses par catégorie</Text>

        {expensesByCategory.map((item, index) => (
          <View key={index} style={styles.categoryRow}>
            <Text style={styles.categoryName}>{item.name}</Text>
            <Text style={styles.categoryAmount}>{item.amount} FCFA</Text>
          </View>
        ))}
      </View>

      {/* ====== OBJECTIFS D’ÉPARGNE ====== */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>🎯 Objectifs d’épargne</Text>

        {goals.map((goal, index) => {
          const progress = Math.round(
            (goal.saved / goal.target) * 100
          );

          return (
            <View key={index} style={styles.goalCard}>
              <Text style={styles.goalTitle}>{goal.title}</Text>

              <View style={styles.progressBarBackground}>
                <View
                  style={[
                    styles.progressBarFill,
                    { width: `${progress}%` },
                  ]}
                />
              </View>

              <Text style={styles.smallText}>
                {goal.saved} / {goal.target} FCFA ({progress}%)
              </Text>
            </View>
          );
        })}
      </View>

      {/* ====== MESSAGE MOTIVANT ====== */}
      <View style={styles.motivationCard}>
        <Text style={styles.motivationText}>
          💪 Bravo ! Vous avez déjà économisé {savingRate}% de vos revenus.
        </Text>
        <Text style={styles.motivationSub}>
          Continuez ainsi pour atteindre vos objectifs plus rapidement 🚀
        </Text>
      </View>

      {/* ====== RECOMMANDATIONS ====== */}
      <View style={styles.tipCard}>
        <Text style={styles.cardTitle}>💡 Recommandations</Text>
        <Text>✔ Limitez les dépenses non essentielles</Text>
        <Text>✔ Fixez des objectifs réalistes</Text>
        <Text>✔ Épargnez avant de dépenser</Text>
        <Text>✔ Suivez vos finances chaque semaine</Text>
      </View>

    </ScrollView>
  );
};

export default DashboardScreen;

/* ================== STYLES ================== */
const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: colors.background,
  },

  headerCard: {
    backgroundColor: colors.primary,
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
    alignItems: "center",
  },
  headerTitle: {
    color: "#FFF",
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 5,
  },
  headerSubtitle: {
    color: "#EAF2FF",
    fontSize: 13,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  statCard: {
    backgroundColor: colors.card,
    padding: 15,
    borderRadius: 12,
    width: "48%",
    marginBottom: 15,
  },

  statCardFull: {
    backgroundColor: colors.card,
    padding: 15,
    borderRadius: 12,
    marginBottom: 20,
  },

  statLabel: {
    color: colors.secondary,
    fontSize: 14,
  },
  statValue: {
    fontSize: 20,
    fontWeight: "bold",
  },

  card: {
    backgroundColor: colors.card,
    padding: 15,
    borderRadius: 12,
    marginBottom: 20,
  },

  cardTitle: {
    fontWeight: "bold",
    marginBottom: 10,
  },

  categoryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 6,
  },
  categoryName: {
    color: colors.secondary,
  },
  categoryAmount: {
    fontWeight: "bold",
  },

  goalCard: {
    marginBottom: 15,
  },
  goalTitle: {
    fontWeight: "bold",
  },

  progressBarBackground: {
    height: 8,
    backgroundColor: "#E0E0E0",
    borderRadius: 10,
    marginVertical: 5,
  },
  progressBarFill: {
    height: "100%",
    backgroundColor: colors.success,
    borderRadius: 10,
  },

  smallText: {
    fontSize: 12,
    color: colors.secondary,
  },

  motivationCard: {
    backgroundColor: "#EAF7FF",
    padding: 15,
    borderRadius: 12,
    marginBottom: 20,
  },
  motivationText: {
    fontWeight: "bold",
    color: colors.primary,
  },
  motivationSub: {
    fontSize: 13,
    marginTop: 4,
  },

  tipCard: {
    backgroundColor: "#E9F7EF",
    padding: 15,
    borderRadius: 12,
    marginBottom: 30,
  },
});
