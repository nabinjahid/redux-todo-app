import { combineReducers } from "redux";
import todoReducer from "./todos/reducer"
import filterReducer from "./filters/reducer"

const rootReduces = combineReducers({
    todos : todoReducer,
    filter: filterReducer
})

export default rootReduces