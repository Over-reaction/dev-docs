<script setup>
import ExcalidrawViewer from "../../../.vitepress/components/ExcalidrawViewer.vue";
import sceneSource from "./flowchart.excalidraw?raw";
const scene = JSON.parse(sceneSource);
</script>

# 系统日常巡检流程图

按项目巡检计划核查服务器、网络、数据库、中间件和应用服务。巡检记录注明实际时间、被检查对象和采用的验证方式。

<ExcalidrawViewer :scene="scene" />

| 步骤 | 要完成的工作 |
| --- | --- |
| 确认范围 | 列出本次服务器、服务依赖及适用检查项，按[系统巡检与维护规范](/outputs/operations/inspection/maintenance-standard)核对项目安排 |
| 执行检查 | 按[服务器巡检检查表](/outputs/operations/inspection/inspection-checklist)核对资源、服务和数据安全状态，记录实测值或证据 |
| 处理发现项 | 辨别采集缺失、已知维护和实际异常。需进一步处置时登记负责人及复核节点，有业务影响时进入[运维事件响应流程](/outputs/operations/incident/flowchart) |
| 复核与留档 | 处理后对照原指标和业务状态复查，在[服务器巡检记录表](/outputs/operations/inspection/inspection-record-template)保留异常、处置和复核依据 |
