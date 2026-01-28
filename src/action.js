export function diposit(amount){
    return{
        type:"DEPOSIT",
        payload:amount
    }
}

export function withdraw(amount){
    return{
        type :"WITHDRAW",
        payload:amount
    }
}