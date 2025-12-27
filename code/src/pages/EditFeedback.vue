<script setup>
import { computed, ref } from "vue";
import { useRouter, useRoute } from "vue-router";
import { storeToRefs } from "pinia";

import FeedbackInput from "@/components/FeedbackInput.vue";
import CategorySelect from "@/components/CategorySelect.vue";
import FeatureStateSelect from "@/components/FeatureStateSelect.vue";
import EditFeedbackDetail from "@/components/EditFeedbackDetail.vue";
import FeedbackBtns from "@/components/FeedbackBtns.vue";
import { useSuggestionStore } from "@/stores/suggestionStore";

const store = useSuggestionStore();
const { suggestions } = storeToRefs(store);
const { removeSuggestion } = store;
const router = useRouter();
const route = useRoute();
const suggestionId = computed(() => Number(route.params.id));
const currentSuggestion = computed(() =>
  suggestions.value.find((s) => s.id === suggestionId.value)
);
const deleteFeedback = () => {
  if (confirm("Are you sure you want to delete this suggestion?")) {
    store.removeSuggestion(suggestionId.value);
    router.push("/");
  }
};
const goBack = () => {
  router.back();
};

const editFeedack = {
  feedbackTitle: {
    title: "Feedback Title",
    description: "Add a short, descriptive headline",
    text: "",
  },
  categories: {
    label: "Category",
    description: "Choose a category for your feedback",
    category: ["Feature", "UI", "UX", "Enhancement", "Bug"],
  },
  updateStatus: {
    label: "Update Status",
    description: "Feature state",
    state: ["Suggestion", "Planned", "In-progress", "Live"],
  },
  feedbackDetail: {
    label: "Feedback Detail",
    description:
      "Include any specific comments on what should be improved, added, etc.",
    text: "",
  },
  button: {
    text: ["Delete", "Cancel", "Add Feedback"],
  },
};

const editFeedbackDetailRef = ref(null);
const feedbackInputRef = ref(null);

const validateAndSubmit = () => {
  const isDetailEmpty = editFeedbackDetailRef.value.isFeedbackEmpty();
  const isInputEmpty = feedbackInputRef.value.isFeedbackEmpty();

  if (isDetailEmpty || isInputEmpty) {
    console.log("Validation failed - field is empty");
    return;
  }

  router.push("/");
};
</script>
<template>
  <body class="flex justify-center items-center">
    <div class="flex flex-col md:w-135">
      <div>
        <button
          @click="goBack"
          class="text-[#647196] text-sm font-bold hover:underline cursor-pointer mt-23 flex items-center"
        >
          <span class="mr-2"
            ><img src="/images/chevron-left-purple-icon.png" alt=""
          /></span>
          Go Back
        </button>
      </div>

      <div class="relative h-200 rounded-lg bg-white mt-22 mb-45">
        <div
          class="absolute -top-7 left-11 size-14 bg-gradient-to-r from-[#28A7ED] via-[#A337F6] to-[#E84D70] rounded-full flex items-center justify-center"
        >
          <img src="/images/edit2-icon.png" alt="" />
        </div>
        <div v-if="currentSuggestion" class="mx-10 mt-13">
          <h1 class="text-2xl font-bold text-[#3A4374]">
            Editing '{{ currentSuggestion.title }}'
          </h1>

          <div class="mt-12">
            <div>
              <label for="feeback" class="text-[#3A4374] text-sm font-bold">
                {{ editFeedack.feedbackTitle.title }}
              </label>

              <p class="text-[#647196] text-sm font-normal mt-1">
                {{ editFeedack.feedbackTitle.description }}
              </p>

              <FeedbackInput
                ref="feedbackInputRef"
                :formData="editFeedack.feedbackTitle"
              />
            </div>

            <div class="mt-6">
              <label for="category" class="text-[#3A4374] text-sm font-bold">
                {{ editFeedack.categories.label }}
              </label>

              <p class="text-[#647196] text-sm font-normal mt-1">
                {{ editFeedack.categories.description }}
              </p>

              <CategorySelect :formData="editFeedack.categories" />
            </div>

            <div class="mt-6">
              <h1 class="text-[#3A4374] text-sm font-bold">
                {{ editFeedack.updateStatus.label }}
              </h1>

              <p class="text-[#647196] text-sm font-normal mt-1">
                {{ editFeedack.updateStatus.description }}
              </p>
              <FeatureStateSelect :formData="editFeedack.updateStatus" />
            </div>

            <div class="mt-6">
              <h1 class="text-[#3A4374] text-sm font-bold">
                {{ editFeedack.feedbackDetail.label }}
              </h1>

              <p class="text-[#647196] text-sm font-normal">
                {{ editFeedack.feedbackDetail.description }}
              </p>
              <EditFeedbackDetail
                ref="editFeedbackDetailRef"
                :formData="editFeedack.feedbackDetail"
              />
            </div>

            <div
              class="mt-8 text-[#F2F4FE] font-sm font-bold flex items-center justify-between"
            >
              <FeedbackBtns
                @delete="deleteFeedback"
                @submit="validateAndSubmit"
                :formData="editFeedack.button"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </body>
</template>
