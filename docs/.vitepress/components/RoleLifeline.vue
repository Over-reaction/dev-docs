<template>
  <section class="role-lifeline" :aria-label="data.title">
    <p v-if="data.description" class="role-lifeline__description">{{ data.description }}</p>
    <p v-if="data.notice" class="role-lifeline__notice">{{ data.notice }}</p>

    <nav class="role-lifeline__navigation" aria-label="生命线阶段导航">
      <div class="role-lifeline__navigation-heading">
        <div class="role-lifeline__navigation-intro">
          <strong>生命线总览</strong>
          <span class="role-lifeline__navigation-hint">点击阶段，快速查看执行事项和文档</span>
        </div>
        <span class="role-lifeline__navigation-count">{{ data.stages.length }} 个阶段</span>
      </div>
      <ol class="role-lifeline__navigation-list" role="list">
        <li v-for="(stage, index) in data.stages" :key="stage.id" class="role-lifeline__navigation-item">
          <a class="role-lifeline__navigation-link" :href="`#${stageId(stage)}`">
            <span class="role-lifeline__navigation-number">{{ String(index + 1).padStart(2, '0') }}</span>
            <span class="role-lifeline__navigation-label">{{ stage.title }}</span>
          </a>
        </li>
      </ol>
    </nav>

    <ol class="role-lifeline__stages" role="list">
      <li v-for="(stage, index) in data.stages" :key="stage.id" class="role-lifeline__stage-item">
        <span class="role-lifeline__stage-number" aria-hidden="true">{{ String(index + 1).padStart(2, '0') }}</span>
        <article
          :id="stageId(stage)"
          class="role-lifeline__stage"
          :aria-labelledby="`${stageId(stage)}-title`"
          tabindex="-1"
        >
          <header class="role-lifeline__stage-header">
            <h2 :id="`${stageId(stage)}-title`" class="role-lifeline__stage-title">{{ stage.title }}</h2>
          </header>

          <div v-if="stage.actions?.length || stage.documents?.length" class="role-lifeline__body">
            <div v-if="stage.actions?.length" class="role-lifeline__tasks">
              <h3 class="role-lifeline__section-title">执行事项</h3>
              <ul class="role-lifeline__list" role="list">
                <li v-for="action in stage.actions" :key="action">{{ action }}</li>
              </ul>
            </div>

            <section v-if="stage.documents?.length" class="role-lifeline__reading">
              <h3 class="role-lifeline__section-title">查阅文档</h3>
              <ul class="role-lifeline__documents" role="list">
                <li v-for="document in stage.documents" :key="document.url" class="role-lifeline__document">
                  <DocumentLink
                    class="role-lifeline__document-link"
                    :name="document.title"
                    :href="document.url"
                    :title="document.reading === 'project' ? `按项目阅读：${document.purpose}` : document.purpose"
                  />
                </li>
              </ul>
            </section>
          </div>
        </article>
      </li>
    </ol>
  </section>
</template>

<script setup>
import DocumentLink from "./DocumentLink.vue";

const props = defineProps({
  data: { type: Object, required: true },
});

function stageId(stage) {
  return `${props.data.id}-${stage.id}`;
}
</script>

<style scoped>
.role-lifeline {
  --lifeline-rail-width: 60px;
  --lifeline-navigation-node-size: 32px;
  --lifeline-navigation-gap: 12px;
  font-size: 14px;
  line-height: 1.8;
}

.role-lifeline__description {
  margin: 0 0 12px;
  color: var(--vp-c-text-2);
  font-size: 15px;
}

.role-lifeline__notice {
  margin: 0 0 24px;
  color: var(--vp-c-text-2);
}

.role-lifeline__navigation {
  margin-bottom: 36px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 16px;
  padding: 22px 24px;
  background: linear-gradient(135deg, var(--vp-c-brand-soft), var(--vp-c-bg-soft) 60%);
}

.role-lifeline__navigation-heading {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 16px;
}

.role-lifeline__navigation-intro {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 4px 12px;
}

.role-lifeline__navigation-intro > strong {
  font-size: 15px;
  font-weight: 600;
}

.role-lifeline__navigation-hint {
  color: var(--vp-c-text-2);
  font-size: 12px;
}

.role-lifeline__navigation-count {
  flex-shrink: 0;
  border: 1px solid var(--vp-c-divider);
  border-radius: 999px;
  padding: 3px 10px;
  background: var(--vp-c-bg);
  color: var(--vp-c-text-2);
  font-size: 11px;
  line-height: 20px;
  white-space: nowrap;
}

.role-lifeline__navigation-list {
  display: grid;
  grid-template-columns: repeat(8, minmax(0, 1fr));
  gap: var(--lifeline-navigation-gap);
  margin: 0;
  padding: 0;
  list-style: none;
}

.role-lifeline__navigation-item {
  position: relative;
  min-width: 0;
  margin: 0;
}

.role-lifeline__navigation-item:not(:last-child)::after {
  position: absolute;
  top: calc(10px + var(--lifeline-navigation-node-size) / 2);
  inset-inline-start: calc(50% + var(--lifeline-navigation-node-size) / 2 + 6px);
  width: calc(100% + var(--lifeline-navigation-gap) - var(--lifeline-navigation-node-size) - 12px);
  height: 1px;
  background: var(--vp-c-divider);
  content: "";
}

.role-lifeline__navigation-link {
  position: relative;
  z-index: 1;
  display: flex;
  height: 100%;
  align-items: center;
  flex-direction: column;
  gap: 10px;
  border-radius: 10px;
  padding: 10px 4px;
  color: var(--vp-c-text-2);
  font-size: 13px;
  text-align: center;
  text-decoration: none;
  line-height: 1.5;
  transition: background-color 0.18s, color 0.18s;
}

.role-lifeline__navigation-link:hover {
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
}

.role-lifeline__navigation-label {
  font-weight: 500;
}

.role-lifeline__navigation-number {
  display: grid;
  width: var(--lifeline-navigation-node-size);
  height: var(--lifeline-navigation-node-size);
  flex-shrink: 0;
  place-items: center;
  border: 1px solid var(--vp-c-divider);
  border-radius: 10px;
  background: var(--vp-c-bg);
  color: var(--vp-c-brand-1);
  font-size: 12px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  transition: background-color 0.18s, border-color 0.18s;
}

.role-lifeline__navigation-link:hover .role-lifeline__navigation-number {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-soft);
}

.role-lifeline__stages {
  margin: 0;
  padding: 0;
  list-style: none;
}

.role-lifeline__stage-item {
  position: relative;
  margin: 0;
  padding-inline-start: var(--lifeline-rail-width);
  padding-bottom: 24px;
}

.role-lifeline__stage-item:not(:last-child)::before {
  position: absolute;
  top: 76px;
  bottom: -12px;
  inset-inline-start: 19px;
  border-inline-start: 1px solid var(--vp-c-divider);
  content: "";
}

.role-lifeline__stage-number {
  position: absolute;
  top: 24px;
  inset-inline-start: 0;
  display: grid;
  width: 40px;
  height: 40px;
  place-items: center;
  border: 1px solid var(--vp-c-brand-soft);
  border-radius: 12px;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-size: 13px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
}

.role-lifeline__stage {
  overflow: hidden;
  border: 1px solid var(--vp-c-divider);
  border-radius: 16px;
  background: var(--vp-c-bg);
  box-shadow: 0 3px 12px rgb(0 0 0 / 2.5%);
  scroll-margin-top: calc(var(--vp-nav-height) + 24px);
}

/* VitePress 会聚焦锚点目标，卡片在定位后保持原有外观。 */
.role-lifeline__stage:focus {
  outline: none;
}

.role-lifeline__stage-header {
  padding: 24px 28px 0;
}

.role-lifeline__stage-header:last-child {
  padding-bottom: 24px;
}

.role-lifeline__stage-title {
  margin: 0;
  border: 0;
  padding: 0;
  font-size: 20px;
  font-weight: 600;
  letter-spacing: -0.02em;
  line-height: 1.5;
}

.role-lifeline__body {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 20px;
  padding: 16px 28px 24px;
}

.role-lifeline__section-title {
  margin: 0 0 10px;
  color: var(--vp-c-text-2);
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.04em;
  line-height: 1.5;
}

.role-lifeline__list {
  margin: 0;
  padding: 0;
  list-style: none;
}

.role-lifeline__list > li {
  position: relative;
  margin: 0;
  padding-inline-start: 18px;
  line-height: 1.85;
  overflow-wrap: anywhere;
}

.role-lifeline__list > li + li {
  margin-top: 8px;
}

.role-lifeline__list > li::before {
  position: absolute;
  top: 0.8em;
  inset-inline-start: 2px;
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: var(--vp-c-text-3);
  content: "";
}

.role-lifeline__reading {
  border-radius: 10px;
  padding: 14px 16px;
  background: var(--vp-c-bg-soft);
}

.role-lifeline__documents {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px 18px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.role-lifeline__document {
  max-width: 100%;
  margin: 0;
}

.role-lifeline__document-link {
  min-height: 26px;
  gap: 6px;
  font-size: 13px;
}

.role-lifeline__document-link :deep(.document-link__icon) {
  flex-basis: 16px;
}

.role-lifeline__document-link :deep(svg) {
  width: 16px;
  height: 16px;
}

.role-lifeline__navigation-link:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 3px;
}

@media (max-width: 767px) {
  .role-lifeline {
    --lifeline-navigation-gap: 8px;
  }

  .role-lifeline__navigation {
    padding: 18px 16px;
  }

  .role-lifeline__navigation-list {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    row-gap: 20px;
  }

  .role-lifeline__navigation-item:nth-child(4n)::after {
    display: none;
  }
}

@media (max-width: 639px) {
  .role-lifeline {
    --lifeline-rail-width: 40px;
    --lifeline-navigation-node-size: 28px;
  }

  .role-lifeline__navigation {
    margin-bottom: 28px;
  }

  .role-lifeline__navigation-intro {
    flex: 1;
    min-width: 160px;
  }

  .role-lifeline__navigation-hint {
    width: 100%;
  }

  .role-lifeline__stage-item {
    padding-bottom: 18px;
  }

  .role-lifeline__stage-number {
    top: 22px;
    width: 28px;
    height: 28px;
    border-radius: 9px;
    font-size: 11px;
  }

  .role-lifeline__stage-item:not(:last-child)::before {
    top: 62px;
    inset-inline-start: 13px;
  }

  .role-lifeline__stage-header {
    padding: 18px 18px 0;
  }

  .role-lifeline__stage-header:last-child {
    padding-bottom: 18px;
  }

  .role-lifeline__stage-title {
    font-size: 18px;
  }

  .role-lifeline__body {
    padding: 14px 18px 18px;
  }

  .role-lifeline__reading {
    padding: 12px 14px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .role-lifeline__navigation-link,
  .role-lifeline__navigation-number {
    transition: none;
  }
}
</style>
