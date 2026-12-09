<script setup>
import ExcalidrawViewer from "../../../.vitepress/components/ExcalidrawViewer.vue";
import sceneSource from "./flowchart.excalidraw?raw";
const scene = JSON.parse(sceneSource);
</script>

# 环境配置管理流程图

按实际部署环境登记配置来源和适用版本。配置变更与发布批次、受影响服务和验证步骤对应。

<ExcalidrawViewer :scene="scene" />

| 步骤 | 要完成的工作 |
| --- | --- |
| 核对当前配置 | 在[环境配置登记表](/outputs/release/environments/config-template)定位目标环境、服务、配置版本和维护人 |
| 整理配置差异 | 按[环境配置规范](/outputs/release/environments/config-standard)说明变更前后差异、适用版本、依赖和恢复方式 |
| 核验变更 | 在适用环境验证加载、生效和业务结果，按[环境配置变更检查表](/outputs/release/environments/change-checklist)核对执行顺序和权限 |
| 执行与确认 | 按相应环境及已确认发布安排执行。变更后的实际配置和验证结果关联发布批次 |
| 异常处理 | 先核对实际生效状态，按现有预案恢复或继续处理，记录结果及受影响范围 |
