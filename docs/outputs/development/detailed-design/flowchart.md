<script setup>
import ExcalidrawViewer from "../../../.vitepress/components/ExcalidrawViewer.vue";
import sceneSource from "./flowchart.excalidraw?raw";
const scene = JSON.parse(sceneSource);
</script>

# 软件详细设计流程图

依据已评审的[项目技术方案](/outputs/solution/review/flowchart)和开发任务，细化模块职责、调用顺序、数据处理和失败分支。已有方案能说明实现细节时，直接补充原方案并关联任务。

<ExcalidrawViewer :scene="scene" />

| 步骤 | 要完成的工作 |
| --- | --- |
| 核对输入 | 确认方案版本、任务范围、验收场景及外部依赖。已确认业务范围需要变更时，进入[需求变更管理流程](/outputs/solution/change/flowchart) |
| 拆分模块和职责 | 按[软件模块与代码结构设计规范](/outputs/development/detailed-design/structure-standard)明确维护方、调用关系、数据归属及复用点，核对现有能力 |
| 细化处理规则 | 按[接口开发与异常处理规范](/outputs/development/detailed-design/interface-standard)描述输入输出、数据与权限、事务和异常。涉及数据库变更时关联[数据库设计与评审流程](/outputs/development/database-design/flowchart) |
| 核对关键场景 | 前后端与相关维护人核对接口约定、正常及失败分支、影响范围和自测方法，将待补事项落实到人 |
| 记录版本并交付 | 更新[软件详细设计说明书](/outputs/development/detailed-design/design-template)或原方案，关联 Apifox 接口和测试要点，进入[编码与自测](/outputs/development/coding/flowchart) |
