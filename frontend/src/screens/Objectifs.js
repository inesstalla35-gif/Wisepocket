import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  Modal,
  Platform,
  Dimensions,
  Animated,
  Easing,
  SafeAreaView,
  KeyboardAvoidingView,
  StatusBar
} from "react-native";
import { Ionicons, Feather, FontAwesome5, MaterialIcons } from "@expo/vector-icons";
import DateTimePicker from "@react-native-community/datetimepicker";
import API from "../services/api";

const { width, height } = Dimensions.get('window');
const isSmallScreen = width < 375;

// Palette bleu/blanc/noir
const COLORS = {
  primary: "#2563EB", // Bleu vif au lieu de violet
  primaryLight: "#3B82F6",
  primaryDark: "#1D4ED8",
  success: "#10B981",
  successLight: "#A7F3D0",
  warning: "#F59E0B",
  warningLight: "#FDE68A",
  danger: "#EF4444",
  dangerLight: "#FECACA",
  info: "#3B82F6",
  infoLight: "#DBEAFE",
  inspiration: "#EC4899",
  inspirationLight: "#FBCFE8",
  gold: "#FBBF24",
  white: "#FFFFFF",
  black: "#0F172A",
  gray: "#64748B",
  lightGray: "#F8FAFC",
  card: "#FFFFFF",
};

// Catégories avec couleurs bleues
const categories = [
  { 
    value: "Voyage", 
    label: "Voyage & Aventure", 
    icon: "airplane", 
    color: "#3B82F6",
    description: "Explorez le monde"
  },
  { 
    value: "Études", 
    label: "Éducation & Formation", 
    icon: "school", 
    color: "#2563EB",
    description: "Investissez en vous"
  },
  { 
    value: "Projet", 
    label: "Projet Personnel", 
    icon: "rocket", 
    color: "#1D4ED8",
    description: "Rêvez grand"
  },
  { 
    value: "Famille", 
    label: "Famille & Foyer", 
    icon: "home", 
    color: "#60A5FA",
    description: "Pour ceux qu'on aime"
  },
  { 
    value: "Entreprise", 
    label: "Entrepreneuriat", 
    icon: "briefcase", 
    color: "#1E40AF",
    description: "Construisez votre empire"
  },
];

// Fréquences
const frequencies = [
  { 
    value: "Journalière", 
    label: "Chaque jour", 
    icon: "sun", 
    subtext: "Petits pas, grandes victoires"
  },
  { 
    value: "Hebdomadaire", 
    label: "Toutes les semaines", 
    icon: "calendar-week", 
    subtext: "Rythme soutenu et efficace"
  },
  { 
    value: "Mensuelle", 
    label: "Chaque mois", 
    icon: "calendar-alt", 
    subtext: "Stabilité et planification"
  },
];

const CreateObjectiveScreen = ({ navigation, route }) => {
  const [titre, setTitre] = useState("");
  const [montantCible, setMontantCible] = useState("");
  const [dateDebut, setDateDebut] = useState(new Date());
  const [dateLimite, setDateLimite] = useState(new Date());
  const [categorie, setCategorie] = useState("Projet");
  const [frequence, setFrequence] = useState("Mensuelle");
  
  const [showStartDatePicker, setShowStartDatePicker] = useState(false);
  const [showEndDatePicker, setShowEndDatePicker] = useState(false);
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [showFrequencyModal, setShowFrequencyModal] = useState(false);
  
  const [montantPeriodique, setMontantPeriodique] = useState(0);
  const [daysBetween, setDaysBetween] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  
  const [pulseAnim] = useState(new Animated.Value(1));
  const [fadeAnim] = useState(new Animated.Value(0));

  // Phrases d'accroche
  const motivationalPhrases = [
    "✨ Votre futur commence aujourd'hui",
    "🎯 Chaque franc compte vers votre réussite",
    "🚀 Transformez vos rêves en réalité",
    "💪 La discipline financière mène à la liberté",
    "🌟 Créez l'avenir que vous méritez",
  ];
  
  const [currentPhrase, setCurrentPhrase] = useState(motivationalPhrases[0]);

  useEffect(() => {
    const futureDate = new Date();
    futureDate.setDate(futureDate.getDate() + 30);
    setDateLimite(futureDate);
    
    // Animation douce
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.02,
          duration: 1200,
          easing: Easing.ease,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1200,
          easing: Easing.ease,
          useNativeDriver: true,
        }),
      ])
    ).start();

    // Animation d'entrée
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 400,
      useNativeDriver: true,
    }).start();
    
    // Rotation des phrases
    let phraseIndex = 0;
    const phraseInterval = setInterval(() => {
      phraseIndex = (phraseIndex + 1) % motivationalPhrases.length;
      setCurrentPhrase(motivationalPhrases[phraseIndex]);
    }, 4500);
    
    return () => clearInterval(phraseInterval);
  }, []);

  useEffect(() => {
    if (montantCible && dateDebut && dateLimite) {
      calculateSavings();
    }
  }, [montantCible, dateDebut, dateLimite, frequence]);

  const calculateSavings = () => {
    try {
      const montant = parseFloat(montantCible.replace(/\s/g, '').replace(',', '.'));
      if (isNaN(montant) || montant < 1000) return;
      
      const start = new Date(dateDebut);
      const end = new Date(dateLimite);
      
      if (start >= end) return;
      
      const diffTime = Math.abs(end - start);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      setDaysBetween(diffDays);
      
      let montantCalc = 0;
      
      switch (frequence) {
        case "Journalière":
          montantCalc = montant / diffDays;
          break;
        case "Hebdomadaire":
          const weeks = Math.ceil(diffDays / 7);
          montantCalc = montant / weeks;
          break;
        case "Mensuelle":
          const months = Math.ceil(diffDays / 30);
          montantCalc = montant / months;
          break;
      }
      
      montantCalc = Math.round(montantCalc * 100) / 100;
      setMontantPeriodique(montantCalc);
    } catch (error) {
      console.error("Erreur calcul:", error);
    }
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('fr-FR', {
      weekday: 'short',
      day: 'numeric',
      month: isSmallScreen ? 'short' : 'long',
      year: 'numeric'
    });
  };

  const handleDateChange = (event, selectedDate, type) => {
    if (Platform.OS === 'android') {
      if (type === 'start') setShowStartDatePicker(false);
      if (type === 'end') setShowEndDatePicker(false);
    }
    
    if (selectedDate) {
      if (type === 'start') {
        setDateDebut(selectedDate);
      } else {
        setDateLimite(selectedDate);
      }
    }
  };

  const validateForm = () => {
    if (!titre.trim()) {
      Alert.alert("🎯 Objectif manquant", 
        "Donnez un nom inspirant à votre rêve !",
        [{ text: "OK", style: "default" }]
      );
      return false;
    }
    
    if (!montantCible || parseFloat(montantCible.replace(/\s/g, '').replace(',', '.')) < 1000) {
      Alert.alert("💰 Montant minimum", 
        "Commencez avec au moins 1 000 FCFA",
        [{ text: "OK", style: "default" }]
      );
      return false;
    }
    
    if (dateDebut >= dateLimite) {
      Alert.alert("📅 Dates invalides", 
        "La date de début doit être avant la date limite",
        [{ text: "OK", style: "default" }]
      );
      return false;
    }
    
    if (montantPeriodique > 50000) {
      Alert.alert(
        "💎 Objectif ambitieux",
        `Pour atteindre ${parseFloat(montantCible.replace(/\s/g, '').replace(',', '.')).toLocaleString('fr-FR')} FCFA :\n\n` +
        `✨ ${montantPeriodique.toLocaleString('fr-FR')} FCFA ${frequence.toLowerCase()}\n` +
        `⏰ Pendant ${daysBetween} jours\n\n` +
        "Assurez-vous que cela est réaliste pour vous.",
        [
          { text: "Ajuster", style: "cancel" },
          { text: "Confirmer", onPress: () => true }
        ]
      );
      return true;
    }
    
    return true;
  };

  const handleSubmit = async () => {
    if (!validateForm()) return;
    
    setIsLoading(true);
    
    try {
      const montant = parseFloat(montantCible.replace(/\s/g, '').replace(',', '.'));
      
      const payload = {
        titre: titre.trim(),
        montant_cible: montant,
        date_de_debut: dateDebut.toISOString().split('T')[0],
        date_limite: dateLimite.toISOString().split('T')[0],
        categorie,
        frequence_epargne: frequence,
        montant_periodique: montantPeriodique,
      };
      
      const response = await API.post("/api/objectifs", payload);
      
      if (response.data?.success) {
        Alert.alert(
          "🎉 OBJECTIF CRÉÉ !",
          `"${titre}" est maintenant votre prochain succès !\n\n` +
          `💰 Montant : ${montant.toLocaleString('fr-FR')} FCFA\n` +
          `📅 Échéance : ${formatDate(dateLimite)}\n` +
          `✨ Fréquence : ${frequence.toLowerCase()}`,
          [
            {
              text: "Voir mes objectifs",
              onPress: () => navigation.navigate("Objectifs")
            },
            {
              text: "Créer un autre",
              onPress: () => {
                setTitre("");
                setMontantCible("");
                setDateDebut(new Date());
                const futureDate = new Date();
                futureDate.setDate(futureDate.getDate() + 30);
                setDateLimite(futureDate);
                setMontantPeriodique(0);
                setDaysBetween(0);
                setIsLoading(false);
              }
            }
          ]
        );
      } else {
        throw new Error(response.data?.message || "Erreur serveur");
      }
    } catch (error) {
      console.error("Erreur création :", error);
      
      const montantNum = parseFloat(montantCible.replace(/\s/g, '').replace(',', '.'));
      const estimationJour = Math.round(montantNum / (daysBetween || 30));
      
      Alert.alert(
        "Plan alternatif",
        `Vous pouvez viser environ ${estimationJour.toLocaleString('fr-FR')} FCFA par jour pendant ${daysBetween || 30} jours`,
        [
          { text: "OK", onPress: () => navigation.navigate("Objectifs") }
        ]
      );
    }
  };

  const getCategoryIcon = (cat) => {
    const category = categories.find(c => c.value === cat);
    return category ? category.icon : "rocket";
  };

  const getCategoryColor = (cat) => {
    const category = categories.find(c => c.value === cat);
    return category ? category.color : COLORS.primary;
  };

  const getFrequencyIcon = (freq) => {
    const frequency = frequencies.find(f => f.value === freq);
    return frequency ? frequency.icon : "calendar-alt";
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar backgroundColor={COLORS.primary} barStyle="light-content" />
      <KeyboardAvoidingView 
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
      >
        {/* Header optimisé mobile */}
        <View style={styles.header}>
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back" size={isSmallScreen ? 24 : 28} color={COLORS.white} />
          </TouchableOpacity>
          <View style={styles.headerCenter}>
            <Text style={styles.headerSubtitle}>Créez votre succès</Text>
            <Text style={styles.headerTitle}>Nouvel Objectif</Text>
          </View>
          <View style={styles.headerPlaceholder} />
        </View>

        <ScrollView 
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Bannière motivante - optimisée mobile */}
          <Animated.View style={[styles.motivationCard, { transform: [{ scale: pulseAnim }] }]}>
            <View style={styles.motivationIcon}>
              <Feather name="target" size={isSmallScreen ? 28 : 32} color={COLORS.white} />
            </View>
            <View style={styles.motivationContent}>
              <Text style={styles.motivationPhrase}>{currentPhrase}</Text>
              <Text style={styles.motivationSubtext}>
                {montantPeriodique > 0 
                  ? `Avec ${montantPeriodique.toLocaleString('fr-FR')} FCFA ${frequence === 'Journalière' ? 'par jour' : frequence === 'Hebdomadaire' ? 'par semaine' : 'par mois'}, votre rêve se rapproche !`
                  : "Définissez votre objectif et laissez-nous calculer le plan parfait"
                }
              </Text>
            </View>
            <Ionicons name="sparkles" size={isSmallScreen ? 20 : 24} color={COLORS.gold} />
          </Animated.View>

          {/* Timeline - taille réduite pour mobile */}
          <View style={styles.timeline}>
            <View style={styles.timelineStep}>
              <View style={[styles.timelineDot, styles.timelineDotActive]}>
                <Text style={styles.timelineNumber}>1</Text>
              </View>
              <Text style={styles.timelineText}>Définir</Text>
            </View>
            <View style={styles.timelineLine} />
            <View style={styles.timelineStep}>
              <View style={[styles.timelineDot, montantPeriodique > 0 ? styles.timelineDotActive : styles.timelineDotInactive]}>
                <Text style={styles.timelineNumber}>2</Text>
              </View>
              <Text style={styles.timelineText}>Calculer</Text>
            </View>
            <View style={styles.timelineLine} />
            <View style={styles.timelineStep}>
              <View style={[styles.timelineDot, styles.timelineDotInactive]}>
                <Text style={styles.timelineNumber}>3</Text>
              </View>
              <Text style={styles.timelineText}>Atteindre</Text>
            </View>
          </View>

          {/* Formulaire - optimisé mobile */}
          <Animated.View style={[styles.formCard, { opacity: fadeAnim }]}>
            {/* Titre - taille police ajustée */}
            <View style={styles.inputGroup}>
              <View style={styles.labelContainer}>
                <Ionicons name="create" size={isSmallScreen ? 18 : 20} color={COLORS.primary} />
                <Text style={styles.label}>Nom de votre objectif *</Text>
                <View style={styles.requiredBadge}>
                  <Text style={styles.requiredText}>OBLIGATOIRE</Text>
                </View>
              </View>
              <TextInput
                style={styles.input}
                placeholder="🎯 Ex: Voyage, Nouveau PC, Projet..."
                placeholderTextColor="#94A3B8"
                value={titre}
                onChangeText={setTitre}
                maxLength={isSmallScreen ? 50 : 60}
                returnKeyType="next"
              />
              {titre.length > 0 && (
                <View style={styles.charCounter}>
                  <Text style={styles.charCounterText}>
                    {titre.length}/{isSmallScreen ? 50 : 60} • {isSmallScreen ? 50 - titre.length : 60 - titre.length} restants
                  </Text>
                  {titre.length < 3 && (
                    <Text style={styles.validationText}>Minimum 3 caractères</Text>
                  )}
                </View>
              )}
            </View>

            {/* Montant - taille réduite pour mobile */}
            <View style={styles.inputGroup}>
              <View style={styles.labelContainer}>
                <Ionicons name="trophy" size={isSmallScreen ? 18 : 20} color={COLORS.gold} />
                <Text style={styles.label}>Montant cible</Text>
                <View style={styles.recommendedBadge}>
                  <Ionicons name="star" size={10} color={COLORS.white} />
                  <Text style={styles.recommendedText}>RECOMMANDÉ</Text>
                </View>
              </View>
              
              <View style={styles.amountCard}>
                <View style={styles.amountHeader}>
                  <View style={styles.currencyTag}>
                    <Text style={styles.currencyText}>FCFA</Text>
                    <MaterialIcons name="currency-franc" size={isSmallScreen ? 14 : 16} color={COLORS.primary} />
                  </View>
                  <Text style={styles.amountHint}>Plus c'est grand, plus c'est gratifiant !</Text>
                </View>
                
                <View style={styles.amountInputContainer}>
                  <TextInput
                    style={styles.amountInput}
                    placeholder="50000"
                    placeholderTextColor="#CBD5E1"
                    keyboardType="number-pad"
                    value={montantCible}
                    onChangeText={(text) => {
                      const num = text.replace(/\s/g, '').replace(',', '.');
                      if (num === '') {
                        setMontantCible('');
                        return;
                      }
                      const formatted = parseInt(num, 10).toLocaleString('fr-FR');
                      setMontantCible(formatted);
                    }}
                    returnKeyType="next"
                  />
                  <TouchableOpacity 
                    style={styles.amountPreset}
                    onPress={() => setMontantCible("100000")}
                  >
                    <Text style={styles.amountPresetText}>+100K</Text>
                  </TouchableOpacity>
                </View>
                
                <View style={styles.amountFooter}>
                  <Text style={styles.amountMin}>Minimum : 1 000 FCFA</Text>
                  {montantCible && parseFloat(montantCible.replace(/\s/g, '')) >= 1000000 && (
                    <View style={styles.milestoneBadge}>
                      <Ionicons name="diamond" size={12} color={COLORS.white} />
                      <Text style={styles.milestoneText}>1M+</Text>
                    </View>
                  )}
                </View>
              </View>
            </View>

            {/* Dates - layout compact pour mobile */}
            <View style={styles.dateSection}>
              <Text style={styles.sectionTitle}>
                <Ionicons name="calendar" size={isSmallScreen ? 18 : 20} color={COLORS.primary} /> Calendrier
              </Text>
              
              <View style={styles.dateCards}>
                <TouchableOpacity
                  style={styles.dateCard}
                  onPress={() => setShowStartDatePicker(true)}
                >
                  <View style={styles.dateCardHeader}>
                    <Feather name="play-circle" size={isSmallScreen ? 16 : 18} color={COLORS.success} />
                    <Text style={styles.dateCardLabel}>DÉPART</Text>
                  </View>
                  <Text style={styles.dateCardValue}>{formatDate(dateDebut)}</Text>
                  <Text style={styles.dateCardSubtext}>Jour J de votre succès</Text>
                </TouchableOpacity>
                
                <View style={styles.dateArrow}>
                  <Feather name="arrow-right" size={isSmallScreen ? 20 : 24} color={COLORS.primaryLight} />
                </View>
                
                <TouchableOpacity
                  style={styles.dateCard}
                  onPress={() => setShowEndDatePicker(true)}
                >
                  <View style={styles.dateCardHeader}>
                    <Feather name="flag" size={isSmallScreen ? 16 : 18} color={COLORS.inspiration} />
                    <Text style={styles.dateCardLabel}>ARRIVÉE</Text>
                  </View>
                  <Text style={styles.dateCardValue}>{formatDate(dateLimite)}</Text>
                  <Text style={styles.dateCardSubtext}>Le jour de la victoire</Text>
                </TouchableOpacity>
              </View>
              
              {daysBetween > 0 && (
                <View style={styles.durationBadge}>
                  <Ionicons name="time" size={14} color={COLORS.white} />
                  <Text style={styles.durationText}>
                    {daysBetween} JOURS • {Math.ceil(daysBetween/30)} MOIS
                  </Text>
                </View>
              )}
            </View>

            {/* Sélecteurs - empilés sur petit écran */}
            <View style={isSmallScreen ? styles.selectorsColumn : styles.selectorsRow}>
              <View style={styles.selectorWrapper}>
                <Text style={styles.selectorLabel}>
                  <Ionicons name="pulse" size={14} color={COLORS.gray} /> Rythme
                </Text>
                <TouchableOpacity
                  style={styles.selectorButton}
                  onPress={() => setShowFrequencyModal(true)}
                >
                  <View style={styles.selectorIconContainer}>
                    <FontAwesome5 
                      name={getFrequencyIcon(frequence)} 
                      size={isSmallScreen ? 18 : 20} 
                      color={COLORS.primary} 
                    />
                  </View>
                  <View style={styles.selectorContent}>
                    <Text style={styles.selectorMainText}>
                      {frequencies.find(f => f.value === frequence)?.label}
                    </Text>
                    <Text style={styles.selectorSubText}>
                      {frequencies.find(f => f.value === frequence)?.subtext}
                    </Text>
                  </View>
                  <Feather name="chevron-down" size={isSmallScreen ? 18 : 20} color={COLORS.gray} />
                </TouchableOpacity>
              </View>
              
              <View style={[styles.selectorWrapper, isSmallScreen && { marginTop: 16 }]}>
                <Text style={styles.selectorLabel}>
                  <Ionicons name="color-palette" size={14} color={COLORS.gray} /> Catégorie
                </Text>
                <TouchableOpacity
                  style={styles.selectorButton}
                  onPress={() => setShowCategoryModal(true)}
                >
                  <View style={[styles.selectorIconContainer, { backgroundColor: `${getCategoryColor(categorie)}20` }]}>
                    <Ionicons 
                      name={getCategoryIcon(categorie)} 
                      size={isSmallScreen ? 18 : 20} 
                      color={getCategoryColor(categorie)} 
                    />
                  </View>
                  <View style={styles.selectorContent}>
                    <Text style={styles.selectorMainText}>{categorie}</Text>
                    <Text style={styles.selectorSubText}>
                      {categories.find(c => c.value === categorie)?.description}
                    </Text>
                  </View>
                  <Feather name="chevron-down" size={isSmallScreen ? 18 : 20} color={COLORS.gray} />
                </TouchableOpacity>
              </View>
            </View>

            {/* Résultat calculé - taille réduite */}
            {montantPeriodique > 0 && daysBetween > 0 && (
              <Animated.View style={styles.resultPremiumCard}>
                <View style={styles.resultPremiumHeader}>
                  <View style={styles.resultPremiumIcon}>
                    <Feather name="cpu" size={isSmallScreen ? 20 : 24} color={COLORS.white} />
                  </View>
                  <View>
                    <Text style={styles.resultPremiumTitle}>PLAN D'ACTION CALCULÉ</Text>
                    <Text style={styles.resultPremiumSubtitle}>Votre roadmap vers le succès</Text>
                  </View>
                </View>
                
                <View style={styles.resultPremiumContent}>
                  <Text style={styles.resultPremiumAmount}>
                    {montantPeriodique.toLocaleString('fr-FR')} FCFA
                  </Text>
                  <Text style={styles.resultPremiumFrequency}>
                    {frequence.toLowerCase()} pendant {daysBetween} jours
                  </Text>
                  
                  <View style={styles.resultPremiumStats}>
                    <View style={styles.statItem}>
                      <Text style={styles.statLabel}>Montant total</Text>
                      <Text style={styles.statValue}>
                        {parseFloat(montantCible.replace(/\s/g, '').replace(',', '.')).toLocaleString('fr-FR')} FCFA
                      </Text>
                    </View>
                    <View style={styles.statDivider} />
                    <View style={styles.statItem}>
                      <Text style={styles.statLabel}>Discipline</Text>
                      <Text style={styles.statValue}>
                        {frequence === "Journalière" ? "Quotidienne" : 
                         frequence === "Hebdomadaire" ? "Hebdomadaire" : "Mensuelle"}
                      </Text>
                    </View>
                  </View>
                </View>
                
                <View style={styles.resultPremiumTip}>
                  <Ionicons name="bulb" size={14} color={COLORS.warning} />
                  <Text style={styles.resultPremiumTipText}>
                    Ce montant sera automatiquement réparti selon votre fréquence
                  </Text>
                </View>
              </Animated.View>
            )}

            {/* Bouton de création - bleu */}
            <TouchableOpacity
              style={[styles.submitButton, isLoading && styles.submitButtonDisabled]}
              onPress={handleSubmit}
              disabled={isLoading}
              activeOpacity={0.8}
            >
              <View style={styles.submitButtonContent}>
                {isLoading ? (
                  <View style={styles.loadingContainer}>
                    <Animated.View style={[styles.spinner, { 
                      transform: [{ rotate: pulseAnim.interpolate({
                        inputRange: [0, 1],
                        outputRange: ['0deg', '360deg']
                      }) }] 
                    }]} />
                    <Text style={styles.submitButtonText}>Création en cours...</Text>
                  </View>
                ) : (
                  <>
                    <View style={styles.submitIcon}>
                      <Ionicons name="rocket" size={isSmallScreen ? 20 : 24} color={COLORS.white} />
                    </View>
                    <View>
                      <Text style={styles.submitButtonMainText}>LANCER MON OBJECTIF</Text>
                      <Text style={styles.submitButtonSubText}>Le succès n'attend plus que vous</Text>
                    </View>
                  </>
                )}
              </View>
            </TouchableOpacity>

            {/* Guide - taille réduite */}
            <View style={styles.guideCard}>
              <View style={styles.guideHeader}>
                <Ionicons name="shield-checkmark" size={isSmallScreen ? 20 : 24} color={COLORS.info} />
                <Text style={styles.guideTitle}>VOTRE GUIDE DE RÉUSSITE</Text>
              </View>
              
              <View style={styles.guideItems}>
                <View style={styles.guideItem}>
                  <View style={[styles.guideIcon, { backgroundColor: `${COLORS.success}20` }]}>
                    <Text style={[styles.guideNumber, { color: COLORS.success }]}>1</Text>
                  </View>
                  <View style={styles.guideContent}>
                    <Text style={styles.guideItemTitle}>Maximum 5 objectifs actifs</Text>
                    <Text style={styles.guideItemText}>
                      Concentrez-vous sur ce qui compte vraiment
                    </Text>
                  </View>
                </View>
                
                <View style={styles.guideItem}>
                  <View style={[styles.guideIcon, { backgroundColor: `${COLORS.warning}20` }]}>
                    <Text style={[styles.guideNumber, { color: COLORS.warning }]}>2</Text>
                  </View>
                  <View style={styles.guideContent}>
                    <Text style={styles.guideItemTitle}>Alertes intelligentes</Text>
                    <Text style={styles.guideItemText}>
                      Nous vous alertons si votre objectif semble trop ambitieux
                    </Text>
                  </View>
                </View>
                
                <View style={styles.guideItem}>
                  <View style={[styles.guideIcon, { backgroundColor: `${COLORS.primary}20` }]}>
                    <Text style={[styles.guideNumber, { color: COLORS.primary }]}>3</Text>
                  </View>
                  <View style={styles.guideContent}>
                    <Text style={styles.guideItemTitle}>Flexibilité totale</Text>
                    <Text style={styles.guideItemText}>
                      Modifiez montant, durée ou fréquence à tout moment
                    </Text>
                  </View>
                </View>
              </View>
              
              <View style={styles.guideFooter}>
                <Ionicons name="heart" size={14} color={COLORS.danger} />
                <Text style={styles.guideFooterText}>
                  Vous êtes sur la voie du succès financier. Continuez comme ça !
                </Text>
              </View>
            </View>
          </Animated.View>
        </ScrollView>

        <Modal
          visible={showCategoryModal}
          transparent
          animationType="slide"
          onRequestClose={() => setShowCategoryModal(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <View style={styles.modalHeader}>
                <View>
                  <Text style={styles.modalTitle}>Choisissez votre catégorie</Text>
                  <Text style={styles.modalSubtitle}>Quel domaine vous inspire ?</Text>
                </View>
                <TouchableOpacity 
                  style={styles.modalCloseButton}
                  onPress={() => setShowCategoryModal(false)}
                >
                  <Ionicons name="close-circle" size={isSmallScreen ? 24 : 28} color={COLORS.gray} />
                </TouchableOpacity>
              </View>
              
              <ScrollView style={styles.modalGrid}>
                {categories.map((cat) => (
                  <TouchableOpacity
                    key={cat.value}
                    style={[
                      styles.modalGridItem,
                      categorie === cat.value && styles.modalGridItemSelected
                    ]}
                    onPress={() => {
                      setCategorie(cat.value);
                      setShowCategoryModal(false);
                    }}
                  >
                    <View style={[styles.modalGridIcon, { backgroundColor: cat.color }]}>
                      <Ionicons name={cat.icon} size={isSmallScreen ? 20 : 24} color={COLORS.white} />
                    </View>
                    <Text style={styles.modalGridTitle}>{cat.label}</Text>
                    <Text style={styles.modalGridDescription}>{cat.description}</Text>
                    {categorie === cat.value && (
                      <View style={styles.modalGridCheck}>
                        <Ionicons name="checkmark-circle" size={isSmallScreen ? 20 : 24} color={COLORS.success} />
                      </View>
                    )}
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          </View>
        </Modal>

        <Modal
          visible={showFrequencyModal}
          transparent
          animationType="slide"
          onRequestClose={() => setShowFrequencyModal(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContent}>
              <View style={styles.modalHeader}>
                <View>
                  <Text style={styles.modalTitle}>Votre rythme d'épargne</Text>
                  <Text style={styles.modalSubtitle}>Choisissez la fréquence adaptée</Text>
                </View>
                <TouchableOpacity 
                  style={styles.modalCloseButton}
                  onPress={() => setShowFrequencyModal(false)}
                >
                  <Ionicons name="close-circle" size={isSmallScreen ? 24 : 28} color={COLORS.gray} />
                </TouchableOpacity>
              </View>
              
              <ScrollView style={styles.modalList}>
                {frequencies.map((freq) => (
                  <TouchableOpacity
                    key={freq.value}
                    style={[
                      styles.modalListItem,
                      frequence === freq.value && styles.modalListItemSelected
                    ]}
                    onPress={() => {
                      setFrequence(freq.value);
                      setShowFrequencyModal(false);
                    }}
                  >
                    <View style={styles.modalListIcon}>
                      <FontAwesome5 name={freq.icon} size={isSmallScreen ? 20 : 24} color={COLORS.primary} />
                    </View>
                    <View style={styles.modalListContent}>
                      <Text style={styles.modalListTitle}>{freq.label}</Text>
                      <Text style={styles.modalListSubtitle}>{freq.subtext}</Text>
                    </View>
                    {frequence === freq.value && (
                      <View style={styles.modalListCheck}>
                        <Ionicons name="checkmark" size={isSmallScreen ? 18 : 20} color={COLORS.success} />
                      </View>
                    )}
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          </View>
        </Modal>

        {/* Date Pickers */}
        {showStartDatePicker && (
          <DateTimePicker
            value={dateDebut}
            mode="date"
            display={Platform.OS === 'ios' ? 'spinner' : 'default'}
            onChange={(event, selectedDate) => handleDateChange(event, selectedDate, 'start')}
            minimumDate={new Date()}
          />
        )}
        
        {showEndDatePicker && (
          <DateTimePicker
            value={dateLimite}
            mode="date"
            display={Platform.OS === 'ios' ? 'spinner' : 'default'}
            onChange={(event, selectedDate) => handleDateChange(event, selectedDate, 'end')}
            minimumDate={dateDebut}
          />
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.primary,
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.lightGray,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.primary,
    paddingHorizontal: 16,
    paddingTop: Platform.OS === 'ios' ? 10 : 20,
    paddingBottom: 16,
    height: Platform.OS === 'ios' ? 90 : 80,
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 10,
  },
  backButton: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
  },
  headerCenter: {
    alignItems: 'center',
    flex: 1,
  },
  headerSubtitle: {
    fontSize: isSmallScreen ? 12 : 14,
    fontWeight: '600',
    color: 'rgba(255, 255, 255, 0.9)',
    marginBottom: 2,
  },
  headerTitle: {
    fontSize: isSmallScreen ? 22 : 28,
    fontWeight: '800',
    color: COLORS.white,
  },
  headerPlaceholder: {
    width: 44,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 40,
  },
  motivationCard: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    padding: isSmallScreen ? 18 : 25,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 5,
    borderWidth: 1,
    borderColor: 'rgba(37, 99, 235, 0.1)',
  },
  motivationIcon: {
    width: isSmallScreen ? 50 : 60,
    height: isSmallScreen ? 50 : 60,
    borderRadius: 14,
    backgroundColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  motivationContent: {
    flex: 1,
    marginRight: 12,
  },
  motivationPhrase: {
    fontSize: isSmallScreen ? 16 : 18,
    fontWeight: '700',
    color: COLORS.black,
    marginBottom: 6,
    lineHeight: isSmallScreen ? 22 : 24,
  },
  motivationSubtext: {
    fontSize: isSmallScreen ? 13 : 14,
    color: COLORS.gray,
    lineHeight: 20,
  },
  timeline: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 25,
    paddingHorizontal: 8,
  },
  timelineStep: {
    alignItems: 'center',
  },
  timelineDot: {
    width: isSmallScreen ? 32 : 36,
    height: isSmallScreen ? 32 : 36,
    borderRadius: isSmallScreen ? 16 : 18,
    backgroundColor: COLORS.lightGray,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: COLORS.white,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  timelineDotActive: {
    backgroundColor: COLORS.primary,
  },
  timelineDotInactive: {
    backgroundColor: COLORS.lightGray,
  },
  timelineNumber: {
    fontSize: isSmallScreen ? 13 : 14,
    fontWeight: '700',
    color: COLORS.white,
  },
  timelineText: {
    fontSize: isSmallScreen ? 11 : 12,
    color: COLORS.gray,
    marginTop: 6,
    fontWeight: '600',
  },
  timelineLine: {
    flex: 1,
    height: 3,
    backgroundColor: COLORS.lightGray,
    marginHorizontal: 8,
    borderRadius: 2,
  },
  formCard: {
    backgroundColor: COLORS.card,
    borderRadius: 24,
    padding: isSmallScreen ? 18 : 25,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.06,
    shadowRadius: 16,
    elevation: 8,
    borderWidth: 1,
    borderColor: 'rgba(37, 99, 235, 0.1)',
  },
  inputGroup: {
    marginBottom: 22,
  },
  labelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  label: {
    fontSize: isSmallScreen ? 15 : 16,
    fontWeight: '700',
    color: COLORS.black,
    flex: 1,
    marginLeft: 10,
  },
  requiredBadge: {
    backgroundColor: COLORS.dangerLight,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.danger,
  },
  requiredText: {
    fontSize: 9,
    fontWeight: '800',
    color: COLORS.danger,
  },
  recommendedBadge: {
    backgroundColor: COLORS.gold,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
  },
  recommendedText: {
    fontSize: 9,
    fontWeight: '800',
    color: COLORS.white,
    marginLeft: 4,
  },
  input: {
    backgroundColor: 'rgba(248, 250, 252, 0.8)',
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: isSmallScreen ? 14 : 16,
    fontSize: isSmallScreen ? 16 : 17,
    color: COLORS.black,
    borderWidth: 1,
    borderColor: 'rgba(37, 99, 235, 0.1)',
  },
  charCounter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 6,
    paddingHorizontal: 4,
  },
  charCounterText: {
    fontSize: 11,
    color: COLORS.gray,
  },
  validationText: {
    fontSize: 11,
    color: COLORS.warning,
    fontWeight: '600',
  },
  amountCard: {
    backgroundColor: 'rgba(37, 99, 235, 0.05)',
    borderRadius: 18,
    padding: isSmallScreen ? 16 : 20,
    borderWidth: 1,
    borderColor: 'rgba(37, 99, 235, 0.1)',
  },
  amountHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  currencyTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(37, 99, 235, 0.1)',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 10,
  },
  currencyText: {
    fontSize: isSmallScreen ? 15 : 16,
    fontWeight: '700',
    color: COLORS.primary,
    marginRight: 6,
  },
  amountHint: {
    fontSize: 11,
    color: COLORS.primaryLight,
    fontStyle: 'italic',
    textAlign: 'right',
    flex: 1,
    marginLeft: 8,
  },
  amountInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  amountInput: {
    flex: 1,
    fontSize: isSmallScreen ? 34 : 40,
    fontWeight: '800',
    color: COLORS.primary,
    paddingVertical: 8,
  },
  amountPreset: {
    backgroundColor: COLORS.primaryLight,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
    marginLeft: 10,
  },
  amountPresetText: {
    color: COLORS.white,
    fontWeight: '700',
    fontSize: isSmallScreen ? 13 : 14,
  },
  amountFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(37, 99, 235, 0.1)',
  },
  amountMin: {
    fontSize: 11,
    color: COLORS.gray,
  },
  milestoneBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.gold,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 16,
  },
  milestoneText: {
    color: COLORS.white,
    fontSize: 10,
    fontWeight: '800',
    marginLeft: 4,
  },
  dateSection: {
    marginBottom: 22,
  },
  sectionTitle: {
    fontSize: isSmallScreen ? 17 : 18,
    fontWeight: '700',
    color: COLORS.black,
    marginBottom: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  dateCards: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  dateCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: isSmallScreen ? 16 : 20,
    borderWidth: 1,
    borderColor: 'rgba(37, 99, 235, 0.15)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  dateCardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  dateCardLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: COLORS.gray,
    marginLeft: 6,
  },
  dateCardValue: {
    fontSize: isSmallScreen ? 16 : 18,
    fontWeight: '700',
    color: COLORS.black,
    marginBottom: 4,
  },
  dateCardSubtext: {
    fontSize: 11,
    color: COLORS.gray,
    fontStyle: 'italic',
  },
  dateArrow: {
    paddingHorizontal: 8,
  },
  durationBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: COLORS.primary,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 16,
    marginTop: 16,
  },
  durationText: {
    color: COLORS.white,
    fontSize: isSmallScreen ? 12 : 14,
    fontWeight: '700',
    marginLeft: 6,
  },
  selectorsRow: {
    flexDirection: 'row',
    marginBottom: 22,
  },
  selectorsColumn: {
    flexDirection: 'column',
    marginBottom: 22,
  },
  selectorWrapper: {
    flex: 1,
    marginRight: isSmallScreen ? 0 : 15,
  },
  selectorLabel: {
    fontSize: isSmallScreen ? 13 : 14,
    fontWeight: '600',
    color: COLORS.gray,
    marginBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },
  selectorButton: {
    backgroundColor: COLORS.white,
    borderRadius: 14,
    padding: isSmallScreen ? 14 : 16,
    borderWidth: 1,
    borderColor: 'rgba(37, 99, 235, 0.1)',
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 4,
    elevation: 1,
  },
  selectorIconContainer: {
    width: isSmallScreen ? 40 : 44,
    height: isSmallScreen ? 40 : 44,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  selectorContent: {
    flex: 1,
  },
  selectorMainText: {
    fontSize: isSmallScreen ? 14 : 15,
    fontWeight: '600',
    color: COLORS.black,
    marginBottom: 2,
  },
  selectorSubText: {
    fontSize: 10,
    color: COLORS.gray,
  },
  resultPremiumCard: {
    backgroundColor: 'rgba(16, 185, 129, 0.08)',
    borderRadius: 20,
    padding: isSmallScreen ? 18 : 25,
    marginBottom: 22,
    borderWidth: 1,
    borderColor: 'rgba(16, 185, 129, 0.2)',
  },
  resultPremiumHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  resultPremiumIcon: {
    width: isSmallScreen ? 44 : 50,
    height: isSmallScreen ? 44 : 50,
    borderRadius: 12,
    backgroundColor: COLORS.success,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  resultPremiumTitle: {
    fontSize: isSmallScreen ? 15 : 16,
    fontWeight: '800',
    color: COLORS.success,
  },
  resultPremiumSubtitle: {
    fontSize: isSmallScreen ? 13 : 14,
    color: COLORS.gray,
    marginTop: 2,
  },
  resultPremiumContent: {
    alignItems: 'center',
    marginBottom: 20,
  },
  resultPremiumAmount: {
    fontSize: isSmallScreen ? 34 : 42,
    fontWeight: '900',
    color: COLORS.black,
    marginBottom: 6,
  },
  resultPremiumFrequency: {
    fontSize: isSmallScreen ? 16 : 18,
    color: COLORS.success,
    fontWeight: '600',
    marginBottom: 20,
    textAlign: 'center',
  },
  resultPremiumStats: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 16,
    padding: isSmallScreen ? 16 : 20,
    width: '100%',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 10,
    color: COLORS.gray,
    marginBottom: 4,
    fontWeight: '600',
    textAlign: 'center',
  },
  statValue: {
    fontSize: isSmallScreen ? 14 : 15,
    fontWeight: '700',
    color: COLORS.black,
    textAlign: 'center',
  },
  statDivider: {
    width: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.1)',
  },
  resultPremiumTip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    padding: isSmallScreen ? 12 : 15,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'rgba(245, 158, 11, 0.2)',
  },
  resultPremiumTipText: {
    flex: 1,
    fontSize: isSmallScreen ? 13 : 14,
    color: COLORS.black,
    lineHeight: 20,
    marginLeft: 10,
  },
  submitButton: {
    marginTop: 8,
    marginBottom: 22,
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 10,
  },
  submitButtonContent: {
    backgroundColor: COLORS.primary,
    paddingVertical: isSmallScreen ? 18 : 22,
    paddingHorizontal: isSmallScreen ? 24 : 30,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitButtonDisabled: {
    opacity: 0.7,
  },
  submitIcon: {
    width: isSmallScreen ? 44 : 50,
    height: isSmallScreen ? 44 : 50,
    borderRadius: isSmallScreen ? 22 : 25,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    marginRight: 16,
  },
  submitButtonMainText: {
    fontSize: isSmallScreen ? 18 : 20,
    fontWeight: '800',
    color: COLORS.white,
    marginBottom: 4,
  },
  submitButtonSubText: {
    fontSize: isSmallScreen ? 13 : 14,
    color: 'rgba(255, 255, 255, 0.9)',
    fontStyle: 'italic',
  },
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  spinner: {
    width: 22,
    height: 22,
    borderWidth: 3,
    borderColor: COLORS.white,
    borderTopColor: 'transparent',
    borderRadius: 11,
    marginRight: 12,
  },
  submitButtonText: {
    fontSize: isSmallScreen ? 16 : 18,
    fontWeight: '600',
    color: COLORS.white,
  },
  guideCard: {
    backgroundColor: 'rgba(37, 99, 235, 0.06)',
    borderRadius: 20,
    padding: isSmallScreen ? 18 : 25,
    borderWidth: 1,
    borderColor: 'rgba(37, 99, 235, 0.15)',
  },
  guideHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  guideTitle: {
    fontSize: isSmallScreen ? 16 : 18,
    fontWeight: '800',
    color: COLORS.primary,
    flex: 1,
    marginLeft: 12,
  },
  guideItems: {
    gap: 16,
  },
  guideItem: {
    flexDirection: 'row',
  },
  guideIcon: {
    width: isSmallScreen ? 32 : 36,
    height: isSmallScreen ? 32 : 36,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  guideNumber: {
    fontSize: isSmallScreen ? 15 : 16,
    fontWeight: '800',
  },
  guideContent: {
    flex: 1,
  },
  guideItemTitle: {
    fontSize: isSmallScreen ? 15 : 16,
    fontWeight: '700',
    color: COLORS.black,
    marginBottom: 4,
  },
  guideItemText: {
    fontSize: isSmallScreen ? 13 : 14,
    color: COLORS.gray,
    lineHeight: 20,
  },
  guideFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: 'rgba(37, 99, 235, 0.2)',
  },
  guideFooterText: {
    flex: 1,
    fontSize: isSmallScreen ? 14 : 15,
    color: COLORS.black,
    fontStyle: 'italic',
    fontWeight: '500',
    marginLeft: 10,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: COLORS.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: '75%',
    paddingBottom: Platform.OS === 'ios' ? 30 : 20,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: 20,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(248, 250, 252, 0.8)',
  },
  modalTitle: {
    fontSize: isSmallScreen ? 20 : 24,
    fontWeight: '800',
    color: COLORS.black,
    marginBottom: 6,
  },
  modalSubtitle: {
    fontSize: isSmallScreen ? 14 : 15,
    color: COLORS.gray,
    lineHeight: 20,
  },
  modalCloseButton: {
    padding: 4,
  },
  modalGrid: {
    paddingHorizontal: 16,
    paddingVertical: 20,
  },
  modalGridItem: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: isSmallScreen ? 16 : 20,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(248, 250, 252, 0.8)',
    position: 'relative',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 4,
    elevation: 1,
  },
  modalGridItemSelected: {
    borderColor: COLORS.primary,
    backgroundColor: 'rgba(37, 99, 235, 0.05)',
  },
  modalGridIcon: {
    width: isSmallScreen ? 50 : 60,
    height: isSmallScreen ? 50 : 60,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  modalGridTitle: {
    fontSize: isSmallScreen ? 16 : 18,
    fontWeight: '700',
    color: COLORS.black,
    marginBottom: 4,
  },
  modalGridDescription: {
    fontSize: isSmallScreen ? 13 : 14,
    color: COLORS.gray,
    lineHeight: 20,
  },
  modalGridCheck: {
    position: 'absolute',
    top: 12,
    right: 12,
  },
  modalList: {
    paddingHorizontal: 16,
    paddingVertical: 20,
  },
  modalListItem: {
    backgroundColor: COLORS.white,
    borderRadius: 16,
    padding: isSmallScreen ? 16 : 20,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: 'rgba(248, 250, 252, 0.8)',
    flexDirection: 'row',
    alignItems: 'center',
  },
  modalListItemSelected: {
    borderColor: COLORS.primary,
    backgroundColor: 'rgba(37, 99, 235, 0.05)',
  },
  modalListIcon: {
    width: isSmallScreen ? 44 : 50,
    height: isSmallScreen ? 44 : 50,
    borderRadius: 12,
    backgroundColor: 'rgba(37, 99, 235, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  modalListContent: {
    flex: 1,
  },
  modalListTitle: {
    fontSize: isSmallScreen ? 16 : 18,
    fontWeight: '700',
    color: COLORS.black,
    marginBottom: 4,
  },
  modalListSubtitle: {
    fontSize: isSmallScreen ? 13 : 14,
    color: COLORS.gray,
    marginBottom: 6,
  },
  modalListCheck: {
    width: isSmallScreen ? 28 : 32,
    height: isSmallScreen ? 28 : 32,
    borderRadius: isSmallScreen ? 14 : 16,
    backgroundColor: COLORS.success,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default CreateObjectiveScreen;