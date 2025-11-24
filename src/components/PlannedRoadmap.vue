<script setup>
import { ref } from "vue";

defineProps(["task"]);
</script>

<template>
  <div class="bg-white pb-2 mb-6 rounded-lg border-t-6 border-t-[#F49F85]">
    <div class="m-8">
      <div>
        <p class="text-base text-[#647196] font-normal">
          <span
            class="rounded-full w-2 h-2 bg-[#F49F85] inline-block mr-4"
          ></span
          >Planned
        </p>
      </div>

      <div class="text-lg text-[#3A4374] font-bold mt-2">
        {{ task.title }}
      </div>

      <div class="text-base text-[#647196] font-normal mt-2">
        {{ task.description }}
      </div>

      <div class="mt-4">
        <button
          class="bg-[#F2F4FF] hover:bg-[#F7F8FD] active:bg-[#4661E6] active:text-white text-[#4661E6] text-xs font-semibold cursor-pointer rounded-lg py-1 px-4"
          v-for="c in task.category"
          :key="c"
        >
          {{ c }}
        </button>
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

        <div class="text-[#3A4374] font-bold text-base flex items-center">
          <span class="inline-block mr-[8px]">
            <img src="/public/images/comment-icon.png" alt="" /></span
          >{{ task.comments }}
        </div>
      </div>
    </div>
  </div>
</template>
