<script setup>
import ExcalidrawViewer from "../../.vitepress/components/ExcalidrawViewer.vue";
import sceneSource from "./review.excalidraw?raw";
const scene = JSON.parse(sceneSource);
</script>

# 代码评审与合入流程

研发人员提交本次代码差异和验证结果，研发组长按模块安排实际检查人。评审意见记在现有仓库 MR / PR 中；仓库不支持时使用[评审记录](/outputs/development/templates#代码评审记录与检查表)。不假设所有项目已启用固定评审人数或保护分支。

<ExcalidrawViewer :scene="scene" />

1. 提交人关联需求任务和方案，说明改动、目标分支、验证结果、配置或脚本及风险。
2. 检查人查看代码差异，核对逻辑、权限、数据、异常日志、测试和文档；结果记入同一评审记录。
3. 提交人修正问题并提供新提交，检查人复查；无依据的个人习惯不作为阻断要求。
4. 满足[评审与合入标准](/outputs/development/acceptance-standard#代码评审通过与合入判定)后，由按项目权限能够合入的人执行合入。
5. 核对目标分支构建及受影响验证，记录合入提交；异常时修复或回退本次改动，并重新验证。

`dev`、`test`、`gray`、`prod` 环境分支沿用[现有流程](/workflow/)。功能分支命名、最少评审人数、谁能合入及紧急合入权限待确认，按实际仓库权限记录，不用本稿授予新权限。

代码评审通过只表示本次代码满足合入要求，正式上线还需完成测试、客户测试及[发布安排](/outputs/release/publishing)。
