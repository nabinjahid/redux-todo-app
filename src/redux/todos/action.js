import { ADDED, ALLCOMPLETED, CLEARCOMPLETED, COLORSELECTED, DELETED, TOGGLED } from "./actionsType";

export const added = (todoInfo) => {
  return {
    type: ADDED,
    payload: todoInfo,
  };
};
export const toggled = (todoId) => {
  return {
    type: TOGGLED,
    payload: todoId,
  };
};
export const colorSelected = (color, todoId) => {
  return {
    type: COLORSELECTED,
    payload: {
      color: color,
      id: todoId,
    },
  };
};
export const deleted = (todoId) => {
  return {
    type: DELETED,
    payload: todoId
  };
};
export const allCompleted = () => {
  return {
    type: ALLCOMPLETED,
    
  };
};
export const clearCompleted = () => {
  return {
    type: CLEARCOMPLETED,
    
  };
};
