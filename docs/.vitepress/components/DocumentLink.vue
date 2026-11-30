<template>
  <component
    :is="href ? 'a' : 'span'"
    class="document-link"
    :class="{ 'document-link--clickable': href }"
    :href="resolvedHref"
    @pointerenter="handlePointerEnter"
    @focus="playAnimation"
  >
    <span ref="icon" class="document-link__icon" aria-hidden="true">
      <component :is="documentIcon" :size="20" :stroke-width="1.75" />
    </span>
    <span class="document-link__name">{{ name }}</span>
  </component>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { useData, withBase } from "vitepress";
import { File, FilePenLine, FileSpreadsheet, FileText, FileType, Presentation } from "@lucide/vue";

const props = defineProps({
  name: { type: String, required: true },
  type: { type: String, default: "md" },
  href: { type: String, default: "" },
});

const icons = {
  md: FileText,
  markdown: FileText,
  pdf: FileType,
  doc: FilePenLine,
  docx: FilePenLine,
  word: FilePenLine,
  xls: FileSpreadsheet,
  xlsx: FileSpreadsheet,
  csv: FileSpreadsheet,
  excel: FileSpreadsheet,
  ppt: Presentation,
  pptx: Presentation,
};

const { site } = useData();
const icon = ref(null);
const documentIcon = computed(() => {
  const type = props.type.trim().toLowerCase().replace(/^\./, "");
  return Object.hasOwn(icons, type) ? icons[type] : File;
});
const resolvedHref = computed(() => {
  if (!props.href) return undefined;
  if (/^(?:[a-z][a-z\d+.-]*:|\/\/|#)/i.test(props.href)) return props.href;

  // Vue 组件中的站内文档链接需补全生产构建后缀，并保留查询参数与锚点。
  const [, path, suffix] = props.href.match(/^([^?#]*)(.*)$/);
  const pagePath = path.replace(/\.md$/, "");
  const hasExtension = /\.[^/]+$/.test(pagePath);
  const needsHtml = !site.value.cleanUrls && !pagePath.endsWith("/") && !hasExtension;

  return withBase(`${pagePath}${needsHtml ? ".html" : ""}${suffix}`);
});

let motionPreference;
let animations = [];

function stopAnimations() {
  animations.forEach(animation => animation.cancel());
  animations = [];
}

function handlePointerEnter(event) {
  if (event.pointerType === "mouse" || event.pointerType === "pen") playAnimation();
}

function playAnimation() {
  if (motionPreference?.matches || animations.some(animation => animation.playState === "running")) return;

  stopAnimations();
  const shapes = icon.value?.querySelectorAll("path, line, polyline, polygon, rect, circle, ellipse") ?? [];

  // 各条线同时开始、同时结束；按实际长度描线，播放后恢复原始 SVG。
  animations = [...shapes].flatMap(shape => {
    if (typeof shape.getTotalLength !== "function" || typeof shape.animate !== "function") return [];
    const length = shape.getTotalLength();
    if (!length) return [];

    return [shape.animate([
      { strokeDasharray: `${length} ${length}`, strokeDashoffset: length, opacity: 0 },
      { strokeDasharray: `${length} ${length}`, strokeDashoffset: length, opacity: 1, offset: 0.025 },
      { strokeDasharray: `${length} ${length}`, strokeDashoffset: 0, opacity: 1 },
    ], { duration: 850, easing: "ease-in-out" })];
  });
}

function handleMotionPreference() {
  if (motionPreference.matches) stopAnimations();
}

onMounted(() => {
  motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
  motionPreference.addEventListener("change", handleMotionPreference);
});

watch(() => props.type, stopAnimations);

onBeforeUnmount(() => {
  motionPreference?.removeEventListener("change", handleMotionPreference);
  stopAnimations();
});
</script>

<style scoped>
.document-link {
  display: inline-flex;
  max-width: 100%;
  min-height: 28px;
  align-items: center;
  gap: 8px;
  color: var(--vp-c-text-1);
  font-weight: 500;
  line-height: 1.6;
  text-decoration: none;
  vertical-align: middle;
  transition: color 0.2s;
}

.document-link--clickable {
  color: var(--vp-c-brand-1);
}

.document-link--clickable:hover,
.document-link--clickable:focus-visible {
  color: var(--vp-c-brand-2);
}

.document-link:focus-visible {
  border-radius: 4px;
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 4px;
}

.document-link__icon {
  display: inline-flex;
  flex: 0 0 20px;
  align-items: center;
  justify-content: center;
}

.document-link__name {
  min-width: 0;
  overflow-wrap: anywhere;
}

@media (prefers-reduced-motion: reduce) {
  .document-link {
    transition: none;
  }
}
</style>
