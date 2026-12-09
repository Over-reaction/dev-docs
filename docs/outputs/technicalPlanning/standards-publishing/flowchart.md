<script setup>
import ExcalidrawViewer from "../../../.vitepress/components/ExcalidrawViewer.vue";
import sceneSource from "./flowchart.excalidraw?raw";
const scene = JSON.parse(sceneSource);
</script>

# 技术规范制定与发布流程图

实际工作出现重复问题，或现有编码、接口、文档、评审规范不再适用时发起。先检索[前端标准](/frontend/standards/)和[后端标准](/backend/standards/)，已有要求能够解决时直接引用，不新增同名规范。

<ExcalidrawViewer :scene="scene" />

| 步骤 | 谁来做 | 完成要求 |
| --- | --- | --- |
| 提出问题 | 发现问题的人员 | 给出实际场景、现有要求及不能解决的部分 |
| 写出修改 | 研发组长明确编写人 | 按[技术规范文件模板](/outputs/technicalPlanning/standards-publishing/document-template)编写，区分必须、建议和示例 |
| 检查可用性 | 编写人和受影响研发 | 用实际代码或文档验证规则可执行，写清旧项目处理方式 |
| 评审确认 | 研发组长组织相关人员 | 按[规范发布前评审检查表](/outputs/technicalPlanning/standards-publishing/release-checklist)检查，记录通过或退回及原因 |
| 发布与通知 | 编写人 | 按[版本管理与废止标准](/outputs/technicalPlanning/standards-publishing/version-standard)更新规范和版本记录，通知受影响人员，给出适用时间及迁移安排 |
| 检查执行 | 按项目分工执行 | 接入[技术规范执行检查流程](/outputs/technicalPlanning/standards-execution/flowchart)，验证新要求是否解决原问题 |

发布确认权限、统一生效规则待确认。确认前可发布试用稿，必须标明范围和状态，不把讨论稿当成生效制度。跨项目要求影响较大时先明确确认人，不用新增审批层级解决权限不清的问题。

规范有冲突时暂停冲突部分，由研发组长组织核对并记录结果；旧版本保留修订记录，页面明确当前使用版本。
