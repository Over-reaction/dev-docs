<script setup>
import ExcalidrawViewer from "../../../.vitepress/components/ExcalidrawViewer.vue";
import sceneSource from "./flowchart.excalidraw?raw";
const scene = JSON.parse(sceneSource);
</script>

# 需求受理与分级流程图

收到客户或内部诉求时，先登记来源、目标和影响范围，再确认流转入口和后续负责人。新增需求进入腾讯文档需求池，优化和 BUG 进入问题登记，后续分别按[需求](/workflow/)、[优化](/workflow/optimization)和[BUG](/workflow/bug)流程处理。

<ExcalidrawViewer :scene="scene" />

| 步骤 | 处理方式 | 记录 |
| --- | --- | --- |
| 登记与去重 | 产品或项目现有受理人员核对项目、提出方和原始材料。重复诉求关联原记录，补充本次新增信息 | [需求登记与受理单](/outputs/solution/intake/intake-template)或已有记录 |
| 初步核对 | 按[需求受理检查表](/outputs/solution/intake/intake-checklist)核对目标、现状和期望。信息不足时列明待补项并反馈提出方 | 待补项、跟进人和复核节点 |
| 分类与排序 | 依据[分类与优先级判定标准](/outputs/solution/intake/priority-standard)记录需求类型和建议处理顺序。疑似 BUG 核对已确认规则与复现证据 | 分类依据、建议优先级和依赖关系 |
| 记录受理结论 | 已受理的需求或优化进入[需求分析与确认](/outputs/solution/analysis/flowchart)。转办、合并、暂缓或待补充时反馈原因及后续去向 | 受理结论、主记录链接和跟进人 |

受理结论用于确定下一步。交付范围和时间根据需求确认、可行性评估及现有排期流程确定。
