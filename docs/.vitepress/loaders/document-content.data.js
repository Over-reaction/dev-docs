import { createContentLoader } from "vitepress";

// 自动扫描 Markdown，只输出配置了 documentInfo 的页面。
export default createContentLoader("**/*.md", {
  includeSrc: true,
  transform(pages) {
    const enabledPages = pages.filter(
      ({ frontmatter }) => frontmatter.documentInfo,
    );
    return Object.fromEntries(
      enabledPages.map(({ url, src }) => {
        // 保留版本表和正文，移除站点展示配置。
        const content = src.replace(/^---\r?\n[\s\S]*?\r?\n---\s*\r?\n/, "");
        return [url, content];
      }),
    );
  },
});
