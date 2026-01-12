import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { FontAwesome5 } from '@expo/vector-icons';

const AnalysePrediction = () => {
  const scoreDiscipline = 85;
  const predictionEconomie = 80000;
  const recommandation =
    "Si tu réduis tes dépenses de 'Loisirs' de 10%, tu atteindras ton objectif maison 2 mois plus tôt.";

  return (
    <View style={styles.container}>
      
      {/* Titre */}
      <View style={styles.titleContainer}>
        <FontAwesome5 name="chart-line" size={24} color="#4F46E5" style={{ marginRight: 10 }} />
        <Text style={styles.title}>Analyse & Prédiction</Text>
      </View>

      {/* Score de Discipline */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Score de Discipline Financière</Text>
        <Text style={styles.score}>
          {scoreDiscipline}
          <Text style={styles.scorePercent}>%</Text>
        </Text>
        <Text style={styles.cardSubtitle}>Basé sur le respect de votre budget mensuel.</Text>
      </View>

      {/* Graphique de Flux */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Flux de Trésorerie (Revenus vs Dépenses)</Text>
        <View style={styles.graphPlaceholder}>
          <Text>Graphique placeholder</Text>
        </View>
      </View>

      {/* Capacité d'Épargne */}
      <View style={[styles.card, styles.savingCard]}>
        <View style={styles.cardHeader}>
          <FontAwesome5 name="exchange-alt" size={20} color="#4338CA" style={{ marginRight: 8 }} />
          <Text style={styles.savingTitle}>Capacité d'Épargne Estimée</Text>
        </View>
        <Text style={styles.savingValue}>
          {predictionEconomie.toLocaleString()} FCFA
          <Text style={styles.savingUnit}> / mois</Text>
        </Text>
        <Text style={styles.savingSubtitle}>
          Estimation basée sur vos habitudes des 3 derniers mois.
        </Text>
      </View>

      {/* Recommandation Intelligente */}
      <View style={[styles.card, styles.recommandationCard]}>
        <View style={styles.cardHeader}>
          <FontAwesome5 name="lightbulb" size={20} color="#B45309" style={{ marginRight: 8 }} />
          <Text style={styles.recommandationTitle}>Recommandation Intelligente</Text>
        </View>
        <Text style={styles.recommandationText}>{recommandation}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { padding: 16, flex: 1, backgroundColor: '#f9fafb', space: 12 },
  titleContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#1f2937' },

  card: { padding: 16, backgroundColor: 'white', borderRadius: 12, marginBottom: 16, shadowColor: '#000', shadowOffset: {width:0, height:1}, shadowOpacity:0.1, shadowRadius:4, elevation:2 },
  cardTitle: { fontSize: 18, fontWeight: '600', marginBottom: 8 },
  cardSubtitle: { color: '#6b7280', fontSize: 14 },

  score: { fontSize: 60, fontWeight: '800', color: '#16a34a' },
  scorePercent: { fontSize: 28 },

  graphPlaceholder: { height: 140, backgroundColor: '#e5e7eb', borderRadius: 8, alignItems: 'center', justifyContent: 'center' },

  savingCard: { backgroundColor: '#e0e7ff', borderLeftWidth: 4, borderLeftColor: '#6366f1' },
  cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 8 },
  savingTitle: { fontSize: 18, fontWeight: '600', color: '#1e3a8a' },
  savingValue: { fontSize: 24, fontWeight: 'bold', color: '#4338ca' },
  savingUnit: { fontSize: 14, fontWeight: '400' },
  savingSubtitle: { fontSize: 14, color: '#1e40af', marginTop: 4 },

  recommandationCard: { backgroundColor: '#fef3c7', borderLeftWidth: 4, borderLeftColor: '#d97706' },
  recommandationTitle: { fontSize: 18, fontWeight: '600', color: '#b45309' },
  recommandationText: { fontSize: 14, color: '#78350f' },
});

export default AnalysePrediction;
