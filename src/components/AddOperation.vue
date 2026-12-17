<script setup lang="ts">
import {ref} from "vue";
import {useToast} from "vue-toast-notification"
import {useTransactionStore} from "@/stores/transaction.ts";

const transactionStore = useTransactionStore();


const toast = useToast()
const text = ref("")
const amount = ref("")

const onSubmit = () => {
  if (!text.value || !amount.value) {
    toast.error('Obidve polia musia byť vyplnené');
    return;
  }

  transactionStore.addTransaction({
    id: transactionStore.generateId(),
    text: text.value,
    amount: parseFloat(amount.value)
  })

  text.value = "";
  amount.value = "";
}

</script>

<template>
  <h3>Pridať novú operáciu</h3>
  <form id="form" @submit.prevent="onSubmit">
    <div class="form-control">
      <label for="text">Text</label>
      <input type="text" id="text" v-model="text" placeholder="Zadajte text..." />
    </div>

    <div class="form-control">
      <label for="amount">Množstvo<br />
        ( format 9.99 )
      </label>
      <input
          type="text"
          id="amount"
          v-model="amount"
          placeholder="Zadajte množstvo..."

      />
    </div>
    <button class="btn">Pridať operáciu</button>
  </form>
</template>

<style scoped>

</style>