<template>
  <FullscreenPreview v-slot="{ isOpen, openPreview, closePreview }" title="流程图" inline-controls hide-header
    @update:open="isFullscreen = $event">
    <section class="excalidraw-viewer" :class="{ 'excalidraw-viewer--fullscreen': isOpen }" aria-label="流程图">
      <div class="excalidraw-viewer__toolbar" role="group" aria-label="流程图视图操作">
        <button class="excalidraw-viewer__button excalidraw-viewer__button--zoom" type="button" aria-label="缩小流程图"
          title="缩小流程图" :disabled="!ready || zoom <= minZoom" @click="setZoom(1 / zoomStep)">
          <ZoomOut :size="18" aria-hidden="true" />
        </button>
        <button class="excalidraw-viewer__button excalidraw-viewer__button--zoom" type="button" aria-label="放大流程图"
          title="放大流程图" :disabled="!ready || zoom >= maxZoom" @click="setZoom(zoomStep)">
          <ZoomIn :size="18" aria-hidden="true" />
        </button>
        <span class="excalidraw-viewer__separator" aria-hidden="true"></span>
        <button class="excalidraw-viewer__button excalidraw-viewer__button--laser" type="button"
          :aria-label="laserEnabled ? '关闭激光笔' : '开启激光笔'" :title="laserEnabled ? '关闭激光笔' : '开启激光笔'"
          :aria-pressed="laserEnabled" :disabled="!ready" @click="toggleLaser">
          <Laser :size="18" aria-hidden="true" />
          <span class="excalidraw-viewer__button-label">激光笔</span>
        </button>
        <button class="excalidraw-viewer__button excalidraw-viewer__button--download" type="button"
          aria-label="下载流程图 SVG" title="下载流程图 SVG" :disabled="!ready || !hasElements || downloading"
          :aria-busy="downloading" @click="downloadSvg">
          <Download :size="18" aria-hidden="true" />
          <span class="excalidraw-viewer__button-label">{{ downloading ? "下载中…" : "下载" }}</span>
        </button>
        <button class="excalidraw-viewer__button excalidraw-viewer__button--fullscreen" type="button"
          :aria-label="isOpen ? '退出全屏' : '全屏预览流程图'" :title="isOpen ? '退出全屏' : '全屏预览流程图'" :aria-expanded="isOpen"
          :aria-haspopup="isOpen ? undefined : 'dialog'" @click="isOpen ? closePreview() : openPreview($event)">
          <component :is="isOpen ? Minimize : Maximize" :size="18" aria-hidden="true" />
          <span class="excalidraw-viewer__button-label">{{ isOpen ? "退出全屏" : "全屏" }}</span>
        </button>
      </div>
      <div class="excalidraw-viewer__viewport">
        <div ref="canvas" class="excalidraw-viewer__canvas" :class="{ 'excalidraw-viewer__canvas--ready': ready }"
          :style="{ '--excalidraw-viewer-height': `${canvasHeight}px` }" @wheel.capture.stop
          @keydown.capture="handleLaserKeydown" @dblclick.capture="preventLaserEdit" @paste.capture="preventLaserEdit"
          @cut.capture="preventLaserEdit" @drop.capture="preventLaserEdit" @contextmenu.capture="preventLaserEdit">
        </div>
        <p v-if="status" class="excalidraw-viewer__status" role="status">{{ status }}</p>
        <p v-if="downloadError" class="excalidraw-viewer__error" role="alert">{{ downloadError }}</p>
      </div>
    </section>
  </FullscreenPreview>
</template>

<script setup>
import { Download, Laser, Maximize, Minimize, ZoomIn, ZoomOut } from "@lucide/vue";
import { useData } from "vitepress";
import { nextTick, onBeforeUnmount, onMounted, ref, watch } from "vue";
import FullscreenPreview from "./FullscreenPreview.vue";

const props = defineProps({
  scene: { type: Object, required: true },
  fitScale: { type: Number, default: 0.8, validator: (value) => value > 0 && value <= 1 },
});

const { isDark } = useData();
const minZoom = 0.1;
const maxZoom = 30;
const zoomStep = 1.2;
const contentPadding = 24;
const minCanvasHeight = 180;
const canvas = ref(null);
const canvasHeight = ref(minCanvasHeight);
const isFullscreen = ref(false);
const status = ref("正在加载流程图…");
const ready = ref(false);
const hasElements = ref(false);
const zoom = ref(1);
const laserEnabled = ref(false);
const downloading = ref(false);
const downloadError = ref("");
let root;
let renderCanvas;
let editor;
let exportToSvg;
let getCommonBounds;
let captureNever;
let resizeObserver;
let fitFrame;
let revealFrame;
let sceneLoaded = false;
let initialFitPending = false;
let sceneBounds = null;
let fitRevision = 0;

function getFitZoom(width, height = Infinity) {
  const [minX, minY, maxX, maxY] = sceneBounds;
  const availableWidth = Math.max(1, width - contentPadding * 2);
  const availableHeight = Math.max(1, height - contentPadding * 2);
  const fitZoom = Math.min(
    1,
    availableWidth / Math.max(1, maxX - minX),
    availableHeight / Math.max(1, maxY - minY),
  );
  return Math.max(minZoom, fitZoom * props.fitScale);
}

function revealCanvas() {
  cancelAnimationFrame(revealFrame);
  // onChange 已确认居中状态更新，再等画布绘制完成后显示。
  revealFrame = requestAnimationFrame(() => {
    revealFrame = requestAnimationFrame(() => {
      revealFrame = undefined;
      if (!canvas.value || !editor) return;

      ready.value = true;
      status.value = "";
    });
  });
}

function scheduleFit() {
  const revision = ++fitRevision;
  cancelAnimationFrame(fitFrame);
  if (!ready.value) {
    cancelAnimationFrame(revealFrame);
    initialFitPending = false;
  }
  fitFrame = requestAnimationFrame(async () => {
    fitFrame = undefined;
    if (!sceneLoaded || !editor || !canvas.value?.clientWidth) return;

    if (!isFullscreen.value) {
      const contentHeight = sceneBounds
        ? (sceneBounds[3] - sceneBounds[1]) * getFitZoom(canvas.value.clientWidth)
        : 0;
      canvasHeight.value = Math.max(minCanvasHeight, Math.ceil(contentHeight + contentPadding * 2));
    }

    // 先更新容器高度，再让 Excalidraw 使用新的视口尺寸居中。
    await nextTick();
    if (revision !== fitRevision || !editor || !canvas.value) return;
    editor.refresh();
    fitFrame = requestAnimationFrame(() => {
      fitFrame = undefined;
      if (revision !== fitRevision || !editor || !canvas.value) return;
      if (!sceneBounds) {
        if (!ready.value) revealCanvas();
        return;
      }

      const { clientWidth: width, clientHeight: height } = canvas.value;
      // 普通模式的高度已按缩放系数计算，避免再按高度缩小一次。
      const fitZoom = getFitZoom(width, isFullscreen.value ? height : Infinity);
      const [minX, minY, maxX, maxY] = sceneBounds;
      initialFitPending = !ready.value;
      editor.updateScene({
        appState: {
          zoom: { value: fitZoom },
          scrollX: width / (2 * fitZoom) - (minX + maxX) / 2,
          scrollY: height / (2 * fitZoom) - (minY + maxY) / 2,
        },
        captureUpdate: captureNever,
      });
    });
  });
}

function setZoom(factor) {
  if (!editor || !ready.value) return;

  const state = editor.getAppState();
  const nextZoom = Math.min(maxZoom, Math.max(minZoom, state.zoom.value * factor));
  const offset = 1 / nextZoom - 1 / state.zoom.value;
  editor.updateScene({
    appState: {
      zoom: { value: nextZoom },
      scrollX: state.scrollX + state.width / 2 * offset,
      scrollY: state.scrollY + state.height / 2 * offset,
    },
    captureUpdate: captureNever,
  });
}

function toggleLaser() {
  if (!editor || !ready.value) return;

  laserEnabled.value = !laserEnabled.value;
  renderCanvas?.();
  editor.setActiveTool({ type: laserEnabled.value ? "laser" : "selection" });
}

function handleLaserKeydown(event) {
  if (!laserEnabled.value || event.key === "Tab") return;

  event.stopPropagation();
  if (event.key === "Escape") {
    event.preventDefault();
    toggleLaser();
  }
}

function preventLaserEdit(event) {
  if (!laserEnabled.value) return;

  event.preventDefault();
  event.stopPropagation();
}

async function downloadSvg() {
  if (!editor || !ready.value || !hasElements.value || downloading.value) return;

  downloading.value = true;
  downloadError.value = "";
  try {
    const svg = await exportToSvg({
      elements: editor.getSceneElements(),
      appState: {
        ...editor.getAppState(),
        exportWithDarkMode: isDark.value,
        exportBackground: true,
      },
      files: editor.getFiles(),
    });
    const url = URL.createObjectURL(new Blob([svg.outerHTML], { type: "image/svg+xml;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "流程图.svg";
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  } catch (error) {
    downloadError.value = "流程图下载失败，请重试。";
    console.error("流程图下载失败", error);
  } finally {
    downloading.value = false;
  }
}

watch(isDark, () => renderCanvas?.());
watch([isFullscreen, () => props.fitScale], scheduleFit, { flush: "post" });

onMounted(async () => {
  try {
    const [{ createElement }, { createRoot }, excalidraw] = await Promise.all([
      import("react"),
      import("react-dom/client"),
      import("@excalidraw/excalidraw"),
      import("@excalidraw/excalidraw/index.css"),
    ]);

    if (!canvas.value) return;

    const { Excalidraw, CaptureUpdateAction } = excalidraw;
    exportToSvg = excalidraw.exportToSvg;
    getCommonBounds = excalidraw.getCommonBounds;
    captureNever = CaptureUpdateAction.NEVER;
    const editorProps = {
      initialData: props.scene,
      zenModeEnabled: true,
      langCode: "zh-CN",
      excalidrawAPI(api) {
        editor = api;
      },
      onChange(elements, appState) {
        zoom.value = appState.zoom.value;
        if (!editor || appState.isLoading) return;

        const visibleElements = elements.filter((element) => !element.isDeleted);
        hasElements.value = visibleElements.length > 0;
        const nextBounds = hasElements.value ? getCommonBounds(visibleElements) : null;
        const boundsChanged = nextBounds
          ? !sceneBounds || nextBounds.some((value, index) => value !== sceneBounds[index])
          : sceneBounds !== null;
        sceneBounds = nextBounds;

        if (!sceneLoaded || boundsChanged) {
          sceneLoaded = true;
          scheduleFit();
        } else if (initialFitPending) {
          initialFitPending = false;
          revealCanvas();
        }
      },
    };

    root = createRoot(canvas.value);
    renderCanvas = () => {
      root.render(createElement(Excalidraw, {
        ...editorProps,
        theme: isDark.value ? "dark" : "light",
        // 0.18.1 的只读模式会优先平移，激光笔开启时暂时解除这一限制。
        viewModeEnabled: !laserEnabled.value,
      }));
    };
    renderCanvas();
    let previousWidth = 0;
    let previousHeight = 0;
    resizeObserver = new ResizeObserver(([entry]) => {
      const width = Math.round(entry.contentRect.width);
      const height = Math.round(entry.contentRect.height);
      // 普通模式只跟随宽度变化，避免自己设置高度后再次触发适配。
      const shouldFit = width !== previousWidth || (isFullscreen.value && height !== previousHeight);
      previousWidth = width;
      previousHeight = height;
      if (shouldFit) scheduleFit();
    });
    resizeObserver.observe(canvas.value);
  } catch (error) {
    if (!canvas.value) return;

    status.value = "流程图加载失败，请刷新页面重试。";
    console.error("流程图加载失败", error);
  }
});

onBeforeUnmount(() => {
  fitRevision++;
  resizeObserver?.disconnect();
  cancelAnimationFrame(fitFrame);
  cancelAnimationFrame(revealFrame);
  renderCanvas = undefined;
  root?.unmount();
  editor = undefined;
});
</script>

<style scoped>
.excalidraw-viewer {
  overflow: hidden;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background-color: var(--vp-c-bg);
}

.excalidraw-viewer__toolbar {
  display: flex;
  min-height: 40px;
  align-items: center;
  justify-content: flex-end;
  gap: 4px;
  flex-shrink: 0;
  background-color: var(--vp-c-bg-soft);
  padding: 4px 12px;
}

.excalidraw-viewer__button {
  display: inline-flex;
  min-width: 32px;
  min-height: 32px;
  align-items: center;
  justify-content: center;
  gap: 6px;
  border: 0;
  border-radius: 8px;
  background-color: transparent;
  padding: 6px 8px;
  color: var(--vp-c-text-2);
  font-family: inherit;
  font-size: 13px;
  line-height: 20px;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color 160ms ease, color 160ms ease;
}

.excalidraw-viewer__button:not(:disabled):hover {
  background-color: var(--vp-c-default-soft);
  color: var(--vp-c-text-1);
}

.excalidraw-viewer__button[aria-pressed="true"]:not(:disabled) {
  background-color: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}

.excalidraw-viewer__button:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}

.excalidraw-viewer__button:disabled {
  opacity: 0.4;
  cursor: default;
}

.excalidraw-viewer__button :deep(svg) {
  flex-shrink: 0;
  transition: transform 160ms ease;
}

.excalidraw-viewer__button--zoom:not(:disabled):hover :deep(svg),
.excalidraw-viewer__button--laser:not(:disabled):hover :deep(svg),
.excalidraw-viewer__button--fullscreen:hover :deep(svg) {
  transform: scale(1.12);
}

.excalidraw-viewer__button--download:not(:disabled):hover :deep(svg) {
  animation: excalidraw-viewer-download 300ms ease;
}

.excalidraw-viewer__button:not(:disabled):active :deep(svg) {
  transform: scale(0.94);
}

.excalidraw-viewer__separator {
  width: 1px;
  height: 18px;
  flex-shrink: 0;
  background-color: var(--vp-c-divider);
  margin-inline: 4px;
}

.excalidraw-viewer__viewport {
  position: relative;
}

.excalidraw-viewer__canvas {
  height: var(--excalidraw-viewer-height, 180px);
  visibility: hidden;
}

.excalidraw-viewer__canvas--ready {
  visibility: visible;
}

.excalidraw-viewer__canvas :deep(.main-menu-trigger),
.excalidraw-viewer__canvas :deep(.help-icon),
.excalidraw-viewer__canvas :deep(.excalidraw .App-menu_top),
.excalidraw-viewer__canvas :deep(.excalidraw .App-top-bar),
.excalidraw-viewer__canvas :deep(.excalidraw .HintViewer),
.excalidraw-viewer__canvas :deep(.excalidraw .layer-ui__wrapper__footer),
.excalidraw-viewer__canvas :deep(.excalidraw .App-bottom-bar) {
  display: none;
}

.excalidraw-viewer__status {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  margin: 0;
  background-color: var(--vp-c-bg);
  color: var(--vp-c-text-2);
}

.excalidraw-viewer__error {
  position: absolute;
  right: 16px;
  bottom: 16px;
  left: 16px;
  border: 1px solid var(--vp-c-danger-1);
  border-radius: 8px;
  background-color: var(--vp-c-bg);
  margin: 0;
  padding: 8px 12px;
  color: var(--vp-c-danger-1);
  font-size: 14px;
}

.excalidraw-viewer--fullscreen {
  display: flex;
  height: 100%;
  flex-direction: column;
  border: 0;
  border-radius: 0;
}

.excalidraw-viewer--fullscreen .excalidraw-viewer__viewport {
  min-height: 0;
  flex: 1;
}

.excalidraw-viewer--fullscreen .excalidraw-viewer__canvas {
  height: 100%;
}

@keyframes excalidraw-viewer-download {
  50% {
    transform: translateY(3px);
  }
}

@media (max-width: 480px) {
  .excalidraw-viewer {
    border-radius: 10px;
  }

  .excalidraw-viewer--fullscreen {
    border-radius: 0;
  }

  .excalidraw-viewer__toolbar {
    gap: 4px;
    padding-inline: 8px;
  }

  .excalidraw-viewer__button-label {
    display: none;
  }

  .excalidraw-viewer__separator {
    margin-inline: 4px;
  }
}

@media (prefers-reduced-motion: reduce) {

  .excalidraw-viewer__button,
  .excalidraw-viewer__button :deep(svg) {
    animation: none !important;
    transition: none;
    transform: none !important;
  }
}
</style>
