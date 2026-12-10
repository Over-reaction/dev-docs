<script setup>
import { computed, onBeforeUnmount, ref } from "vue";
import { useData } from "vitepress";
import { Check, Copy, Download } from "@lucide/vue";
import { data as documentContents } from "../loaders/document-content.data.js";

defineProps({
  info: { type: Object, required: true },
});

const { page, site } = useData();
const documentContent = computed(() => {
  const url = "/" + page.value.relativePath
    .replace(/(^|\/)index\.md$/, "$1")
    .replace(/\.md$/, site.value.cleanUrls ? "" : ".html");
  return documentContents[url];
});

const copyState = ref("idle");
const copyLabel = computed(() => ({
  idle: "复制文章内容",
  copying: "复制中…",
  copied: "已复制",
  error: "重新复制",
})[copyState.value]);
const downloadUrl = computed(() =>
  `data:text/markdown;charset=utf-8,${encodeURIComponent(documentContent.value)}`,
);

let copyTimer;
let disposed = false;

function copyWithSelection(text) {
  const focusedElement = document.activeElement;
  const selection = document.getSelection();
  const previousRange = selection?.rangeCount ? selection.getRangeAt(0).cloneRange() : null;
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.cssText = "position:fixed;inset-inline-start:-9999px;top:0;font-size:16px;";
  document.body.appendChild(textarea);

  try {
    textarea.select();
    if (!document.execCommand("copy")) throw new Error("复制失败");
  } finally {
    textarea.remove();
    if (previousRange) {
      selection.removeAllRanges();
      selection.addRange(previousRange);
    }
    focusedElement?.focus({ preventScroll: true });
  }
}

async function copyDocument() {
  const content = documentContent.value;
  if (!content || copyState.value === "copying") return;

  clearTimeout(copyTimer);
  copyState.value = "copying";
  try {
    try {
      await navigator.clipboard.writeText(content);
    } catch {
      if (disposed) return;
      copyWithSelection(content);
    }
    if (disposed) return;

    copyState.value = "copied";
    copyTimer = setTimeout(() => { copyState.value = "idle"; }, 2000);
  } catch {
    if (!disposed) copyState.value = "error";
  }
}

onBeforeUnmount(() => {
  disposed = true;
  clearTimeout(copyTimer);
});
</script>

<template>
  <header v-if="documentContent" class="document-header" aria-label="文档信息">
    <div class="document-header__metadata">
      <span v-if="info.version" class="document-header__item">版本号：{{ info.version }}</span>
      <span v-if="info.revisedAt" class="document-header__item">
        修订日期：<time :datetime="info.revisedAt">{{ info.revisedAt }}</time>
      </span>
    </div>
    <div class="document-header__actions">
      <button class="document-header__action" type="button" title="复制 Markdown 文档" :disabled="copyState === 'copying'"
        :aria-busy="copyState === 'copying'" @click="copyDocument">
        <component :is="copyState === 'copied' ? Check : Copy" class="document-header__icon"
          :class="copyState === 'copied' ? 'document-header__icon--check' : 'document-header__icon--copy'" :size="16"
          aria-hidden="true" />
        <span aria-live="polite" aria-atomic="true">{{ copyLabel }}</span>
      </button>
      <a class="document-header__action" :href="downloadUrl" :download="info.filename || 'document.md'">
        <Download class="document-header__icon document-header__icon--download" :size="16" aria-hidden="true" />
        <span>下载 Markdown</span>
      </a>
    </div>
    <p v-if="copyState === 'error'" class="document-header__message" role="status">
      复制失败，请重试或选中正文后复制。
    </p>
  </header>
</template>

<style scoped>
.document-header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px 16px;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--vp-c-divider);
  color: var(--vp-c-text-2);
  font-size: 12px;
  line-height: 1.8;
}

.document-header__metadata {
  display: flex;
  flex: 1 1 auto;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 4px 12px;
  min-width: 0;
}

.document-header__item {
  overflow-wrap: anywhere;
}

.document-header__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-left: auto;
}

.document-header__action {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-height: 30px;
  padding: 3px 10px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 16px;
  background: transparent;
  color: inherit;
  font: inherit;
  text-decoration: none;
  white-space: nowrap;
  cursor: pointer;
}

.document-header__action:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.document-header__action:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 3px;
}

.document-header__action:disabled {
  opacity: 0.6;
  cursor: wait;
}

.document-header__icon {
  flex: 0 0 16px;
  overflow: visible;
}

.document-header__message {
  flex-basis: 100%;
  margin: 0;
  color: var(--vp-c-danger-1);
}

@media (prefers-reduced-motion: no-preference) {
  .document-header__action:is(:hover, :focus-visible) .document-header__icon--copy :deep(rect) {
    animation: document-header-copy 550ms ease-in-out;
  }

  /* 箭头向下移动，下载托盘保持原位。 */
  .document-header__action:is(:hover, :focus-visible) .document-header__icon--download :deep(path:first-child),
  .document-header__action:is(:hover, :focus-visible) .document-header__icon--download :deep(path:last-child) {
    animation: document-header-download 600ms ease-in-out;
  }

  .document-header__icon--check :deep(path) {
    stroke-dasharray: 30;
    animation: document-header-check 350ms ease-out;
  }
}

@keyframes document-header-copy {

  0%,
  100% {
    transform: translate(0, 0);
  }

  40% {
    transform: translate(-3px, -3px);
  }

  70% {
    transform: translate(1px, 1px);
  }
}

@keyframes document-header-download {

  0%,
  100% {
    transform: translateY(0);
  }

  40% {
    transform: translateY(3px);
  }

  70% {
    transform: translateY(-1px);
  }
}

@keyframes document-header-check {
  from {
    stroke-dashoffset: 30;
  }

  to {
    stroke-dashoffset: 0;
  }
}

@media (max-width: 639px) {
  .document-header__metadata {
    flex-basis: 100%;
  }

  .document-header__actions {
    margin-left: 0;
  }
}
</style>
