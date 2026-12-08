---
aside: false
---

<script setup>
import ExcalidrawViewer from "../../../.vitepress/components/ExcalidrawViewer.vue";
import sceneSource from "./flowchart.excalidraw?raw";

const scene = JSON.parse(sceneSource);
</script>

# 组件入库与复用管理流程

候选组件完成[识别与沉淀](/outputs/component/identification/flowchart)后，填写[组件入库申请模板](/outputs/component/repository/entryTemplate)提交入库申请，依次完成材料完整性检查和入库评审，通过后登记入库并上架。复用方检索并引用组件，锁定使用版本并填写使用反馈。Owner 收集反馈并评估，负责版本与兼容管理，发出迭代、升级、变更或废弃通知，按安排下线旧版本或组件。

## 流程图

<ExcalidrawViewer :scene="scene" />
