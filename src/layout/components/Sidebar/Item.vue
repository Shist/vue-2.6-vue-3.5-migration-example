<template>
  <el-icon v-if="elementIconComponent" class="sub-el-icon builtin-icon">
    <component :is="elementIconComponent" />
  </el-icon>
  <el-icon v-else-if="icon" class="sub-el-icon custom-icon">
    <svg-icon :icon-class="icon" />
  </el-icon>
</template>

<script>
import * as ElementPlusIconsVue from "@element-plus/icons-vue";

const legacyIconMap = {
  "el-icon-s-help": "HelpFilled",
};

export default {
  name: "MenuItem",
  props: {
    icon: {
      type: String,
      default: "",
    },
  },
  computed: {
    elementIconComponent() {
      const iconName = legacyIconMap[this.icon] || this.icon;
      return ElementPlusIconsVue[iconName] || null;
    },
  },
};
</script>

<style scoped>
.sub-el-icon {
  color: currentColor;
  width: 1em;
  height: 1em;
}

/* Оптическая компенсация: увеличиваем обертку, чтобы внутренний путь стал ~14px */
.builtin-icon {
  font-size: 17px !important;
}

/* Кастомные SVG рисуются от края до края, им оставляем 14px */
.custom-icon {
  font-size: 14px !important;
}
</style>
