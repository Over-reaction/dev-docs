---
aside: false
---

<script setup>
import FullscreenPreview from "../.vitepress/components/FullscreenPreview.vue";
import PerformanceTable from "../.vitepress/components/PerformanceTable.vue";
import { frontendPerformanceGroups } from "./data/frontend-performance.js";
</script>

# 前端绩效考核

## 考核权重与计分

| 考核维度       | 权重 | 评价重点                                                                   |
| -------------- | ---: | -------------------------------------------------------------------------- |
| A 交付质量     |  50% | 页面与交互 15%、生产缺陷与质量逃逸 10%、代码质量 10%、内部测试功能缺陷 15% |
| B 进度与产出   |  25% | 有效工作量与按期交付 20%、日报 2%、问题登记与闭环 3%                       |
| C 流程合规     |  15% | 技术方案评审、过程文档完整性、文档抽查各 5%                                |
| D 管理人员评价 |  10% | 基于事实的履职与改进评价                                                   |

## 指标明细

<FullscreenPreview title="前端绩效考核">
  <PerformanceTable :groups="frontendPerformanceGroups" label="前端绩效考核指标" variant="frontend" />
</FullscreenPreview>
