<script setup>
import ExcalidrawViewer from "../../.vitepress/components/ExcalidrawViewer.vue";
import sceneSource from "./assessment.excalidraw?raw";
const scene = JSON.parse(sceneSource);
</script>

# 技术人员分级评定流程

公司安排能力评定或项目需要确认承担能力时开展。研发组长组织本人及实际协作人员核对工作证据；正式等级、评定周期、确认权限及与薪酬的关系待确认，确认前可先做能力盘点，不直接授予职级。

<ExcalidrawViewer :scene="scene" />

| 步骤 | 要完成的内容 |
| --- | --- |
| 明确本次依据 | 写清岗位、评定范围、观察期间和采用的正式标准；没有正式等级时标记待确认 |
| 准备证据 | 本人按[能力评定表](/outputs/capability/templates#技术等级与能力评定表)关联实际任务、方案、代码、缺陷处理及协作记录 |
| 核对表现 | 研发组长与相关协作人员对照[能力观察标准](/outputs/capability/capability-standard)讨论能独立完成什么、仍需哪些支持 |
| 记录结论 | 说明已验证能力、证据不足项和分歧；本人补充说明，不能只填笼统评价 |
| 实践与复核 | 给待补能力安排实际任务和配合人员，约定复核点，更新[个人能力档案](/outputs/capability/templates#个人能力档案) |

无足够任务证据时保留待评定，不能按年限直接认定。评定有分歧时先核对事实并记录未决项，正式处理权限按公司确认制度执行。

绩效计分继续采用现有[前后端及运维绩效](/performance/performance-backend)，不把本次能力盘点结果直接当作新扣分或晋升标准。
