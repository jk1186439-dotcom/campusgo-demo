// 校易集演示站静态自检：核心流程成功+失败/边界用例（无浏览器环境，断言源码契约）
// 运行：node tests/selfcheck.js
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const css=fs.readFileSync(path.join(root,'style.css'),'utf8');
const js=fs.readFileSync(path.join(root,'app.js'),'utf8');
let pass=0,fail=0;
const t=(name,cond)=>{cond?pass++:fail++;console.log((cond?'PASS ':'FAIL ')+name);};
// 成功用例
t('默认浅色首帧',/dataset\.theme/.test(html)&&/themeLightDefaultMigrated/.test(html+js));
t('主题变量集中:root+light',css.includes(':root{')&&css.includes('html[data-theme="light"]'));
t('搜索建议下拉',js.includes('search-suggest')||js.includes('suggest'));
t('预约长按+轻点确认',js.includes('holdbtn')||/reserve/.test(js));
t('验证码登录演示',/验证码/.test(js+html));
t('#p直达',js.includes('#p')||js.includes("location.hash"));
t('收藏持久化localStorage',js.includes('localStorage'));
t('热区44',css.includes('min-height:44px'));
t('焦点可见',css.includes(':focus-visible'));
t('降低动态',css.includes('prefers-reduced-motion')&&js.includes('prefers-reduced-motion'));
t('低帧降级',js.includes('lowfps')&&css.includes('body.lowfps'));
t('离屏暂停',js.includes('visibilitychange')&&css.includes('body.offscreen'));
t('PWA manifest图标',fs.existsSync(path.join(root,'icon-192.png'))&&fs.existsSync(path.join(root,'icon-512.png')));
// 失败/边界用例
t('无只看在售残留',!js.includes('只看在售')&&!html.includes('只看在售'));
t('无publishMenu三卡',!js.includes('publishMenu')&&!html.includes('publishMenu'));
t('无columns/dvh/mix-blend',!/(^|[;{])\s*columns\s*:|dvh|mix-blend/.test(css.replace(/\/\*[\s\S]*?\*\//g,'')));
t('清仓不靠卖家名',!js.includes("seller==='阿哲'")&&js.includes('clearance'));
t('游客stats在售0逻辑存在',/stats/.test(js));
t('搜索建议键盘导航',js.includes('ArrowDown')&&js.includes('aria-activedescendant'));
t('表单输入aria-label',js.includes('aria-label="手机号"')&&js.includes('aria-label="商品标题"'));
t('OG分享meta',html.includes('og:title')&&html.includes('apple-mobile-web-app-title'));
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail?1:0);
