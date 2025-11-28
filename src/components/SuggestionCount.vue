<script setup>
defineProps(["formData"]);
import { useRouter } from "vue-router";
const router = useRouter();
</script>
<template>
  <div class="group w-full flex flex-col gap-6 my-4 cursor-pointer">
    <div
      class="w-full rounded-lg bg-[#FFFFFF] flex justify-between items-center"
    >
      <div class="flex gap-10 m-6 items-center">
        <div>
          <button
            class="rounded-lg w-10 h-13 bg-[#F2F4FE] hover:bg-[#CFD7FF] active:bg-[#4661E6] text-[#3A4374] active:text-[#FFFFFF] text-xs font-bold flex flex-col items-center justify-center cursor-pointer"
          >
            <span
              ><img
                src="/images/chevron-up-purple-icon.png"
                alt=""
                class="[button:active_&]:hidden mb-1"
            /></span>
            <span
              ><img
                src="/images/chevron-up-white-icon.png"
                alt=""
                class="hidden [button:active_&]:block mb-1" /></span
            >{{ formData.upvote }}
          </button>
        </div>

        <div>
          <router-link to="/feedback/edit"
            ><h1
              class="group-active:text-[#4661E6] text-[#3A4374] text-lg font-bold mt-1"
            >
              {{ formData.title }}
            </h1></router-link
          >
          <p class="text-[#647196] text-sm mt-1">{{ formData.description }}</p>
          <div
            class="inline-block rounded-lg px-4 py-2 bg-[#F2F4FE] text-[#4661E6] font-bold text-xs mt-3"
          >
            {{ formData.category }}
          </div>
        </div>
      </div>
      <div class="flex items-center gap-2 mr-6">
        <span><img src="/images/comment-icon.png" alt="" /></span>
        <p class="text-[#3A4374] text-base font-bold">
          {{ formData.comments }}
        </p>
      </div>
    </div>
  </div>
</template>
