---
aside: false
---

<script setup>
import FullscreenPreview from "../.vitepress/components/FullscreenPreview.vue";
import PerformanceTable from "../.vitepress/components/PerformanceTable.vue";
import { rdPerformanceGroups } from "./data/rd-performance.js";
</script>

# 研发绩效考核

<FullscreenPreview title="研发绩效考核">
  <PerformanceTable :groups="rdPerformanceGroups" label="研发绩效考核指标" variant="rd" />
</FullscreenPreview>
