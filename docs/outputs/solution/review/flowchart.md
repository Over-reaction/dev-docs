<script setup>
import ExcalidrawViewer from "../../../.vitepress/components/ExcalidrawViewer.vue";
import sceneSource from "./flowchart.excalidraw?raw";
const scene = JSON.parse(sceneSource);
</script>

# 项目技术方案评审流程图

方案编写完成后，研发组长组织本功能涉及的前后端参加；有部署、数据迁移或运行环境变化时请研发运维参加。业务疑问由产品澄清，不把技术评审当作需求重新定范围的会议。

<ExcalidrawViewer :scene="scene" />

1. 编写人提交[技术方案](/outputs/solution/preparation/design-template)、需求来源及接口链接，标明评审版本。
2. 相关人员按[技术方案评审检查表](/outputs/solution/review/review-checklist)核对可实现性、业务分支、数据、权限、异常及影响范围。已有验证直接引用。
3. 记录“通过”或“退回修改”，每个问题写明修改要求及负责人。简短方案可以在线评审，不强制开会。
4. 编写人修改后，相关问题提出人复查；影响其他已通过部分时同步复查。
5. 按[方案评审通过与整改闭环标准](/outputs/solution/review/acceptance-standard)确认最终版本，关联到研发任务，再进行[任务分解与排期](/outputs/resources/scheduling/flowchart)。

输出为[方案评审记录表](/outputs/solution/review/record-template)及通过版本。业务疑问返回[需求分析与确认](/outputs/solution/analysis/flowchart)，调整已确认范围时进入[需求变更管理](/outputs/solution/change/flowchart)。关键技术验证失败时，补充验证或修改方案后重新评审受影响的部分。
