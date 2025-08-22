import { createStore } from "redux";
import rootReduces from "./rootReducer";
import { composeWithDevToolsLogOnly } from "@redux-devtools/extension";

const store = createStore(rootReduces, composeWithDevToolsLogOnly())

export default store