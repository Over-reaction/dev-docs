---
title: 文档图标组件预览
search: false
---

<script setup>
import DocumentLink from "../.vitepress/components/DocumentLink.vue";
</script>

# 文档图标组件预览

鼠标移入图标或名称，播放一次整图重绘动画。带链接的文档也可以通过键盘 Tab 聚焦后打开。

## Markdown 文档

默认类型为 `md`，左侧显示文档图标，右侧显示名称，点击后打开对应文档。

<div class="document-preview">
  <DocumentLink name="前端研发岗位生命线" href="/responsibilities/lfeline-frontend" />
  <DocumentLink name="前端开发标准" href="/frontend/standards/" />
  <DocumentLink name="接口文档标准" href="/backend/other/api-standard" />
  <DocumentLink name="版本号管理规范" href="/changelog/" />
</div>

## 文件类型预览

以下名称用于展示不同类型的图标，未关联下载文件。

<div class="document-preview">
  <DocumentLink name="Markdown 文档示例.md" />
  <DocumentLink name="PDF 文档示例.pdf" type="pdf" />
  <DocumentLink name="Word 文档示例.docx" type="docx" />
  <DocumentLink name="Excel 表格示例.xlsx" type="xlsx" />
  <DocumentLink name="PPT 演示示例.pptx" type="pptx" />
  <DocumentLink name="其他文件示例.zip" type="zip" />
</div>

## 使用方式

```vue
<script setup>
import DocumentLink from "../.vitepress/components/DocumentLink.vue";
</script>

<DocumentLink name="前端开发标准" href="/frontend/standards/" />
<DocumentLink name="PDF 文档" type="pdf" />
```

`name` 为展示名称，`type` 默认为 `md`，`href` 可选。不填写 `href` 时只展示图标和名称。

<style scoped>
.document-preview {
  display: flex;
  align-items: flex-start;
  flex-direction: column;
  gap: 12px;
  margin-block: 16px;
}
</style>
