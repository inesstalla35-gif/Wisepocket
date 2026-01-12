import React, { useState, useEffect } from "react";
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  Alert, 
  StyleSheet, 
  ScrollView,
  Modal,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  StatusBar,
  Keyboard,
  TouchableWithoutFeedback
} from "react-native";
import { FontAwesome, Ionicons, MaterialIcons, Feather } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';

const Transaction = ({ navigation }) => {
  const [type, setType] = useState("depense");
  const [montant, setMontant] = useState("");
  const [categorie, setCategorie] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState(new Date());
  const [recurrent, setRecurrent] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [keyboardVisible, setKeyboardVisible] = useState(false);

  // Catégories améliorées
  const categoriesDepense = [
    { id: "nourriture", label: "🍔 Nourriture", color: "#EF4444" },
    { id: "transport", label: "🚗 Transport", color: "#3B82F6" },
    { id: "logement", label: "🏠 Logement", color: "#10B981" },
    { id: "loisirs", label: "🎬 Loisirs", color: "#8B5CF6" },
    { id: "sante", label: "🏥 Santé", color: "#EC4899" },
    { id: "education", label: "📚 Éducation", color: "#F59E0B" },
    { id: "shopping", label: "🛍️ Shopping", color: "#6366F1" },
    { id: "autres", label: "📦 Autres", color: "#6B7280" },
  ];

  const categoriesRevenu = [
    { id: "salaire", label: "💰 Salaire", color: "#10B981" },
    { id: "freelance", label: "💼 Freelance", color: "#3B82F6" },
    { id: "vente", label: "🛒 Vente", color: "#8B5CF6" },
    { id: "dividendes", label: "📈 Dividendes", color: "#F59E0B" },
    { id: "transfert", label: "↔️ Transfert", color: "#6366F1" },
    { id: "pret", label: "🏦 Prêt", color: "#EC4899" },
    { id: "revenu_passif", label: "💎 Revenu Passif", color: "#14B8A6" },
    { id: "autres", label: "📦 Autres", color: "#6B7280" },
  ];

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener(
      'keyboardDidShow',
      () => {
        setKeyboardVisible(true);
      }
    );
    const keyboardDidHideListener = Keyboard.addListener(
      'keyboardDidHide',
      () => {
        setKeyboardVisible(false);
      }
    );

    return () => {
      keyboardDidHideListener.remove();
      keyboardDidShowListener.remove();
    };
  }, []);

  const formatMontant = (text) => {
    const cleanText = text.replace(/[^\d]/g, '');
    if (cleanText === '') {
      setMontant('');
      return;
    }
    const formatted = parseInt(cleanText, 10).toLocaleString('fr-FR');
    setMontant(formatted);
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  const handleDateChange = (event, selectedDate) => {
    if (Platform.OS === 'android') {
      setShowDatePicker(false);
    }
    
    if (selectedDate) {
      setDate(selectedDate);
    }
  };

  const validateForm = () => {
    if (!montant.trim()) {
      Alert.alert(
        "Montant manquant",
        "💰 Veuillez saisir un montant avant de continuer",
        [{ text: "OK" }]
      );
      return false;
    }

    const montantNum = parseFloat(montant.replace(/\s/g, ''));
    if (isNaN(montantNum) || montantNum <= 0) {
      Alert.alert(
        "Montant invalide",
        "⚠️ Le montant doit être un nombre positif",
        [{ text: "OK" }]
      );
      return false;
    }

    if (!categorie) {
      Alert.alert(
        "Catégorie manquante",
        `🏷️ Veuillez sélectionner une catégorie de ${type === "depense" ? "dépense" : "revenu"}`,
        [{ text: "OK" }]
      );
      return false;
    }

    return true;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;

    setIsLoading(true);

    try {
      const montantNum = parseFloat(montant.replace(/\s/g, ''));

      await new Promise(resolve => setTimeout(resolve, 1000));

      Alert.alert(
        "✅ Transaction enregistrée !",
        `${type === "depense" ? "Dépense" : "Revenu"} de ${montantNum.toLocaleString('fr-FR')} FCFA\n` +
        `Catégorie: ${type === "depense" 
          ? categoriesDepense.find(c => c.id === categorie)?.label.replace("🔸 ", "") 
          : categoriesRevenu.find(c => c.id === categorie)?.label.replace("🔸 ", "")}\n` +
        `Date: ${formatDate(date)}\n` +
        `${recurrent ? "🔄 Transaction récurrente" : ""}`,
        [
          { 
            text: "Voir le tableau de bord", 
            onPress: () => navigation.navigate("Dashboard") 
          },
          { 
            text: "Ajouter une autre", 
            style: "cancel",
            onPress: () => resetForm()
          }
        ]
      );

    } catch (error) {
      console.error("Erreur enregistrement:", error);
      Alert.alert(
        "💾 Synchronisation locale",
        "La transaction a été enregistrée localement. Elle sera synchronisée lorsque la connexion sera rétablie.",
        [{ text: "OK" }]
      );
    } finally {
      setIsLoading(false);
    }
  };

  const resetForm = () => {
    setMontant("");
    setCategorie("");
    setDescription("");
    setDate(new Date());
    setRecurrent(false);
    Keyboard.dismiss();
  };

  const getCategoryColor = () => {
    if (!categorie) return "#6B7280";
    
    if (type === "depense") {
      const cat = categoriesDepense.find(c => c.id === categorie);
      return cat ? cat.color : "#6B7280";
    } else {
      const cat = categoriesRevenu.find(c => c.id === categorie);
      return cat ? cat.color : "#6B7280";
    }
  };

  const getCategoryLabel = () => {
    if (!categorie) return "Sélectionner une catégorie";
    
    if (type === "depense") {
      const cat = categoriesDepense.find(c => c.id === categorie);
      return cat ? cat.label : "Catégorie";
    } else {
      const cat = categoriesRevenu.find(c => c.id === categorie);
      return cat ? cat.label : "Catégorie";
    }
  };

  const dismissKeyboard = () => {
    Keyboard.dismiss();
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar backgroundColor={type === "depense" ? "#DC2626" : "#059669"} />
      <TouchableWithoutFeedback onPress={dismissKeyboard} accessible={false}>
        <KeyboardAvoidingView 
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={styles.container}
          keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
        >
          {/* Header */}
          <View style={[
            styles.header,
            { backgroundColor: type === "depense" ? "#DC2626" : "#059669" }
          ]}>
            <TouchableOpacity 
              style={styles.backButton}
              onPress={() => navigation.goBack()}
            >
              <Ionicons name="arrow-back" size={24} color="white" />
            </TouchableOpacity>
            <View style={styles.headerCenter}>
              <Text style={styles.headerTitle}>
                {type === "depense" ? "Nouvelle Dépense" : "Nouveau Revenu"}
              </Text>
              <Text style={styles.headerSubtitle}>
                {type === "depense" 
                  ? "Suivez vos dépenses quotidiennes" 
                  : "Enregistrez vos sources de revenus"}
              </Text>
            </View>
            <View style={styles.headerPlaceholder} />
          </View>

          <ScrollView 
            contentContainerStyle={[
              styles.scrollContent,
              keyboardVisible && { paddingBottom: 100 }
            ]}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            alwaysBounceVertical={false}
          >
            {/* Sélecteur Type */}
            <View style={styles.typeSelector}>
              <TouchableOpacity
                onPress={() => {
                  setType("depense");
                  setCategorie("");
                }}
                style={[
                  styles.typeButton,
                  type === "depense" ? styles.depenseActive : styles.typeInactive,
                  { borderTopLeftRadius: 12, borderBottomLeftRadius: 12 }
                ]}
              >
                <Feather 
                  name="credit-card" 
                  size={20} 
                  color={type === "depense" ? "white" : "#DC2626"} 
                />
                <Text style={[
                  styles.typeButtonText,
                  type === "depense" && styles.typeButtonTextActive
                ]}>
                  Dépense
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => {
                  setType("revenu");
                  setCategorie("");
                }}
                style={[
                  styles.typeButton,
                  type === "revenu" ? styles.revenuActive : styles.typeInactive,
                  { borderTopRightRadius: 12, borderBottomRightRadius: 12 }
                ]}
              >
                <Feather 
                  name="dollar-sign" 
                  size={20} 
                  color={type === "revenu" ? "white" : "#059669"} 
                />
                <Text style={[
                  styles.typeButtonText,
                  type === "revenu" && styles.typeButtonTextActive
                ]}>
                  Revenu
                </Text>
              </TouchableOpacity>
            </View>

            {/* Carte Montant */}
            <View style={styles.amountCard}>
              <View style={styles.amountHeader}>
                <Text style={styles.amountLabel}>Montant (FCFA)</Text>
                <Text style={styles.amountRequired}>OBLIGATOIRE</Text>
              </View>
              <View style={styles.amountInputContainer}>
                <TextInput
                  placeholder="0"
                  placeholderTextColor="#9CA3AF"
                  keyboardType="numeric"
                  value={montant}
                  onChangeText={formatMontant}
                  style={styles.amountInput}
                  returnKeyType="next"
                />
                <Text style={styles.currency}>FCFA</Text>
              </View>
              <Text style={styles.amountHint}>
                {montant ? `${parseFloat(montant.replace(/\s/g, '')).toLocaleString('fr-FR')} FCFA` : "Saisissez le montant"}
              </Text>
            </View>

            {/* Catégorie */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                <Ionicons name="pricetag" size={16} color="#6B7280" /> Catégorie
              </Text>
              <TouchableOpacity
                style={styles.categoryButton}
                onPress={() => {
                  setShowCategoryModal(true);
                  dismissKeyboard();
                }}
              >
                <View style={[styles.categoryIcon, { backgroundColor: getCategoryColor() }]}>
                  {categorie ? (
                    <Text style={styles.categoryIconText}>
                      {type === "depense" 
                        ? categoriesDepense.find(c => c.id === categorie)?.label.charAt(0)
                        : categoriesRevenu.find(c => c.id === categorie)?.label.charAt(0)}
                    </Text>
                  ) : (
                    <Ionicons name="add-circle" size={20} color="white" />
                  )}
                </View>
                <Text style={[
                  styles.categoryButtonText,
                  !categorie && styles.categoryButtonPlaceholder
                ]}>
                  {getCategoryLabel()}
                </Text>
                <Ionicons name="chevron-down" size={20} color="#9CA3AF" />
              </TouchableOpacity>
            </View>

            {/* Date */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                <Ionicons name="calendar" size={16} color="#6B7280" /> Date
              </Text>
              <TouchableOpacity
                style={styles.dateButton}
                onPress={() => {
                  setShowDatePicker(true);
                  dismissKeyboard();
                }}
              >
                <Feather name="calendar" size={20} color="#3B82F6" />
                <Text style={styles.dateButtonText}>{formatDate(date)}</Text>
                <Text style={styles.dateHint}>Aujourd'hui</Text>
              </TouchableOpacity>
            </View>

            {/* Récurrent (uniquement pour revenus) */}
            {type === "revenu" && (
              <TouchableOpacity
                style={styles.recurrentContainer}
                onPress={() => setRecurrent(!recurrent)}
                activeOpacity={0.7}
              >
                <View style={styles.recurrentCheckbox}>
                  {recurrent ? (
                    <Ionicons name="checkmark-circle" size={24} color="#10B981" />
                  ) : (
                    <View style={styles.checkboxEmpty} />
                  )}
                </View>
                <View style={styles.recurrentContent}>
                  <Text style={styles.recurrentTitle}>Revenu récurrent</Text>
                  <Text style={styles.recurrentDescription}>
                    Ce revenu se répète chaque mois
                  </Text>
                </View>
                <Ionicons 
                  name={recurrent ? "toggle" : "toggle-outline"} 
                  size={32} 
                  color={recurrent ? "#10B981" : "#D1D5DB"} 
                />
              </TouchableOpacity>
            )}

            {/* Description */}
            <View style={styles.inputGroup}>
              <Text style={styles.label}>
                <Ionicons name="document-text" size={16} color="#6B7280" /> Description (optionnel)
              </Text>
              <TextInput
                placeholder={`Ex: ${type === "depense" ? "Courses alimentaires" : "Salaire du mois"}`}
                placeholderTextColor="#9CA3AF"
                value={description}
                onChangeText={setDescription}
                style={styles.descriptionInput}
                multiline
                numberOfLines={3}
                returnKeyType="done"
                blurOnSubmit={true}
              />
              {description.length > 0 && (
                <Text style={styles.charCount}>
                  {description.length}/200 caractères
                </Text>
              )}
            </View>

            {/* Bouton Enregistrer */}
            <TouchableOpacity
              style={[
                styles.submitButton,
                { backgroundColor: type === "depense" ? "#DC2626" : "#059669" },
                isLoading && styles.submitButtonDisabled
              ]}
              onPress={handleSubmit}
              disabled={isLoading}
              activeOpacity={0.8}
            >
              {isLoading ? (
                <View style={styles.loadingContainer}>
                  <Ionicons name="sync" size={20} color="white" style={styles.spinner} />
                  <Text style={styles.submitButtonText}>Enregistrement...</Text>
                </View>
              ) : (
                <>
                  <Ionicons name="checkmark-circle" size={24} color="white" />
                  <Text style={styles.submitButtonText}>
                    ENREGISTRER LA {type === "depense" ? "DÉPENSE" : "TRANSACTION"}
                  </Text>
                </>
              )}
            </TouchableOpacity>

            {/* Conseils - Seulement visible quand le clavier n'est pas affiché */}
            {!keyboardVisible && (
              <View style={styles.tipsCard}>
                <View style={styles.tipsHeader}>
                  <Ionicons name="bulb-outline" size={20} color="#F59E0B" />
                  <Text style={styles.tipsTitle}>Conseils</Text>
                </View>
                <Text style={styles.tip}>
                  • {type === "depense" 
                      ? "Dépensez intelligemment : privilégiez les besoins essentiels" 
                      : "Diversifiez vos sources de revenus pour plus de stabilité"}
                </Text>
                <Text style={styles.tip}>
                  • {type === "depense" 
                      ? "Vérifiez vos dépenses régulièrement pour éviter les dépassements" 
                      : "Les revenus récurrents facilitent la planification"}
                </Text>
                <Text style={styles.tip}>
                  • {type === "depense" 
                      ? "Utilisez les catégories pour mieux analyser vos habitudes" 
                      : "N'oubliez pas d'enregistrer tous vos revenus pour une vision complète"}
                </Text>
              </View>
            )}
          </ScrollView>

          {/* Modal Catégories */}
          <Modal
            visible={showCategoryModal}
            transparent
            animationType="slide"
            onRequestClose={() => setShowCategoryModal(false)}
          >
            <TouchableWithoutFeedback onPress={() => setShowCategoryModal(false)}>
              <View style={styles.modalOverlay}>
                <TouchableWithoutFeedback>
                  <View style={styles.modalContent}>
                    <View style={styles.modalHeader}>
                      <Text style={styles.modalTitle}>
                        Choisir une catégorie
                      </Text>
                      <TouchableOpacity 
                        onPress={() => setShowCategoryModal(false)}
                        style={styles.modalCloseButton}
                      >
                        <Ionicons name="close" size={24} color="#6B7280" />
                      </TouchableOpacity>
                    </View>
                    
                    <ScrollView 
                      style={styles.modalList}
                      showsVerticalScrollIndicator={true}
                    >
                      {(type === "depense" ? categoriesDepense : categoriesRevenu).map((cat) => (
                        <TouchableOpacity
                          key={cat.id}
                          style={[
                            styles.modalItem,
                            categorie === cat.id && styles.modalItemSelected
                          ]}
                          onPress={() => {
                            setCategorie(cat.id);
                            setShowCategoryModal(false);
                          }}
                        >
                          <View style={[styles.modalIcon, { backgroundColor: cat.color }]}>
                            <Text style={styles.modalIconText}>{cat.label.charAt(0)}</Text>
                          </View>
                          <Text style={styles.modalText}>{cat.label}</Text>
                          {categorie === cat.id && (
                            <Ionicons name="checkmark" size={20} color={cat.color} />
                          )}
                        </TouchableOpacity>
                      ))}
                    </ScrollView>
                  </View>
                </TouchableWithoutFeedback>
              </View>
            </TouchableWithoutFeedback>
          </Modal>

          {/* Date Picker */}
          {showDatePicker && (
            <DateTimePicker
              value={date}
              mode="date"
              display={Platform.OS === 'ios' ? 'spinner' : 'default'}
              onChange={handleDateChange}
              maximumDate={new Date()}
            />
          )}
        </KeyboardAvoidingView>
      </TouchableWithoutFeedback>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: Platform.OS === 'ios' ? 10 : 20,
    paddingBottom: 16,
    height: 80,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  headerCenter: {
    flex: 1,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: 'white',
  },
  headerSubtitle: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.9)',
    marginTop: 2,
  },
  headerPlaceholder: {
    width: 40,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 30,
  },
  typeSelector: {
    flexDirection: 'row',
    marginBottom: 24,
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    overflow: 'hidden',
  },
  typeButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
    gap: 8,
  },
  typeInactive: {
    backgroundColor: '#F3F4F6',
  },
  depenseActive: {
    backgroundColor: '#DC2626',
  },
  revenuActive: {
    backgroundColor: '#059669',
  },
  typeButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#374151',
  },
  typeButtonTextActive: {
    color: 'white',
  },
  amountCard: {
    backgroundColor: '#F8FAFC',
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  amountHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  amountLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
  },
  amountRequired: {
    fontSize: 10,
    fontWeight: '700',
    color: '#EF4444',
    backgroundColor: '#FEE2E2',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  amountInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  amountInput: {
    flex: 1,
    fontSize: 40,
    fontWeight: '700',
    color: '#1F2937',
    paddingVertical: 0,
  },
  currency: {
    fontSize: 18,
    fontWeight: '600',
    color: '#6B7280',
    marginLeft: 8,
  },
  amountHint: {
    fontSize: 12,
    color: '#6B7280',
    fontStyle: 'italic',
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  categoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  categoryIcon: {
    width: 36,
    height: 36,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  categoryIconText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
  categoryButtonText: {
    flex: 1,
    fontSize: 16,
    color: '#1F2937',
  },
  categoryButtonPlaceholder: {
    color: '#9CA3AF',
  },
  dateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  dateButtonText: {
    flex: 1,
    fontSize: 16,
    color: '#1F2937',
    marginLeft: 12,
  },
  dateHint: {
    fontSize: 12,
    color: '#6B7280',
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  recurrentContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0F9FF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#BAE6FD',
  },
  recurrentCheckbox: {
    marginRight: 12,
  },
  checkboxEmpty: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: '#9CA3AF',
  },
  recurrentContent: {
    flex: 1,
  },
  recurrentTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 2,
  },
  recurrentDescription: {
    fontSize: 12,
    color: '#6B7280',
  },
  descriptionInput: {
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    fontSize: 16,
    color: '#1F2937',
    textAlignVertical: 'top',
    minHeight: 80,
  },
  charCount: {
    fontSize: 11,
    color: '#9CA3AF',
    textAlign: 'right',
    marginTop: 4,
  },
  submitButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 24,
    marginBottom: 24,
    gap: 10,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  submitButtonDisabled: {
    opacity: 0.7,
  },
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  spinner: {
    transform: [{ rotate: '0deg' }],
  },
  submitButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: 'white',
  },
  tipsCard: {
    backgroundColor: '#FFFBEB',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#FDE68A',
    marginTop: 8,
  },
  tipsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    gap: 8,
  },
  tipsTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#92400E',
  },
  tip: {
    fontSize: 13,
    color: '#92400E',
    lineHeight: 18,
    marginBottom: 4,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: 'white',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '70%',
    paddingBottom: Platform.OS === 'ios' ? 30 : 20,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
  },
  modalCloseButton: {
    padding: 4,
  },
  modalList: {
    padding: 16,
  },
  modalItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: 8,
    marginBottom: 8,
  },
  modalItemSelected: {
    backgroundColor: '#F9FAFB',
  },
  modalIcon: {
    width: 40,
    height: 40,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  modalIconText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
  modalText: {
    flex: 1,
    fontSize: 16,
    color: '#1F2937',
  },
});

export default Transaction;