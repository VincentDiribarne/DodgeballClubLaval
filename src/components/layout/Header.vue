<script lang="ts" setup>
import CustomButton from "@/components/ui/CustomButton.vue";
import {APP_CONFIG} from "@/constants/config.ts";
import {NAVIGATION_ITEMS, ROUTES} from "@/constants/navigation.ts";
import {useRouter} from "vue-router";
import type {HeaderType} from "@/types/type.ts";

defineProps<{
  type: HeaderType
}>()

const router = useRouter()
</script>

<template>
  <div :class="['h-container', type]">
    <RouterLink aria-label="Accueil" class="logo-container" :to="ROUTES.HOME" tabindex="-1">
      <img alt="" src="@/assets/images/logo.svg">

      <span class="primary-font">{{ APP_CONFIG.name }}</span>
    </RouterLink>

    <div class="h-link-container">
      <RouterLink class="link" v-for="link in NAVIGATION_ITEMS" :key="link.path" :to="link.path">
        <span>{{ link.label }}</span>
      </RouterLink>
    </div>

    <CustomButton :button-type="type" label="Rejoignez nous" @click="router.push(ROUTES.JOIN)"/>
  </div>
</template>

<style scoped>
@import url("@/assets/styles/components/header.scss");
</style>