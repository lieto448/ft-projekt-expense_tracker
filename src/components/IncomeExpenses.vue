<script setup lang="ts">
import {useTransactionStore} from "@/stores/transaction.ts";
const transactionStore = useTransactionStore();
const income = transactionStore.income;
const expenses = transactionStore.expenses;
</script>

<template>
  <div class="inc-exp-container">
    <div>
      <h4>Príjem</h4>
      <p id="money-plus" class="money plus">+{{income}}€</p>
    </div>
    <div>
      <h4>Výdavky</h4>
      <p id="money-minus" class="money minus">{{expenses}}€</p>
    </div>
  </div>
</template>

<style scoped>

</style>