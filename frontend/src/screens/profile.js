import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  Platform,
  Image,
} from "react-native";
import { Switch } from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import AsyncStorage from "@react-native-async-storage/async-storage";
import API from "../services/api";

/* ================= OPTIONS ================= */

const revenueOptions = [
  { key: "salaire_fixe", label: "Salaire fixe" },
  { key: "freelance", label: "Freelance" },
  { key: "revenus_mixtes", label: "Revenus mixtes" },
  { key: "revenus_passifs", label: "Revenus passifs" },
  { key: "autres", label: "Autres revenus" },
];

const frequencyOptions = [
  "Quotidienne",
  "Hebdomadaire",
  "Mensuelle",
  "Variable",
];

const priorityOptions = [
  { key: "loisirs", label: "Loisirs / sorties" },
  { key: "etudes", label: "Études / formation" },
  { key: "fondation", label: "Fondation / business" },
  { key: "projet", label: "Projet personnel" },
  { key: "epargne", label: "Épargne / urgence" },
];

const DEFAULT_AVATAR =
  "https://ui-avatars.com/api/?name=User&background=0A6CF1&color=fff&size=256";

/* ================= SCREEN ================= */

const ProfileScreen = () => {
  const [loading, setLoading] = useState(true);
  const [profileExists, setProfileExists] = useState(false);

  const [avatar, setAvatar] = useState(DEFAULT_AVATAR);
  const [dateNaissance, setDateNaissance] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [profession, setProfession] = useState("");

  const [revenusSelected, setRevenusSelected] = useState([]);
  const [prioritesSelected, setPrioritesSelected] = useState([]);

  /* ================= LOAD PROFILE ================= */

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const token = await AsyncStorage.getItem("token");
        if (!token) return;

        const res = await API.get("/api/profile/profile", {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (res.data?.profile) {
          const p = res.data.profile;
          setProfileExists(true);
          setAvatar(p.avatar || DEFAULT_AVATAR);
          setDateNaissance(new Date(p.date_naissance));
          setProfession(p.profession || "");
          setRevenusSelected(p.revenus || []);
          setPrioritesSelected(p.priorites || []);
        }
      } catch (e) {
        console.log("Profil non existant");
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, []);

  /* ================= REVENUS ================= */

  const toggleRevenue = (opt) => {
    const exists = revenusSelected.find((r) => r.key === opt.key);
    if (exists) {
      setRevenusSelected(revenusSelected.filter((r) => r.key !== opt.key));
    } else {
      setRevenusSelected([
        ...revenusSelected,
        { key: opt.key, label: opt.label, montant: "", frequency: "" },
      ]);
    }
  };

  const updateRevenue = (key, field, value) => {
    setRevenusSelected(
      revenusSelected.map((r) =>
        r.key === key ? { ...r, [field]: value } : r
      )
    );
  };

  /* ================= PRIORITÉS ================= */

  const togglePriority = (opt) => {
    const exists = prioritesSelected.find((p) => p.key === opt.key);
    if (exists) {
      setPrioritesSelected(
        prioritesSelected.filter((p) => p.key !== opt.key)
      );
    } else {
      setPrioritesSelected([
        ...prioritesSelected,
        { key: opt.key, label: opt.label, montant: "" },
      ]);
    }
  };

  const updatePriorityAmount = (key, montant) => {
    setPrioritesSelected(
      prioritesSelected.map((p) =>
        p.key === key ? { ...p, montant } : p
      )
    );
  };

  /* ================= SUBMIT ================= */

  const handleSubmit = async () => {
    if (!profession) {
      Alert.alert("Erreur", "Veuillez renseigner votre profession.");
      return;
    }

    try {
      const token = await AsyncStorage.getItem("token");
      if (!token) return;

      const payload = {
        avatar,
        date_naissance: dateNaissance.toISOString(),
        profession,
        revenus: revenusSelected.map((r) => ({
          ...r,
          montant: Number(r.montant),
        })),
        priorites: prioritesSelected.map((p) => ({
          ...p,
          montant: Number(p.montant || 0),
        })),
      };

      await API.post("/api/profile/profile", payload, {
        headers: { Authorization: `Bearer ${token}` },
      });

      Alert.alert(
        "Succès",
        profileExists ? "Profil mis à jour" : "Profil enregistré"
      );
      setProfileExists(true);
    } catch (e) {
      Alert.alert("Erreur", "Impossible d'enregistrer le profil");
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <Text>Chargement...</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* ============ PHOTO ============ */}
      <View style={styles.avatarContainer}>
        <Image source={{ uri: avatar }} style={styles.avatar} />
        <TouchableOpacity>
          <Text style={styles.changePhoto}>Changer la photo</Text>
        </TouchableOpacity>
      </View>

      {/* ============ INFOS ============ */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Informations personnelles</Text>

        <Text style={styles.label}>Date de naissance</Text>
        <TouchableOpacity
          style={styles.input}
          onPress={() => setShowDatePicker(true)}
        >
          <Text>{dateNaissance.toLocaleDateString()}</Text>
        </TouchableOpacity>

        {showDatePicker && (
          <DateTimePicker
            value={dateNaissance}
            mode="date"
            maximumDate={new Date()}
            onChange={(e, d) => {
              setShowDatePicker(false);
              if (d) setDateNaissance(d);
            }}
          />
        )}

        <Text style={styles.label}>Profession</Text>
        <TextInput
          style={styles.input}
          value={profession}
          onChangeText={setProfession}
          placeholder="Ex: Étudiant, Développeur..."
        />
      </View>

      {/* ============ REVENUS ============ */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Revenus</Text>

        {revenueOptions.map((opt) => {
          const selected = revenusSelected.some((r) => r.key === opt.key);
          const data = revenusSelected.find((r) => r.key === opt.key);
          return (
            <View key={opt.key}>
              <TouchableOpacity
                style={[styles.option, selected && styles.optionSelected]}
                onPress={() => toggleRevenue(opt)}
              >
                <Text style={selected ? styles.optionTextActive : styles.optionText}>
                  {opt.label}
                </Text>
              </TouchableOpacity>

              {selected && (
                <View style={styles.innerCard}>
                  <TextInput
                    style={styles.input}
                    placeholder="Montant"
                    keyboardType="numeric"
                    value={data.montant}
                    onChangeText={(v) =>
                      updateRevenue(opt.key, "montant", v)
                    }
                  />

                  <ScrollView horizontal>
                    {frequencyOptions.map((f) => (
                      <TouchableOpacity
                        key={f}
                        style={[
                          styles.freqBtn,
                          data.frequency === f && styles.freqBtnActive,
                        ]}
                        onPress={() =>
                          updateRevenue(opt.key, "frequency", f)
                        }
                      >
                        <Text
                          style={
                            data.frequency === f
                              ? styles.freqTextActive
                              : styles.freqText
                          }
                        >
                          {f}
                        </Text>
                      </TouchableOpacity>
                    ))}
                  </ScrollView>
                </View>
              )}
            </View>
          );
        })}
      </View>

      {/* ============ PRIORITÉS ============ */}
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Priorités</Text>

        {priorityOptions.map((opt) => {
          const selected = prioritesSelected.some((p) => p.key === opt.key);
          const data = prioritesSelected.find((p) => p.key === opt.key);

          return (
            <View key={opt.key}>
              <TouchableOpacity
                style={[styles.option, selected && styles.optionSelected]}
                onPress={() => togglePriority(opt)}
              >
                <Text style={selected ? styles.optionTextActive : styles.optionText}>
                  {opt.label}
                </Text>
              </TouchableOpacity>

              {selected && (
                <View style={styles.innerCard}>
                  <TextInput
                    style={styles.input}
                    placeholder="Montant prévu (optionnel)"
                    keyboardType="numeric"
                    value={data.montant}
                    onChangeText={(v) =>
                      updatePriorityAmount(opt.key, v)
                    }
                  />
                </View>
              )}
            </View>
          );
        })}
      </View>

      <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
        <Text style={styles.submitText}>
          {profileExists ? "Mettre à jour le profil" : "Enregistrer le profil"}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

export default ProfileScreen;

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: "#F8FAFC",
  },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },

  avatarContainer: {
    alignItems: "center",
    marginBottom: 20,
  },
  avatar: {
    width: 110,
    height: 110,
    borderRadius: 55,
    borderWidth: 3,
    borderColor: "#0A6CF1",
  },
  changePhoto: {
    marginTop: 8,
    color: "#0A6CF1",
    fontWeight: "600",
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    elevation: 2,
  },
  cardTitle: { fontSize: 18, fontWeight: "700", marginBottom: 10 },

  label: { fontWeight: "600", marginBottom: 6 },

  input: {
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
  },

  option: {
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#0A6CF1",
    marginBottom: 6,
  },
  optionSelected: {
    backgroundColor: "#0A6CF1",
  },
  optionText: {
    color: "#0A6CF1",
    fontWeight: "600",
  },
  optionTextActive: {
    color: "#fff",
    fontWeight: "600",
  },

  innerCard: {
    backgroundColor: "#F1F5FF",
    padding: 12,
    borderRadius: 12,
    marginBottom: 8,
  },

  freqBtn: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#CBD5E1",
    marginRight: 8,
  },
  freqBtnActive: {
    backgroundColor: "#0A6CF1",
    borderColor: "#0A6CF1",
  },
  freqText: { fontSize: 13 },
  freqTextActive: { fontSize: 13, color: "#fff" },

  submitBtn: {
    backgroundColor: "#0A6CF1",
    padding: 16,
    borderRadius: 16,
    marginBottom: 40,
  },
  submitText: {
    color: "#fff",
    fontWeight: "700",
    textAlign: "center",
    fontSize: 16,
  },
});
