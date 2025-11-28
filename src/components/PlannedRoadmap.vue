<script setup>
import { ref } from "vue";

defineProps(["task"]);
</script>

<template>
  <div
    class="bg-white pb-2 md:mb-3 lg:mb-6 rounded-lg border-t-6 border-t-[#F49F85]"
  >
    <div class="md:m-5 lg:m-8 md:text-xs">
      <div>
        <p class="lg:text-base text-[#647196] font-normal">
          <span
            class="rounded-full size-2 bg-[#F49F85] inline-block mr-4"
          ></span
          >Planned
        </p>
      </div>

      <div class="lg:text-lg text-[#3A4374] font-bold mt-2">
        {{ task.title }}
      </div>

      <div class="lg:text-base text-[#647196] font-normal mt-2">
        {{ task.description }}
      </div>

      <div class="mt-4">
        <div
          class="bg-[#F2F4FF] inline-block text-[#4661E6] font-semibold rounded-lg py-1 px-4"
          v-for="c in task.category"
          :key="c"
        >
          {{ c }}
        </div>
      </div>

      <div class="mt-4 flex flex-row items-center justify-between">
        <div>
          <button
            class="group px-3 py-2 rounded-lg cursor-pointer text-xs font-bold bg-[#F7F8FD] hover:bg-[#CFD7FF] text-[#3A4374] active:bg-[#4661E6] active:text-white"
          >
            <span class="inline-block">
              <img
                class="block group-active:hidden"
                src="/images/chevron-up-purple-icon.png"
                alt=""
              />

              <img
                class="hidden group-active:block"
                src="/images/chevron-up-white-icon.png"
                alt=""
              />
            </span>

            {{ task.upvote }}
          </button>
        </div>

        <div class="text-[#3A4374] font-bold lg:text-base flex items-center">
          <span class="inline-block mr-[8px]">
            <img src="/images/comment-icon.png" alt="" /></span
          >{{ task.comments }}
        </div>
      </div>
    </div>
  </div>
</template>
