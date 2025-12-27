import { createRouter, createWebHistory } from "vue-router";
import Suggestion from "@/pages/Suggestion.vue";
import Roadmap from "@/pages/Roadmap.vue";
import NewFeedback from "@/pages/NewFeedback.vue";
import EditFeedback from "@/pages/EditFeedback.vue";
import FeedbackDetail from "@/pages/FeedbackDetail.vue";

const routes = [
  {
    path: "/",
    name: "Suggestions",
    component: Suggestion,
  },
  {
    path: "/roadmap",
    name: "Roadmap",
    component: Roadmap,
  },
  {
    path: "/feedback/new",
    name: "NewFeedback",
    component: NewFeedback,
  },
  {
    path: "/feedback/edit/:id",
    name: "EditFeedback",
    component: EditFeedback,
  },
  {
    path: "/feedback/detail/:id",
    name: "FeedbackDetail",
    component: FeedbackDetail,
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
