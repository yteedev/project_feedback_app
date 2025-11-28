<script setup>
defineProps(["formData"]);
const emit = defineEmits(["submit"]);

const submitFeedback = () => {
  emit("submit");
};
import { useRouter, useRoute } from "vue-router";
const router = useRouter();

const goBack = () => {
  router.back();
};
</script>
<template>
  <div>
    <button
      class="bg-[#D73737] hover:bg-[#E98888] rounded-lg px-4 py-2 cursor-pointer"
    >
      {{ formData.text[0] }}
    </button>
  </div>
  <div class="flex gap-4">
    <button
      @click="goBack"
      class="bg-[#3A4374] hover:bg-[#656EA3] rounded-lg px-4 py-2 cursor-pointer"
    >
      {{ formData.text[1] }}
    </button>
    <router-link to="/">
      <button
        @click="submitFeedback"
        class="bg-[#AD1FEA] hover:bg-[#C75AF6] rounded-lg px-4 py-2 cursor-pointer"
      >
        {{ formData.text[2] }}
      </button>
    </router-link>
  </div>
</template>
