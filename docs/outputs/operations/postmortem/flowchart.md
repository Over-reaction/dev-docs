<script setup>
import ExcalidrawViewer from "../../../.vitepress/components/ExcalidrawViewer.vue";
import sceneSource from "./flowchart.excalidraw?raw";
const scene = JSON.parse(sceneSource);
</script>

# 故障复盘与整改流程图

[研发运维岗职责](/responsibilities/devops)要求重大故障记录原因、预防措施及处理过程。恢复阶段按[运维事件响应流程](/outputs/operations/incident/flowchart)核对服务、业务和数据。普通事件可在工单中补充原因及措施，重复发生、原因不明或涉及多方时由项目相关人员组织复盘。

<ExcalidrawViewer :scene="scene" />

| 步骤 | 谁负责 | 要留下什么 |
| --- | --- | --- |
| 整理事实 | 实际处理人员 | 工单、影响、时间线、操作和恢复证据 |
| 核对原因 | 相关研发、研发运维，研发组长协调 | 区分触发原因、根因、发现与恢复中的问题；无证据时保留待验证 |
| 确定措施 | 各措施实际负责人 | 在[故障复盘报告](/outputs/operations/postmortem/report-template)写明改什么、谁做、何时完成、怎样验证 |
| 实施与复查 | 措施负责人实施，相关人员验证 | 在[故障整改跟踪记录表](/outputs/operations/postmortem/tracking-template)记录修正证据、验证和文档更新 |
| 关闭或继续 | 按原项目分工确认 | 按[故障定级与整改闭环标准](/outputs/operations/postmortem/closure-standard)确认结论，未完成项保留任务与跟进人 |
