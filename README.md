# 校易集 CampusGo V2.2 · 商业级移动端

面向大学生的校园闲置交易平台，默认学校嘉兴南湖学院。纯 HTML/CSS/JS，
56 件虚构演示商品，数据存浏览器 localStorage，不接入真实支付/短信/后端。

**线上演示站**：https://jk1186439-dotcom.github.io/campusgo-demo/
与微信小程序开发保持同步（standing 规则，见 ITERATION.md V2.2 记录）。

## 本地运行

任选其一：

```bash
cd campusgo-demo
python3 -m http.server 8123
# 浏览器打开 http://127.0.0.1:8123/
```

或直接双击打开 `index.html`（file:// 也可运行；PWA/manifest 在 http 下更完整）。

手机预览：电脑与手机同一 Wi-Fi 时 `python3 -m http.server 8123 --bind 0.0.0.0`，
手机浏览器打开 `http://<电脑局域网IP>:8123/`。

## 体验路径

1. 首页：搜索「高数」应命中高等数学；点筛选试价格/校区/成色/教材参数；
   频道含推荐/最新/同校区/今日降价/毕业清仓/免费赠送/低价捡漏/随便逛逛。
2. 登录：点头像，任意 11 位手机号 + 页面明示的演示验证码（不发真实短信）。
3. 双身份：我的 → 演示身份切换买家小林同学 / 卖家阿哲，完整测双方流程：
   买家议价/预约 → 切卖家在聊天里接受报价、我的>我卖出的确认/改期 →
   双方确认完成 → 互相评价。
4. 发布：底部 + 弹出四项菜单（发布闲置/发布求购/毕业清仓/免费赠送），
   支持多图压缩排序、草稿自动保存、发布前预览。
5. 求购：发布后自动匹配在售商品；消息页看通知与真实未读角标。

## 文件

- `index.html` / `style.css` / `app.js` — 全部源码（无框架、无外部资源）
- `TASKS.md` — 七阶段任务单与状态
- `TEST-REPORT.md` — 测试结果与待真机清单
- `MIGRATION.md` — 微信原生小程序迁移方案
- `tests/selfcheck.js` — 静态断言 48 项；`tests/logic-test.js` — Node 逻辑测试 25 项
- `ITERATION.md` — V2.0 时期迭代记录（历史保留）

运行测试：`node tests/selfcheck.js && node tests/logic-test.js && node --check app.js`
