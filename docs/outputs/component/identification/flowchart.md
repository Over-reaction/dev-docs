---
aside: false
---

<script setup>
import ExcalidrawViewer from "../../../.vitepress/components/ExcalidrawViewer.vue";
import sceneSource from "./flowchart.excalidraw?raw";

const scene = JSON.parse(sceneSource);
</script>

# 组件识别与沉淀流程

发现重复或共性需求后，登记候选组件并判断是否可复用。可复用的能力完成封装和组件说明文档后，移交组件入库与复用管理流程；暂不满足条件的进入观察或不沉淀。

## 流程图

<ExcalidrawViewer :scene="scene" />
