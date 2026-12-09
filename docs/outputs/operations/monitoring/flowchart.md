<script setup>
import ExcalidrawViewer from "../../../.vitepress/components/ExcalidrawViewer.vue";
import sceneSource from "./flowchart.excalidraw?raw";
const scene = JSON.parse(sceneSource);
</script>

# 运行监控与告警管理流程图

按项目监控范围覆盖服务器、网络、数据库、中间件及应用服务。研发运维维护监控对象、规则和通知渠道，按项目计划核对采集与通知是否有效。

<ExcalidrawViewer :scene="scene" />

| 步骤 | 要完成的工作 |
| --- | --- |
| 确定对象及规则 | 按[服务器运行监控指标标准](/outputs/operations/monitoring/metric-standard)核对监控对象、指标口径、阈值、采样周期及处理人员 |
| 接收及核实告警 | 对照采样结果、服务状态和业务反馈核对告警。采集缺失时检查监控链路，记录实际影响 |
| 通知及处理 | 按[告警分级与通知规则](/outputs/operations/monitoring/alert-standard)通知相关人员。确认有业务影响时进入[运维事件响应](/outputs/operations/incident/flowchart) |
| 验证及归档 | 核对指标恢复和相应服务状态，在[监控告警记录表](/outputs/operations/monitoring/alert-record-template)保留时间线、通知回执、验证证据及关联事件 |
