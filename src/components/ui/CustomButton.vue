<script lang="ts" setup>
import type {ButtonProps} from "@/types/components.ts";

defineProps<ButtonProps>()
const emit = defineEmits(["click"]);

const handleClick = () => {
  emit("click");
}
</script>

<template>
  <button :class="['btn', buttonType]" @click="handleClick">
    <span>{{ label }}</span>
  </button>
</template>

<style scoped>
.btn {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 0 1.6rem;
  border-radius: 0.8rem;
  height: 3.2rem;
  cursor: pointer;
  transition: background-color var(--transition-duration);
  user-select: none;

  span {
    font-size: 1.6rem;
  }
}

.primary {
  border: 1px solid rgba(255, 255, 255, 0.36);
  background: rgba(255, 255, 255, 0.10);
  backdrop-filter: blur(4px);

  &:hover {
    animation: dodge-shake 0.5s ease-in-out;
    animation-iteration-count: 1;
  }
}

.secondary {
  border: none;
  background: var(--primary-blue);

  &:hover {
    background: var(--primary-blue-hover);
  }
}

.tertiary {
  background: var(--secondary-blue);
}
</style>