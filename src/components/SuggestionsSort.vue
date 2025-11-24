<script setup>
import { ref } from "vue";

defineProps(["formData"]);
const isDropdownOpen = ref(false);
const isBtnActive = ref(false);
const selectedsort = ref("");
const toggle = () => {
  isDropdownOpen.value = !isDropdownOpen.value;
  isBtnActive.value = !isBtnActive.value;
};

const sort = (items) => {
  selectedsort.value = items;
  isDropdownOpen.value = false;
  isBtnActive.value = false;
};
</script>
<template>
  <div class="absolute top-6 left-60">
    <button @click="toggle" class="text-sm font-normal cursor-pointer">
      <span class="text-sm font-light">Sort by : </span>
      {{ selectedsort || formData[0] }}
      <span class="inline-block mr-2"
        ><img
          v-if="!isBtnActive"
          src="/public/images/chevron-down-white-icon.png"
          alt="" />
        <img v-else src="/public/images/chevron-up-white-icon.png" alt=""
      /></span>
    </button>
    <div
      v-if="isDropdownOpen"
      class="mt-9 bg-white rounded-lg drop-shadow-lg drop-shadow-[#373F6859] text-[#647196] w-3xs cursor-pointer"
    >
      <ul>
        <li
          v-for="(items, index) in formData"
          :key="index"
          @click="sort(items)"
          class="group py-2 px-4 hover:text-[#AD1FEA] flex justify-between items-center"
          :class="
            index !== formData.length - 1
              ? 'border-b-2 border-[#3A4374]/15'
              : ''
          "
        >
          {{ items }}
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
