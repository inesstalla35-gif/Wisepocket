import React, { useState, useRef } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
  ImageBackground,
  Animated,
  Easing,
} from "react-native";
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import API from "../services/api";

const Register = ({ navigation }) => {
  const [nom, setNom] = useState("");
  const [prenom, setPrenom] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [mot_de_passe, setMotDePasse] = useState("");
  const [confirmerMotDePasse, setConfirmerMotDePasse] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState("");

  const fadeAnim = useState(new Animated.Value(0))[0];
  const slideAnim = useState(new Animated.Value(50))[0];

  React.useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const prenomRef = useRef(null);
  const emailRef = useRef(null);
  const passwordRef = useRef(null);
  const phoneRef = useRef(null);
  const confirmPasswordRef = useRef(null);

  const handleRegister = async () => {
    setMessage("");

    // Validation
    if (!nom || !prenom || !email || !mot_de_passe || !confirmerMotDePasse) {
      setMessage("Tous les champs sont obligatoires");
      return;
    }

    if (mot_de_passe !== confirmerMotDePasse) {
      setMessage("Les mots de passe ne correspondent pas");
      return;
    }

    if (mot_de_passe.length < 6) {
      setMessage("Le mot de passe doit contenir au moins 6 caractères");
      return;
    }

    setIsLoading(true);

    try {
      const payload = {
        nom: nom,
        prenom: prenom,
        numero_telephone: phone,
        email: email,
        mot_de_passe: mot_de_passe,
      };

      const response = await API.post("/api/users/register", payload);

      // Enregistrer le token
      await AsyncStorage.setItem("token", response.data.token);

      setMessage(response.data.message || "Inscription réussie !");
      Alert.alert("Succès", response.data.message || "Inscription réussie !", [
        {
          text: "OK",
          onPress: () => {
            navigation.navigate("Welcome", {
              userId: response.data._id,
              token: response.data.token,
              nom: response.data.nom,
              prenom: response.data.prenom,
            });
          },
        },
      ]);
    } catch (error) {
      console.log("this is my error", error);
      console.log(error.response?.data);
      setMessage(
        error.response?.data?.message || "Erreur lors de l'inscription"
      );
    } finally {
      setIsLoading(false);
    }
  };

  const dismissKeyboard = () => {
    Keyboard.dismiss();
  };

  return (
    <LinearGradient
      colors={["#0a192f", "#1e3a5f", "#0a192f"]}
      style={styles.gradientBackground}
    >
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <TouchableWithoutFeedback onPress={dismissKeyboard}>
          <ScrollView
            contentContainerStyle={styles.container}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            <Animated.View
              style={[
                styles.innerContainer,
                {
                  opacity: fadeAnim,
                  transform: [{ translateY: slideAnim }],
                },
              ]}
            >
              {/* Header avec logo */}
              <View style={styles.header}>
                <View style={styles.logoContainer}>
                  <LinearGradient
                    colors={["#4cc9f0", "#4361ee"]}
                    style={styles.logoGradient}
                  >
                    <Ionicons name="person-add" size={32} color="#fff" />
                  </LinearGradient>
                </View>
                <Text style={styles.title}>Créer un compte</Text>
                <Text style={styles.subtitle}>
                  Rejoignez notre communauté exclusive
                </Text>
              </View>

              {/* Formulaire */}
              <View style={styles.formContainer}>
                {/* Nom et Prénom côte à côte */}
                <View style={styles.rowContainer}>
                  <View style={[styles.inputWrapper, { flex: 1, marginRight: 10 }]}>
                    <View style={styles.inputContainer}>
                      <Ionicons
                        name="person-outline"
                        size={20}
                        color="#64b5f6"
                        style={styles.inputIcon}
                      />
                      <TextInput
                        style={styles.input}
                        placeholder="Nom"
                        placeholderTextColor="#90caf9"
                        value={nom}
                        onChangeText={setNom}
                        autoCapitalize="words"
                        returnKeyType="next"
                        onSubmitEditing={() => prenomRef.current.focus()}
                        blurOnSubmit={false}
                      />
                    </View>
                  </View>

                  <View style={[styles.inputWrapper, { flex: 1 }]}>
                    <View style={styles.inputContainer}>
                      <Ionicons
                        name="person-outline"
                        size={20}
                        color="#64b5f6"
                        style={styles.inputIcon}
                      />
                      <TextInput
                        ref={prenomRef}
                        style={styles.input}
                        placeholder="Prénom"
                        placeholderTextColor="#90caf9"
                        value={prenom}
                        onChangeText={setPrenom}
                        autoCapitalize="words"
                        returnKeyType="next"
                        onSubmitEditing={() => emailRef.current.focus()}
                        blurOnSubmit={false}
                      />
                    </View>
                  </View>
                </View>

                <View style={styles.inputWrapper}>
                  <View style={styles.inputContainer}>
                    <Ionicons
                      name="mail-outline"
                      size={20}
                      color="#64b5f6"
                      style={styles.inputIcon}
                    />
                    <TextInput
                      ref={emailRef}
                      style={styles.input}
                      placeholder="Email"
                      placeholderTextColor="#90caf9"
                      value={email}
                      onChangeText={setEmail}
                      autoCapitalize="none"
                      keyboardType="email-address"
                      returnKeyType="next"
                      onSubmitEditing={() => passwordRef.current.focus()}
                      blurOnSubmit={false}
                    />
                  </View>
                </View>

                <View style={styles.inputWrapper}>
                  <View style={styles.inputContainer}>
                    <Ionicons
                      name="call-outline"
                      size={20}
                      color="#64b5f6"
                      style={styles.inputIcon}
                    />
                    <TextInput
                      ref={phoneRef}
                      style={styles.input}
                      placeholder="Téléphone"
                      placeholderTextColor="#90caf9"
                      value={phone}
                      onChangeText={setPhone}
                      autoCapitalize="none"
                      keyboardType="phone-pad"
                      returnKeyType="next"
                      blurOnSubmit={false}
                    />
                  </View>
                </View>

                <View style={styles.inputWrapper}>
                  <View style={styles.inputContainer}>
                    <Ionicons
                      name="lock-closed-outline"
                      size={20}
                      color="#64b5f6"
                      style={styles.inputIcon}
                    />
                    <TextInput
                      ref={passwordRef}
                      style={[styles.input, { flex: 1 }]}
                      placeholder="Mot de passe"
                      placeholderTextColor="#90caf9"
                      value={mot_de_passe}
                      onChangeText={setMotDePasse}
                      secureTextEntry={!showPassword}
                      returnKeyType="next"
                      onSubmitEditing={() => confirmPasswordRef.current.focus()}
                      blurOnSubmit={false}
                    />
                    <TouchableOpacity
                      onPress={() => setShowPassword(!showPassword)}
                      style={styles.eyeIcon}
                    >
                      <Ionicons
                        name={showPassword ? "eye-off-outline" : "eye-outline"}
                        size={22}
                        color="#64b5f6"
                      />
                    </TouchableOpacity>
                  </View>
                </View>

                <View style={styles.inputWrapper}>
                  <View style={styles.inputContainer}>
                    <Ionicons
                      name="lock-closed-outline"
                      size={20}
                      color="#64b5f6"
                      style={styles.inputIcon}
                    />
                    <TextInput
                      ref={confirmPasswordRef}
                      style={[styles.input, { flex: 1 }]}
                      placeholder="Confirmer le mot de passe"
                      placeholderTextColor="#90caf9"
                      value={confirmerMotDePasse}
                      onChangeText={setConfirmerMotDePasse}
                      secureTextEntry={!showConfirmPassword}
                      returnKeyType="done"
                      onSubmitEditing={handleRegister}
                    />
                    <TouchableOpacity
                      onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                      style={styles.eyeIcon}
                    >
                      <Ionicons
                        name={showConfirmPassword ? "eye-off-outline" : "eye-outline"}
                        size={22}
                        color="#64b5f6"
                      />
                    </TouchableOpacity>
                  </View>
                </View>

                {message ? (
                  <Animated.View
                    style={[
                      styles.messageContainer,
                      message.includes("réussi")
                        ? styles.successContainer
                        : styles.errorContainer,
                      {
                        opacity: fadeAnim,
                      },
                    ]}
                  >
                    <Ionicons
                      name={
                        message.includes("réussi")
                          ? "checkmark-circle-outline"
                          : "alert-circle-outline"
                      }
                      size={20}
                      color={message.includes("réussi") ? "#4ade80" : "#f87171"}
                      style={styles.messageIcon}
                    />
                    <Text
                      style={[
                        styles.message,
                        message.includes("réussi") ? styles.success : styles.erreur,
                      ]}
                    >
                      {message}
                    </Text>
                  </Animated.View>
                ) : null}

                <TouchableOpacity
                  style={[styles.btnPrimary, isLoading && styles.btnDisabled]}
                  onPress={handleRegister}
                  disabled={isLoading}
                  activeOpacity={0.8}
                >
                  <LinearGradient
                    colors={["#4361ee", "#3a56d4"]}
                    style={styles.btnGradient}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                  >
                    {isLoading ? (
                      <View style={styles.loadingContainer}>
                        <Ionicons
                          name="refresh-outline"
                          size={20}
                          color="#fff"
                          style={styles.loadingIcon}
                        />
                        <Text style={styles.btnPrimaryText}>Inscription...</Text>
                      </View>
                    ) : (
                      <>
                        <Text style={styles.btnPrimaryText}>S'inscrire</Text>
                        <Ionicons
                          name="arrow-forward-outline"
                          size={20}
                          color="#fff"
                          style={styles.btnIcon}
                        />
                      </>
                    )}
                  </LinearGradient>
                </TouchableOpacity>

                <View style={styles.dividerContainer}>
                  <View style={styles.divider} />
                  <Text style={styles.dividerText}>ou</Text>
                  <View style={styles.divider} />
                </View>

                <TouchableOpacity
                  onPress={() => navigation.navigate("Login")}
                  style={styles.loginLinkContainer}
                  activeOpacity={0.7}
                >
                  <Text style={styles.loginLink}>
                    Vous avez déjà un compte ?
                  </Text>
                  <LinearGradient
                    colors={["#64b5f6", "#90caf9"]}
                    style={styles.loginBtn}
                  >
                    <Text style={styles.loginBtnText}>Se connecter</Text>
                    <Ionicons
                      name="log-in-outline"
                      size={16}
                      color="#fff"
                      style={styles.loginIcon}
                    />
                  </LinearGradient>
                </TouchableOpacity>
              </View>
            </Animated.View>
          </ScrollView>
        </TouchableWithoutFeedback>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  gradientBackground: {
    flex: 1,
  },
  container: {
    flexGrow: 1,
  },
  innerContainer: {
    flex: 1,
    paddingHorizontal: 25,
    paddingVertical: 30,
    minHeight: "100%",
  },
  header: {
    alignItems: "center",
    marginBottom: 40,
    marginTop: 20,
  },
  logoContainer: {
    marginBottom: 20,
  },
  logoGradient: {
    width: 70,
    height: 70,
    borderRadius: 35,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#4361ee",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  title: {
    fontSize: 34,
    fontWeight: "800",
    color: "#fff",
    marginBottom: 8,
    textAlign: "center",
    letterSpacing: -0.5,
    textShadowColor: "rgba(0, 0, 0, 0.3)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  subtitle: {
    fontSize: 16,
    color: "#bbdefb",
    textAlign: "center",
    opacity: 0.9,
  },
  formContainer: {
    backgroundColor: "rgba(30, 41, 59, 0.8)",
    borderRadius: 24,
    padding: 25,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 15,
    borderWidth: 1,
    borderColor: "rgba(100, 181, 246, 0.1)",
  },
  rowContainer: {
    flexDirection: "row",
    marginBottom: 20,
  },
  inputWrapper: {
    marginBottom: 16,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(15, 23, 42, 0.9)",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "rgba(100, 181, 246, 0.2)",
    height: 58,
    paddingHorizontal: 18,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    height: "100%",
    fontSize: 16,
    color: "#e2e8f0",
    fontFamily: Platform.OS === "ios" ? "System" : "Roboto",
  },
  eyeIcon: {
    padding: 5,
  },
  btnPrimary: {
    borderRadius: 16,
    marginTop: 10,
    overflow: "hidden",
    shadowColor: "#4361ee",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  btnGradient: {
    paddingVertical: 18,
    borderRadius: 16,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  btnDisabled: {
    opacity: 0.7,
  },
  btnPrimaryText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
    textAlign: "center",
    letterSpacing: 0.5,
    marginRight: 10,
  },
  btnIcon: {
    marginLeft: 5,
  },
  loadingContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  loadingIcon: {
    marginRight: 10,
  },
  messageContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(15, 23, 42, 0.9)",
    borderRadius: 14,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderLeftWidth: 4,
  },
  successContainer: {
    borderLeftColor: "#4ade80",
    borderColor: "rgba(74, 222, 128, 0.2)",
    backgroundColor: "rgba(74, 222, 128, 0.1)",
  },
  errorContainer: {
    borderLeftColor: "#f87171",
    borderColor: "rgba(248, 113, 113, 0.2)",
    backgroundColor: "rgba(248, 113, 113, 0.1)",
  },
  messageIcon: {
    marginRight: 12,
  },
  message: {
    flex: 1,
    fontSize: 14,
    fontWeight: "500",
  },
  success: {
    color: "#bbf7d0",
  },
  erreur: {
    color: "#fecaca",
  },
  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 25,
  },
  divider: {
    flex: 1,
    height: 1,
    backgroundColor: "rgba(100, 181, 246, 0.2)",
  },
  dividerText: {
    color: "#90caf9",
    paddingHorizontal: 15,
    fontSize: 14,
    fontWeight: "500",
  },
  loginLinkContainer: {
    alignItems: "center",
    marginTop: 10,
  },
  loginLink: {
    color: "#bbdefb",
    fontSize: 15,
    fontWeight: "500",
    marginBottom: 15,
  },
  loginBtn: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    paddingHorizontal: 30,
    borderRadius: 16,
    shadowColor: "#64b5f6",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  loginBtnText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    marginRight: 8,
  },
  loginIcon: {
    marginLeft: 5,
  },
});

export default Register;