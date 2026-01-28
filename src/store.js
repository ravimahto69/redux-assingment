import { createStore } from "redux"

const initial ={
    amount : 0
}

function WalletReducer(state = initial , action){
    switch(action.type){
        case "DEPOSIT":
            if(action.payload <=0){
                alert("Invalid Amount")
                return state
            }
            return{
                amount : state.amount + action.payload
            }
            case "WITHDRAW":
                if(state.amount < action.payload){
                    alert("Insufficient Balance")
                    return state
                }
                return{
                    amount : state.amount - action.payload
                }

                default:
                    return state

    }
}

const store = createStore(WalletReducer)

export default store