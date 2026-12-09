<script setup>
import ExcalidrawViewer from "../../.vitepress/components/ExcalidrawViewer.vue";
import sceneSource from "./research.excalidraw?raw";
const scene = JSON.parse(sceneSource);
</script>

# 新技术预研与引入流程

现有技术无法满足明确需求，或存在可验证的替代价值时开展。研发组长协调承担人员，项目负责人核对对现有交付的影响；不因个人学习兴趣自动占用已承诺项目时间。

<ExcalidrawViewer :scene="scene" />

1. 在[预研任务说明](/outputs/capability/templates#预研立项与任务说明)写明问题、现有方案、验证项、投入边界和停止条件。需要费用或外部资源时沿用公司已有权限确认，权限不明记待确认。
2. 预研人员比较沿用与候选方案，记录真实版本、运行环境、许可、维护和迁移限制。
3. 用实际关键场景做 PoC，保留可复现步骤、结果和失败证据，不能只展示演示页面。
4. 形成[预研评估报告](/outputs/capability/templates#预研评估报告)，按[引入标准](/outputs/capability/admission-standard)给出继续验证、限定试用、正式接入评审或停止的结论。
5. 准备接入时进入项目方案与选型确认，说明维护人、试用范围、退出和回滚；范围扩大前补验证。

预研超出原投入边界或影响既有交付时，说明已得到的结果、剩余问题和预计投入，重新协调后续安排。无收益或关键验证失败时可以停止，保留结论供后续查阅，不为完成立项而强行引入。
