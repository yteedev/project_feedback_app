<script setup>
const prop = defineProps(["formData"]);

import { storeToRefs } from "pinia";
import { useSuggestionStore } from "@/stores/suggestionStore";

const store = useSuggestionStore();
const { selectedCategory } = storeToRefs();
const { selectCategory } = store;
</script>

<template>
  <div
    class="md:w-55 lg:w-3xs md:h-45 lg:h-42 rounded-lg bg-white flex justify-center"
  >
    <div class="mx-7 my-auto flex items-center flex-wrap gap-2">
      <button
        v-for="(category, index) in formData"
        :key="index"
        @click="store.selectCategory(category)"
        class="rounded-lg px-4 py-2 bg-[#F2F4FE] hover:bg-[#CFD7FF] active:bg-[#4661E6] text-[#4661E6] active:text-[#FFFFFF] text-xs font-bold cursor-pointer"
      >
        {{ category }}
      </button>
    </div>
  </div>
</template>
