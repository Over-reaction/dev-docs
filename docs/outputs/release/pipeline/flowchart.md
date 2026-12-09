<script setup>
import ExcalidrawViewer from "../../../.vitepress/components/ExcalidrawViewer.vue";
import sceneSource from "./flowchart.excalidraw?raw";
const scene = JSON.parse(sceneSource);
</script>

# CI/CD流水线管理流程图

适用于已有自动化构建或部署流程的项目。流水线运行关联实际提交、目标配置和生成的制品，发布部署遵循项目已有确认与权限。

<ExcalidrawViewer :scene="scene" />

| 步骤 | 要完成的工作 |
| --- | --- |
| 配置入口 | 在[项目流水线配置模板](/outputs/release/pipeline/config-template)登记触发条件、执行环境、阶段依赖和实际配置文件版本 |
| 执行构建与检查 | 根据[自动化构建与部署规范](/outputs/release/pipeline/automation-standard)运行适用构建、检查或测试，记录提交及运行编号 |
| 处理异常 | 检查失败时定位失败阶段和原因。修复后按变更范围重新执行相关步骤，保留失败与重试记录 |
| 登记并核对制品 | 上传制品并关联完整性校验结果，按[流水线运行检查表](/outputs/release/pipeline/run-checklist)核对环境、输入和输出 |
| 部署或交付 | 根据权限和已确认的安排执行部署或交付制品，验证结果回填[版本发布记录表](/outputs/release/publishing/record-template) |
