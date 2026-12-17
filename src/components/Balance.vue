<script setup lang="ts">
import {useTransactionStore} from "@/stores/transaction.ts";
const transactionStore = useTransactionStore();
const total = transactionStore.total;
</script>

<template>
  <h4>Váš zostatok</h4>
  <h1 id="balance">{{total}}€</h1>
</template>

<style scoped>

</style>