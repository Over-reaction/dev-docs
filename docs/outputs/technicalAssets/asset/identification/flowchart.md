---
aside: false
---

<script setup>
import ExcalidrawViewer from "../../../../.vitepress/components/ExcalidrawViewer.vue";
import sceneSource from "./flowchart.excalidraw?raw";

const scene = JSON.parse(sceneSource);
</script>

# 技术资产识别与沉淀流程

明确技术资产从发现、识别、价值评估到提取、完善及沉淀的过程，将研发过程中具有复用价值的组件、公共方法、基础框架、脚手架及技术方案等转化为可持续维护和复用的技术资产，减少重复开发，提高研发效率和交付质量。

## 流程图

<ExcalidrawViewer :scene="scene" />
