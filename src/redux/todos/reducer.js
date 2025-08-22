import { ADDED, ALLCOMPLETED, CLEARCOMPLETED, COLORSELECTED, DELETED, TOGGLED } from "./actionsType";

const initialState = [
    {
        id:1,
        title:"Learn With Sumit",
        color: "red",
        completed: true
    },
    {
        id:2,
        title:"Learn With Jahid",
        completed: false
    }
]

const newId = (todos)=>{
    const maxId = todos.reduce((maxId, currentTodo)=> Math.max(maxId, currentTodo.id),-1)
    return maxId + 1
}

const reducer = (state = initialState, action)=>{
    switch(action.type){
        case ADDED:
            return [
                ...state,
                {
                    id:newId(state),
                    title: action.payload,
                    
                }
            ]
        case TOGGLED:
            return state.map((todo) => {
                if (todo.id === action.payload) {
                    return {
                        ...todo,
                        completed: !todo.completed
                    }
                }
                return todo
            })
        case COLORSELECTED:
            return state.map((todo) => {
                const {color, id} = action.payload
                if(todo.id === id) {
                    return {
                        ...todo,
                        color: color
                    }
                }
                return todo
            })
        case DELETED:
            return state.filter((todo) => todo.id !== action.payload)
        case ALLCOMPLETED:
            return state.map((todo) => ({...todo, completed:true}))
        case CLEARCOMPLETED:
            return state.filter((todo) => !todo.completed)

        default:
        return state
    }
}

export default reducer