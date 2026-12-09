<script setup>
import ExcalidrawViewer from "../../../.vitepress/components/ExcalidrawViewer.vue";
import sceneSource from "./flowchart.excalidraw?raw";
const scene = JSON.parse(sceneSource);
</script>

# 服务器资源容量管理流程图

按项目计划跟踪服务器、网络、数据库和中间件的资源使用情况。结合历史趋势、业务变化和实际服务表现评估容量风险。

<ExcalidrawViewer :scene="scene" />

| 步骤 | 要完成的工作 |
| --- | --- |
| 收集资源数据 | 在[服务器资源使用统计表](/outputs/operations/capacity/usage-template)登记资源规格、使用量、历史峰值、告警及业务变化 |
| 核对风险和瓶颈 | 按[服务器资源预警与扩容标准](/outputs/operations/capacity/scaling-standard)核对持续趋势、短时峰值和受影响链路 |
| 确认处理方案 | 比较可用优化和扩容安排，说明依赖、影响、实施窗口及恢复条件，按项目现有分工确认 |
| 实施并验证 | 适用的生产变更按[发布流程](/outputs/release/publishing/flowchart)执行，核对同口径指标、服务状态及关键功能 |
| 更新资源记录 | 保留变更前后规格、容量趋势、验证结果和后续观察节点，持续跟踪未解决的风险 |
