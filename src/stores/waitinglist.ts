import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { WaitingList } from '../utils/waitinglist'

export const useWaitingListStore = defineStore('waitingList', () => {
  const list = ref(new WaitingList())

  function reset_with_new_capacity(capacity= 10){
    list.value = new WaitingList(capacity)
  }
  function add(new_cohort_count: number) {
    list.value.add(new_cohort_count);
  }
  function take(count: number) {
    list.value.take(count);
  }
  const total = computed(() => list.value.total())
  const state = computed(() => list.value.state())

  return {list, add, take, reset_with_new_capacity, total, state}

})
