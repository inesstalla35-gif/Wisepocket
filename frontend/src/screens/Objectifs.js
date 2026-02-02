import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Alert,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import DateTimePickerModal from "react-native-modal-datetime-picker";
import { Ionicons } from "@expo/vector-icons";

/* ================== COULEURS ================== */
const colors = {
  primary: "#007BFF",
  background: "#FFFFFF",
  text: "#000000",
  secondary: "#555",
  border: "#E0E0E0",
  card: "#F8F9FA",
  success: "#28A745",
  warning: "#DC3545",
};

/* ================== CATÉGORIES ================== */
const goalCategories = [
  "Voyage",
  "Études",
  "Famille",
  "Matériel",
  "Business / Projet",
  "Santé",
  "Logement",
  "Urgence",
  "Autre",
];

const CreateGoalScreen = () => {
  const [title, setTitle] = useState("");
  const [targetAmount, setTargetAmount] = useState("");
  const [deadline, setDeadline] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [frequency, setFrequency] = useState("");
  const [category, setCategory] = useState("");

  const [daily, setDaily] = useState(0);
  const [weekly, setWeekly] = useState(0);
  const [monthly, setMonthly] = useState(0);
  const [advice, setAdvice] = useState("");

  const monthlyIncome = 500000; // FCFA (exemple)

  /* ================== CALCUL ÉPARGNE ================== */
  const calculateSavings = () => {
    const target = parseFloat(targetAmount);
    if (isNaN(target) || target < 1000) return;

    const daysLeft = Math.max(
      1,
      Math.ceil((deadline - new Date()) / (1000 * 60 * 60 * 24))
    );

    const d = target / daysLeft;
    const w = d * 7;
    const m = d * 30;

    setDaily(d.toFixed(0));
    setWeekly(w.toFixed(0));
    setMonthly(m.toFixed(0));

    if (m > monthlyIncome * 0.3) {
      setAdvice(
        "⚠️ Objectif ambitieux. Allongez la durée ou réduisez le montant pour éviter les difficultés financières."
      );
    } else {
      setAdvice(
        "✅ Objectif réaliste ! La régularité est la clé du succès."
      );
    }
  };

  const handleSave = () => {
    if (!title || targetAmount < 1000) {
      Alert.alert("Erreur", "Veuillez remplir correctement tous les champs.");
      return;
    }
    Alert.alert("Succès 🎉", "Objectif d’épargne créé avec succès !");
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* ====== HEADER BLEU ====== */}
      <View style={styles.headerCard}>
        <Ionicons name="wallet-outline" size={36} color="#FFF" />
        <Text style={styles.headerTitle}>Nouvel Objectif Épargne</Text>
        <Text style={styles.headerSubtitle}>
          Planifiez, épargnez et atteignez vos objectifs financiers
        </Text>
      </View>

      {/* TITRE */}
      <Text style={styles.label}>Nom de l’objectif</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex : Voyage au Canada"
        value={title}
        onChangeText={setTitle}
      />

      {/* MONTANT */}
      <Text style={styles.label}>Montant cible (FCFA)</Text>
      <TextInput
        style={styles.input}
        placeholder="Ex : 500000"
        keyboardType="numeric"
        value={targetAmount}
        onChangeText={setTargetAmount}
        onBlur={calculateSavings}
      />

      {/* DATE */}
      <Text style={styles.label}>Date limite</Text>
      <TouchableOpacity
        style={styles.dateButton}
        onPress={() => setShowDatePicker(true)}
      >
        <Ionicons name="calendar-outline" size={20} color={colors.primary} />
        <Text style={styles.dateText}>
          {deadline.toLocaleDateString()}
        </Text>
      </TouchableOpacity>

      <DateTimePickerModal
        isVisible={showDatePicker}
        mode="date"
        minimumDate={new Date()}
        onConfirm={(date) => {
          setDeadline(date);
          setShowDatePicker(false);
          calculateSavings();
        }}
        onCancel={() => setShowDatePicker(false)}
      />

      {/* FRÉQUENCE */}
      <Text style={styles.label}>Fréquence d’épargne</Text>
      <Picker
        selectedValue={frequency}
        style={styles.picker}
        onValueChange={setFrequency}
      >
        <Picker.Item label="Choisir..." value="" />
        <Picker.Item label="Journalière" value="daily" />
        <Picker.Item label="Hebdomadaire" value="weekly" />
        <Picker.Item label="Mensuelle" value="monthly" />
      </Picker>

      {/* CATÉGORIE */}
      <Text style={styles.label}>Catégorie</Text>
      <Picker
        selectedValue={category}
        style={styles.picker}
        onValueChange={setCategory}
      >
        <Picker.Item label="Choisir..." value="" />
        {goalCategories.map((cat) => (
          <Picker.Item key={cat} label={cat} value={cat} />
        ))}
      </Picker>

      {/* SUGGESTIONS */}
      {daily > 0 && (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>💰 Suggestions d’épargne</Text>
          <Text>• Journalier : {daily} FCFA</Text>
          <Text>• Hebdomadaire : {weekly} FCFA</Text>
          <Text>• Mensuel : {monthly} FCFA</Text>
        </View>
      )}

      {/* CONSEILS DYNAMIQUES */}
      {advice !== "" && (
        <View style={styles.adviceCard}>
          <Text style={styles.adviceText}>{advice}</Text>
        </View>
      )}

      {/* BONNES PRATIQUES (CONSERVÉES) */}
      <View style={styles.tipCard}>
        <Text style={styles.tipTitle}>💡 Bonnes pratiques</Text>
        <Text>✔ Épargnez dès réception de vos revenus</Text>
        <Text>✔ Automatisez l’épargne si possible</Text>
        <Text>✔ Ne touchez pas à l’épargne sauf urgence</Text>
      </View>

      {/* BOUTON */}
      <TouchableOpacity style={styles.button} onPress={handleSave}>
        <Text style={styles.buttonText}>Créer l’objectif</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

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
    alignItems: "center",
    marginBottom: 25,
  },
  headerTitle: {
    color: "#FFF",
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 10,
  },
  headerSubtitle: {
    color: "#EAF2FF",
    textAlign: "center",
    marginTop: 5,
    fontSize: 13,
  },

  label: {
    fontSize: 15,
    marginBottom: 5,
    color: colors.secondary,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
  },
  dateButton: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
  },
  dateText: {
    marginLeft: 10,
  },
  picker: {
    marginBottom: 15,
  },
  card: {
    backgroundColor: colors.card,
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },
  cardTitle: {
    fontWeight: "bold",
    marginBottom: 5,
  },
  adviceCard: {
    backgroundColor: "#FFF3CD",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },
  adviceText: {
    color: "#856404",
  },
  tipCard: {
    backgroundColor: "#E9F7EF",
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
  },
  tipTitle: {
    fontWeight: "bold",
    marginBottom: 5,
  },
  button: {
    backgroundColor: colors.primary,
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
  },
  buttonText: {
    color: "#FFF",
    fontWeight: "bold",
    fontSize: 16,
  },
});

export default CreateGoalScreen;
