import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useTransactionStore = defineStore ('transaction', () =>{
    const transactions = ref ([
        {id: 1, text: "Bonus", amount: 100},
        {id: 2, text: "kniha", amount: -5.99}
    ])

    //Zostatok
    const total = computed( ()=> {
        return transactions.value.reduce(
            (acc, transaction) =>{
                return acc + transaction.amount;
            }, 0)
        }

    )

    //Prijem
    const income = computed( ()=> {
            return transactions.value.filter( (transaction) => transaction.amount > 0 ).reduce(
                (acc, transaction) =>{
                    return acc + transaction.amount;
                }, 0).toFixed(2)
        }
    )

    const expenses = computed( ()=> {
            return transactions.value.filter( (transaction) => transaction.amount < 0 ).reduce(
                (acc, transaction) =>{
                    return acc + transaction.amount;
                }, 0).toFixed(2)
        }
    )




    return {transactions, total, income, expenses}
})