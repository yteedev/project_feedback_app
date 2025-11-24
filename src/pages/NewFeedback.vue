<script setup>
import FeedbackInput from "@/components/FeedbackInput.vue";
import CategorySelect from "@/components/CategorySelect.vue";
import FeedbackDetail from "@/components/FeedbackDetail.vue";
import NewFeedbacksbtn from "@/components/NewFeedbacksbtn.vue";

import { useRouter } from "vue-router";
const router = useRouter();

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
</script>

<template>
  <div
    class="bg-[#F7F8FD] font-[Jost] flex justify-center items-center min-h-screen"
  >
    <div class="flex flex-col md:w-135">
      <div>
        <button
          class="text-[#647196] text-sm font-bold hover:underline cursor-pointer mt-23 flex items-center"
        >
          <span class="mr-2"
            ><img src="/public/images/chevron-left-purple-icon.png" alt=""
          /></span>
          <router-link to="/">Go Back</router-link>
        </button>
      </div>
      <div class="relative h-166 rounded-lg bg-white mt-22 mb-45">
        <div
          class="absolute -top-7 left-11 size-14 bg-gradient-to-r from-[#28A7ED] via-[#A337F6] to-[#E84D70] rounded-full flex items-center justify-center"
        >
          <img src="/public/images/add-icon.png" alt="" />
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
              <FeedbackInput :formData="newFeedback.feedbackTitle" />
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
              <FeedbackDetail :formData="newFeedback.feedbackDetail" />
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
  </div>
</template>
