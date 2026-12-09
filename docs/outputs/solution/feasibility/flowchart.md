<script setup>
import ExcalidrawViewer from "../../../.vitepress/components/ExcalidrawViewer.vue";
import sceneSource from "./flowchart.excalidraw?raw";
const scene = JSON.parse(sceneSource);
</script>

# 技术可行性评估流程图

研发根据已确认范围、目标环境及项目约束，评估是否能实施、需要多少开发工作量，以及哪些风险需要先验证。已有可复用设计和验证证据时，直接在项目记录中引用。涉及新技术时，关联[新技术预研与引入流程](/outputs/teamAndInnovation/preResearch/flowchart)和[技术选型准入与退出标准](/outputs/technicalPlanning/roadmap/selection-standard)。

<ExcalidrawViewer :scene="scene" />

| 步骤 | 要完成的工作 |
| --- | --- |
| 明确约束 | 核对需求与验收版本、运行环境、接口依赖和交付窗口。影响评估结论的业务疑问返回[需求分析与确认](/outputs/solution/analysis/flowchart) |
| 比较方案并估算 | 对照已确认目标比较候选方案，根据[工时估算标准](/outputs/resources/scheduling/estimation-standard)记录研发、联调、自测及迁移工作量和估算依据 |
| 核实技术风险 | 按[技术风险评估与判定标准](/outputs/solution/feasibility/risk-standard)记录触发条件和影响。使用目标环境或说明差异的验证环境测试关键假设，保留可复核结果 |
| 提交评估结论 | 在[技术可行性评估报告](/outputs/solution/feasibility/report-template)记录结论。可实施时进入[技术方案编制](/outputs/solution/preparation/flowchart)。有条件可实施时列明条件、负责人和复核节点，待关键证据齐备后确认受影响部分 |

关键约束无法满足时记录暂缓或调整建议。调整已确认的范围、验收条件或交付窗口时，进入[需求变更管理流程](/outputs/solution/change/flowchart)。
