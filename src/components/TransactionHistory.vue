<script setup lang="ts">
import {useTransactionStore} from "@/stores/transaction.ts";
const transactionStore = useTransactionStore();
const transactions = transactionStore.transactions;
</script>

<template>
  <h3>História</h3>
  <ul id="list" class="list">
    <li
        v-for="transaction in transactions"
        :key="transaction.id"
        :class="transaction.amount < 0 ? 'minus' : 'plus'">
      {{ transaction.text }} <span>${{ transaction.amount }}</span>
      <button class="delete-btn" @click="transactionStore.deleteTransaction(transaction.id)">
      x
    </button>
    </li>
  </ul>
</template>

<style scoped>

</style>