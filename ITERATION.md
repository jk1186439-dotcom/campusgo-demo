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

## 第3组 MotionLab 导航/卡片/转场（2026-12-27 夜）
备份：index.prev.html / style.prev.css / app.prev.js（本轮开始时覆盖备份）
- nav/fabnav：中央发布去掉 conic 旋转，凸起+白边+按压形变 scale(.9,.84)。
- nav/tabbar + nav/dock：激活放大 1.1，桌面 hover 磁吸放大/上浮（--mag/--lift，hover:hover+pointer:fine，移动端关闭）。
- nav/indicator：频道指示条滑动拉伸动画。
- button/heart + button/like：收藏心形粒子（极致14/均衡9，省电/简洁关）、按钮 heart-pop，只更新按钮与计数（data-fav-count），不重绘列表。
- card/swipecard：随便逛逛飞出动画、pointercancel 弹簧回弹、抓取阴影。
- UI 滑动选择器：砍价滑杆填充轨道（--fill 同步）、大拇指按压放大，Firefox 兼容。
- trans/shared：卡片→详情克隆带缩略图共享转场（既有 FLIP 升级）。
- trans/drawer + trans/spring：弹层弹簧入场、把手下滑拖拽关闭/回弹。
- trans/fade：tab 页淡入；trans/staggerslide：列表卡交错滑入（省电缩短）。
- UI 通知横幅滑入：toast 顶部横幅动画；UI 角标弹跳Tab：msgDot 周期弹跳（省电/简洁关）。
- card/tilt 桌面 mouse 倾斜（既有），移动端不启用；button/magnetic 桌面 dock 磁吸。
- 启动动画仅首次（既有 seenSplash）；prefers-reduced-motion 时默认简洁（reduce，motionInit 一次性，用户改过不再覆盖）。
- 四档命名统一：极致(max)/均衡(std，默认)/省电(eco)/简洁(reduce)。
- 既有布局约束保持：学校顶栏、搜索无推荐、分类一行排序在下、无只看在售、发布直达。

### 自检
- node --check app.js 通过；本地 http /、style.css、app.js、manifest.json、favicon.svg 均 200。
- MotionLab 来源注释：app.js 13 处、style.css 17 处。
- 未做：真机截图/Lighthouse（无设备环境）。
- 未 git 提交（主助手推送同步）。

### 下一轮（第4组）
交互与数据修复：#p 直达详情、预订持久化、搜索修复、毕业清仓 tags、holdbtn 长按、弹层焦点管理、验证码登录演示、字段对齐、storage 封装完善。
