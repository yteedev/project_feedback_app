<script setup>
import { ref } from "vue";

defineProps(["formData"]);
const errorMessage = ref("");
const isemptyField = ref(false);
const textValue = ref("");
const isFeedbackEmpty = () => {
  if (textValue.value.trim() === "") {
    isemptyField.value = true;
    errorMessage.value = "Can't be empty";
    return true;
  }
  isemptyField.value = false;
  errorMessage.value = "";
  return false;
};

defineExpose({ isFeedbackEmpty });
</script>
<template>
  <textarea
    v-model.lazy="textValue"
    class="overflow-hidden resize-none w-full px-8 mt-4 mb-0 rounded-sm focus:border focus:outline-none bg-[#F7F8FD] text-[#3A4374] font-normal text-sm"
    :class="isemptyField ? 'focus:border-[#D73737]' : 'focus:border-[#4661E6]'"
  >
  </textarea>
  <p v-if="errorMessage" class="text-sm text-[#D73737]"></p>
</template>
