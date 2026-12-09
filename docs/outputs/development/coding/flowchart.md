<script setup>
import ExcalidrawViewer from "../../../.vitepress/components/ExcalidrawViewer.vue";
import sceneSource from "./flowchart.excalidraw?raw";
const scene = JSON.parse(sceneSource);
</script>

# 编码与自测流程图

研发人员按确认后的任务及方案实施。[需求流程](/workflow/)中的后端接口自测、前端实现、前后端联调及前端自测顺序继续沿用；已有接口的任务按本次实际改动核对，不重复开发接口。

<ExcalidrawViewer :scene="scene" />

| 阶段 | 必须完成的内容 |
| --- | --- |
| 开发前 | 核对任务、方案、[软件详细设计](/outputs/development/detailed-design/flowchart)、完成标准和目标分支；发现需求矛盾时先确认 |
| 后端实现 | 按[后端标准](/backend/standards/)编码，处理数据、事务、权限和异常；联调前同步 Apifox 并自测接口 |
| 前端实现 | 按[前端标准](/frontend/standards/)及已确认原型实现，核对字段、状态、交互和接口返回 |
| 单元测试 | 核心后端增量代码按[单元测试编写规范](/outputs/development/coding/unit-testing-standard)补充测试并记录执行结果 |
| 联调 | 按[软件集成与联调流程](/outputs/development/integration/flowchart)共同验证输入输出、业务状态和数据，复测修正后的受影响场景 |
| 自测 | 研发人员按[提交前自测检查表](/outputs/development/coding/self-test-checklist)核对正常、边界、异常和关联功能，前端输出自测记录 |
| 移交 | 按[自测通过判定标准](/outputs/development/coding/self-test-standard)核对，关联版本、结果和遗留问题，交测试执行人 |

前端原有完整 / 轻量自测表入口见[自测标准](/frontend/other/self-test)，本稿表单用于补充版本、结果和本次实际检查记录，不能代替原有适用检查项。

业务变更按[需求变更管理流程](/outputs/solution/change/flowchart)处理。发现缺陷时记录问题、修复并补齐自测。代码合入按[代码评审与合入流程](/outputs/development/review/flowchart)执行。
