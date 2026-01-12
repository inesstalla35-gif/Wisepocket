import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useDispatch, useSelector } from "react-redux";
import { login } from "../actions/authActions";

const Login = ({ navigation }) => {
  const [email, setEmail] = useState("");
  const [mot_de_passe, setMotDePasse] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const passwordRef = useRef(null);
  const dispatch = useDispatch();

  const { loading, error, token } = useSelector((state) => state.auth);

  const handleLogin = () => {
    if (!email || !mot_de_passe) return;
    dispatch(login(email, mot_de_passe));
  };

  useEffect(() => {
    if (token) {
      navigation.reset({
        index: 0,
        routes: [{ name: "Welcome" }],
      });
    }
  }, [token]);

  const dismissKeyboard = () => {
    Keyboard.dismiss();
  };

  return (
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
          <View style={styles.innerContainer}>
            <Text style={styles.title}>Connexion</Text>

            {/* EMAIL */}
            <View style={styles.inputContainer}>
              <Ionicons
                name="mail-outline"
                size={20}
                color="#666"
                style={styles.inputIcon}
              />
              <TextInput
                style={styles.input}
                placeholder="Email"
                placeholderTextColor="#999"
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                keyboardType="email-address"
                returnKeyType="next"
                onSubmitEditing={() => passwordRef.current.focus()}
                blurOnSubmit={false}
              />
            </View>

            {/* MOT DE PASSE */}
            <View style={styles.inputContainer}>
              <Ionicons
                name="lock-closed-outline"
                size={20}
                color="#666"
                style={styles.inputIcon}
              />
              <TextInput
                ref={passwordRef}
                style={[styles.input, { flex: 1 }]}
                placeholder="Mot de passe"
                placeholderTextColor="#999"
                value={mot_de_passe}
                onChangeText={setMotDePasse}
                secureTextEntry={!showPassword}
                returnKeyType="done"
                onSubmitEditing={handleLogin}
              />
              <TouchableOpacity
                onPress={() => setShowPassword(!showPassword)}
                style={styles.eyeIcon}
              >
                <Ionicons
                  name={showPassword ? "eye-off-outline" : "eye-outline"}
                  size={22}
                  color="#666"
                />
              </TouchableOpacity>
            </View>

            {/* ERREUR */}
            {error && (
              <View style={[styles.messageContainer, styles.errorContainer]}>
                <Ionicons
                  name="alert-circle-outline"
                  size={20}
                  color="#d93025"
                  style={styles.messageIcon}
                />
                <Text style={styles.erreur}>{error}</Text>
              </View>
            )}

            {/* BOUTON */}
            <TouchableOpacity
              style={[styles.btnPrimary, styles.btnDisabled]} //loading && 
              onPress={handleLogin}
              // disabled={loading}
              activeOpacity={0.8}
            >
              <Text style={styles.btnPrimaryText}>
                top
                {/* {loading ? "Connexion..." : "Se connecter"} */}
              </Text>
            </TouchableOpacity>

            {/* REGISTER */}
            <TouchableOpacity
              onPress={() => navigation.navigate("Register")}
              style={styles.registerLinkContainer}
              activeOpacity={0.7}
            >
              <Text style={styles.registerLink}>Créer un compte</Text>
              <Ionicons
                name="arrow-forward-outline"
                size={16}
                color="#0A6CF1"
                style={styles.arrowIcon}
              />
            </TouchableOpacity>

            {/* MOT DE PASSE OUBLIÉ */}
            <TouchableOpacity
              onPress={() => navigation.navigate("ForgotPassword")}
              style={styles.forgotPasswordContainer}
              activeOpacity={0.7}
            >
              <Text style={styles.forgotPasswordText}>
                Mot de passe oublié ?
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#f8f9fa",
  },
  innerContainer: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 30,
    paddingVertical: 40,
    minHeight: "100%",
  },
  title: {
    fontSize: 32,
    fontWeight: "700",
    color: "#1a1a1a",
    marginBottom: 40,
    textAlign: "center",
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 12,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#e0e0e0",
    height: 56,
    paddingHorizontal: 15,
    elevation: 2,
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: "#333",
  },
  eyeIcon: {
    padding: 5,
  },
  btnPrimary: {
    backgroundColor: "#0A6CF1",
    paddingVertical: 16,
    borderRadius: 12,
    marginTop: 10,
  },
  btnDisabled: {
    opacity: 0.7,
  },
  btnPrimaryText: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "600",
    textAlign: "center",
  },
  messageContainer: {
    flexDirection: "row",
    alignItems: "center",
    padding: 15,
    marginBottom: 20,
    borderWidth: 1,
    borderRadius: 10,
  },
  errorContainer: {
    borderColor: "#d93025",
    backgroundColor: "#fdf0f0",
  },
  messageIcon: {
    marginRight: 10,
  },
  erreur: {
    color: "#c62828",
    fontSize: 14,
    fontWeight: "500",
  },
  registerLinkContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 25,
  },
  registerLink: {
    color: "#0A6CF1",
    fontSize: 16,
    fontWeight: "500",
  },
  arrowIcon: {
    marginLeft: 8,
  },
  forgotPasswordContainer: {
    marginTop: 20,
    alignSelf: "center",
  },
  forgotPasswordText: {
    color: "#666",
    fontSize: 15,
    textDecorationLine: "underline",
  },
});

export default Login;
