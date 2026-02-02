import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Modal,
  SafeAreaView,
  Platform,
  StatusBar,
  KeyboardAvoidingView,
  Keyboard,
  TouchableWithoutFeedback,
} from "react-native";
import { Ionicons, Feather } from "@expo/vector-icons";
import DateTimePicker from "@react-native-community/datetimepicker";

const Transaction = ({ navigation }) => {
  const [type, setType] = useState("depense");
  const [montant, setMontant] = useState("");
  const [categorie, setCategorie] = useState(null);
  const [description, setDescription] = useState("");
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showCategoryModal, setShowCategoryModal] = useState(false);

  /* ================= CATÉGORIES ================= */

  const categoriesDepense = [
    { id: "nourriture", label: "🍔 Nourriture" },
    { id: "transport", label: "🚗 Transport" },
    { id: "logement", label: "🏠 Logement" },
    { id: "factures", label: "💡 Factures" },
    { id: "sante", label: "🏥 Santé" },
    { id: "education", label: "📚 Éducation" },
    { id: "shopping", label: "🛍️ Shopping" },
    { id: "loisirs", label: "🎬 Loisirs" },
    { id: "autres", label: "📦 Autres" },
  ];

  const categoriesRevenu = [
    { id: "salaire", label: "💰 Salaire" },
    { id: "freelance", label: "💼 Freelance" },
    { id: "business", label: "🏪 Business" },
    { id: "vente", label: "🛒 Vente" },
    { id: "dividendes", label: "📈 Dividendes" },
    { id: "transfert", label: "↔️ Transfert" },
    { id: "pret", label: "🏦 Prêt" },
    { id: "revenu_passif", label: "💎 Revenu passif" },
    { id: "autres", label: "📦 Autres" },
  ];

  const allCategories = type === "depense" ? categoriesDepense : categoriesRevenu;
  const currentCategory = allCategories.find(c => c.id === categorie);

  /* ================= UTILS ================= */

  const formatMontant = (text) => {
    const clean = text.replace(/\D/g, "");
    setMontant(clean ? parseInt(clean).toLocaleString("fr-FR") : "");
  };

  const headerColor = type === "depense" ? "#DC2626" : "#059669";

  /* ================= UI ================= */

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" />

      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
          <ScrollView
            contentContainerStyle={styles.content}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            {/* ===== HEADER CARD ===== */}
            <View style={[styles.headerCard, { backgroundColor: headerColor }]}>
              <View style={styles.headerTop}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                  <Ionicons name="arrow-back" size={22} color="white" />
                </TouchableOpacity>
              </View>

              <Ionicons
                name={type === "depense" ? "remove-circle-outline" : "add-circle-outline"}
                size={40}
                color="white"
              />

              <Text style={styles.headerTitle}>
                {type === "depense" ? "Nouvelle dépense" : "Nouveau revenu"}
              </Text>

              <Text style={styles.headerSubtitle}>
                {type === "depense"
                  ? "Suivez et maîtrisez vos dépenses"
                  : "Enregistrez vos sources de revenus"}
              </Text>
            </View>

            {/* TYPE */}
            <View style={styles.switch}>
              {["depense", "revenu"].map((t) => (
                <TouchableOpacity
                  key={t}
                  onPress={() => {
                    setType(t);
                    setCategorie(null);
                  }}
                  style={[
                    styles.switchBtn,
                    type === t && styles.switchActive,
                  ]}
                >
                  <Text
                    style={[
                      styles.switchText,
                      type === t && styles.switchTextActive,
                    ]}
                  >
                    {t === "depense" ? "Dépense" : "Revenu"}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            {/* MONTANT */}
            <View style={styles.card}>
              <Text style={styles.label}>Montant (FCFA)</Text>
              <TextInput
                style={styles.amount}
                keyboardType="numeric"
                placeholder="0"
                value={montant}
                onChangeText={formatMontant}
              />
            </View>

            {/* CATÉGORIE */}
            <TouchableOpacity
              style={styles.cardRow}
              onPress={() => setShowCategoryModal(true)}
            >
              <View>
                <Text style={styles.label}>Catégorie</Text>
                <Text style={styles.value}>
                  {currentCategory ? currentCategory.label : "Choisir une catégorie"}
                </Text>
              </View>
              <Ionicons name="chevron-down" size={20} color="#9CA3AF" />
            </TouchableOpacity>

            {/* DATE */}
            <TouchableOpacity
              style={styles.cardRow}
              onPress={() => setShowDatePicker(true)}
            >
              <View>
                <Text style={styles.label}>Date</Text>
                <Text style={styles.value}>
                  {date.toLocaleDateString("fr-FR")}
                </Text>
              </View>
              <Feather name="calendar" size={18} color="#2563EB" />
            </TouchableOpacity>

            {/* DESCRIPTION */}
            <View style={styles.card}>
              <Text style={styles.label}>Description (optionnel)</Text>
              <TextInput
                style={styles.textarea}
                placeholder="Ex : Courses, Salaire du mois…"
                multiline
                value={description}
                onChangeText={setDescription}
              />
            </View>

            {/* CONSEILS */}
            <View style={styles.tips}>
              <Text style={styles.tipsTitle}>💡 Bonnes pratiques</Text>
              <Text style={styles.tip}>
                • {type === "depense"
                  ? "Privilégiez les dépenses essentielles"
                  : "Diversifiez vos sources de revenus"}
              </Text>
              <Text style={styles.tip}>
                • Catégorisez toujours vos transactions
              </Text>
              <Text style={styles.tip}>
                • Suivez vos finances chaque jour
              </Text>
            </View>
          </ScrollView>

          {/* BOUTON */}
          <View style={styles.footer}>
            <TouchableOpacity
              style={[styles.submit, { backgroundColor: headerColor }]}
            >
              <Text style={styles.submitText}>ENREGISTRER</Text>
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </TouchableWithoutFeedback>

      {/* DATE PICKER */}
      {showDatePicker && (
        <DateTimePicker
          value={date}
          mode="date"
          maximumDate={new Date()}
          onChange={(e, d) => {
            setShowDatePicker(false);
            if (d) setDate(d);
          }}
        />
      )}

      {/* MODAL CATÉGORIES */}
      <Modal visible={showCategoryModal} transparent animationType="slide">
        <View style={styles.modal}>
          <Text style={styles.modalTitle}>Choisir une catégorie</Text>
          {allCategories.map((c) => (
            <TouchableOpacity
              key={c.id}
              style={styles.modalItem}
              onPress={() => {
                setCategorie(c.id);
                setShowCategoryModal(false);
              }}
            >
              <Text style={{ fontSize: 16 }}>{c.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default Transaction;

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#F4F6F8" },

  content: { padding: 16, paddingBottom: 140 },

  headerCard: {
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    alignItems: "center",
  },
  headerTop: {
    position: "absolute",
    top: 16,
    left: 16,
  },
  headerTitle: {
    color: "white",
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 8,
  },
  headerSubtitle: {
    color: "#E5E7EB",
    fontSize: 13,
    textAlign: "center",
    marginTop: 4,
  },

  switch: {
    flexDirection: "row",
    backgroundColor: "#E5E7EB",
    borderRadius: 12,
    marginBottom: 16,
  },
  switchBtn: { flex: 1, paddingVertical: 10, alignItems: "center" },
  switchActive: { backgroundColor: "white", borderRadius: 12 },
  switchText: { color: "#6B7280" },
  switchTextActive: { color: "#111827", fontWeight: "600" },

  card: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 14,
    marginBottom: 14,
  },
  cardRow: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 14,
    marginBottom: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  label: { fontSize: 12, color: "#6B7280" },
  value: { fontSize: 16, marginTop: 4 },
  amount: { fontSize: 28, fontWeight: "700", marginTop: 6 },

  textarea: { minHeight: 80, fontSize: 15, marginTop: 6 },

  tips: {
    backgroundColor: "#FFFBEB",
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: "#FDE68A",
  },
  tipsTitle: { fontWeight: "600", color: "#92400E", marginBottom: 6 },
  tip: { fontSize: 13, color: "#92400E", marginTop: 4 },

  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    backgroundColor: "white",
    borderTopWidth: 1,
    borderColor: "#E5E7EB",
  },
  submit: {
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
  },
  submitText: { color: "white", fontWeight: "700", fontSize: 16 },

  modal: {
    marginTop: "auto",
    backgroundColor: "white",
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  modalTitle: { fontSize: 18, fontWeight: "700", marginBottom: 12 },
  modalItem: { paddingVertical: 14 },
});
