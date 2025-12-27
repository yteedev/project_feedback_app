import { defineStore } from "pinia";
import { ref, computed } from "vue";
export const useSuggestionStore = defineStore("suggestions", () => {
  // STATE
  const suggestions = ref([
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
      id: 6,
      title: "Preview images not loading",
      description:
        "Challenge preview images are missing when you apply a filter.",
      category: "Bug",
      upvote: 3,
      comments: 0,
    },
  ]);

  const currentSortType = ref("Most Upvotes");
  const selectedCategory = ref(null);

  // GETTERS
  const isSuggestionEmpty = computed(() => suggestions.value.length === 0);

  const sortSuggestionByMostUpvotes = computed(() =>
    [...suggestions.value].sort((a, b) => b.upvote - a.upvote)
  );
  const sortSuggestionByLeastUpvotes = computed(() =>
    [...suggestions.value].sort((a, b) => a.upvote - b.upvote)
  );
  const sortSuggestionMyMostComments = computed(() =>
    [...suggestions.value].sort((a, b) => b.comments - a.comments)
  );
  const sortSuggestionByLeastComments = computed(() =>
    [...suggestions.value].sort((a, b) => a.comments - b.comments)
  );

  const sortedSuggestions = computed(() => {
    switch (currentSortType.value) {
      case "Most Upvotes":
        return sortSuggestionByMostUpvotes.value;
        break;
      case "Least Upvotes":
        return sortSuggestionByLeastUpvotes.value;
        break;
      case "Most Comments":
        return sortSuggestionMyMostComments.value;
        break;
      case "Least Comments":
        return sortSuggestionByLeastComments.value;
        break;
      default:
        return sortSuggestionByMostUpvotes.value;
    }
  });

  const sortByCategory = computed(() => {
    if (!selectedCategory.value) {
      return sortedSuggestions.value;
    }
    return sortedSuggestions.value.filter(
      (s) => s.category === selectedCategory.value
    );
  });

  // ACTIONS
  function handleUpvote(id) {
    const suggestion = suggestions.value.find((s) => s.id === id);
    if (suggestion) {
      suggestion.upvote++;
    }
  }

  function removeSuggestion(id) {
    suggestions.value = suggestions.value.filter((s) => s.id !== id);
  }

  function setSortType(sortType) {
    currentSortType.value = sortType;
    console.log("Current sort type is: " + currentSortType.value);
  }
  function selectCategory(category) {
    selectedCategory.value = category;
    console.log("Current sort type is: " + selectedCategory.value);
  }

  return {
    //   STATE
    suggestions,
    currentSortType,
    selectedCategory,

    // GETTERS
    isSuggestionEmpty,
    sortSuggestionByLeastUpvotes,
    sortSuggestionByLeastUpvotes,
    sortSuggestionMyMostComments,
    sortSuggestionByLeastComments,
    sortedSuggestions,
    sortByCategory,

    // ACTIONS
    handleUpvote,
    removeSuggestion,
    setSortType,
    selectCategory,
  };
});
