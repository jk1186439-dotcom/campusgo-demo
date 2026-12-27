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
console.log(`\nbase: ${pass} passed, ${fail} failed`);

/* ===== V2.1 扩展断言 ===== */
const t2=(name,cond)=>{cond?pass++:fail++;console.log((cond?'PASS ':'FAIL ')+name);};
t2('V2.1版本标识',html.includes('V2.1')&&js.includes('V2.1'));
t2('发布四项菜单',js.includes('发布闲置')&&js.includes('发布求购')&&js.includes('毕业清仓')&&js.includes('免费赠送')&&js.includes('openPublishMenu'));
t2('加号旋转关闭',css.includes('#publishBtn.open .plus'));
t2('搜索历史热门词',js.includes('HOT_WORDS')&&js.includes('searchHistory')&&html.includes('searchPanel'));
t2('别名词典',js.includes("'高数':'高等数学'")&&js.includes("'线代':'线性代数'")&&js.includes("'单车':'自行车'"));
t2('组合筛选+教材专区',js.includes('openFilterSheet')&&js.includes('textbookMeta')&&js.includes('ISBN'));
t2('无结果带条件求购',html.includes('emptyWant')&&js.includes('openWantForm'));
t2('详情轮播全屏缩放',js.includes('carousel')&&js.includes('openViewer')&&html.includes('viewerZoomIn'));
t2('详情底栏四键',html.includes('沟通议价')&&html.includes('预约面交')&&css.includes('#reserveBtn .reserve-main{font-size:16px'));
t2('进详情隐藏底栏',css.includes('body.detail-open #dock'));
t2('交易状态机',js.includes('transitionOrder')&&js.includes('STAGE_LABEL')&&js.includes('checkOrderTimeouts'));
t2('双身份切换',html.includes('identitySeg')&&js.includes('IDENTITIES'));
t2('求购智能匹配',js.includes('matchWant')&&js.includes('matchWantsForProduct'));
t2('下课面交重合',js.includes('overlapSlots')&&js.includes('TIME_SLOTS'));
t2('清仓打包倒计时',js.includes('openClearance')&&js.includes('离校倒计时')&&js.includes('bundleIds'));
t2('免费赠送领取',js.includes('申请领取')||js.includes('免费赠送'));
t2('发布多图压缩草稿',js.includes('compressImage')&&js.includes('db.draft')&&js.includes('发布前预览'));
t2('消息角标真实未读',js.includes('unreadCount')&&js.includes('无消息无假红点'));
t2('聊天置顶静音拉黑重试',js.includes('chatPin')&&js.includes('chatMute')&&js.includes('data-retry'));
t2('键盘visualViewport',js.includes('visualViewport'));
t2('个人中心全菜单',js.includes('浏览历史')&&js.includes('黑名单')&&js.includes('信用评价')&&js.includes('降价提醒'));
t2('设置动画强度',html.includes('intensitySeg'));
t2('视觉色值浅色',css.includes('#eef6ff')&&css.includes('#0b2447')&&css.includes('#0284c7'));
t2('视觉色值深色',css.includes('#07142e')&&css.includes('#f2f8ff')&&css.includes('#38bdf8'));
t2('底栏59胶囊',css.includes('height:59px')&&css.includes('blur(24px) saturate(1.7)'));
t2('启动580ms',js.includes('},580);'));
t2('光晕10s呼吸',css.includes('glowBreath 10s'));
console.log(`\nV2.1 total: ${pass} passed, ${fail} failed`);
process.exit(fail?1:0);
