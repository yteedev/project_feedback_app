<script setup>
import PlannedRoadmap from "@/components/PlannedRoadmap.vue";
import InprogressRoadmap from "@/components/InprogressRoadmap.vue";
import LiveRoadmap from "@/components/LiveRoadmap.vue";

import { useRouter, useRoute } from "vue-router";
const router = useRouter();

const goBack = () => {
  router.back();
};

const roadmap = {
  planned: [
    {
      title: "More comprehensive reports",
      description:
        "It would be great to see a more detailed breakdown of solutions.",
      category: ["Feature"],
      upvote: 123,
      comments: 2,
    },
    {
      title: "Learning paths",
      description:
        "Sequenced projects for different goals to help people improve.",
      category: ["Feature"],
      upvote: 0,
      comments: 1,
    },
  ],
  inProgress: [
    {
      title: "One-click portfolio generation",
      description:
        "Add ability to create professional looking portfolio from profile.",
      category: ["feature"],
      upvote: 123,
      comments: 1,
    },
    {
      title: "Bookmark challenges",
      description: "Be able to bookmark challenges to take later on.",
      category: ["feature"],
      upvote: 28,
      comments: 1,
    },
    {
      title: "Animated solution screenshots",
      description:
        "Screenshots of solutions with animations don’t display correctly.",
      category: ["bugs"],
      upvote: 123,
      comments: 0,
    },
  ],
  live: [
    {
      title: "Add micro-interactions",
      description: "Small animations at specific points can add delight.",
      category: ["Feature"],
      upvote: 28,
      comments: 2,
    },
  ],
};
</script>

<template>
  <body>
    <div class="flex flex-col justify-center items-center pt-20 pb-45">
      <nav
        class="h-28 md:w-172 lg:w-278 text-white bg-[#373F68] md:rounded-[10px] flex flex-row items-center justify-between px-10"
      >
        <div>
          <button
            @click="goBack"
            class="text-sm font-bold hover:underline cursor-pointer flex items-center justify-center"
          >
            <span class="mr-2"
              ><img src="/images/chevron-left-white-icon.png" alt=""
            /></span>
            Go Back
          </button>
          <h1 class="text-2xl font-bold mt-2">Roadmap</h1>
        </div>
        <router-link to="/feedback/new">
          <button
            class="feedback-btn bg-[#AD1FEA] cursor-pointer hover:bg-[#C75AF6] rounded-lg text-sm font-bold md:px-6 md:py-3"
          >
            &#43; Add Feedback
          </button>
        </router-link>
      </nav>
      <div class="flex flex-row md:gap-2 lg:gap-6 justify-center mt-10">
        <div class="md:w-56 lg:w-88">
          <div class="mb-6 md:text-sm">
            <h1 class="lg:text-lg font-bold text-[#3A4374]">
              Planned ({{ roadmap.planned.length }})
            </h1>
            <p class="lg:text-base font-normal text-[#647196]">
              Ideas prioritized for research
            </p>
          </div>
          <PlannedRoadmap
            v-for="items in roadmap.planned"
            :key="items.title"
            :task="items"
          />
        </div>

        <div class="md:w-56 lg:w-88">
          <div class="mb-6 md:text-sm">
            <h1 class="lg:text-lg font-bold text-[#3A4374]">
              In-Progress ({{ roadmap.inProgress.length }})
            </h1>
            <p class="lg:text-base font-normal text-[#647196]">
              Currently being developed
            </p>
          </div>
          <InprogressRoadmap
            v-for="items in roadmap.inProgress"
            :key="items.title"
            :task="items"
          />
        </div>

        <div class="md:w-56 lg:w-88">
          <div class="mb-6 md:text-sm">
            <h1 class="lg:text-lg font-bold text-[#3A4374]">
              Live ({{ roadmap.live.length }})
            </h1>
            <p class="lg:text-base font-normal text-[#647196]">
              Released features
            </p>
          </div>
          <LiveRoadmap
            v-for="items in roadmap.live"
            :key="items.title"
            :task="items"
          />
        </div>
      </div>
    </div>
  </body>
</template>
