---
aside: false
---

<script setup>
import ExcalidrawViewer from "../../.vitepress/components/ExcalidrawViewer.vue";
import sceneSource from "./flowchart.excalidraw?raw";

const scene = JSON.parse(sceneSource);
</script>

# 任务分解与排期流程

确认需求、技术方案与交付边界后，按模块和交付物拆分任务，明确负责人、依赖关系与完成标准，估算开发、联调和自测工时，并结合可用人力编制排期。输入不完整时补充确认；评审不通过时调整任务、估算或资源后重新排期。评审通过后发布《任务分解与排期表》，移交编码与自测流程。

<!-- 编制依据：《产品研发部四级体系清单（产品部+研发部）》“四级架构”第 126—129 行。清单列明流程、配套表单和颗粒度／工时估算标准，具体节点与退回路径为本图补充编排。 -->

## 流程图

<ExcalidrawViewer :scene="scene" />
