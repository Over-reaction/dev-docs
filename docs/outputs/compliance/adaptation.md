<script setup>
import ExcalidrawViewer from "../../.vitepress/components/ExcalidrawViewer.vue";
import sceneSource from "./adaptation.excalidraw?raw";
const scene = JSON.parse(sceneSource);
</script>

# 信创适配验证流程

项目要求在指定国产软硬件或政务云环境运行时开展。研发组长明确应用验证范围，研发运维准备实际环境，相关研发完成改造与验证，项目负责人确认交付约定。

<ExcalidrawViewer :scene="scene" />

1. 明确目标 CPU / 架构、操作系统、数据库、中间件、浏览器及版本，以项目实际要求为准，不先指定品牌或替换范围。
2. 记录实际验证环境与目标环境差异，准备构建产物、数据、外部接口和安装条件。
3. 按[适配清单](/outputs/compliance/templates#信创软硬件适配验证清单)执行构建、部署、核心业务、数据处理、权限、接口、备份恢复及项目约定的性能验证。
4. 失败项交实际责任人处理，修复后复验，并回归受影响功能。
5. 按[适配通过标准](/outputs/compliance/acceptance-standard#适配通过判定)记录可支持的具体组合、限制和未决问题，交付部署与维护资料。

只启动成功不能代替业务验证；在一种环境通过，不能写成所有国产环境通用。无法取得目标环境时可先做已有条件下的验证，但结论标记“目标环境待验证”，不能当作目标环境适配通过。

需要适配证书、测评报告或云平台专项确认时，由项目负责人取得具体交付要求；本稿内部验证记录不代替这些材料。
