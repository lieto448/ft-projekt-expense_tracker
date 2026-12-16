<script setup lang="ts">
import Header from './components/Header.vue'
import Balance from './components/Balance.vue'
import IncomeExpenses from './components/IncomeExpenses.vue'
import TransactionHistory from './components/TransactionHistory.vue'
import AddOperation from "@/components/AddOperation.vue";
</script>

<template>

  <Header />
  <div class="container">
    <Balance />
    <IncomeExpenses />
    <TransactionHistory />
    <AddOperation />
  </div>



</template>

<style scoped>

</style>
