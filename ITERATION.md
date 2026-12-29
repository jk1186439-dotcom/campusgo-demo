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

## 深蓝夜空液态玻璃完整升级（2026-12-28 凌晨）
备份：index.prev.html / style.prev.css / app.prev.js（本轮开始时覆盖）
- 默认主题改深蓝夜空：seed theme dark、head 首帧默认 dark（用户已保存选择优先，无闪烁）；浅色/跟随系统三档保留。
- 背景：160° 渐变 #07142e→#0d2450(55%)→#123a7a；右上蓝 #2563eb 260px、左下紫 #7c3aed 230px 光晕 blur(45px) 透明度 .35~.5 固定不挡点击；浅色 #eef6ff→#dbeafe→#c7e0ff 淡彩光晕。
- 液态玻璃令牌：rgba(255,255,255,.10)/重要 .16、描边 .28、blur(20px) saturate(160%)、inset 高光、阴影 0 9px 22px rgba(2,12,40,.35)、卡片圆角 17、胶囊 999、输入框 12；不支持毛玻璃退化半透明深蓝底；浅色玻璃 .55~.75、描边 rgba(30,80,160,.18)、文字 #0b2447/#4a6b96、主色 #0284c7→#6366f1。
- 主色渐变 #38bdf8→#818cf8 135°：主按钮/导航滑块/选中 chip(放大1.05)/开关 seg/滑杆/统计数字，光晕阴影 0 6px 15px rgba(56,189,248,.4)；文字 #f2f8ff/#9fc0e8，标题 23/800、区块 17/700、正文 14、次要 12.5/1.6；线性图标统一（导航20/入口20）。
- 悬浮胶囊导航：左右 14px、安全区上方 12px、高 59px、全圆角、rgba(13,32,68,.55)+blur24 saturate170、选中渐变滑块 cubic-bezier(.34,1.4,.64,1) 弹性滑动、选中图标放大1.25上移1px白字、未选中 #9fc0e8 10.5px；中央发布渐变圆钮直达发布页（无三卡）。
- 组件：顶栏玻璃、搜索胶囊聚焦描边+光晕+清除钮、分类 chip 横滑、卡片玻璃双列间距10、抽屉拖拽把手、toast 玻璃胶囊、骨架流光 1.4s、空状态行动按钮。
- 动效三曲线：入场 cubic-bezier(.22,1,.36,1) 上浮18px .55s 列表错峰50ms；弹性 cubic-bezier(.34,1.56,.64,1) 按压按钮.94/卡片.98/图标.9；共享转场、收藏粒子、统计数字滚动 countup、下拉刷新、触底分页保留；四档极致/均衡/省电/简洁，减弱动态默认简洁。
- 适配：375 为准兼容 320（360 以下收紧）、安全区、热区 ≥44、桌面限宽 980 居中、移动端卡片去毛玻璃保帧率、CSS 变量统一令牌。
- 布局约束保持：学校顶栏校易集右边、搜索无推荐、分类一行排序在下、无只看在售、发布直达；全部功能保留。
### 自检
- node --check app.js 通过；本地 http /、style.css、app.js、manifest.json、favicon.svg 均 200。
- 未真机验证（375/320 截图、Lighthouse 无设备环境）；未 git 提交（主助手推送同步）。

## 丝滑加强版（2026-12-28 凌晨）
备份：index.prev.html / style.prev.css / app.prev.js（本轮开始时覆盖）
- 液态导航滑块：transform 滑动，先 scaleX 拉长（距离越大越长，上限1.55）、到达挤压 .94 再回弹，连点连续追赶不瞬移；选中图标弹跳。
- 页面方向滑动：按 home/want/msg/me 顺序判断方向，去右页从右滑入、回左页从左滑入。
- 抽屉手势：把手热区28px，拖拽跟手（rAF节流、只transform），遮罩透明度随进度同步；快速下甩（速度>.55px/ms）或拖过45%关闭，未过半弹簧弹回；关闭动画下滑+遮罩淡出。
- 详情边缘滑动返回：左边缘28px起手跟手、底层 main 视差，松手按速度>.5或位移>38%屏宽完成返回，否则弹回，滚动位置保留。
- 卡片触摸高光跟随+3D倾斜：全指针类型（触摸/鼠标），径向高光跟随手指、倾斜朝向手指（极致±7°/均衡±4.5°，省电/简洁关），松手回正，rAF节流、缓存尺寸。
- 按钮水波纹从触摸点扩散（含中央发布）；主按钮按压能量光晕扩散。
- 收藏实心形变 favMorph（缩放旋转填充感）+既有心形粒子+计数更新。
- 顶栏滚动连续收缩（--shrink 0~1 插值缩放品牌/头像+阴影）；光晕呼吸缩放10/12s+滚动视差≤30px。
- 主题切换0.4s颜色渐变（theme-anim 类，首帧不动画）；toast 排队依次滑入滑出、可上滑 dismiss。
- 触感 vibrate 10~14ms：切导航、收藏、抽屉甩关、边缘返回（简洁档关）。
- 低帧自动降级：前30s监测，连续3秒<45fps 自动降一档动效+lowfps 类（关光晕动画/高光、减模糊）并持久化记住。
- 性能：动画只 transform/opacity，滚动/拖拽/倾斜 rAF 节流+passive，will-change 仅触摸中卡片/滑块/抽屉/详情。
- 约束保持：学校顶栏校易集右边、搜索无推荐、分类一行排序在下、无只看在售、发布直达、深蓝夜空默认、全部功能保留。
### 自检
- node --check app.js 通过；本地 http /、style.css、app.js、manifest.json、favicon.svg 均 200。
- grep 确认无只看在售/publishMenu/hotwords 残留。
- 未真机验证（帧率、手势跟手、375/320 截图无设备环境）；未 git 提交（主助手推送同步）。

## 默认浅色主题（2026-12-28 凌晨）
备份：index.prev.html / style.prev.css / app.prev.js（本轮开始时覆盖）
- 新用户默认浅色：seed `settings.theme='light'`，head 首帧脚本无保存数据时直接渲染 light，无先深后浅闪烁。
- 旧 dark 一次性迁移：新增 `themeLightDefaultMigrated` 标记；未迁移的旧 `dark` 在 head 首帧阶段改为 `light` 并持久化，app.js 同步兜底迁移。
- 已保存选择尊重：迁移完成后手动选择的深色、浅色、跟随系统均保留；旧 light/auto 不被改写，仅补迁移标记。
- 深蓝夜空、液态玻璃、丝滑动效与既有布局保持不变。
### 自检
- 首帧脚本模拟 9 例通过：新用户 light、旧 dark→light、旧 light/auto 尊重、迁移后 dark/light/auto 尊重、非法值→light。
- `node --check app.js` 通过；本地 http `/`、index.html、style.css、app.js、manifest.json、favicon.svg 均 200。
- 未 git 提交（主助手推送同步）。

## 第4组 交互与数据修复（2026-12-28 凌晨）
备份：index.prev.html / style.prev.css / app.prev.js（本轮开始时覆盖）
- MotionLab 来源：button/holdbtn（长按确认，来源 https://jk1186439-dotcom.github.io/motionlab/ ，本轮抓取该站文本不完整，效果 id 沿用第3组记录的计划命名）。
- #p 直达：分享链接 #p{id} 打开即定位详情，hashchange 同步，打开详情 replaceState 写 hash、关闭清除，不存在商品有提示。
- 预订持久化：reservedIds + 订单 product_id 双重恢复 reserved 状态，刷新不丢、不可重复预约；砍价接受走同一 reserveProduct；详情预约按钮显示 已预订/我发布的/长按预约面交；发布商品 myProducts 持久化。
- 搜索修复：去掉吞掉「教材」的 replace，多关键词 AND 匹配标题/分类/地点/卖家/成色/学校/校区；免费入口与清空筛选同步清除按钮显隐。
- holdbtn：预约面交长按 650ms 进度填充确认防误触，短按提示，键盘 Enter/Space 直接确认。
- 验证码登录演示：取消自动一键登录，手机号格式校验 + 本页生成 6 位演示验证码明示（不发真实短信）+ 60s 重发倒计时 + 校验后登录 alice；未登录操作先弹登录。
- 四档命名极致/均衡/省电/简洁默认均衡（第3组已统一，本轮复核 index.html 无误）。
- 字段对齐小程序 utils/store.js：订单 {product_id,buyer_id,status:pending|confirmed,state,created_at}，旧订单自动迁移；用户 {id,username,auth_status}；弹层焦点管理（桌面自动聚焦、关闭恢复焦点）；消息列表商品缺失防护。
- 约束保持：默认浅色、学校顶栏校易集右边、搜索无推荐、分类一行排序在下、无只看在售开关、中央发布直达、全部功能保留。
### 自检
- node --check app.js 通过；本地 http /、index.html、style.css、app.js、manifest.json、favicon.svg 均 200。
- 搜索多词、#p 解析、手机号正则 node 镜像测试通过；grep 无只看在售/publishMenu/hotwords/dvh/mix-blend 残留；CSS 无 >320px 固定宽度（仅 720px 媒体查询）。
- 未真机验证（375/320 截图、长按手感无设备环境）。
### 下一轮（第5组）
小程序迁移预留：CSS 变量对齐 TDesign、去 columns/dvh/mix-blend 复核、img 占位复核、storage 封装复核；完成后五组验收汇总并删 cron。

## 通用液态玻璃丝滑规范全面查漏补齐（2026-12-28）
备份：index.prev.html / style.prev.css / app.prev.js（本轮开始时覆盖）
- 已有复核：默认浅色三档首帧无闪、光晕呼吸视差、玻璃参数、主色字号、顶栏收缩、卡片倾斜高光、悬浮胶囊液态滑块、抽屉手势甩关、入场错峰、共享转场、边缘返回、下拉触底、轻震、低帧降级、骨架/空状态、收藏持久化。
- 本轮补齐：分类 chip 液态滑块（拉长回弹+选中自动滚到中央）；搜索展开态动画+取消按钮（保持无推荐/热门词约束）；图片 blur12→0 显影+懒加载；消息列表左滑删除（跟手吸附过阈值轻震）；按钮成功对勾形变（发布/求购/报价）；表单校验红框抖动；砍价滑杆数值气泡跟随+拖动放大+步进器数字滚动；错误状态页+重试（render 异常兜底）；个人中心补轻震开关/动画速度/清理缓存（保留收藏设置）/版本与开源许可证；主题 seg 浅色排第一；数字等宽 tabular-nums。
- 新增 TASKS.md 进度文件。
### 自检
- node --check app.js 通过；本地 http 验证见本轮报告。
- 未真机验证（帧率/手势/375·320 截图无设备环境）；未 git 提交（主助手推送同步）。

## 第5组 小程序迁移预留（2026-12-28）
备份：index.prev.html / style.prev.css / app.prev.js（本轮开始时覆盖）
- TDesign Token 别名：style.css 末尾新增 --td-brand-color/hover/active/light/disabled、--td-text-color-primary/secondary/placeholder/anti、--td-bg-color-page/container/secondarycontainer、--td-border-level-1/2-color、--td-component-border、--td-success/warning/error-color、--td-radius-small/default/large/round、--td-spacer(-s)、--td-shadow-1/2、--td-font-size-s/base/l/xl，全部引用本站原变量，深浅主题自动跟随，迁移 WXSS 直接对应。
- 去不兼容特性复核：无 CSS 多列 columns、无 dvh、无 mix-blend-mode（grep 仅命中迁移说明注释本身）；3 处 display:inline-block（启动字母/徽章/对勾）改 inline-flex，行内元素全 flex 化；瀑布流 JS 双列分配，注释标注可换 Skyline grid-view masonry。
- img 占位：求购卡、消息列表缩略图由内联 svg 改 thumbImg <img>（与商品卡/详情一致，懒加载+显影），入口图标保留 svg（迁移换 icon 组件）；占位图可替换真实 URL/image 组件。
- canvas/仅网页标注：本站无 canvas 背景；app.js 注释标注仅网页效果（rAF 低帧检测、收藏粒子/飞心、共享元素克隆转场、backdrop-filter）及小程序降级方案；index.html 标注启动动画/极光/毛玻璃降级。
- 页面结构注释：index.html 首页/求购/消息/我的/详情、app.js 首页/详情/求购·消息·我的/发布，齐全，标注迁移拆独立页面。
### 自检
- node --check app.js 通过；本地 http /、index.html、style.css、app.js、manifest.json、favicon.svg 均 200。
- grep 确认无 inline-block/dvh/mix-blend/columns 属性残留（仅注释提及）；--td-* 别名已写入。
- 未真机验证；未 git 提交（主助手推送同步）。五组清单至此全部落地，待主助手验收汇总。

## 最终验收（2026-12-28 01:26 提前完成）
- 五组清单全部落地（1默认浅色+blobs+manifest/favicon；2手机适配+press/ripple/下拉/触底/骨架/空状态；3 MotionLab 导航卡片转场；4交互数据修复；5小程序迁移预留），另含深蓝夜空液态玻璃、丝滑加强、通用规范查漏补齐、默认浅色迁移。
- 验收：node --check app.js 通过，manifest.json 合法，--td-* 别名在位，grep 无 dvh/mix-blend/只看在售/publishMenu/hotwords 残留；演示站与小程序源码两仓库均与 origin/main 同步无未提交改动；GitHub Pages https://jk1186439-dotcom.github.io/campusgo-demo/ 返回 200。
- 未解决：真机 375/320 截图、手势帧率未验证（无设备环境），待用户手机复核。
- 本迭代 cron 按约定删除。

## 持续打磨 01:56 无障碍+320+频道bug（2026-12-28）
备份：index.prev.html / style.prev.css / app.prev.js（本轮开始时覆盖）
- 修真bug：频道按钮首屏无 active，指示条不显示、已保存频道不高亮；创建时按 db.channel 恢复。最新频道此前无效，现强制按发布时间排序。
- 无障碍：搜索/排序 aria-label、件数 aria-live、toast role=status、详情/弹层 role=dialog aria-modal、分类 aria-selected、频道/收藏/主题/动效/速度 aria-pressed 同步、底栏 aria-current、收藏标签带商品名、:focus-visible 焦点环。
- 320 窄屏（≤340）：详情底栏收紧防溢出、底栏按钮 46px、学校 pill 30vw、seg 字号收紧、主区内距 10px。
- 约束保持：默认浅色、学校顶栏、搜索无推荐、分类一行排序在下、无只看在售、发布直达。
### 自检
- node --check app.js 通过；本地 http /、index.html、style.css、app.js、manifest.json、favicon.svg 均 200；grep 无只看在售/publishMenu/hotwords 残留。
- 未真机验证（读屏/320截图无设备环境）。

## 持续打磨 02:26 卡片键盘/长按/卖家筛选（2026-12-28）
备份：index.prev.html / style.prev.css / app.prev.js（本轮开始时覆盖）
- 修真bug：「查看卖家其他在售商品」此前清空列表后 render() 显示全部商品，与提示不符；现按卖家名搜索筛选（分类重置全部、频道推荐、清除钮显隐同步、回顶），件数只数在售。
- 无障碍：商品卡 role=button + aria-label「查看 标题」，Enter/空格可打开详情（收藏按钮聚焦时不触发）。
- 修长按误触：长按快捷菜单定时器在 pointerleave/pointercancel 时清除，滚动滑走不再弹提示。
- 约束保持：默认浅色、学校顶栏、搜索无推荐、分类一行排序在下、无只看在售、发布直达。
### 自检
- node --check app.js 通过；本地 http /、index.html、style.css、app.js、manifest.json、favicon.svg 均 200；grep 无只看在售/publishMenu/hotwords 残留。
- 未真机验证（键盘/读屏无设备环境）。

## 本轮修复 2026-12-28 02:41（用户清单，只加不减，例外：删卡片长按菜单/卡片演示角标）
- 频道 tab min 56×44 横滑完整；顶栏 schoolBtn ≤360px 只显示「南湖学院 ▾」高44，loginBtn 44×44。
- body 15px、卡片标题 15px、价格 20px。
- 移动端 (pointer:coarse)/≤720px 移除 .card/.glass/.entry/.row-card backdrop-filter，仅保留 #topbar/#dock；桌面不变。
- 搜索建议下拉恢复：最多5条、标题高亮+价格、点击直达详情、外部/失焦关闭，MotionLab trans/fade。
- 预约面交：保留 button/holdbtn 长按650ms，新增轻点→二次确认弹层（面交地点+确认预约）；文案「预约面交」+小字「长按或轻点」。
- 删除卡片长按快捷菜单；卡片 -webkit-touch-callout:none + user-select:none。
- 毕业清仓按 tags 含 'clearance' 筛选（整学期教材打包/毕业清仓打包补 tags），移除 seller==='阿哲' 判断。
- 游客 stats 在售=0；未登录沟通/收藏/预约统一弹验证码登录（openChat/toggleFav/reserve 均 needLogin）。
- 卡片/详情「演示」角标移除，改首页顶部可关闭提示条「演示数据 · 线下面交 · 不接入支付」（关闭状态持久化）。
- PWA：icon-192.png/icon-512.png + apple-touch-icon icon-180.png（PIL 生成渐变「校」），manifest start_url 相对路径 "."。
- 迁移整理：价格 small→span.orig、kv small→span.kv-label、dock span/brand small/empty small 均 inline-block/block/flex；字段固定 id/title/price/orig/cond/cat/place/cover/tags/status/seller/campus/fav/views/createdAt；app.js 顶部注释网页专用/可迁移清单；新增样式仅变量/flex/grid/transition/animation，无 columns/dvh/mix-blend/canvas。
- 自检：node --check 通过；本地 http 9 路径全 200（含三图标）；grep 无 demo-tag/快捷菜单/seller阿哲清仓残留；seed 56 件 clearance 2 件。未真机验证（iOS Safari/Android Chrome 长按/下拉/随便逛逛/振动/安全区、375/320/1280 截图、Lighthouse 无设备环境）。
- 备份 *.prev.*（含 manifest.prev.json）。未提交，等主助手推送同步。

## 任务单规范审计 2026-12-28（只加不减）
- TASKS.md 重写为需求表：每项入口/操作/成功/失败/验收/状态（已验证静态/已实现待验证/受阻待真机）。
- 新增 tests/selfcheck.js：核心流程成功用例13 + 失败/边界5，18/18 PASS（初跑2 FAIL为断言写错：grid-template-columns误报、dataset.theme未匹配，已修正脚本非产品bug）。
- 补缺口：离屏暂停（visibilitychange→body.offscreen 停光晕动画）、演示提示条关闭钮热区36→44、prefers-reduced-motion 下关光晕/平滑滚动。
- 已有确认：主题变量集中 :root+light、热区44、:focus-visible、降低动态默认简洁、低帧<45fps降级。
- 自检：node --check 通过；本地 http 9 路径全 200。未真机验证（帧率/手势/截图/Lighthouse）。
- 备份 *.prev.*。未提交，等主助手推送同步。

## 持续打磨 02:56 搜索建议键盘导航+表单标签+分享meta（2026-12-28）
备份：index.prev.html / style.prev.css / app.prev.js / manifest.prev.json（本轮开始时覆盖）
- 搜索建议键盘导航（增量）：↑/↓ 循环高亮（.kb-active 描边）、Enter 直达高亮商品、Esc 只关建议不误关弹层；combobox 语义 aria-expanded/controls/activedescendant、option id+aria-selected 同步；触摸点击行为不变。
- 表单无障碍：登录手机号/验证码（autocomplete tel/one-time-code）、砍价滑杆/报价、聊天、求购标题/预算、发布标题/价格补 aria-label。
- 分享/PWA meta：og:type/title/description/image(icon-512)、apple-mobile-web-app-capable/title、mobile-web-app-capable。
- 约束保持：默认浅色、学校顶栏、搜索建议≤5无推荐词、分类一行排序在下、无只看在售、发布直达；只加不减。
### 自检
- node --check 通过；selfcheck 21/21（新增3项）；本地 http 9 路径全 200；grep 无只看在售/publishMenu/hotwords 残留。
- 未真机验证（键盘/读屏无设备环境）。

## V2.1 本地预览（2026-12-28，未上线）

在 campusgo-v2.1/ 目录完成商业级移动端升级：发布四项菜单、搜索别名/历史/热门、
交易状态机、双身份、求购匹配、清仓打包、消息中心、个人中心全菜单。
本目录为 V2.0 迭代历史副本，V2.1 详情见 ../campusgo-v2.1/TASKS.md 与 TEST-REPORT.md。
未推送 GitHub、未覆盖线上演示站。

## V2.2 同步小程序下午开发（2026-12-28 17:04 后，用户确认推送上线）

standing 规则：校易集开发（微信小程序）的内容一直同步到本演示站
https://jk1186439-dotcom.github.io/campusgo-demo/ 。本次同步小程序 13:38 后改动，
演示站原有功能与 localStorage 键 `campusgo_demo_v2` 全部保留，演示数据标注保留，不接入支付。

### 差异与改动
- 首页：去掉分类入口行（原 5 入口）；频道 8 项收为一行四频道
  推荐/最新/同校区/今日降价 +「筛选」按钮；分类与排序移入筛选弹窗
  （筛选与排序：分类/排序/价格/校区/成色/教材专区），已选条件以可清除 chip 显示；
  毕业清仓/免费赠送保留为内部频道（发布菜单/搜索/清仓发布后进入，chip 可清除），
  旧保存频道自动迁移回「推荐」，收藏等旧数据保留。
- 搜索：去掉热门搜索，只留搜索历史（同步小程序）；别名/建议/组合筛选保留。
- 蓝色主色调：主蓝 #1677FF、深蓝 #0958D9、浅蓝 #E6F4FF、页底 #F5F8FF；
  卡片纯白轻阴影、按钮统一纯蓝且按压差异化、玻璃拟态减弱（仅顶栏/底栏/弹层模糊）、
  商品占位渐变改蓝色系去彩虹；价格橙、警告红、成功语义绿保留。深色主题保留。
- 求购广场：副标题「想要什么发出来，卖家带商品回复你 · 匹配自动站内提醒」；
  「＋ 发布求购/收起」切换内嵌表单（想要什么/匹配关键词/分类/预算范围/期望成色/有效天数），
  提交走原智能匹配+站内提醒；发布菜单进求购的弹层表单同步加匹配关键词。
- 发布菜单：底部弹层四项改小程序字图标（闲/求/清/赠浅蓝圆角）与原文案
  （批量打包价 + 倒计时 / 0 元发布，申请领取）；弹层层级高于底栏，盖住底栏。
- 底部导航：贴底常显（不再悬浮隐藏），五项 首页/求购/发布/消息/我的 同风格，
  发布为标签图标+文字，无凸起大加号；选中浅蓝胶囊+蓝字。
- 审计修复同步：频道指示条对齐、聊天快捷栏换行且消息区限高不遮挡、
  弹层底部安全区不遮提交按钮、清仓/表单小屏（320-360）收紧不溢出、
  详情/消息/个人中心层级收紧、演示提示条降高。
- dev-feedback：小程序内为仅开发环境组件（正式版不渲染），演示站不加悬浮反馈钮；
  已有「我的→意见反馈」保留并改为真实存入本地 db.feedbacks。
- 版本 V2.1→V2.2，style.css/app.js 加 ?v=2.2 防缓存。

### 自检（实际运行）
- node --check app.js 通过。
- tests/selfcheck.js：55 passed, 0 failed（断言已更新为 V2.2 契约）。
- tests/logic-test.js：25 passed, 0 failed。
- 额外 DOM 桩交互测试 10 项全过：旧频道迁移、旧收藏保留、四频道、
  筛选弹窗含分类/排序、发布弹层字图标、频道切换、内部清仓频道、
  求购关键词匹配、搜索面板只留历史。
- 本地 http 服务：/、index.html、style.css?v=2.2、app.js?v=2.2、manifest.json、favicon.svg 均 200。
- 未做：无无头浏览器环境，未截图核对 320/375/430 视觉与真机手感，待手机复核。
- 恢复方法：git revert 本次 commit，或 git reset --hard de453cc 后强推（会丢 V2.2）。

## V2.3 同步小程序 17:07 最新版（2026-12-28 晚，用户批准同步推送）

以用户电脑上 2026-12-28 17:07 最新小程序为准（17:07 后无再变动），
演示站原有功能与 localStorage 键 `campusgo_demo_v2` 全部保留（收藏/分类/频道旧数据兼容，
旧内部频道迁移回「推荐」），演示数据标注保留，不接入支付。未改小程序、未动其他项目。

### 差异与改动
- 发布四项弹层取消（最重要）：删除 openPublishMenu 与 pub-menu 样式，点中央「发布」
  与其他 tab 一致直接打开发布闲置表单 openPublishForm('idle')，未登录仍由 needLogin 拦截，
  切换带轻触觉。毕业清仓/免费赠送/发布求购入口不丢：发布表单顶部加模式行
  （闲置/免费赠送/毕业清仓/求购，切换保留已填标题等），另有求购页内嵌表单、
  「我的→毕业清仓」、清仓/免费内部频道与搜索进入保留。
- 首页结构：顶部吸顶区 home-top（搜索+分类条+频道行，滚动加阴影，品牌行 topbar 吸顶在上）；
  分类横滑条 cat-strip 恢复（全部/数码产品/教材书籍/生活用品/运动器材/游戏设备/服装/其他，
  白底胶囊、选中 #1677FF 蓝底白字）；其下 subChips 横滑 + 右侧「筛选」白胶囊，
  选中蓝字粗体+底部滑动指示条（弹簧 .42s cubic-bezier(.34,1.4,.64,1)）。
  subChips 按分类配对（全部=推荐/最新/同校区/今日降价；其余=综合+关键词+同校区/今日降价，
  关键词见 app.js SUBCHIPS）；综合=该分类最新，关键词 chip 走 matchQuery 别名过滤且与搜索框互斥清理，
  同校区/今日降价走频道并持久化 db.channel，db.cat 持久化保留。
- 商品列表：双列瀑布流改三列紧凑网格 goods-grid（repeat(3,minmax(0,1fr))、gap 6px、
  卡片圆角 10px、图高 84px、标题 11px 两行、价格 14px、成色小标签、隐藏卖家/meta/原价、
  收藏钮 32px）；桌面 >=720 四列、>=1100 五列放大；骨架屏同步三列 9 张。
  卡片点击/收藏/详情逻辑不变。
- 动效 V1.4+V1.5（CSS 末尾 V2.3 层覆盖）：页面进场上移淡入 340ms、图片渐显、空状态淡入、
  弹层遮罩淡入 260ms+抽屉回弹 cubic-bezier(.25,1.35,.4,1)、输入焦点蓝边+柔光、
  按压 105ms 收缩/松开 430ms 弹簧 cubic-bezier(.34,1.42,.64,1)（按钮/卡片/频道/分类chip/底栏）、
  底栏选中胶囊弹簧 480ms+图标 pop 旋转过冲、快速下滑隐藏底栏/上滑或回顶或停 900ms 恢复
  （贴底样式保留）、减动效（prefers-reduced-motion + 站内简洁档）全部瞬时。
- dev-feedback 已从小程序各页移除，演示站本无悬浮钮，无动作；「我的→意见反馈」保留。
- 求购/消息/我的/发布页已对齐部分保留；版本号 V2.3（title/品牌小字/页脚/meta/manifest/
  style.css?v=2.3/app.js?v=2.3）。

### 自检（实际运行）
- node --check app.js 通过。
- tests/selfcheck.js：60 passed, 0 failed（断言更新为 V2.3 契约：无四项发布菜单、发布直达表单、
  模式行四入口、分类条存在、subChips 配对、三列网格、底栏可隐藏、动效参数）。
- tests/logic-test.js：36 passed, 0 failed（新增 subChips 配对、切分类综合、关键词 chip 与搜索互斥、
  同校区/今日降价频道、内部清仓频道、点分类退出内部频道、三列渲染、无 openPublishMenu、模式行）。
- 旧数据兼容实测：预置旧 db（cat=数码产品、channel=毕业清仓、收藏[3]）加载后分类与收藏保留、
  频道迁移回推荐、子频道为综合。
- 本地 http 服务：/、style.css?v=2.3、app.js?v=2.3、manifest.json 均 200 且含 V2.3/cat-strip/subChips/goods-grid，
  app.js 无 openPublishMenu/pub-menu。
- 未做：无无头浏览器环境，未截图核对 320/375/430 视觉与真机手感，待手机复核。
- 恢复方法：git revert 本次 commit。

## V2.4 同步用户 17:19 上传包（2026-12-28 晚）
来源：用户亲手上传 campusgo-v1.4.0-____-20261228.zip（253文件，代码最新 17:07 index.wxss，17:15 动效精修第二轮报告），以该包为准与 V2.3 逐项比对。包内脚本未运行，小程序源码未改。演示站功能、localStorage 键 campusgo_demo_v2、旧数据兼容、演示标注保留，不接入支付。

### 差异与改动（V2.3 与上传包不一致处）
- 首页头部/搜索：占位改「搜索商品」，加蓝色「搜索」按钮；有关键词时显示「订阅」按钮（存 db.subscriptions，上架站内提醒演示）；顶栏加通知铃铛+真实未读角标，点进消息页。
- 空状态：对齐小程序文案，今日降价显示「今日暂无降价商品/卖家今天调价后会出现在这里，可先收藏设目标价」，其他「没有找到商品/换个关键词、校区或频道试试，也可以订阅关键词等上架」；按钮「清除筛选」「没找到？带条件发求购」。
- 筛选抽屉：标题「筛选与排序 约N件匹配」；排序对齐小程序四项（最新发布/价格从低到高/价格从高到低/热度优先，热度按收藏数）；加价格上限 chips（不限/10/30/50/100元以内）与交易地点区域 chips（全部区域/图书馆/食堂/教学楼/体育馆/宿舍/其他，FILTERS.area 按地点过滤）；教材专区标题补全字段说明；底部按钮改为 重置/取消/查看N件。
- 子频道指示条：固定 22px（小程序 44rpx）居中于选中 chip，弹簧 .42s 不变。
- 求购：表单提示改「发布需登录并通过学生认证；学校/校区默认用你的资料。（演示数据存本机）」；空列表「暂无求购，来发第一条吧」；回复按钮「我有，带商品回复」。
- 已一致未乱改：分类横滑+子分类配对、三列网格、发布直达+模式行、蓝色主色、底栏贴底可隐藏+胶囊弹簧+图标pop、按压105ms/松开430ms、求购内嵌表单、详情/消息/我的结构。
- 版本 V2.4（title/品牌/页脚/manifest/style.css?v=2.4/app.js?v=2.4）。

### 自检（实际运行）
- node --check app.js 通过；tests/selfcheck.js 65/65；tests/logic-test.js 36/36（DOM桩加载含新头部接线无报错）。
- 本地 http：/、index.html、style.css?v=2.4、app.js?v=2.4、manifest.json、favicon.svg 均 200，首页含 V2.4/搜索商品/subscribeKw/bellBtn。
- 未做：无无头浏览器，未截图核对 320/375/430 视觉与真机手感，待手机复核。
- 恢复方法：git revert 本次 commit。

## V2.6（2026-12-29）发布页返回键
- 同步小程序：发布商品页左上角加「‹ 返回」按钮（小程序 publish.wxml navigator switchTab 回首页 + publish.wxss .pub-back，热区88rpx，蓝色主色，含深色适配；.js 写入被拒，未用 goBack handler，编辑模式返回也回首页，待编辑器补 JS 后可改 navigateBack 优先）。
- 演示站：发布闲置/免费赠送、发布求购、毕业清仓弹层顶部加同款 .pub-back 返回键，点击关弹层回上一视图；版本号 V2.6，css/js ?v=2.6 防缓存，localStorage 键不变。
- 测试：node --check 通过，selfcheck 66/66，logic-test 36/36，本地 http 200。

## V2.7（2026-12-29）同步小程序阶段③发布页四区优化
来源：~/workspace/campusgo-stage3/阶段3-发布页四区优化记录.md（小程序 publish 四区区头/价格橙红大字/底部降级玻璃栏/聚焦已填/标签选中/全局设计令牌）。演示站发布弹层（闲置/免费赠送）同步，全部功能与 localStorage 键 campusgo_demo_v2、旧草稿/旧数据兼容、演示标注保留，不接入支付。
- 四区层级：01 商品图片 / 02 基本信息（标题/分类/成色/类目参数）/ 03 出售价格 / 04 描述与面交；区头=序号徽章+标题+状态胶囊，状态随字段实时刷新（封面已就绪·n/9、已填写/待填写、已定价/待定价/免费赠送、描述已填写/选填）。
- 价格突出：浅橙容器+售价 ¥ 橙红 #FF5A36 32px 大字（同步小程序 64rpx），原价弱化；可议价/可换物胶囊可切换，存草稿与商品 bargain/swap 字段+tags（旧草稿无字段默认可议价）；原价>售价时显示「约为原价的 X 折」。
- 描述快捷标签（九成新/配件齐全/可小刀/急出/支持自提/无拆无修）点击增删、含则选中蓝底；面交点 chips 与下拉双向同步选中态；输入已填浅蓝边（is-filled）、聚焦蓝边柔光；类目参数/成色/面交变更也自动存草稿。
- 底部降级玻璃栏：sticky 贴弹层底，半透明 .94+顶高光+柔阴影，backdrop-filter:none 不依赖模糊，安全区 env(safe-area-inset-bottom) 预留，预览/发布双钮，提交中 is-submitting 态；全局 --cg-* 设计令牌（价格色/圆角/阴影/160·280ms 时长）追加覆盖层，深色配套，减动效关闭本层过渡。无绿色主导色。
- 版本 V2.7（title/品牌/页脚/许可证/README/manifest/style.css?v=2.7/app.js?v=2.7 防缓存）。
### 自检（实际运行）
- node --check app.js 通过；tests/selfcheck.js 71/71；tests/logic-test.js 38/38（含四区/底部栏渲染、免费赠送四区断言）。
- CSS 括号 950/950；发布表单全部旧 id 无丢失；localStorage 键不变；manifest JSON 合法。
- 本地 http：/、index.html、style.css?v=2.7、app.js?v=2.7、manifest.json、favicon.svg 均 200，首页含 V2.7。
- 未做：无真机/无头浏览器截图，320/375/430 视觉、键盘遮挡、安全区实机未验证，待手机复核。
- 恢复方法：git revert 本次 commit。

## V2.8（2026-12-29）翻页动效 8 种可切换
演示站新增（不碰小程序文件）：设置「外观与动效」新增「翻页动效」，8 种全列（名称+一句说明，蓝边选中+✓，热区≥58px，深色适配），点选即保存 db.settings.pageFx（localStorage 键 campusgo_demo_v2 不变，旧存档无字段默认 slide，非法值回退 slide）+ toast + 即时小预览（4 张迷你卡按所选动效播放一次）；另有「去首页试 ›」跳首页并播放。
- 8 种 key 与实现（CSS 类 .fx-anim-* + keyframes，transform/opacity，220–350ms，时长随动画速度设置缩放，重复触发摘类重排可打断）：slide 跟手滑动（整幅横移）/ cube 3D立方体旋转（perspective+rotateY）/ stack 卡片堆叠层叠（逐卡 scale+translate+rotate 错峰）/ elastic 弹性回弹（cubic-bezier(.34,1.56,.64,1) 过冲）/ fade 淡入位移（小位移+opacity）/ parallax 视差滚动（容器/图片/文字三速错位）/ zoom 缩放景深（scale+opacity）/ fan 扇形展开（rotate+transform-origin:50% 125%，奇偶反向）。
- 首页真实应用：分类切换（setCat）、子频道切换（onSubChip）、频道切换（setChannel）后商品网格按所选动效播放；方向感知（索引比较，切右侧从右入 fx-from-r、切左侧从左入 fx-from-l，--fx-sign 驱动位移/旋转方向）。新增商品区左右滑切子频道（水平位移≥56px 且 >1.6×纵向、700ms 内才触发，不干扰纵向滚动/下拉刷新，到头不循环，滑后 350ms 防误开详情）。
- 降级：动效等级「简洁」(reduce) 或 prefers-reduced-motion 时统一降级 fade；CSS 媒体查询再压时长。翻页期间抑制卡片入场错峰避免叠动画。
- 版本 V2.8（title/品牌/页脚/许可证/README/manifest/style.css?v=2.8/app.js?v=2.8 防缓存）。
### 自检（实际运行）
- node --check app.js 通过；tests/selfcheck.js 97/97；tests/logic-test.js 70/70（新增 32 项：8 种逐种切换持久化+网格 fx 类+预览触发+选中态、旧数据无 pageFx 默认 slide、非法回退、分类/频道方向感知、减少动态降级、左右滑切频道/纵向不触发/到头不循环；logic 桩 classList 改真实 Set 并记录事件处理器）。
- 本地 http 检查见 commit 前记录；未做：真机手感/320·375·430 视觉未验证，待手机复核。
- 恢复方法：git revert 本次 commit。

## V2.9（2026-12-29）底栏常驻 + 动效整体放慢
用户要求同步演示站（不碰小程序 PC 项目）：浏览商品时底部导航不要消失，动效整体放慢。
- 底栏常驻：移除两套滚动隐藏逻辑——app.js onScroll 的 hide 类触发+900ms 恢复定时器（dy>14&&y>320），
  以及文件尾第二套 dock-hidden 累计下滑监听（acc>60 隐藏/acc<-40 恢复）；style.css 多处历史
  #dock.hide 位移/透明规则（translate(-50%,120%)/140%/130%/110%+pointer-events:none）与
  #dock.dock-hidden 规则全部移除/中和，末尾终局覆盖 #dock 与 .hide/.dock-hidden 均
  transform:none;opacity:1;pointer-events:auto，底栏 transition:none 不再位移动画。
  快速下滑、分类/频道切换、左右滑时底栏（含发布钮，样式不变）始终可见。
- 内容不遮挡：main padding-bottom 72px+env(safe-area-inset-bottom)，底栏高 56px+安全区，预留充足。
- 保留合理例外：详情页 body.detail-open 隐藏底栏改显详情底栏；弹层 scrim/sheet（z 80/90）覆盖底栏（z 50）。
- 动效放慢（统一时长令牌层，style.css 末尾，不逐处乱改）：--dur-press 220ms / --dur-fast 240ms /
  --dur 280ms（普通交互），--dur-page 400ms / --dur-dock 450ms / --dur-sheet 450ms / --dur-snap 360ms
  （页面/翻页/底栏滑块/弹层/松手吸附），--cg-dur 240ms / --cg-dur-slow 360ms；均 calc(.../var(--speed,1))
  随动画速度设置缩放（慢 0.8/标准 1/快 1.3，上述为标准档实际值）。
  按钮/卡片（覆盖丝滑优化 160ms）/分类/子频道/底栏按钮/滑块/指示条/页面切换/弹层统一走令牌；
  翻页 8 种 340-450ms（slide400/cube430/stack430/elastic450/fade340/parallax400/zoom400/fan450，
  覆盖丝滑优化 240ms，卡片仍只前 6 张动画保帧率）；只放慢时长不降帧率，transform/opacity 为主。
  首页左右滑跟手阶段仍 transition:none 跟手，松手吸附 220→360ms、回位队列 240→380ms；
  底栏滑块挤压定时与 450ms 过渡对齐（340+140ms）。减动效/简洁档瞬时守卫在令牌层后重申。
- 版本 V2.9（title/品牌/页脚/许可证/README/manifest/style.css?v=2.9/app.js?v=2.9 防缓存），
  localStorage 键 campusgo_demo_v2 不变，全部功能保留。
### 自检（实际运行）
- node --check app.js 通过；tests/selfcheck.js 118/118（新增 V2.9 底栏常驻 6 项+时长令牌/翻页 8 种
  时长实际值 15 项）；tests/logic-test.js 74/74（新增真实触发全部 scroll 监听模拟快速下滑/深处继续
  下滑/分类频道切换后底栏无 hide/dock-hidden 类 4 项；连滑队列等待同步吸附时长）。
- 未做：真机手感/320·375·430 视觉未验证，待手机复核。
- 恢复方法：git revert 本次 commit。
