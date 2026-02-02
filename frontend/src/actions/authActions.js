// Types d'actions
export const LOGIN_REQUEST = "LOGIN_REQUEST";
export const LOGIN_SUCCESS = "LOGIN_SUCCESS";
export const LOGIN_FAILURE = "LOGIN_FAILURE";
export const LOGOUT = "LOGOUT";

// Action Creator pour la connexion (avec Thunk pour l'asynchrone)
export const login = (email, mot_de_passe) => {
  console.log("2. Action déclenchée");
  return async (dispatch) => {
    dispatch({ type: LOGIN_REQUEST });

    try {
      // Simulation d'appel API
      const response = await fetch(
        "http://192.168.1.183:3000/api/users/login",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, mot_de_passe }),
        }
      );
      console.log("4. Statut de la réponse HTTP :", response.status);

      const data = await response.json();
      console.log("5. Données reçues du serveur :", data);
      if (response.ok) {
        dispatch({ type: LOGIN_SUCCESS, payload: data });
      } else {
        dispatch({ type: LOGIN_FAILURE, payload: data.message });
      }
    } catch (error) {
      dispatch({ type: LOGIN_FAILURE, payload: "Erreur réseau" });
    }
  };
};

export const logout = () => ({ type: LOGOUT });
