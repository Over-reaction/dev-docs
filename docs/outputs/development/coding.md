<script setup>
import ExcalidrawViewer from "../../.vitepress/components/ExcalidrawViewer.vue";
import sceneSource from "./coding.excalidraw?raw";
const scene = JSON.parse(sceneSource);
</script>

# 编码与自测流程

研发人员按确认后的任务及方案实施。[需求流程](/workflow/)中的后端接口自测、前端实现、前后端联调及前端自测顺序继续沿用；已有接口的任务按本次实际改动核对，不重复开发接口。

<ExcalidrawViewer :scene="scene" />

| 阶段 | 必须完成的内容 |
| --- | --- |
| 开发前 | 核对任务、方案、完成标准和目标分支；发现需求矛盾时先确认 |
| 后端实现 | 按[后端标准](/backend/standards/)编码，处理数据、事务、权限和异常；联调前同步 Apifox 并自测接口 |
| 前端实现 | 按[前端标准](/frontend/standards/)及已确认原型实现，核对字段、状态、交互和接口返回 |
| 单元测试 | 核心后端增量代码按[单元测试标准](/backend/standards/unit-testing)补充并通过测试，不把日志打印当断言 |
| 联调 | 前后端一起验证输入输出、业务状态和数据；失败时修正接口约定或实现，再复测 |
| 自测 | 研发人员按[提交前自测表](/outputs/development/templates#提交前自测检查表)核对正常、边界、异常和关联功能，前端输出自测记录 |
| 移交 | 按[自测通过标准](/outputs/development/acceptance-standard#自测通过判定)核对，关联版本、结果和遗留问题，交测试执行人 |

前端原有完整 / 轻量自测表入口见[自测标准](/frontend/other/self-test)，本稿表单用于补充版本、结果和本次实际检查记录，不能代替原有适用检查项。

## 单元测试怎么执行

后端核心增量业务按正常输入、边界和错误输入编写断言，测试代码放在 `src/test/java`，准备可重复使用并清理的测试数据；执行项目已有的测试命令，记录命令、提交和结果。失败时先修正代码或错误用例再重跑。涉及外部系统的联调另留记录，不能用依赖生产环境的脚本充当独立单测。

前端是否采用统一单元测试框架及执行门槛待确认，沿用项目已有测试方式，不要求为本稿安装新框架。后端原标准中的覆盖率推荐项保持原强度，不升级为统一强制发布指标。

业务变更回到需求确认和方案记录；发现缺陷先记录再修复，不能把未完成自测直接交给测试补做。代码合入另外按[评审与合入流程](/outputs/development/review)执行。
