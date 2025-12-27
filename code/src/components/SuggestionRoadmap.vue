<script setup>
defineProps(["formData"]);
</script>
<template>
  <div class="md:w-55 lg:w-3xs md:h-45 lg:h-42 bg-white rounded-lg">
    <div class="mx-7 my-4">
      <div class="flex justify-between items-center">
        <h1 class="text-lg text-[#3A4374] font-bold">Roadmap</h1>
        <router-link
          to="/roadmap"
          class="hover:underline cursor-pointer text-sm text-[#8397F8] font-semibold"
          >View</router-link
        >
      </div>
      <div class="mt-6">
        <div class="flex justify-between">
          <div>
            <p class="text-base text-[#647196] font-normal">
              <span
                class="rounded-full size-2 inline-block bg-[#F49F85] mr-3"
              ></span>
              {{ formData.planned.title }}
            </p>
          </div>
          <div class="text-base font-bold text-[#647196]">
            {{ formData.planned.count }}
          </div>
        </div>
        <div class="flex justify-between">
          <div>
            <p class="text-base text-[#647196] font-normal">
              <span
                class="rounded-full size-2 inline-block bg-[#AD1FEA] mr-3"
              ></span>
              {{ formData.inprogress.title }}
            </p>
          </div>
          <div class="text-base font-bold text-[#647196]">
            {{ formData.inprogress.count }}
          </div>
        </div>
        <div class="flex justify-between">
          <div>
            <p class="text-base text-[#647196] font-normal">
              <span
                class="rounded-full size-2 inline-block bg-[#62BCFA] mr-3"
              ></span>
              {{ formData.live.title }}
            </p>
          </div>
          <div class="text-base font-bold text-[#647196]">
            {{ formData.live.count }}
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
