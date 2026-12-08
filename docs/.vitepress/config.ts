import { defineConfig } from 'vitepress';
import catalog from '../catalog.json';

export default defineConfig({
  lang: 'zh-CN', title: 'Design Standard Hub', description: '统一设计结构，保留产品身份。',
  cleanUrls: true, lastUpdated: true, srcExclude: ['public/**'],
  head: [['meta', { name: 'robots', content: 'noindex,nofollow' }]],
  themeConfig: {
    siteTitle: 'Standard Hub', outline: { label: '本页内容', level: [2, 3] },
    nav: [{ text: '规范库', link: '/' }, { text: 'Design Standard', link: '/standard/' }, { text: 'Agent 工作流', link: '/guides/ui-agent' }, { text: '规范导入', link: '/guides/import-instructions' }],
    sidebar: [
      { text: 'DESIGN STANDARD', items: [
        { text: '总则与属性模式', link: '/standard/' }, { text: '共性候选', link: '/standard/common-rules' }, { text: '布局', link: '/standard/layout' }, { text: '间距', link: '/standard/spacing' },
        { text: '对齐', link: '/standard/alignment' }, { text: '比例', link: '/standard/proportion' }, { text: '文字与继承', link: '/standard/typography' },
        { text: '常见问题', link: '/standard/anti-patterns' }, { text: 'Figma 交付', link: '/standard/figma-delivery' }
      ] },
      { text: 'MODULE LIBRARY', items: catalog.modules.filter(module => module.parent === null).map(module => ({
        text: module.name, link: module.url,
        items: catalog.modules.filter(child => child.parent === module.id).map(child => ({ text: child.name, link: child.url }))
      })) },
      { text: 'RESOURCES', items: [
        { text: 'Variant Template', link: '/templates/variant-template' },
        { text: '规范导入 / Skill', link: '/guides/import-instructions' }, { text: 'UI Agent Instructions', link: '/guides/ui-agent' }, { text: 'GitHub MCP 配置', link: '/guides/mcp-setup' },
        { text: '贡献与版本', link: '/guides/contribution' }, { text: '免费部署与 Access', link: '/guides/deployment' },
        { text: '服务核实记录', link: '/guides/service-verification' }, { text: '验证记录', link: '/guides/test-results' }, { text: '更新记录', link: '/changelog' }
      ] }
    ],
    search: { provider: 'local', options: { locales: { root: { translations: { button: { buttonText: '搜索规范', buttonAriaLabel: '搜索规范' }, modal: { noResultsText: '没有匹配的规范', resetButtonTitle: '清空搜索', footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' } } } } } } },
    lastUpdated: { text: '最后修改' }, docFooter: { prev: '上一页', next: '下一页' }
  },
  vite: { build: { sourcemap: false, assetsInlineLimit: 0 } }
});
