import { readFileSync } from 'node:fs'
import { defineConfig } from 'vitepress'
import { katex } from '@mdit/plugin-katex'

const chapters = Array.from(
  readFileSync('README.md', 'utf8').matchAll(/^(\d+)\. \[([^\]]+)\]\((chapters\/[^)]+)\.md\)/gm),
  ([, number, title, path]) => ({ text: number + '. ' + title, link: '/' + path })
)
if (!chapters.length) throw new Error('README.md 缺少章节目录')

export default defineConfig({
  lang: 'zh-CN',
  title: '驯函手册',
  description: '从方程读出图形，再从图形写出方程。',
  base: '/How2TrainUrFx/',
  srcExclude: ['docs/**', 'AGENTS.md'],
  transformPageData(page) {
    if (page.relativePath === 'index.md') page.frontmatter.aside = false
  },
  rewrites: { 'README.md': 'index.md' },
  markdown: {
    config(md) { md.use(katex, { strict: 'ignore', throwOnError: true }) }
  },
  themeConfig: {
    nav: [{ text: '目录', link: '/' }, { text: '逆向构造', link: '/chapters/08-inverse-geometry' }],
    sidebar: { '/chapters/': [{ text: '全书目录', items: chapters }] },
    socialLinks: [{ icon: 'github', link: 'https://github.com/Keye3Tuido/How2TrainUrFx' }],
    outline: { label: '本章内容', level: 2 },
    docFooter: { prev: '上一章', next: '下一章' },
    sidebarMenuLabel: '全书目录',
    returnToTopLabel: '回到顶部',
    darkModeSwitchLabel: '外观',
    lightModeSwitchTitle: '浅色模式',
    darkModeSwitchTitle: '深色模式',
    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: '搜索全书', buttonAriaLabel: '搜索全书' },
          modal: {
            noResultsText: '没有找到相关内容',
            resetButtonTitle: '清空搜索',
            displayDetails: '显示摘要',
            backButtonTitle: '返回',
            footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' }
          }
        }
      }
    }
  }
})
