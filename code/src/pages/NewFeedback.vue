<script setup>
import FeedbackInput from "@/components/FeedbackInput.vue";
import CategorySelect from "@/components/CategorySelect.vue";
import EditFeedbackDetail from "@/components/EditFeedbackDetail.vue";
import NewFeedbacksbtn from "@/components/NewFeedbacksbtn.vue";

import { ref } from "vue";
import { useRouter, useRoute } from "vue-router";
const router = useRouter();

const goBack = () => {
  router.back();
};
const newFeedback = {
  feedbackTitle: {
    label: "Feedback Title",
    description: "Add a short, descriptive headline",
    text: "",
  },
  categories: {
    label: "Category",
    description: "Choose a category for your feedback",
    category: ["Feature", "UI", "UX", "Enhancement", "Bug"],
  },
  feedbackDetail: {
    label: "Feedback Detail",
    description:
      "Include any specific comments on what should be improved, added, etc.",
    text: "",
  },
  button: {
    text: ["Cancel", "Add Feedback"],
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
    <div class="flex flex-col md:w-135 py-23">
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
      <div class="relative h-166 rounded-lg bg-white mt-22">
        <div
          class="absolute -top-7 left-11 size-14 bg-gradient-to-r from-[#28A7ED] via-[#A337F6] to-[#E84D70] rounded-full flex items-center justify-center"
        >
          <img src="/images/add-icon.png" alt="" />
        </div>
        <div class="mx-10 mt-13">
          <h1 class="text-2xl font-bold text-[#3A4374]">Create New Feedback</h1>
          <div class="mt-12">
            <div>
              <label for="feeback" class="text-[#3A4374] text-sm font-bold">{{
                newFeedback.feedbackTitle.label
              }}</label>
              <p class="text-[#647196] text-sm font-normal mt-1">
                {{ newFeedback.feedbackTitle.description }}
              </p>
              <FeedbackInput ref="feedbackInputRef" />
            </div>

            <div class="mt-5">
              <label for="feeback" class="text-[#3A4374] text-sm font-bold">{{
                newFeedback.categories.label
              }}</label>
              <p class="text-[#647196] text-sm font-normal mt-1">
                {{ newFeedback.categories.description }}
              </p>
              <CategorySelect :formData="newFeedback.categories" />
            </div>

            <div class="mt-6">
              <label for="feeback" class="text-[#3A4374] text-sm font-bold">{{
                newFeedback.feedbackDetail.label
              }}</label>
              <p class="text-[#647196] text-sm font-normal mt-1">
                {{ newFeedback.feedbackDetail.description }}
              </p>
              <EditFeedbackDetail ref="editFeedbackDetailRef" />
            </div>

            <div
              class="mt-8 text-[#F2F4FE] font-sm font-bold flex items-center justify-end gap-4"
            >
              <NewFeedbacksbtn
                :formData="newFeedback.button"
                @submit="validateAndSubmit"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </body>
</template>
