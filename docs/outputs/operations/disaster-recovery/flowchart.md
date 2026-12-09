<script setup>
import ExcalidrawViewer from "../../../.vitepress/components/ExcalidrawViewer.vue";
import sceneSource from "./flowchart.excalidraw?raw";
const scene = JSON.parse(sceneSource);
</script>

# 容灾管理与应急演练流程图

以项目已约定的关键业务、恢复目标和应急分工为输入，按项目计划核验预案和恢复能力。演练明确验证环境、影响边界、参与人员和停止条件。

<ExcalidrawViewer :scene="scene" />

| 步骤 | 要完成的工作 |
| --- | --- |
| 核对预案及目标 | 在[系统应急预案模板](/outputs/operations/disaster-recovery/emergency-plan-template)列出恢复对象、依赖、触发条件、通信方式及目标 |
| 确认演练条件 | 确认实际参与人员、演练环境、可用备份、资源及验证范围。按项目预案安排需要协调的操作 |
| 模拟与验证 | 在确认的环境及范围内演练中断响应、数据恢复或切换，记录各节点实际时间、证据和影响 |
| 判定恢复 | 按[RTO/RPO目标与恢复判定标准](/outputs/operations/disaster-recovery/recovery-target-standard)评估耗时、恢复点及业务结果，记录未覆盖或待验证条件 |
| 归档及复验 | 在[容灾演练记录表](/outputs/operations/disaster-recovery/drill-record-template)记录结论、问题和措施，更新预案并跟踪复验 |
