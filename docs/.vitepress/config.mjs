import { defineConfig } from 'vitepress'
export default defineConfig({
  title: '知与行', lang:'zh-CN', description:'用案例理解选择与判断',
  base: process.env.SITE_BASE || '/knowledge/',
  themeConfig: {
    nav:[{text:'首页',link:'/'},{text:'信息不对称',link:'/information-asymmetry/screening'},{text:'阅读',link:'/screening'}],
    sidebar:[{text:'信息不对称',items:[{text:'筛选机制',link:'/information-asymmetry/screening'}]},{text:'信息与决策 · 二手车案例',items:[{text:'筛选机制',link:'/screening'},{text:'信号传递',link:'/signaling'},{text:'分离与混同',link:'/equilibrium'}]}],
    outline:{label:'本页目录'},sidebarMenuLabel:'目录',returnToTopLabel:'回到顶部',
    docFooter:{prev:'上一篇',next:'下一篇'},
    search:{provider:'local',options:{miniSearch:{options:{tokenize(text){return text.toLowerCase().match(/[\u3400-\u9fff]|[a-z0-9]+/g)||[]}}},locales:{root:{translations:{button:{buttonText:'搜索笔记',buttonAriaLabel:'搜索笔记'},modal:{noResultsText:'未找到相关内容',resetButtonTitle:'清空搜索'}}}}}}
  }
})
