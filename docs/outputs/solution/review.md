<script setup>
import ExcalidrawViewer from "../../.vitepress/components/ExcalidrawViewer.vue";
import sceneSource from "./review.excalidraw?raw";
const scene = JSON.parse(sceneSource);
</script>

# 项目技术方案评审流程

方案编写完成后，研发组长组织本功能涉及的前后端参加；有部署、数据迁移或运行环境变化时请研发运维参加。业务疑问由产品澄清，不把技术评审当作需求重新定范围的会议。

<ExcalidrawViewer :scene="scene" />

1. 编写人提交[方案](/outputs/solution/templates#技术方案模板)、需求来源及接口链接，标明评审版本。
2. 相关人员按[检查表](/outputs/solution/templates#技术方案评审检查表)核对可实现性、业务分支、数据、权限、异常及影响范围。已有验证直接引用。
3. 记录“通过”或“退回修改”，每个问题写明修改要求及负责人。简短方案可以在线评审，不强制开会。
4. 编写人修改后，相关问题提出人复查；影响其他已通过部分时同步复查。
5. 按[通过及闭环标准](/outputs/solution/acceptance-standard)确认最终版本，关联到研发任务，再进行[任务分解与排期](/outputs/development/planning)。

输出为[方案评审记录](/outputs/solution/templates#方案评审与整改记录)及通过版本。未解决的问题保留状态；需要客户确认时返回现有需求流程，技术验证失败时修改实现方案后重评，不绕过问题进入开发。
