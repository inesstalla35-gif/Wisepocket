import AsyncStorage from "@react-native-async-storage/async-storage";
import API from "../services/api"

/* ACTION TYPES */
export const LOGIN_REQUEST = "LOGIN_REQUEST";
export const LOGIN_SUCCESS = "LOGIN_SUCCESS";
export const LOGIN_FAIL = "LOGIN_FAIL";
export const LOGOUT = "LOGOUT";

/* LOGIN */
export const login = (email, mot_de_passe) => async (dispatch) => {
  try {
    dispatch({ type: LOGIN_REQUEST });

    const { data } = await API.post("/api/users/login", {
      email,
      mot_de_passe,
    });

    await AsyncStorage.setItem("token", data.token);

    dispatch({
      type: LOGIN_SUCCESS,
      payload: data,
    });
  } catch (error) {
    dispatch({
      type: LOGIN_FAIL,
      payload:
        error.response?.data?.message ||
        error.message ||
        "Erreur de connexion",
    });
  }
};

/* LOGOUT */
export const logout = () => async (dispatch) => {
  await AsyncStorage.removeItem("token");
  dispatch({ type: LOGOUT });
};
