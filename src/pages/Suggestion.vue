<script setup>
import FeedbackBoard from "@/components/FeedbackBoard.vue";
import SuggestionCategory from "@/components/SuggestionCategory.vue";
import SuggestionRoadmap from "@/components/SuggestionRoadmap.vue";
import SuggestionCount from "@/components/SuggestionCount.vue";
import SuggestionsSort from "@/components/SuggestionsSort.vue";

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
    title: "inprogress:",
    count: 3,
  },
  live: {
    title: "Live",
    count: 1,
  },
};

const suggestionsSort = [
  "Most Upvotes",
  "Least Upvotes",
  "Most Comments",
  "Least Comments",
];

const suggestions = [
  {
    id: 1,
    title: "Add tags for solutions",
    description: "Easier to search for solutions based on a specific stack.",
    category: "Enhancement",
    upvote: 112,
    comments: 2,
  },
  {
    id: 2,
    title: "Add a dark theme option",
    description:
      "It would help people with light sensitivities and who prefer dark mode.",
    category: "Feature",
    upvote: 99,
    comments: 4,
  },
  {
    id: 3,
    title: "Q&A within the challenge hubs",
    description: "Challenge-specific Q&A would make for easy reference.",
    category: "Feature",
    upvote: 65,
    comments: 1,
  },
  {
    id: 4,
    title: "Allow image/video upload to feedback",
    description: "Images and screencasts can enhance comments on solutions.",
    category: "Enhancement",
    upvote: 51,
    comments: 2,
  },
  {
    id: 5,
    title: "Ability to follow others",
    description: "Stay updated on comments and solutions other people post.",
    category: "Feature",
    upvote: 42,
    comments: 3,
  },
  {
    id: 1,
    title: "Preview images not loading",
    description:
      "Challenge preview images are missing when you apply a filter.",
    category: "Bug",
    upvote: 3,
    comments: 0,
  },
];
</script>

<template>
  <div class="bg-[#F7F8FD] min-h-screen">
    <div
      class="md:mx-10 lg:my-23 md:mb-24 flex md:max-lg:flex-col justify-center gap-6"
    >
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
                ><img src="/public/images/suggestion-icon.png" alt=""
              /></span>

              <h1 class="font-bold text-lg">
                {{ suggestions.length }} Suggestions
              </h1>
            </div>
            <SuggestionsSort :formData="suggestionsSort" />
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

        <SuggestionCount
          v-for="suggestion in suggestions"
          :key="suggestion.id"
          :formData="suggestion"
        />
      </div>
    </div>
  </div>
</template>
