import { COLORCHANGED, STATUSCHANGED } from "./actionsType"

export const statusChanged = (status)=>{
    return {
        type: STATUSCHANGED,
        payload: status
    }
}
export const colorChanged = (color, changeTypes)=>{
    return {
        type: COLORCHANGED,
        payload:{
            color,
            changeTypes
        }
    }
}