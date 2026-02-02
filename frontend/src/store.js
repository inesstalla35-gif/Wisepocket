
import { createStore, combineReducers, applyMiddleware } from "redux";
import { thunk } from "redux-thunk";// Middleware indispensable pour l'asynchrone
import authReducer from "./reducers/authReducer";

// On regroupe les reducers (utile si vous en avez plusieurs plus tard)
const rootReducer = combineReducers({
  auth: authReducer,
});

// Création du store avec le middleware Thunk
const store = createStore(rootReducer, applyMiddleware(thunk));

export default store;