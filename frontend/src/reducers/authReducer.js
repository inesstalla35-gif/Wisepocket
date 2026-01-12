import {
  LOGIN_REQUEST,
  LOGIN_SUCCESS,
  LOGIN_FAIL,
  LOGOUT,
} from "../actions/authActions";

const initialState = {
  user: null, // Objet : contient les données de l'utilisateur (nom, email, etc.)
  isLoading: false, // Booléen : un appel API est-il en cours ?
  token: null,
  error: null, // Chaîne ou Objet : message d'erreur s'il y en a un
};


export const authReducer = (state = initialState, action) => {
  switch (action.type) {
    case LOGIN_REQUEST:
      return {
        ...state,
        isloading: true,
        error: null,
      };

    case LOGIN_SUCCESS:
      return {
        ...state,
        isloading: false,
        user: action.payload.user,
        token: action.payload.token,
      };

    case LOGIN_FAIL:
      return {
        ...state,
        isLoading: false,
        error: action.payload,
      };

    case LOGOUT:
      return initialState;

    default:
      return state;
  }
};
