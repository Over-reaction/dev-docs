<script setup>
import ExcalidrawViewer from "../../.vitepress/components/ExcalidrawViewer.vue";
import sceneSource from "./outsourcing.excalidraw?raw";
const scene = JSON.parse(sceneSource);
</script>

# 外包协同与交付检查流程

仅在公司已确认采用外包或外部技术协作时使用；没有外包的项目不填相关表单。供应商选择、合同签署和付款按公司现有制度，流程中未明确的权限待确认。

<ExcalidrawViewer :scene="scene" />

| 步骤 | 内部需要完成什么 |
| --- | --- |
| 明确任务 | 项目负责人和研发组长给出范围、交付物、依赖、验收方法及时间，不只给口头功能描述 |
| 核对边界 | 明确内部对接人、合同依据、代码归属、保密及访问范围；未知条款先确认，不自行承诺 |
| 安排协作 | 将外部交付关联原任务表，按项目已有节奏更新进度、风险和接口变化 |
| 检查交付 | 内部研发核对源码、文档、测试及接手维护条件；适用的[代码评审](/outputs/development/review/flowchart)、[测试](/outputs/testing/execution/flowchart)和[交接](/outputs/release/handover)直接复用 |
| 验收与评价 | 按约定验收，填写[外包评价表](/outputs/resources/outsourcing-templates#外包评价表)，缺失项明确补交与复查 |
| 核对结算 | 按合同及验收记录填写[外包结算单](/outputs/resources/outsourcing-templates#外包结算单)，争议按原合同处理 |

不给外部人员超出任务所需的访问权限，交付结束后按既有权限管理方式处理账户和资料。不能因外包交付而省略内部功能、权限和数据验证。

延期或交付不符合约定时，内部对接人记录影响并协调补交或范围调整；是否扣款、更换供应商及索赔按合同与现有权限执行，不能自定罚则。
