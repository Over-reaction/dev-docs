<script setup>
import ExcalidrawViewer from "../../../.vitepress/components/ExcalidrawViewer.vue";
import sceneSource from "./flowchart.excalidraw?raw";
const scene = JSON.parse(sceneSource);
</script>

# 软件构建与制品管理流程图

手动构建和流水线构建均关联已确认的源码提交、版本及构建配置。交付使用核验后的制品及对应构建记录。

<ExcalidrawViewer :scene="scene" />

| 步骤 | 要完成的工作 |
| --- | --- |
| 固定构建输入 | 按[项目构建配置登记表](/outputs/release/artifacts/build-config-template)核对源码、构建工具、运行环境、依赖来源和目标产物 |
| 构建及验证 | 使用项目约定的构建入口，记录提交、参数、构建批次及适用的测试结果 |
| 登记制品 | 按[制品命名、存储与保留规范](/outputs/release/artifacts/storage-standard)上传并登记制品完整标识，关联可访问的构建记录 |
| 校验及交付 | 按[构建产物完整性校验标准](/outputs/release/artifacts/integrity-standard)校验文件摘要或镜像摘要，确认目标环境及版本对应关系 |
| 保存发布关联 | 将制品、验证和回退依据关联到[版本发布记录表](/outputs/release/publishing/record-template)，按项目安排保留有效制品 |
