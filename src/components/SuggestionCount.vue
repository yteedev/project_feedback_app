<script setup>
defineProps(["formData"]);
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
                src="/public/images/chevron-up-purple-icon.png"
                alt=""
                class="[button:active_&]:hidden mb-1"
            /></span>
            <span
              ><img
                src="/public/images/chevron-up-white-icon.png"
                alt=""
                class="hidden [button:active_&]:block mb-1" /></span
            >{{ formData.upvote }}
          </button>
        </div>

        <div>
          <h1
            class="group-hover:text-[#4661E6] text-[#3A4374] text-lg font-bold mt-1"
          >
            {{ formData.title }}
          </h1>
          <p class="text-[#647196] text-sm mt-1">{{ formData.description }}</p>
          <button
            class="rounded-lg px-5 py-2 bg-[#F2F4FE] hover:bg-[#CFD7FF] active:bg-[#4661E6] text-[#4661E6] font-bold active:text-[#FFFFFF] text-xs cursor-pointer mt-3"
          >
            {{ formData.category }}
          </button>
        </div>
      </div>
      <div class="flex items-center gap-2 mr-6">
        <span><img src="/public/images/comment-icon.png" alt="" /></span>
        <p class="text-[#3A4374] text-base font-bold">
          {{ formData.comments }}
        </p>
      </div>
    </div>
  </div>
</template>
