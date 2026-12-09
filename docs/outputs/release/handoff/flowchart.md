<script setup>
import ExcalidrawViewer from "../../../.vitepress/components/ExcalidrawViewer.vue";
import sceneSource from "./flowchart.excalidraw?raw";
const scene = JSON.parse(sceneSource);
</script>

# 软件交付与回滚流程图

使用已确认的版本基线、制品及发布安排交付给执行人。上线后按项目约定验证，正常时完成移交，发生异常时按现有预案判定是否回滚。

<ExcalidrawViewer :scene="scene" />

| 步骤 | 要完成的工作 |
| --- | --- |
| 准备移交 | 在[软件交付移交清单](/outputs/release/handoff/handoff-checklist)关联当前和目标版本、制品、配置、脚本、验证与恢复资料 |
| 确认并执行 | 按[版本发布与上线流程](/outputs/release/publishing/flowchart)及既有权限执行部署，在[部署执行与验证记录表](/outputs/release/handoff/deployment-record-template)记录实际状态 |
| 上线验证 | 核对运行版本、服务、关键业务和数据。验证通过后完成适用的[运维交接](/outputs/release/handover)并记录接收结果 |
| 处理异常 | 依[发布准入与回滚判定标准](/outputs/release/publishing/release-standard)确认范围及恢复条件，按[版本回滚操作规范](/outputs/release/handoff/rollback-standard)执行已确认的回滚或启动事件响应 |
| 记录最终状态 | 将实际版本、验证结果、影响和后续任务写入[版本发布记录表](/outputs/release/publishing/record-template)及原发布记录 |
