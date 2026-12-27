# CampusGo 演示站迭代记录

## 第1+2组（2026-12-27 夜）
备份：index.prev.html / style.prev.css / app.prev.js

### 第1组 默认浅色 + 浅色背景
- 既有：settings.theme 默认 light、body light、head 内联脚本首帧定主题、硬编码深色变量化、浅色对比度（价格 #e2531f、青 #0a8ba8、阴影减轻）、light/dark theme-color。
- 本轮补：旧 localStorage dark 一次性迁移 light（themeMigrated 标记，之后手动选深色不再迁移；head 脚本同步判断防闪黑）。
- MotionLab bg/blobs：浅色背景柔和光斑漂移（blur 90px、26s 慢漂、淡彩渐变底，隐藏星空，eco 档静止），纯 CSS 可迁移小程序。
- 新增 favicon.svg（蓝紫渐变「校」）+ manifest.json（standalone、theme #3478ff），index.html 引用。

### 第2组 手机适配 + 基础交互
- 既有：顶栏头像按钮、学校顶栏 pill、搜索 16px 去 iOS 样式、分类 chip 行+排序弹层、详情底栏纯图标、热区 ≥44px、JS 双列瀑布流、安全区。
- MotionLab button/press + button/ripple：按钮/卡片/入口按压缩放（.96/.97）+ 委托式水波纹（eco/reduce 关闭，发布按钮除外）。
- MotionLab trans/pullrefresh：首页顶部下拉刷新（提示条、>84px 松开触发、骨架屏 650ms 后重渲染+toast）。
- 触底加载分页：每页 20 件，IntersectionObserver 提前 320px 加载，底部状态文案（已加载/共 N 件、到底提示）；筛选变化重置分页，收藏/预约保持已加载数。
- MotionLab load/skeleton + load/shimmer：首屏与下拉刷新骨架屏流光（reduce 静止）。
- 空状态：图标+文案+「清空筛选」按钮。
- 详情锁滚动 position:fixed 方案（body.locked + top 偏移，关闭恢复滚动位置），防 iOS 背景滚动。

### 自检
- node --check app.js 通过；manifest.json JSON 合法。
- 本地 http 服务：/、style.css、app.js、favicon.svg、manifest.json 均 200。
- grep：无 CSS columns 属性、无 dvh、无 mix-blend-mode（grid-template-columns 为网格列定义，非多列布局）。
- 动效来源注释：app.js 3 处、style.css 4 处 MotionLab 效果 id。
- 未做：真机 375/320 截图、Lighthouse（无设备/浏览器环境），待主助手或下一轮验证。

### 下一轮（第3组）
MotionLab 导航/卡片/转场：fabnav 发布按钮、liquidnav/tabbar/dock、indicator、heart/like 粒子、swipecard、shared 转场、drawer/spring、fade、staggerslide、toast 横幅、msgDot 角标弹跳、四档命名统一极致/均衡/省电/简洁。
