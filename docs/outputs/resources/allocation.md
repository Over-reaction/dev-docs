<script setup>
import ExcalidrawViewer from "../../.vitepress/components/ExcalidrawViewer.vue";
import sceneSource from "./allocation.excalidraw?raw";
const scene = JSON.parse(sceneSource);
</script>

# 人月测算与资源调配流程

项目排期、跨项目人员协调或投入变化时开展。研发组长核对工作量和能力匹配，项目负责人协调范围、顺序和交付承诺；具体人员沿用项目分工。

<ExcalidrawViewer :scene="scene" />

| 步骤 | 要完成的内容 |
| --- | --- |
| 汇总需求 | 引用[原任务分解](/outputs/development/planning)，明确交付物、依赖和计划节点 |
| 测算工作量 | 按[工时与人月标准](/outputs/resources/estimation-standard)记录计划工作小时；换算参数不清时保留小时 |
| 核对可用资源 | 在[产能负荷表](/outputs/resources/templates#产能负荷表)列出人员、在办任务和实际可用时间 |
| 协调冲突 | 优先核对任务顺序、范围及交付节点，再讨论资源安排；需要外包时走[外包协同](/outputs/resources/outsourcing) |
| 确认并执行 | 更新原任务表中的人员和排期，不把两个项目的同一时段安排给同一人 |
| 跟踪变化 | 任务负责人说明实际投入、范围变更和阻塞；影响其他交付时同步协调 |

资源不足时说明缺口和影响，不以默认加班填平计划。无法决定跨项目优先级时，将备选方案和影响交现有负责人协调，统一调配权限待确认。

输出为[人月测算表](/outputs/resources/templates#人月测算表)、负荷记录和更新后的任务安排；三者可在同一项目表中维护。
