<script setup>
import { storeToRefs } from "pinia";
import { ref } from "vue";

import FeedbackBoard from "@/components/FeedbackBoard.vue";
import SuggestionCategory from "@/components/SuggestionCategory.vue";
import SuggestionRoadmap from "@/components/SuggestionRoadmap.vue";
import SuggestionCount from "@/components/SuggestionCount.vue";
import SuggestionsSort from "@/components/SuggestionsSort.vue";
import { useSuggestionStore } from "@/stores/suggestionStore";

const store = useSuggestionStore();
const {
  suggestions,
  isSuggestionEmpty,
  sortedSuggestions,
  sortByCategory,
  selectedCategory,
} = storeToRefs(store);

const feedbackBoardCategory = [
  "All",
  "UI",
  "UX",
  "Enhancement",
  "Bug",
  "Feature",
];

const roadmap = {
  planned: {
    title: "Planned",
    count: 2,
  },
  inprogress: {
    title: "Inprogress:",
    count: 3,
  },
  live: {
    title: "Live",
    count: 1,
  },
};

const suggestionsSortType = [
  "Most Upvotes",
  "Least Upvotes",
  "Most Comments",
  "Least Comments",
];
</script>

<template>
  <body>
    <div class="md:mx-10 lg:py-23 flex md:max-lg:flex-col justify-center gap-6">
      <div
        class="flex md:flex-row md:max-lg:justify-between lg:flex-col lg:gap-6 md:max-lg:mt-14 md:mb-6"
      >
        <FeedbackBoard />
        <SuggestionCategory :formData="feedbackBoardCategory" />
        <SuggestionRoadmap :formData="roadmap" />
      </div>

      <div class="relative md:w-full lg:w-207 lg:flex flex-col justify-between">
        <div
          class="w-full bg-[#373F68] text-white h-18 rounded-lg mb-6 flex flex-row items-center justify-between"
        >
          <div class="ml-8 flex items-center gap-10">
            <div class="flex">
              <span class="mr-5"
                ><img src="/images/suggestion-icon.png" alt=""
              /></span>

              <h1 class="font-bold text-lg">
                {{ suggestions.length }} Suggestions
              </h1>
            </div>
            <SuggestionsSort :formData="suggestionsSortType" />
          </div>

          <div class="mr-8">
            <button
              class="bg-[#AD1FEA] hover:bg-[#C75AF6] font-bold text-sm rounded-lg px-5 py-3 cursor-pointer"
            >
              <span class="mr-1">&#43;</span
              ><router-link to="/feedback/new">Add Feedback</router-link>
            </button>
          </div>
        </div>
        <div
          v-if="sortedSuggestions.length === 0"
          class="bg-white w-full h-150 md:mb-12 rounded-lg flex flex-col justify-center items-center"
        >
          <img src="/images/emptySuggestionImg.jpg" alt="" />
          <h1 class="text-[#3A4374] text-2xl font-bold mt-12">
            There is no feedback yet.
          </h1>
          <p class="text-[#647196] text-base font-normal mt-4">
            Got a suggestion? Found a bug that needs to be squashed?
          </p>
          <p class="text-[#647196] text-base font-normal">
            We love hearing about new ideas to improve our app.
          </p>
          <button
            class="bg-[#AD1FEA] text-white hover:bg-[#C75AF6] font-bold text-sm rounded-lg px-5 py-3 cursor-pointer mt-15"
          >
            <span class="mr-1">&#43;</span
            ><router-link to="/feedback/new">Add Feedback</router-link>
          </button>
        </div>
        <div v-else class="md:max-lg:mb-24">
          <div v-if="store.sortByCategory">
            <SuggestionCount
              v-for="suggestion in sortedSuggestions"
              :key="suggestion.id"
              :suggestionId="suggestion.id"
            />
          </div>
        </div>
      </div>
    </div>
  </body>
</template>
