<script setup>
import ExcalidrawViewer from "../../../.vitepress/components/ExcalidrawViewer.vue";
import sceneSource from "./flowchart.excalidraw?raw";
const scene = JSON.parse(sceneSource);
</script>

# 代码评审与合入流程图

研发人员提交本次代码差异和验证结果，研发组长按模块安排实际检查人。使用仓库 MR / PR 中的评审记录，所需字段可参照[评审意见记录模板](/outputs/development/review/record-template)。

<ExcalidrawViewer :scene="scene" />

1. 提交人关联需求任务和方案，说明改动、目标分支、验证结果、配置或脚本及风险。
2. 检查人按[代码评审检查表](/outputs/development/review/review-checklist)核对逻辑、权限、数据、异常日志、测试和文档，结果记入同一评审记录。
3. 提交人修正问题并提供新提交，检查人复查；无依据的个人习惯不作为阻断要求。
4. 满足[代码评审通过与合入标准](/outputs/development/review/merge-standard)后，由具备项目仓库权限的人员执行合入。
5. 核对目标分支构建及受影响验证，记录合入提交；异常时修复或回退本次改动，并重新验证。

`dev`、`test`、`gray`、`prod` 环境分支沿用[现有流程](/workflow/)。功能分支命名、最少评审人数、合入及紧急合入权限见[待确认事项](/outputs/confirmations)中的 C15，当前按实际仓库权限处理。

代码评审通过只表示本次代码满足合入要求，正式上线还需完成测试、客户测试及[发布安排](/outputs/release/publishing/flowchart)。
