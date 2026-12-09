<script setup>
import ExcalidrawViewer from "../../../.vitepress/components/ExcalidrawViewer.vue";
import sceneSource from "./flowchart.excalidraw?raw";
const scene = JSON.parse(sceneSource);
</script>

# 软件集成与联调流程图

前后端及相关系统的实现具备联调条件后，按实际调用链验证接口、业务状态和跨系统数据。联调结论关联参与验证的各组件版本，并用于后续自测和测试交接。

<ExcalidrawViewer :scene="scene" />

| 步骤 | 要完成的工作 |
| --- | --- |
| 核对接口和依赖 | 相关人员对齐 Apifox 版本、前后端或第三方组件版本、目标环境和前置配置。参考[系统集成检查表](/outputs/development/integration/integration-checklist)准备验证数据和访问条件 |
| 执行联调 | 覆盖正常、边界和异常场景，抽查权限、关键状态和落库结果。外部服务、消息和回调按实际涉及范围验证 |
| 定位并复测 | 在[系统集成联调记录表](/outputs/development/integration/record-template)记录现象、证据及处理人，修正后核对调用约定和受影响场景 |
| 确认结论 | 按[接口联调与集成通过标准](/outputs/development/integration/acceptance-standard)记录结果、证据和适用版本。联调通过的结果可引用到[提交前自测检查表](/outputs/development/coding/self-test-checklist) |
