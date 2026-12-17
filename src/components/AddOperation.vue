<script setup lang="ts">

</script>

<template>
  <h3>Pridať novú operáciu</h3>
  <form id="form">
    <div class="form-control">
      <label for="text">Text</label>
      <input type="text" id="text" placeholder="Zadajte text..." />
    </div>

    <div class="form-control">
      <label for="amount">Množstvo
        ( format 9.99 )
      </label>
      <input
          type="text"
          id="amount"
          placeholder="Zadajte množstvo..."

      />
    </div>
    <button class="btn">Pridať operáciu</button>
  </form>
</template>

<style scoped>

</style>