import { COLORCHANGED, STATUSCHANGED } from "./actionsType";

const initialState = {
  status: "All",
  colors: [],
};

const reducer = (state = initialState, action) => {
  switch (action.type) {
    case STATUSCHANGED:
      return {
        ...state,
        status: action.payload,
      };

    case COLORCHANGED: {
      const { color, changeTypes } = action.payload;

      switch (changeTypes) {
        case "addColor":
          return {
            ...state,
            colors: [...state.colors, color],
          };

        case "removeColor":
          return {
            ...state,
            colors: state.colors.filter(
              (existingColor) => existingColor !== color
            ),
          };

        default:
          return state;
      }
    }

    default:
      return state;
  }
};

export default reducer;