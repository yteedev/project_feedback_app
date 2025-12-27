<script setup>
import { ref, computed } from "vue";
import { storeToRefs } from "pinia";
import { useSuggestionStore } from "@/stores/suggestionStore";
const prop = defineProps(["formData"]);

const store = useSuggestionStore();
const { currentSortType } = storeToRefs(store);
const { setSortType } = store;
function sort(item) {
  selectedSort.value = item;
  store.setSortType(item);
  console.log(selectedSort.value);
  isDropdownOpen.value = false;
  isBtnActive.value = false;
}

const isDropdownOpen = ref(false);
const isBtnActive = ref(false);
const selectedSort = ref("");

const toggle = () => {
  isDropdownOpen.value = !isDropdownOpen.value;
  isBtnActive.value = !isBtnActive.value;
};
</script>
<template>
  <div class="absolute top-6 left-60">
    <button @click="toggle" class="text-sm font-normal cursor-pointer">
      <span class="text-sm font-light">Sort by : </span>
      {{ selectedSort || formData[0] }}
      <span class="inline-block mr-2"
        ><img
          v-if="!isBtnActive"
          src="/images/chevron-down-white-icon.png"
          alt="" />
        <img v-else src="/images/chevron-up-white-icon.png" alt=""
      /></span>
    </button>
    <div
      v-if="isDropdownOpen"
      class="mt-9 bg-white rounded-lg drop-shadow-lg drop-shadow-[#373F6859] text-[#647196] w-3xs cursor-pointer"
    >
      <ul>
        <li
          v-for="(item, index) in formData"
          :key="index"
          @click="
            toggle();
            sort(item);
          "
          class="group py-2 px-4 hover:text-[#AD1FEA] hover:bg-gray-100 flex justify-between items-center cursor-pointer"
          :class="
            index !== formData.length - 1
              ? 'border-b-2 border-[#3A4374]/15'
              : ''
          "
        >
          {{ item }}
          <span class="inline-block"
            ><img
              src="/images/tick-icon.png"
              alt=""
              class="hidden group-hover:block"
          /></span>
        </li>
      </ul>
    </div>
  </div>
</template>
