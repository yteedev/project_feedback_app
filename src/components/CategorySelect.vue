<script setup>
defineProps(["formData"]);

import { ref } from "vue";

const isBtnActive = ref(false);
const isDropdownOpen = ref(false);
const selectedCategory = ref("");

const toggle = () => {
  isBtnActive.value = !isBtnActive.value;
  isDropdownOpen.value = !isDropdownOpen.value;
};

const selectCategory = (category) => {
  selectedCategory.value = category;
  isDropdownOpen.value = false;
  isBtnActive.value = false;
};
</script>
<template>
  <div>
    <div>
      <button
        @click="toggle"
        class="w-full py-3 px-8 mt-4 rounded-sm cursor-pointer focus:border focus:border-[#4661E6] focus:outline-none bg-[#F7F8FD] text-[#3A4374] font-normal text-sm text-left flex justify-between items-center"
      >
        {{ selectedCategory || formData.category[0] }}
        <span
          ><img
            v-if="!isBtnActive"
            src="/public/images/chevron-down-purple-icon.png"
            alt="" />
          <img v-else src="/public/images/chevron-up-purple-icon.png" alt=""
        /></span>
      </button>
    </div>
    <div
      v-if="isDropdownOpen"
      class="cursor-pointer mt-4 bg-white drop-shadow-lg drop-shadow-[#373F6859] w-full rounded-lg text-[#647196] text-base"
    >
      <ul>
        <li
          v-for="(category, index) in formData.category"
          :key="index"
          @click="selectCategory(category)"
          class="group px-8 py-3 border-b-2 border-[#3A4374]/15 hover:text-[#AD1FEA] flex justify-between items-center"
        >
          {{ category }}
          <span class="inline-block"
            ><img
              src="/public/images/tick-icon.png"
              alt=""
              class="hidden group-hover:block"
          /></span>
        </li>
      </ul>
    </div>
  </div>
</template>
