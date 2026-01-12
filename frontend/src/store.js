import { applyMiddleware, createStore } from "redux";
import { authReducer } from "./reducers/authReducer";
import { thunk } from "redux-thunk";


export const  store = createStore(
  authReducer,
  applyMiddleware(thunk) 
);
/*import { createStore, combineReducers, applyMiddleware } from "redux";
import { thunk } from "redux-thunk";
import { authReducer } from "./reducers/authReducer";

const rootReducer = combineReducers({
  auth: authReducer,
});

export const store = createStore(
  rootReducer,
  applyMiddleware(thunk)
);*/
