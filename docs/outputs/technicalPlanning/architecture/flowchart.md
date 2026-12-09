<script setup>
import ExcalidrawViewer from "../../../.vitepress/components/ExcalidrawViewer.vue";
import sceneSource from "./flowchart.excalidraw?raw";
const scene = JSON.parse(sceneSource);
</script>

# 架构设计与评审流程图

新系统设计，或模块边界、数据归属、部署方式发生变化时使用。单个功能的实现细节走[项目方案评审](/outputs/solution/review/flowchart)；同一次讨论涉及两类内容时合并评审，分别记录结论。

<ExcalidrawViewer :scene="scene" />

| 节点 | 负责人员 | 要完成的工作 |
| --- | --- | --- |
| 确认约束 | 研发组长与项目负责人 | 确认需求范围、目标环境、外部依赖和交付节点 |
| 编制架构 | 方案编写人 | 使用[架构方案说明书模板](/outputs/technicalPlanning/architecture/design-template)，说明模块、数据、部署和主要调用关系 |
| 评审 | 研发组长组织受影响的前后端、研发运维 | 按[架构评审检查表](/outputs/technicalPlanning/architecture/review-checklist)核对实现及维护条件；不要求无关人员参加 |
| 修改与复查 | 编写人修改，提出问题的人复查 | 将问题、处理结果和证据填入[架构评审记录表](/outputs/technicalPlanning/architecture/review-template) |
| 形成基线 | 方案编写人维护，研发组长核对 | 固定通过版本及图表链接，按[基线标准](/outputs/technicalPlanning/architecture/baseline-standard)在[整改计划表](/outputs/technicalPlanning/architecture/debt-template)记录遗留技术债 |

关键依赖、数据归属或恢复方案不明确时退回补充。范围变化涉及客户业务规则时，返回[需求确认流程](/workflow/)，不由技术评审代替客户确认。

输出为通过的架构方案、评审整改记录和基线版本。后续变更更新原方案并注明受影响模块，不再保留相互矛盾的两套架构图。
