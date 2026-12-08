---
aside: false
---

<script setup>
import ExcalidrawViewer from "../../.vitepress/components/ExcalidrawViewer.vue";
import sceneSource from "./flowchart.excalidraw?raw";

const scene = JSON.parse(sceneSource);
</script>

# 技术路线规划流程

从业务发展目标出发，评估现有技术体系并分析技术需求，经过技术调研、方案对比和 PoC 验证后评审技术路线。评审通过后制定实施计划并发布落地，持续跟踪实施效果，根据评估结果调整技术路线。

## 流程图

<ExcalidrawViewer :scene="scene" />
