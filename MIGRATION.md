# 校易集 CampusGo 微信原生小程序迁移方案（V2.1 → 原生）

原则：最终交付微信**原生**小程序（WXML/WXSS/JS + 微信原生 API），
**禁止把普通 HTML 套进 web-view 冒充原生**。本网页版已按分层写好，
迁移时逐层替换平台实现，业务逻辑尽量原样搬。

## 现有分层 → 小程序对应

| 网页版层 | 位置 | 小程序对应 |
|---|---|---|
| 数据层 | `products`、`db.orders/wants/chats` 字段固定（id,title,price,orig,cond,cat,place,cover,tags,status,seller,campus,fav,views,createdAt） | 云开发数据库集合 / 自建 Node+MySQL 表，字段不变 |
| 存储层 | `storage.get/set/remove` | `wx.getStorageSync/setStorageSync` |
| 接口层 | `api.*` 本地演示实现 | `wx.request` / 云函数，函数签名不变 |
| 业务层 | `createOrder/transitionOrder` 状态机、`matchWant` 求购匹配、`matchQuery` 别名搜索、`overlapSlots` 面交重合、`creditOf` 信用 | 原样搬到 `utils/` 纯 JS，服务端再做一遍校验（锁定/防重复必须服务端事务） |
| 渲染层 | `render*/open*` + CSS 变量 | 拆页面：home/detail/publish/want/msg/me + 组件 card/sheet/dock；CSS 变量→WXSS 变量，flex/grid 布局可直接转 |
| 平台层 | 登录/上传/分享/通知 | `wx.login`+服务端换 openid / `wx.chooseMedia`+`wx.uploadFile`（云存储 fileID）/ `onShareAppMessage` / 订阅消息 |

## 页面与分包

- 主包：首页、详情、发布、求购、消息、我的 + 自定义 TabBar
  （液态玻璃胶囊底栏，中央发布按钮弹四项菜单）。
- 分包：毕业清仓、教材专区、信用评价、设置/许可证等低频页按需加载，
  控制主包体积（微信主包 2MB 上限）。
- 弹层（筛选/议价/预约确认/举报）用自定义组件 + 手势拖拽，
  对应网页版 sheet 的跟手/甩关/回弹逻辑。

## 渲染引擎

- 优先 Skyline（瀑布流 grid-view masonry、共享元素转场、worklet 手势动画），
  按兼容性检测启用；不兼容机型回退 WebView 渲染：
  毛玻璃降级半透明底、共享转场降级淡入、粒子/飞心关闭。
- 网页专用效果已在代码注释标注降级方式（backdrop-filter、rAF 低帧检测、
  收藏粒子、卡片 3D 倾斜、navigator.vibrate→`wx.vibrateShort`）。

## 参考开源项目（迁移前复核许可证与版本）

- Tencent/tdesign-miniprogram — 组件与设计令牌参考（本项目 CSS 已留
  `--td-*` 变量别名层）；许可证以仓库 LICENSE 为准，迁移时复核。
- wechat-miniprogram/miniprogram-demo — 官方 API/组件用法示例；复核 LICENSE。
- wechat-miniprogram/awesome-skyline — Skyline 案例与兼容性参考；复核 LICENSE。
- 只参考实现思路与令牌，不整包混入框架；引入任何代码保留其许可证声明。

## 上线前必须补齐（网页演示没有的）

1. 真实后端：账号（微信登录）、商品/订单/聊天持久化、图片云存储。
2. 服务端状态机事务：同一商品锁定、预约超时释放、议价接受原子性。
3. 内容安全：文本/图片审核 API、举报处理后台、黑名单生效范围。
4. 学生认证：学校邮箱或学信网核验，未核验不展示认证标识。
5. 隐私协议、用户协议、类目与备案、订阅消息模板申请。
6. 真机测试：Skyline/WebView 双引擎、弱网、包体积、审核提审。
