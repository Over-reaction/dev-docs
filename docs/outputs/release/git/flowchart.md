<script setup>
import ExcalidrawViewer from "../../../.vitepress/components/ExcalidrawViewer.vue";
import sceneSource from "./flowchart.excalidraw?raw";
const scene = JSON.parse(sceneSource);
</script>

# Git分支管理流程图

开发任务关联起始提交、工作分支和计划合入目标。环境公共分支沿用[现有需求流程](/workflow/)与项目仓库配置。

<ExcalidrawViewer :scene="scene" />

| 步骤 | 要完成的工作 |
| --- | --- |
| 确认分支 | 按[Git分支命名与合并规范](/outputs/release/git/branch-standard)确认起点、工作分支和目标分支，关联任务或问题编号 |
| 提交变更 | 按[代码提交信息规范](/outputs/release/git/commit-standard)记录改动及任务依据，完成改动范围内的验证 |
| 评审及检查 | 按[代码评审与合入流程](/outputs/development/review/flowchart)核对差异、验证结果及合并影响，遵循目标仓库的[分支保护与合并权限](/outputs/release/git/protection-standard) |
| 合入并记录 | 满足检查条件后由具备权限的人员合入，记录目标分支和实际合入提交 |
| 核对后续版本 | 对合入后的代码及适用验证进行确认，需形成交付版本时进入[软件版本管理](/outputs/release/versioning/flowchart) |
