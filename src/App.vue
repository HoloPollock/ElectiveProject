<script setup lang="ts">
import { ref } from 'vue';
import { useWaitingListStore } from './stores/waitinglist';

const store = useWaitingListStore()

const creatorCountInput = ref(0)
const creatorCountTakeInput = ref(0)
const createNewInput = ref(10);

function addCreator(): void {
  store.add(creatorCountInput.value)
}

function takeCreator(): void {
  store.take(creatorCountTakeInput.value)
}

function clearAndCreate(): void {
  store.reset_with_new_capacity(createNewInput.value)
}

</script>

<template>
  <main class="page">
    <h1>Elective Take Home</h1>
    <section class="display">
      <h2>Creators</h2>
      <div>total in queue: {{store.total}}</div>
      <div>queue: {{ store.state }}</div>
    </section>
    <section>
      <h2>Interact</h2>
      <div class="row">
        <label for="add-creator-count">Add Creators</label>
        <input id="add-creator-count" v-model.number="creatorCountInput" type="number" min="0">
        <button @click="addCreator">Add</button>
      </div>
      <div class="row">
        <label for="take-creator-count">Take Creators</label>
        <input id="take-creator-count" v-model.number="creatorCountTakeInput" type="number" min="0">
        <button @click="takeCreator">Take</button>
      </div>
      <div class="row"> 
        <label for="reset-and-create-new">Create New With New Size <span class="warn"> will clear current queue and create new one with new max cohort size</span></label>
        <input id="reset-and-create-new" v-model.number="createNewInput" type="number" min="0">
        <button @click="clearAndCreate">Create</button>
      </div>
    </section>
  </main>
  
</template>

<style scoped>
.page {
  margin: 10px auto;
  padding: 50px 30px
}

h1 {
  margin: 0 0 12px
}

.warn {
  color: red;
  font-size: small;
  font-style: italic;
}

.row {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
  padding: 10px 0;
}

.display {
  display: flex;
  flex-direction: column;
  gap: 10px
}

</style>
