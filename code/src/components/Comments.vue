<script setup>
import { storeToRefs } from "pinia";
import { useSuggestionStore } from "@/stores/suggestionStore";
import { useRoute } from "vue-router";
import { computed } from "vue";

const store = useSuggestionStore();
const { sortedSuggestions } = storeToRefs(store);

const route = useRoute();
const suggestionId = Number(route.params.id);

const currentSuggestion = computed(() => {
  return sortedSuggestions.value.find((s) => s.id === suggestionId);
});
</script>
<template>
  <h1 class="mb-6 text-[#3A4374] text-lg font-bold" v-if="currentSuggestion">
    {{ currentSuggestion.comments }} Comments
  </h1>
</template>
