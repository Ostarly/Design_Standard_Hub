import { defineConfig } from 'vitepress';
import catalog from '../catalog.json';
import type { DesignStandard } from './design-standard';

export default defineConfig({
  lang: 'zh-CN', title: 'Design Standard Hub', description: '设计规范与模块变体，自由组合、跨包复用。',
  cleanUrls: true, lastUpdated: true, srcExclude: ['public/**'],
  head: [['meta', { name: 'robots', content: 'noindex,nofollow' }]],
  themeConfig: {
    siteTitle: 'Standard Hub', outline: { label: '本页内容', level: [2, 3] },
    nav: [{ text: '设计规范', link: '/designs/' }, { text: '模块 & 模块变体', link: '/modules/' }, { text: 'MCP 接入与使用', link: '/guides/access-control' }],
    sidebar: [
      { text: '设计规范', items: [{ text: '全部规范', link: '/designs/' }, ...(catalog.designStandards as DesignStandard[]).map(standard => ({ text: standard.name, link: standard.url }))] },
      { text: '模块 & 模块变体', items: [{ text: '全部模块', link: '/modules/' }, ...catalog.modules.filter(module => module.parent === null).map(module => ({
        text: `${module.code} · ${module.name}`, collapsed: true,
        items: [{ text: '模块概览', link: module.url }, ...catalog.modules.filter(child => child.parent === module.id).map(child => ({ text: `${child.code} · ${child.name}`, link: child.url }))]
      }))] },
      { text: 'MCP 接入与使用', link: '/guides/access-control', items: [
        { text: '接入说明与用户权限', link: '/guides/access-control' },
        { text: '导入规范', link: '/guides/import-instructions' },
        { text: '应用规范', link: '/guides/apply' }
      ] },
      { text: 'RESOURCES', items: [
        { text: '设计规范模板', link: '/templates/design-standard-template' }, { text: 'Variant Template', link: '/templates/variant-template' },
        { text: '验证记录', link: '/guides/test-results' }, { text: '更新记录', link: '/changelog' }
      ] }
    ],
    search: { provider: 'local', options: { locales: { root: { translations: { button: { buttonText: '搜索规范', buttonAriaLabel: '搜索规范' }, modal: { noResultsText: '没有匹配的规范', resetButtonTitle: '清空搜索', footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' } } } } } } },
    lastUpdated: { text: '最后修改' }, docFooter: { prev: '上一页', next: '下一页' }
  },
  vite: { build: { sourcemap: false, assetsInlineLimit: 0 } }
});
