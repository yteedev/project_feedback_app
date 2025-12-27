<script setup>
import { computed } from "vue";
import { storeToRefs } from "pinia";
import { useRoute, useRouter } from "vue-router";

import { useSuggestionStore } from "@/stores/suggestionStore";
import SuggestionCount from "@/components/SuggestionCount.vue";
import AddNewComment from "@/components/AddNewComment.vue";
import Comments from "@/components/Comments.vue";

const store = useSuggestionStore();
const { sortedSuggestions } = storeToRefs(store);

const route = useRoute();
const router = useRouter();
const suggestionId = Number(route.params.id);

const goBack = () => {
  router.back();
};
</script>
<template>
  <div class="flex flex-col gap-6 w-183 mx-auto mt-20">
    <div class="flex flex-row items-center justify-between">
      <div>
        <button
          @click="goBack"
          class="text-[#647196] text-sm font-bold hover:underline cursor-pointer flex items-center"
        >
          <span class="mr-2"
            ><img src="/images/chevron-left-purple-icon.png" alt=""
          /></span>
          Go Back
        </button>
      </div>
      <div>
        <router-link
          :to="{ name: 'EditFeedback', params: { id: suggestionId } }"
        >
          <button
            class="bg-[#4661E6] text-white hover:bg-[#7C91F9] font-bold text-sm rounded-lg px-5 py-3 cursor-pointer"
          >
            Edit Feedback
          </button>
        </router-link>
      </div>
    </div>
    <div>
      <SuggestionCount :suggestionId="suggestionId" />
    </div>

    <div class="bg-white px-8 pt-6 rounded-lg">
      <Comments />
    </div>

    <div class="bg-white flex flex-col px-8 pt-6 pb-10 rounded-lg">
      <AddNewComment />
    </div>
  </div>
</template>
