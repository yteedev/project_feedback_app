<script setup>
import { ref } from "vue";

const text = ref("");
const isTextareaEmpty = ref(false);
const errorMessage = ref("");

const checkTextrea = () => {
  if (text.value.trim() === 0) {
    isTextareaEmpty.value = true;
  }
};
</script>
<template>
  <label for=" comment" class="mb-6 text-[#3A4374] text-lg font-bold"
    >Add Comment</label
  >
  <textarea
    v-model="text"
    id="comment"
    rows="3"
    maxlength="250"
    placeholder="Type your comment here"
    class="placeholder-[#8C92B3] placeholder:text-base overflow-hidden resize-none w-full pt-5 px-6 mb-8 rounded-sm focus:border focus:border-[#4661E6] focus:outline-none bg-[#F7F8FD] text-[#3A4374] font-normal text-base text-start"
    :class="isTextareaEmpty ? 'border border-[#D73737]' : ''"
  ></textarea>

  <div class="flex flex-row justify-between">
    <p class="text-[#647196] text-base">
      {{ 250 - text.length }} Characters left
    </p>
    <button
      class="bg-[#AD1FEA] text-white hover:bg-[#C75AF6] font-bold text-sm rounded-lg px-5 py-3 cursor-pointer"
    >
      Post Comment
    </button>
  </div>
</template>
