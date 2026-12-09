<script setup>
import ExcalidrawViewer from "../../../.vitepress/components/ExcalidrawViewer.vue";
import sceneSource from "./flowchart.excalidraw?raw";
const scene = JSON.parse(sceneSource);
</script>

# 项目结算评价流程图

达到已约定的结算节点时开展。项目负责人协调范围与验收证据，研发组长及任务负责人核对技术交付和实际投入。财务、采购及付款按公司现有分工执行。

<ExcalidrawViewer :scene="scene" />

1. 核对结算依据、计价方式、交付范围及已确认变更。内部投入评价与对外金额分别标明。
2. 在[项目结算单](/outputs/resources/settlement/settlement-template)关联交付、[验收记录](/outputs/resources/closure/acceptance-template)、工时及约定依据，核对已结算记录以避免重复计入。
3. 结合[项目研发成本分析表](/outputs/resources/settlement/cost-template)与[结算评价与偏差判定标准](/outputs/resources/settlement/variance-standard)核对计划和实际、约定和交付的差异，区分变更、估算、返工及外部依赖等原因。
4. 依据现有权限确认结算。资料不全或有争议时记录受影响范围、待补证据、处理人及后续安排。
5. 记录最终结果及经验，问题需要继续改进时关联[效能改进](/outputs/testing/improvement/flowchart)或原任务。

涉及外部协作时，按[外包协同与交付检查流程](/outputs/resources/outsourcing)核对该批次的合同条件和已确认的验收记录。
