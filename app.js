'use strict';
/* 校易集 CampusGo V2.8（翻页动效8种可切换；V2.7 同步小程序阶段③发布页四区优化：四区区头/状态胶囊/价格橙红大字/底部降级玻璃栏/聚焦已填/标签选中，演示数据） — 虚构演示数据，存 localStorage
   商品字段固定：id,title,price,orig,cond,cat,place,cover,tags,status,seller,campus,fav,views,createdAt
   （cover=图标占位键，迁移换真实图片 URL；school/icon/h/drop/days 为网页演示附加字段）
   网页专用动效（迁移小程序需降级）：backdrop-filter 毛玻璃、rAF 低帧检测、收藏粒子/飞心、
     共享元素克隆转场(trans/shared)、卡片 3D 倾斜高光、navigator.vibrate、边缘滑动返回视差。
   可直接迁移的 CSS 动效：入场错峰(trans/staggerslide)、液态导航滑块(nav/dock)、分类滑块、
     频道指示条(nav/indicator)、按压水波纹(button/press,button/ripple)、长按进度(button/holdbtn)、
     收藏形变(button/heart,button/like)、抽屉弹簧(trans/drawer,trans/spring)、淡入(trans/fade)、
     下拉刷新(trans/pullrefresh)、骨架屏(load/skeleton)、图片显影、toast 滑入。 */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const ICONS={
 phone:'<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
 mouse:'<rect x="7" y="3" width="10" height="18" rx="5"/><path d="M12 7v3"/>',
 kb:'<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/>',
 battery:'<rect x="2" y="8" width="17" height="8" rx="2"/><path d="M22 11v2M6 11v2M10 11v2"/>',
 head:'<path d="M4 15v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4" height="7" rx="2"/><rect x="17" y="14" width="4" height="7" rx="2"/>',
 monitor:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M9 20h6M12 16v4"/>',
 book:'<path d="M5 3h13a1 1 0 0 1 1 1v17H6a2 2 0 0 1-2-2z"/><path d="M4 19a2 2 0 0 1 2-2h13"/>',
 lamp:'<path d="M9 3h6l3 7H6z"/><path d="M12 10v8M8 21h8M12 18v3"/>',
 fridge:'<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M6 9h12M9 5v2M9 12v3"/>',
 box:'<path d="m12 3 9 5v8l-9 5-9-5V8z"/><path d="m3 8 9 5 9-5M12 13v8"/>',
 kettle:'<path d="M6 21h11l-1-11H7z"/><path d="M7 10c0-3 2-5 5-5s5 2 5 5M17 13l4-3"/>',
 sport:'<circle cx="12" cy="12" r="9"/><path d="M12 3v18M3 12h18M5.5 5.5c4 4 9 9 13 13M18.5 5.5c-4 4-9 9-13 13"/>',
 bike:'<circle cx="6" cy="17" r="4"/><circle cx="18" cy="17" r="4"/><path d="M6 17 10 8h5l3 9M10 8 8.5 5H6M15 8l-1-3h2"/>',
 game:'<rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 11v4M5 13h4"/><circle cx="16" cy="11" r=".6"/><circle cx="18.5" cy="13.5" r=".6"/>',
 cloth:'<path d="M8 4 3 8l3 3v9h12v-9l3-3-5-4a4 4 0 0 1-8 0z"/>',
 shoe:'<path d="M3 17c4 0 6-1 8-4l2 2c2 1 5 1 8 2v3H3z"/><path d="M3 20h18"/>',
 bag:'<path d="M6 8h12l1 13H5z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
 plant:'<path d="M12 21v-8"/><path d="M12 13c0-4-3-6-7-6 0 4 3 6 7 6zM12 10c0-4 3-6 7-6 0 4-3 6-7 6z"/><path d="M7 21h10"/>',
 guitar:'<circle cx="9" cy="15" r="6"/><circle cx="9" cy="15" r="2"/><path d="m13 11 8-8M17 3h4v4"/>',
 cup:'<path d="M6 3h12l-1.5 18h-9z"/><path d="M6.5 9h11"/>',
 watch:'<circle cx="12" cy="12" r="6"/><path d="M12 9v3l2 2M9 3h6l-.7 3H9.7zM9 21h6l-.7-3H9.7z"/>',
 chair:'<path d="M7 3v9h10V3M7 12v9M17 12v9M7 16h10"/>',
 fan:'<circle cx="12" cy="10" r="7"/><path d="M12 10c2-3 5-3 6 0-2 2-5 2-6 0zM12 17v4M8 21h8"/>',
 other:'<path d="m12 3 2.5 5.5L20 9l-4 4 1 6-5-3-5 3 1-6-4-4 5.5-.5z"/>'};
const GRADS=[['#1677FF','#69B1FF'],['#0958D9','#1677FF'],['#2563EB','#69B1FF'],['#0B5ED7','#38BDF8'],['#1677FF','#0958D9'],['#2F7DE1','#8FC3FF'],['#0958D9','#69B1FF'],['#1D6FE0','#5EA8FF']];/* V2.2 蓝色主色调，去彩虹渐变 */
/* [标题,现价,原价,成色,分类,面交地点,图标,卖家序号] 前32件与小程序种子一致，后24件演示补充 */
const SEED=[
['iPad 10 64G WiFi版 带保护壳',1699,2799,'九成新','数码产品','图书馆门口','phone',1],
['罗技 M331 静音无线鼠标',45,129,'八成新','数码产品','3号宿舍楼下','mouse',2],
['机械键盘 青轴 87键',120,299,'九成新','数码产品','教学楼A座大厅','kb',4],
['小米充电宝 20000mAh',55,129,'九五新','数码产品','食堂二楼','battery',1],
['索尼 WH-1000XM4 耳机',980,2299,'八五新','数码产品','图书馆门口','head',4],
['显示器 24寸 1080P IPS',420,899,'九成新','数码产品','5号宿舍楼下','monitor',2],
['高等数学同济第七版 上下册',25,78,'七成新','教材书籍','教学楼B座','book',3],
['大学英语四级真题 2024版',18,59,'九成新','教材书籍','图书馆门口','book',5],
['数据结构 C语言版',20,49,'八成新','教材书籍','计算机学院门口','book',1],
['考研政治核心考案',30,88,'九五新','教材书籍','自习室门口','book',3],
['线性代数辅导讲义',15,45,'八成新','教材书籍','教学楼A座大厅','book',2],
['台灯 护眼LED 三档调光',35,99,'九成新','生活用品','2号宿舍楼下','lamp',3],
['宿舍小冰箱 迷你款',180,399,'八成新','生活用品','6号宿舍楼下','fridge',2],
['折叠收纳箱 3个装',28,69,'全新','生活用品','快递站旁','box',5],
['电热水壶 1.8L',30,89,'八五新','生活用品','4号宿舍楼下','kettle',3],
['瑜伽垫 加厚防滑',32,79,'九成新','运动器材','体育馆门口','sport',3],
['羽毛球拍 碳素单拍',68,169,'八成新','运动器材','羽毛球馆','sport',4],
['篮球 室外耐磨 7号球',45,129,'七成新','运动器材','篮球场','sport',2],
['哑铃一对 5kg',60,139,'九成新','运动器材','健身房门口','sport',4],
['自行车 山地车 26寸',350,899,'七五新','运动器材','南门停车区','bike',2],
['Switch OLED 白色 带健身环',1650,2599,'九成新','游戏设备','图书馆门口','game',4],
['PS5 手柄 DualSense',320,529,'九五新','游戏设备','教学楼C座','game',4],
['Xbox 无线手柄',260,459,'八五新','游戏设备','食堂一楼','game',1],
['游戏耳机 头戴式带麦',85,229,'八成新','游戏设备','3号宿舍楼下','head',2],
['牛仔外套 M码 宽松版',55,199,'九成新','服装','女生宿舍楼下','cloth',5],
['卫衣 连帽加绒 L码',48,159,'八五新','服装','教学楼B座','cloth',5],
['运动鞋 42码 轻便跑鞋',110,399,'八成新','服装','体育馆门口','shoe',3],
['双肩包 大容量防水',65,189,'九成新','服装','图书馆门口','bag',1],
['绿植 多肉组合盆栽',22,59,'全新','其他','花店旁空地','plant',5],
['吉他 民谣41寸 入门款',280,699,'八成新','其他','音乐教室门口','guitar',3],
['滑板 双翘板 送护具',95,259,'八成新','其他','广场台阶旁','sport',4],
['保温杯 500ml 不锈钢',25,79,'九五新','生活用品','食堂二楼','cup',1],
['Apple Watch SE 40mm',850,1999,'九成新','数码产品','图书馆门口','watch',1],
['Kindle Paperwhite 11代',520,1068,'九五新','数码产品','自习室门口','book',3],
['蓝牙音箱 便携防水',75,199,'八五新','数码产品','食堂一楼','head',2],
['大学物理学 上下册',22,72,'八成新','教材书籍','教学楼B座','book',3],
['概率论与数理统计',16,46,'七五新','教材书籍','教学楼A座大厅','book',5],
['整学期教材打包 6本',88,320,'八成新','教材书籍','图书馆门口','box',2],
['宿舍电风扇 USB款',28,79,'九成新','生活用品','4号宿舍楼下','fan',3],
['人体工学椅 可调节',160,499,'八成新','生活用品','6号宿舍楼下','chair',2],
['床上四件套 纯棉',60,189,'全新','生活用品','快递站旁','box',5],
['乒乓球拍 横拍',42,128,'八五新','运动器材','体育馆门口','sport',4],
['电动车 头盔 3C认证',38,119,'九成新','运动器材','南门停车区','other',2],
['帐篷 双人速开',130,359,'八成新','运动器材','广场台阶旁','box',4],
['Switch 游戏卡 塞尔达传说',240,399,'九五新','游戏设备','教学楼C座','game',4],
['机械硬盘 1TB 移动款',210,429,'九成新','数码产品','计算机学院门口','box',1],
['羽绒服 长款 M码',150,599,'八五新','服装','女生宿舍楼下','cloth',5],
['棒球帽 刺绣款',20,79,'九成新','服装','食堂二楼','cloth',3],
['帆布鞋 38码',45,199,'八成新','服装','体育馆门口','shoe',5],
['尤克里里 23寸',120,329,'九成新','其他','音乐教室门口','guitar',3],
['桌面收纳架 木质',26,69,'九五新','生活用品','2号宿舍楼下','box',1],
['免费赠送：旧教材一箱',0,0,'七成新','教材书籍','图书馆门口','box',2],
['以物换物：滑板换吉他配件',0,259,'八成新','其他','广场台阶旁','sport',4],
['毕业清仓打包：宿舍全套',299,1200,'八成新','生活用品','6号宿舍楼下','box',2],
['显示器支架 双屏款',70,199,'九成新','数码产品','5号宿舍楼下','monitor',1],
['折叠自行车 20寸 通勤款',420,999,'八五新','运动器材','南门停车区','bike',2]];
const SELLERS=['校易集管理员','小林同学','阿哲','一颗橙子','大卫','Emma'];
const CATS=['全部','数码产品','教材书籍','生活用品','运动器材','游戏设备','服装','其他'];
const CHANNELS=['推荐','最新','同校区','今日降价'];/* V2.3 全部子频道；清仓/免费为内部频道，经发布表单模式行/搜索/我的进入 */
/* V2.8 翻页动效 8 种：key 存 db.settings.pageFx，旧存档无字段默认 slide */
const PAGE_FX=[['slide','跟手滑动','整幅横移，像翻一页'],['cube','3D立方体旋转','绕竖轴转入，立体翻面'],
 ['stack','卡片堆叠层叠','卡片从牌堆里层层展开'],['elastic','弹性回弹','滑入后轻轻弹一下'],
 ['fade','淡入位移','小位移淡入，最克制'],['parallax','视差滚动','图片与文字错速移动'],
 ['zoom','缩放景深','由远及近放大浮现'],['fan','扇形展开','卡片如扇面依次展开']];
const pageFx=()=>PAGE_FX.some(f=>f[0]===db.settings.pageFx)?db.settings.pageFx:'slide';
/* dir>0 切到右侧分类/频道：新内容从右入；dir<0 从左入。重复触发先摘类+重排再加，可打断重置 */
function playPageFx(el,dir){if(!el||!el.classList)return;
 const reduce=db.settings.motion==='reduce'||(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
 const fx=reduce?'fade':pageFx();/* 减少动态时降级淡入位移 */
 el.classList.remove('fx-run','fx-from-r','fx-from-l',...PAGE_FX.map(f=>'fx-anim-'+f[0]));
 void el.offsetWidth;
 el.classList.add('fx-run','fx-anim-'+fx,dir<0?'fx-from-l':'fx-from-r');
 clearTimeout(el._fxT);el._fxT=setTimeout(()=>el.classList.remove('fx-run','fx-anim-'+fx,'fx-from-r','fx-from-l'),580);}
const ALIAS={'高数':'高等数学','线代':'线性代数','单车':'自行车','耳麦':'耳机','充电头':'充电宝',
 '电脑':'显示器 键盘','手机':'iPad Apple','课本':'教材','书':'教材书籍','宿舍':'生活用品 台灯 收纳',
 '出行':'自行车 电动车 头盔','健身':'哑铃 瑜伽垫 篮球','游戏机':'Switch PS5 Xbox','包':'双肩包',
 '鞋':'运动鞋 帆布鞋','衣服':'卫衣 外套 羽绒服','免费':'免费赠送','清仓':'毕业清仓打包'};
const FILTERS={min:'',max:'',campus:'',cond:'',area:'',course:'',major:'',grade:'',version:'',isbn:'',notes:''};
const KEY='campusgo_demo_v2';
let db;
function seedDb(){return{user:null,favs:[],orders:[],chats:{},wants:[
 {id:1,title:'求购高等数学同济第七版',budget:'30 以内',who:'一颗橙子',school:'嘉兴南湖学院'},
 {id:2,title:'求一辆二手自行车代步',budget:'300 以内',who:'Emma',school:'嘉兴南湖学院'},
 {id:3,title:'求 Switch 健身环',budget:'200 以内',who:'大卫',school:'嘉兴学院'}],
 reservedIds:[],myProducts:[],settings:{theme:'light',pageFx:'slide',motion:(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)?'reduce':'std'},themeLightDefaultMigrated:true,seenSplash:false,channel:'推荐',cat:'全部'};}
/* storage 接口封装：迁移小程序时替换为 wx.getStorageSync/setStorageSync，业务代码不直连 localStorage */
const storage={get(k){try{return JSON.parse(localStorage.getItem(k));}catch(e){return null;}},
 set(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}},
 remove(k){try{localStorage.removeItem(k);}catch(e){}}};
db=storage.get(KEY)||seedDb();
/* 字段对齐小程序 utils/store.js：订单 product_id/status(pending|confirmed)，用户 username/auth_status */
['favs','orders','wants','reservedIds','myProducts'].forEach(k=>{if(!Array.isArray(db[k]))db[k]=[];});
if(!db.chats||typeof db.chats!=='object')db.chats={};
db.orders.forEach(o=>{if(o.product_id==null){o.product_id=o.id;o.id='legacy-'+o.product_id;}
 if(!o.status)o.status=String(o.state||'').includes('已预订')?'confirmed':'pending';});
db.settings=(db.settings&&typeof db.settings==='object')?db.settings:{};
if(!PAGE_FX.some(f=>f[0]===db.settings.pageFx))db.settings.pageFx='slide';/* V2.8 旧存档无 pageFx 默认跟手滑动 */
if(!CHANNELS.includes(db.channel))db.channel='推荐';/* 旧频道（清仓/免费/捡漏/随便逛逛）迁移回推荐，功能入口保留在发布表单模式行与搜索 */
/* 默认浅色：旧 dark 一次性迁移 light；迁移后尊重用户保存的深色/浅色/跟随系统 */
if(!db.themeLightDefaultMigrated){
 if(db.settings.theme==='dark'||!['dark','light','auto'].includes(db.settings.theme))db.settings.theme='light';
 db.themeLightDefaultMigrated=true;db.themeMigrated=true;storage.set(KEY,db);
}else if(!['dark','light','auto'].includes(db.settings.theme)){db.settings.theme='light';storage.set(KEY,db);}
if(!db.motionInit){db.motionInit=true;if(matchMedia('(prefers-reduced-motion: reduce)').matches&&!db.motionTouched)db.settings.motion='reduce';}
const save=()=>storage.set(KEY,db);
const buzz=ms=>{try{if(db.settings.motion!=='reduce'&&db.settings.vibrate!==false&&navigator.vibrate)navigator.vibrate(ms||12);}catch(e){}};
function shake(el){if(!el)return;el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake');el.focus&&el.focus();}
function successBtn(btn,text,cb){if(!btn){cb&&cb();return;}const old=btn.innerHTML;btn.disabled=true;btn.classList.add('btn-success');btn.innerHTML='<span class="check-draw">✓</span> '+(text||'成功');buzz(14);setTimeout(()=>{btn.disabled=false;btn.classList.remove('btn-success');btn.innerHTML=old;cb&&cb();},db.settings.motion==='reduce'?60:650);}/* 触感：仅关键操作 */
const rafThrottle=fn=>{let q=false;return(...a)=>{if(q)return;q=true;requestAnimationFrame(()=>{q=false;fn(...a);});};};
const products=SEED.map((s,i)=>({id:i+1,title:s[0],price:s[1],orig:s[2],cond:s[3],cat:s[4],place:s[5],cover:s[6],icon:s[6],tags:(/清仓|打包/.test(s[0])?['clearance']:[]).concat(s[1]===0?['free']:[]),seller:SELLERS[s[7]],school:i%7===6?'嘉兴学院':'嘉兴南湖学院',campus:i%5===4?'东校区':'主校区',status:i%13===12?'reserved':'on_sale',fav:3+((i*7)%40),views:40+((i*37)%600),createdAt:new Date(Date.now()-(i%9)*864e5).toISOString(),h:118+((i*53)%52),drop:i%4===0,days:i%9}));
db.myProducts.slice().reverse().forEach(mp=>{if(mp&&mp.id&&mp.title&&!products.some(p=>p.id===mp.id))products.unshift(mp);});
/* 预订持久化：刷新后已预订商品仍为 reserved，不可重复预约 */
const reservedSet=new Set([...db.reservedIds,...db.orders.map(o=>o.product_id)]);
products.forEach(p=>{if(reservedSet.has(p.id))p.status='reserved';});
function reserveProduct(p,price,status,state){
 if(db.orders.some(o=>o.product_id===p.id&&o.status!=='cancelled'))return false;
 p.status='reserved';if(!db.reservedIds.includes(p.id))db.reservedIds.push(p.id);
 db.orders.push({id:Date.now(),product_id:p.id,buyer_id:db.user?db.user.id:2,seller:p.seller,
  price:price,status:status,state:state,created_at:new Date().toISOString()});
 save();renderMe();return true;}
let cur=null,lastScroll=0,searchQ='';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const svg=n=>'<svg viewBox="0 0 24 24" aria-hidden="true">'+(ICONS[n]||ICONS.other)+'</svg>';
/* 商品占位图用可替换的 <img>（迁移小程序时换真实图片 URL / image 组件） */
const thumbImg=n=>'<img class="thumb-img reveal" alt="" loading="lazy" decoding="async" onload="this.classList.add(\'loaded\')" src="data:image/svg+xml,'+
 encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,.95)" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">'+(ICONS[n]||ICONS.other)+'</svg>')+'">';
const grad=p=>{const g=GRADS[p.id%GRADS.length];return 'linear-gradient(140deg,'+g[0]+','+g[1]+')';};
const toastQ=[];let toastBusy=false;
function toast(msg){toastQ.push(msg);if(!toastBusy)nextToast();}
function nextToast(){const t=$('#toast');if(!toastQ.length){toastBusy=false;t.hidden=true;return;}
 toastBusy=true;t.textContent=toastQ.shift();t.hidden=false;
 t.classList.remove('banner-in','toast-out');void t.offsetWidth;t.classList.add('banner-in');/* toast 排队滑入 */
 clearTimeout(t._h);t._h=setTimeout(()=>{t.classList.add('toast-out');
  setTimeout(nextToast,db.settings.motion==='reduce'?0:260);},2100);}
function needLogin(){if(db.user)return false;toast('先登录再操作');openLogin();return true;}
/* 验证码登录演示：不发真实短信，验证码只在本页生成并明示，勿填真实账号密码 */
function openLogin(){let code='',left=0,timer=null;
 openSheet('<h3>验证码登录（演示）</h3><p class="demo-hint">演示环境不发送真实短信，获取后验证码会直接显示在本页。</p>'
  +'<div class="chat-input"><input id="loginPhone" inputmode="numeric" maxlength="11" autocomplete="tel" aria-label="手机号" placeholder="手机号（演示可填任意 11 位）"></div>'
  +'<div class="chat-input"><input id="loginCode" inputmode="numeric" maxlength="6" autocomplete="one-time-code" aria-label="6 位验证码" placeholder="6 位验证码">'
  +'<button class="ghost" id="sendCode" style="white-space:nowrap">获取验证码</button></div>'
  +'<p class="demo-hint" id="codeHint" hidden></p>'
  +'<button class="primary wide" id="loginSubmit">登录</button>');
 $('#sendCode').onclick=()=>{const ph=$('#loginPhone').value.trim();
  if(!/^1\d{10}$/.test(ph)){toast('先填 11 位手机号（演示）');$('#loginPhone').focus();return;}
  code=String(Math.floor(100000+Math.random()*900000));left=60;
  const hint=$('#codeHint');hint.hidden=false;hint.textContent='演示验证码：'+code+'（真实环境由短信发送）';
  const btn=$('#sendCode');btn.disabled=true;btn.textContent=left+'s 后重发';
  clearInterval(timer);timer=setInterval(()=>{left--;if(left<=0){clearInterval(timer);btn.disabled=false;btn.textContent='重新获取';}
   else btn.textContent=left+'s 后重发';},1000);$('#loginCode').focus();};
 $('#loginSubmit').onclick=()=>{if(!code){toast('先获取验证码');return;}
  if($('#loginCode').value.trim()!==code){toast('验证码不对，再核对演示验证码');return;}
  clearInterval(timer);
  db.user={id:2,name:'小林同学',username:'alice',account:'alice',school:'嘉兴南湖学院',campus:'主校区',auth_status:'demo'};db.identity='buyer';
  save();closeSheet();renderMe();toast('已登录 alice（演示账号），刚才的操作请再点一次');};}

/* ---------- splash ---------- */
(function(){
 const sp=$('#splash');
 $$('.splash-name span').forEach((el,i)=>el.style.setProperty('--i',i));
 function close(){sp.classList.add('gone');db.seenSplash=true;save();setTimeout(()=>sp.remove(),450);}
 $('#skipSplash').onclick=close;
 if(db.seenSplash||db.settings.motion==='reduce'){sp.remove();return;}
 setTimeout(()=>{if(document.body.contains(sp))close();},580);/* V2.1 启动动画450-650ms，可跳过，回访直达 */
 window._replaySplash=()=>location.reload();
})();
/* 星空为 CSS 背景（浅色隐藏），无 canvas 背景动画，便于迁移小程序。
   仅网页效果（迁移小程序需降级）：rAF 低帧检测、收藏粒子/飞心、共享元素克隆转场、backdrop-filter 毛玻璃——小程序用 CSS 动画+半透明底替代。 */

/* ===== 页面：首页 ===== */
/* V2.3 首页：分类横滑条 cat-strip + 按分类配对的子频道 subChips + 筛选（同步小程序 17:07 版） */
let sortVal='new';
const SORTS=[['new','最新发布'],['low','价格从低到高'],['high','价格从高到低'],['hot','热度优先']];/* V2.6 对齐小程序 sortOptions */
const SUBCHIPS={'全部':['推荐','最新','同校区','今日降价'],
 '数码产品':['综合','键盘','鼠标','iPad','显示器','充电宝','同校区','今日降价'],
 '教材书籍':['综合','高数','英语','数据结构','考研','四级','同校区','今日降价'],
 '生活用品':['综合','台灯','收纳','冰箱','水壶','保温杯','同校区','今日降价'],
 '运动器材':['综合','羽毛球','篮球','自行车','哑铃','瑜伽垫','同校区','今日降价'],
 '游戏设备':['综合','Switch','手柄','PS5','Xbox','同校区','今日降价'],
 '服装':['综合','外套','卫衣','运动鞋','双肩包','同校区','今日降价'],
 '其他':['综合','绿植','吉他','滑板','同校区','今日降价']};
let subChip=null,subInit=false;/* 当前子频道：综合=该分类最新；关键词 chip 走 matchQuery；同校区/今日降价走频道 */
const isKeywordChip=c=>!!c&&c!=='综合'&&!CHANNELS.includes(c);
function deriveSub(){if(!CATS.includes(db.cat))db.cat='全部';
 if(!CHANNELS.includes(db.channel))return null;/* 内部频道（清仓/免费）时子频道无选中 */
 if(db.cat==='全部')return db.channel;
 return['同校区','今日降价'].includes(db.channel)?db.channel:'综合';}
function clearKeywordChip(){if(isKeywordChip(subChip)){subChip=deriveSub();renderSubChips();}}
function renderCats(){if(!subInit){subChip=deriveSub();subInit=true;}
 const box=$('#catChips');if(!box)return;
 box.innerHTML=CATS.map(c=>'<button role="tab" aria-selected="'+(db.cat===c)+'" data-cat="'+c+'" class="'+(db.cat===c?'active':'')+'">'+c+'</button>').join('');
 box.onclick=e=>{const b=e.target.closest('[data-cat]');if(b)setCat(b.dataset.cat);};
 const act=box.querySelector('button.active');
 if(act&&act.scrollIntoView)act.scrollIntoView({block:'nearest',inline:'center',behavior:db.settings.motion==='reduce'?'auto':'smooth'});
 renderSubChips();}
function setCat(c){if(!CATS.includes(c))c='全部';const dir=CATS.indexOf(c)>=CATS.indexOf(db.cat)?1:-1,changed=c!==db.cat;db.cat=c;buzz(10);
 if(!CHANNELS.includes(db.channel))db.channel='推荐';/* 点分类退出内部清仓/免费频道 */
 subChip=deriveSub();save();renderCats();renderActiveFilters();render();if(changed)playPageFx($('#grid'),dir);}
function renderSubChips(){const box=$('#subChips');if(!box)return;
 const chips=SUBCHIPS[db.cat]||SUBCHIPS['全部'];
 box.innerHTML='<span class="sub-indicator" aria-hidden="true"></span>'+chips.map(c=>
  '<button data-sub="'+c+'" aria-pressed="'+(subChip===c)+'" class="'+(subChip===c?'active':'')+'">'+c+'</button>').join('');
 box.onclick=e=>{const b=e.target.closest('[data-sub]');if(b)onSubChip(b.dataset.sub);};
 requestAnimationFrame(moveIndicator);}
function onSubChip(chip,opts){buzz(10);const _chips=SUBCHIPS[db.cat]||SUBCHIPS['全部'];
 const dir=_chips.indexOf(chip)>=_chips.indexOf(subChip)?1:-1,changed=chip!==subChip;
 if(CHANNELS.includes(chip))db.channel=chip;/* 推荐/最新/同校区/今日降价同步持久化频道 */
 if(isKeywordChip(chip)){searchQ='';const inp=$('#search');if(inp)inp.value='';
  const cs=$('#clearSearch');if(cs)cs.hidden=true;}/* 关键词 chip 与搜索框互斥 */
 subChip=chip;save();renderSubChips();renderActiveFilters();render();if(changed&&!(opts&&opts.swipe))playPageFx($('#grid'),dir);}
let deb;$('#search').addEventListener('input',e=>{clearTimeout(deb);const v=e.target.value.trim();
 $('#clearSearch').hidden=!v;
 deb=setTimeout(()=>{searchQ=v;if(v)clearKeywordChip();render();},220);});
$('#clearSearch').onclick=()=>{$('#search').value='';searchQ='';$('#clearSearch').hidden=true;const sk=$('#subscribeKw');if(sk)sk.hidden=true;render();$('#search').focus();};
/* V2.6 首页头部对齐小程序：蓝色搜索按钮、关键词订阅、通知铃铛 */
(function(){const inp=$('#search'),go=$('#searchBtn'),sub=$('#subscribeKw'),bell=$('#bellBtn');
 if(go)go.onclick=()=>{searchQ=inp.value.trim();if(searchQ)clearKeywordChip();render();};
 if(sub){const sync=()=>{sub.hidden=!inp.value.trim();};
  inp.addEventListener('input',sync);sync();
  sub.onclick=()=>{const kw=inp.value.trim();if(!kw)return;ensureDb();
   db.subscriptions=db.subscriptions||[];
   if(!db.subscriptions.includes(kw))db.subscriptions.push(kw);
   save();buzz(10);toast('已订阅关键词「'+kw+'」，上架会站内提醒（演示）');};}
 if(bell)bell.onclick=()=>{buzz(10);setPage('msg');};})();
/* MotionLab trans/fade 搜索建议下拉：最多5条匹配商品，标题高亮+价格，点击直达，外部/失焦关闭 */
(function(){const inp=$('#search'),box=$('#searchSuggest');if(!box)return;
 let active=-1; /* 键盘导航高亮项（无障碍增量，触摸行为不变） */
 const paint=()=>{box.querySelectorAll('[data-suggest]').forEach((b,i)=>{b.classList.toggle('kb-active',i===active);b.setAttribute('aria-selected',i===active);});
  if(active>=0)inp.setAttribute('aria-activedescendant','suggest-opt-'+active);else inp.removeAttribute('aria-activedescendant');};
 const close=()=>{box.hidden=true;box.innerHTML='';active=-1;inp.setAttribute('aria-expanded','false');inp.removeAttribute('aria-activedescendant');};
 const show=v=>{v=v.trim();if(!v){close();return;}
  const toks=v.toLowerCase().split(/\s+/).filter(Boolean);
  const hits=products.filter(p=>p.status==='on_sale'&&matchQuery(p,v)).slice(0,5);
  if(!hits.length){close();return;}
  const hl=t=>{let out=esc(t);toks.forEach(tk=>{const i=out.toLowerCase().indexOf(tk);if(i>=0)out=out.slice(0,i)+'<mark>'+out.slice(i,i+tk.length)+'</mark>'+out.slice(i+tk.length);});return out;};
  active=-1;inp.setAttribute('aria-expanded','true');
  box.innerHTML=hits.map((p,i)=>'<button role="option" id="suggest-opt-'+i+'" aria-selected="false" data-suggest="'+p.id+'"><span class="suggest-title">'+hl(p.title)+'</span><span class="suggest-price">'+(p.price?'¥'+p.price:'免费')+'</span></button>').join('');
  box.hidden=false;box.classList.remove('suggest-in');void box.offsetWidth;box.classList.add('suggest-in');};
 inp.addEventListener('keydown',e=>{if(box.hidden)return;const items=box.querySelectorAll('[data-suggest]');if(!items.length)return;
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();active=e.key==='ArrowDown'?(active+1)%items.length:(active-1+items.length)%items.length;paint();}
  else if(e.key==='Enter'&&active>=0){e.preventDefault();const id=+items[active].dataset.suggest;close();openDetail(id);}
  else if(e.key==='Escape'){e.stopPropagation();close();}});
 inp.addEventListener('input',e=>show(e.target.value));
 inp.addEventListener('focus',e=>show(e.target.value));
 inp.addEventListener('blur',()=>setTimeout(close,150));
 document.addEventListener('pointerdown',e=>{if(!e.target.closest('.hero'))close();});
 box.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-suggest]');if(!b)return;e.preventDefault();close();openDetail(+b.dataset.suggest);});
 $('#clearSearch').addEventListener('click',close);})();
/* 演示提示条：可关闭并记住（替代每张卡片演示角标） */
(function(){const bn=$('#demoBanner');if(!bn)return;
 if(db.demoBannerClosed)bn.hidden=true;
 $('#demoBannerClose').onclick=()=>{bn.hidden=true;db.demoBannerClosed=true;save();};})();
/* 搜索展开态：只做展开动画+取消按钮，不展示推荐/热门词（用户约束） */
(function(){const inp=$('#search'),hero=document.querySelector('.hero'),cancel=$('#searchCancel');
 inp.addEventListener('focus',()=>{hero.classList.add('searching');cancel.hidden=false;});
 inp.addEventListener('blur',()=>setTimeout(()=>{if(!inp.value){hero.classList.remove('searching');cancel.hidden=true;}},120));
 cancel.onclick=()=>{inp.value='';searchQ='';$('#clearSearch').hidden=true;hero.classList.remove('searching');cancel.hidden=true;inp.blur();render();};})();

function moveIndicator(){const box=$('#subChips');if(!box)return;
 const b=box.querySelector('button.active'),ind=box.querySelector('.sub-indicator');if(!ind)return;
 if(!b){ind.style.opacity='0';return;}ind.style.opacity='1';
 ind.style.width='22px';ind.style.left=(b.offsetLeft+(b.offsetWidth-22)/2)+'px';/* V2.6 小程序指示条固定44rpx居中 */
 if(b.scrollIntoView)b.scrollIntoView({block:'nearest',inline:'center',behavior:db.settings.motion==='reduce'?'auto':'smooth'});}
function setChannel(c){const dir=CHANNELS.indexOf(c)>=CHANNELS.indexOf(db.channel)?1:-1,changed=c!==db.channel;db.channel=c;save();
 subChip=CHANNELS.includes(c)?deriveSub():null;renderSubChips();
 if(c==='随便逛逛'){openSwipe();return;} renderActiveFilters(); render();if(changed)playPageFx($('#grid'),dir);}

function filtered(){
 let list=products.slice();
 if(db.cat&&db.cat!=='全部')list=list.filter(p=>p.cat===db.cat);
 if(searchQ)list=list.filter(p=>matchQuery(p,searchQ)); /* V2.1 别名/模糊搜索 */
 list=applyFilters(list); /* V2.1 组合筛选：价格区间/校区/成色/教材参数 */
 list=list.filter(p=>p.status==='on_sale'); /* 默认只显示在售 */
 const eff=subChip||db.channel;/* 子频道优先：综合/关键词时不叠加旧频道过滤 */
 if(isKeywordChip(subChip))list=list.filter(p=>matchQuery(p,subChip));
 if(eff==='同校区')list=list.filter(p=>p.campus==='主校区');
 if(eff==='今日降价')list=list.filter(p=>p.drop);
 if(eff==='毕业清仓')list=list.filter(p=>(p.tags||[]).includes('clearance'));
 if(eff==='免费赠送')list=list.filter(p=>p.price===0||(p.tags||[]).includes('free'));
 if(eff==='低价捡漏')list=list.filter(p=>p.orig>0&&p.price>0&&p.price/p.orig<=0.45);
 const s=sortVal;
 if(s==='low')list.sort((a,b)=>a.price-b.price);
 else if(s==='high')list.sort((a,b)=>b.price-a.price);
 else if(s==='hot')list.sort((a,b)=>(b.fav+(db.favs.includes(b.id)?1:0))-(a.fav+(db.favs.includes(a.id)?1:0)));/* 热度优先 */
 else if(eff==='最新'||eff==='综合'||s==='new')list.sort((a,b)=>a.days-b.days); /* 最新/综合按发布时间 */
 return list;}
let shown=20;const PAGE=20;
/* MotionLab load/skeleton 骨架屏 */
function showSkeleton(){/* V2.3 骨架屏同步三列紧凑网格 */
 const one='<div class="skel"><i class="sk-img"></i><i class="sk-line"></i><i class="sk-line sk-short"></i></div>';
 $('#grid').innerHTML=one.repeat(9);
 $('#empty').hidden=true;$('#loadMore').textContent='加载中…';}
function render(keep){try{renderInner(keep);}catch(e){$('#errorState').hidden=false;$('#grid').innerHTML='';}}
function renderInner(keep){
 const list=filtered();$('#errorState').hidden=true;if(!keep)shown=PAGE;
 const page=list.slice(0,shown);
 $('#countLabel').textContent=list.length+' 件';
 $('#empty').hidden=list.length>0;/* V2.6 空状态文案对齐小程序 */
 const _et=$('#emptyTitle'),_es=$('#emptySub');
 if(_et&&_es){const drop=(subChip||db.channel)==='今日降价';
  _et.textContent=drop?'今日暂无降价商品':'没有找到商品';
  _es.textContent=drop?'卖家今天调价后会出现在这里，可先收藏设目标价':'换个关键词、校区或频道试试，也可以订阅关键词等上架';}
 $('#grid').innerHTML=page.map((p,i)=>cardHtml(p,i)).join('');/* V2.3 三列紧凑网格 goods-grid（桌面 CSS 放大列数） */
 $('#loadMore').textContent=list.length===0?'':(shown>=list.length?'— 已经到底啦，共 '+list.length+' 件 —':'上滑加载更多（'+page.length+'/'+list.length+'）');
 function cardHtml(p,i){
  const on=db.favs.includes(p.id);
  const seenCard=window.__seenCards&&window.__seenCards.has(p.id);if(window.__seenCards)window.__seenCards.add(p.id);
  return '<article class="card" role="button" data-id="'+p.id+'" style="animation-delay:'+(seenCard?0:Math.min(i,12)*30)+'ms;'+(seenCard?'animation:none':'')+'" tabindex="0" aria-label="查看 '+esc(p.title)+'">'
  +'<div class="thumb" style="background:'+grad(p)+'">'+thumbImg(p.icon)
  +'<span class="tag">'+p.cond+'</span><span class="glare"></span>'
  +'<button class="fav-mini'+(on?' on':'')+'" data-fav="'+p.id+'" aria-pressed="'+on+'" aria-label="收藏 '+esc(p.title)+'">'+(on?'♥':'♡')+'</button></div>'
  +'<div class="body"><h3>'+esc(p.title)+'</h3>'
  +'<div class="price"><span>'+(p.price?'¥'+p.price:'免费')+'</span>'+(p.orig?'<span class="orig">¥'+p.orig+'</span>':'')+'</div>'
  +'<div class="meta"><span>'+p.seller+' ✓</span><span>'+(p.days===0?'今天':p.days+'天前')+' · ♥<span data-fav-count="'+p.id+'">'+(p.fav+(on?1:0))+'</span>'+'</span></div>'
  +(p.status==='reserved'?'<div class="meta"><span style="color:var(--price)">已预订</span></div>':'')
  +'</div></article>';}
 $$('#grid .card').forEach(card=>{
  let cardR=null,cardRaf=false;
  const cardMove=e=>{if(db.settings.motion==='reduce'||db.settings.motion==='eco')return;
   if(!cardR)cardR=card.getBoundingClientRect();
   const cx=e.clientX,cy=e.clientY;if(cardRaf)return;cardRaf=true;
   requestAnimationFrame(()=>{cardRaf=false;const r=cardR;if(!r)return;
    const x=Math.min(1,Math.max(0,(cx-r.left)/r.width)),y=Math.min(1,Math.max(0,(cy-r.top)/r.height));
    const tilt=db.settings.motion==='max'?7:4.5;/* 卡片触摸高光跟随+3D倾斜朝向手指 */
    card.classList.add('touching');
    card.style.transform='perspective(700px) rotateY('+((x-.5)*tilt*2)+'deg) rotateX('+((.5-y)*tilt*2)+'deg) scale(.99)';
    card.style.setProperty('--gx',x*100+'%');card.style.setProperty('--gy',y*100+'%');});};
  card.addEventListener('pointerdown',e=>{cardR=card.getBoundingClientRect();cardMove(e);});
  card.addEventListener('pointermove',cardMove);
  const cardEnd=()=>{cardR=null;card.classList.remove('touching');card.style.transform='';};
  card.addEventListener('pointerleave',cardEnd);card.addEventListener('pointerup',cardEnd);card.addEventListener('pointercancel',cardEnd);
  card.addEventListener('click',e=>{if(Date.now()-(window.__fxSwipeAt||0)<350)return;/* V2.8 左右滑切频道后防误开详情 */const f=e.target.closest('[data-fav]');
   if(f){e.stopPropagation();toggleFav(+f.dataset.fav,f);return;}
   openDetail(+card.dataset.id,card);});
  card.addEventListener('keydown',e=>{if(e.target.closest('[data-fav]'))return;
   if(e.key==='Enter'||e.key===' '){e.preventDefault();openDetail(+card.dataset.id,card);}});});
}
function particles(x,y){if(db.settings.motion==='reduce'||db.settings.motion==='eco')return;
 const N=db.settings.motion==='max'?14:9;for(let i=0;i<N;i++){const s=document.createElement('i');s.className='particle heart-p';s.textContent='♥';
  s.style.cssText='left:'+x+'px;top:'+y+'px;background:'+['#1677FF','#69B1FF','#0958D9','#FF7849'][i%4];
  document.body.appendChild(s);const a=i/N*Math.PI*2,d=44+Math.random()*36;
  s.animate([{transform:'translate(0,0) scale(1)',opacity:1},
   {transform:'translate('+Math.cos(a)*d+'px,'+Math.sin(a)*d+'px) scale(0)',opacity:0}],
   {duration:620,easing:'cubic-bezier(.22,1,.36,1)'}).onfinish=()=>s.remove();}}
function toggleFav(id,el){if(needLogin())return;
 const i=db.favs.indexOf(id);
 if(i>=0){db.favs.splice(i,1);toast('已取消收藏');}
 else{db.favs.push(id);buzz(14);toast('收藏成功，降价会提醒你');
  if(el){const r=el.getBoundingClientRect();particles(r.left+r.width/2,r.top+r.height/2);}}
 save();
 /* MotionLab button/heart + button/like：只更新收藏按钮与计数，不整体重绘列表 */
 const p=products.find(x=>x.id===id),on=db.favs.includes(id);
 $$('[data-fav="'+id+'"]').forEach(b=>{b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);b.textContent=on?'♥':'♡';
  b.classList.remove('heart-pop','fav-morph');void b.offsetWidth;b.classList.add('heart-pop','fav-morph');});/* 收藏空心→实心形变 */
 if(p)$$('[data-fav-count="'+id+'"]').forEach(el=>el.textContent=p.fav+(on?1:0));
 syncDetailFav();renderMe();}

/* ===== 页面：详情 ===== */
function openDetail(id,cardEl){
 cur=products.find(p=>p.id===id);if(!cur)return;
 const show=()=>{const d=$('#detail');d.hidden=false;document.body.style.top=(-lastScroll)+'px';document.body.classList.add('locked');
  $('#detailHero').style.background=grad(cur);
  $('#detailHero').innerHTML=thumbImg(cur.icon);
  $('#detailBody').innerHTML='<span class="tag" style="position:static">'+cur.cat+' · '+cur.cond+'</span>'
   +'<h2>'+esc(cur.title)+'</h2>'
   +'<div class="price" style="font-size:30px"><span>'+(cur.price?'¥'+cur.price:'免费')+'</span>'+(cur.orig?'<span class="orig">原价 ¥'+cur.orig+'</span>':'')+'</div>'
   +'<p class="desc">学长学姐自用闲置，成色如实描述。支持校内公共场所面交验货，确认无误再付款；请勿提前转账或付定金。</p>'
   +'<div class="kv"><div><span class="kv-label">学校 / 校区</span>'+cur.school+' · '+cur.campus+'</div>'
   +'<div><span class="kv-label">面交地点</span>'+cur.place+'</div>'
   +'<div><span class="kv-label">卖家</span>'+cur.seller+' ✓ 已认证</div>'
   +'<div><span class="kv-label">浏览 / 收藏</span>'+cur.views+' / '+cur.fav+'</div></div>'
   +'<button class="ghost wide" id="sellerMore">查看卖家其他在售商品</button>';
  $('#sellerMore').onclick=()=>{const seller=cur.seller;closeDetail();
   searchQ=seller;$('#search').value=seller;$('#clearSearch').hidden=false;
   db.cat='全部';db.channel='推荐';save();renderCats();
   subChip='推荐';renderSubChips();
   const mine=products.filter(p=>p.seller===seller&&p.status==='on_sale');
   toast(seller+' 共有 '+mine.length+' 件在售');render();window.scrollTo({top:0});};
  syncDetailFav();syncReserveBtn();d.scrollTop=0;
  try{history.replaceState(null,'','#p'+cur.id);}catch(e){} /* #p 直达：打开详情同步 hash */};
 if(cardEl&&db.settings.motion!=='reduce'){
  const thumb=cardEl.querySelector('.thumb'),r=thumb.getBoundingClientRect();
  const clone=document.createElement('div');clone.className='flip-clone';
  clone.style.cssText='left:'+r.left+'px;top:'+r.top+'px;width:'+r.width+'px;height:'+r.height+'px;background:'+grad(cur);
  clone.innerHTML=thumbImg(cur.icon);clone.classList.add('shared-clone');document.body.appendChild(clone);/* MotionLab trans/shared 共享元素转场 */
  clone.animate([{transform:'none',borderRadius:'20px'},
   {transform:'translate('+(innerWidth/2-r.left-r.width/2)+'px,'+(-r.top)+'px) scale('+(innerWidth/r.width)+','+(innerHeight*.46/r.height)+')',borderRadius:'0'}],
   {duration:420,easing:'cubic-bezier(.22,1,.36,1)'}).onfinish=()=>{clone.remove();show();};
 }else show();
}
function syncDetailFav(){if(!cur)return;const on=db.favs.includes(cur.id);
 const b=$('#favBtn');b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);const fi=$('#favIco');if(fi)fi.textContent=on?'♥':'♡';b.classList.remove('fav-morph');void b.offsetWidth;if(on)b.classList.add('fav-morph');}
function syncReserveBtn(){const b=$('#reserveBtn');if(!cur)return;
 if(cur.status!=='on_sale'){b.disabled=true;b.innerHTML='<span class="reserve-main">已预订</span>';}
 else if(db.user&&cur.seller===db.user.name){b.disabled=true;b.innerHTML='<span class="reserve-main">我发布的</span>';}
 else{b.disabled=false;b.innerHTML='<span class="reserve-main">预约面交</span><small class="reserve-hint">长按或轻点</small>';}}
function closeDetail(){$('#detail').hidden=true;document.body.classList.remove('locked');document.body.style.top='';window.scrollTo(0,lastScroll);
 if(/^#p\d+$/.test(location.hash)){try{history.replaceState(null,'',location.pathname+location.search);}catch(e){}}}
$('#detailBack').onclick=closeDetail;
$('#favBtn').onclick=e=>{if(cur)toggleFav(cur.id,e.currentTarget);};
$('#shareBtn').onclick=()=>{const url=location.href.split('#')[0]+'#p'+(cur?cur.id:'');
 if(navigator.clipboard)navigator.clipboard.writeText(url).then(()=>toast('演示链接已复制'));else toast(url);};
$('#detailHero').addEventListener('dblclick',e=>{if(!cur||db.favs.includes(cur.id))return;
 const h=$('#flyHeart');h.hidden=false;h.style.left=e.clientX+'px';h.style.top=e.clientY+'px';
 h.style.animation='none';void h.offsetWidth;h.style.animation='';
 setTimeout(()=>h.hidden=true,920);toggleFav(cur.id,null);});
/* MotionLab button/holdbtn 长按确认：防误触预约，键盘 Enter/Space 直接确认 */
function doReserve(slot){if(needLogin()||!cur)return;
 const r=createOrder(cur,cur.price,slot);
 if(!r.ok){toast(r.msg);syncReserveBtn();return;}
 buzz(14);toast('预约已发送，待卖家确认 · '+cur.place);render(true);closeDetail();}
(function(){const b=$('#reserveBtn');let t0=null,raf=null,done=false;
 const reset=()=>{t0=null;cancelAnimationFrame(raf);b.style.setProperty('--hold','0%');b.classList.remove('holding');};
 b.addEventListener('pointerdown',e=>{if(b.disabled)return;done=false;t0=performance.now();b.classList.add('holding');
  const step=t=>{if(t0===null)return;const k=Math.min(1,(t-t0)/650);
   b.style.setProperty('--hold',(k*100)+'%');
   if(k>=1){done=true;reset();doReserve();return;}raf=requestAnimationFrame(step);};
  raf=requestAnimationFrame(step);});
 let downAt=0;
 b.addEventListener('pointerdown',()=>{downAt=performance.now();});
 ['pointerleave','pointercancel'].forEach(ev=>b.addEventListener(ev,()=>{if(t0!==null&&!done)reset();}));
 b.addEventListener('pointerup',()=>{if(t0!==null&&!done)reset();});
 /* 轻点等价路径：二次确认弹层（面交地点+确认预约），触屏与无障碍均可；长按650ms直接预约 */
 b.addEventListener('click',e=>{if(b.disabled||done)return;
  if(needLogin())return;
  if(e.detail!==0&&performance.now()-downAt>=650)return;
  if(!cur)return;
  openReserveConfirm(cur);});})();
$('#chatBtn').onclick=()=>{if(cur)openChat(cur);};

/* ---------- sheet helpers ---------- */
let sheetReturnFocus=null;
function openSheet(html){const sh=$('#sheet'),sc=$('#scrim');
 if(sh.hidden&&document.activeElement&&document.activeElement!==document.body)sheetReturnFocus=document.activeElement;
 $('#sheetBody').innerHTML=html;
 sh.hidden=false;sc.hidden=false;sh.style.transform='';sh.style.transition='';
 requestAnimationFrame(()=>{sc.style.opacity='1';
  const f=sh.querySelector('input,button:not([disabled])');if(f&&matchMedia('(hover:hover)').matches)f.focus();});}
function closeSheet(){const sh=$('#sheet'),sc=$('#scrim');if(sh.hidden)return;
 if(sheetReturnFocus&&document.contains(sheetReturnFocus))sheetReturnFocus.focus();sheetReturnFocus=null;
 if(db.settings.motion==='reduce'){sh.hidden=true;sc.hidden=true;sc.style.opacity='';sh.style.transform='';return;}
 sh.style.transition='transform .38s cubic-bezier(.22,1,.36,1)';
 sh.style.transform='translateX(-50%) translateY(105%)';sc.style.opacity='0';
 setTimeout(()=>{sh.hidden=true;sc.hidden=true;sh.style.transform='';sh.style.transition='';sc.style.opacity='';},390);}
$('#scrim').onclick=closeSheet;
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#pubBack')){buzz(10);closeSheet();}});/* V2.6 发布页返回键：关弹层回上一视图 */
addEventListener('keydown',e=>{if(e.key==='Escape'){closeSheet();if(!$('#detail').hidden)closeDetail();}});

function openBargain(p){if(needLogin())return;
 let val=Math.round(p.price*.9);
 openSheet('<h3>我要砍价</h3><p style="color:var(--sub)">'+esc(p.title)+' · 当前 ¥'+p.price+'</p>'
  +'<div class="bargain-price" id="bp">¥'+val+'</div><div class="range-wrap"><span class="range-bubble" id="rangeBubble">¥'+val+'</span>'
  +'<input type="range" id="br" aria-label="砍价金额" min="'+Math.max(1,Math.round(p.price*.5))+'" max="'+p.price+'" value="'+val+'"></div>'
  +'<div class="stepper"><button id="stepMinus" aria-label="减一元">−</button><span id="stepVal">¥'+val+'</span><button id="stepPlus" aria-label="加一元">+</button></div>'
  +'<div class="quick"><button data-k=".95">九五折</button><button data-k=".9">九折</button><button data-k=".8">八折</button></div>'
  +'<div class="chat-input"><input id="bnum" type="number" aria-label="报价金额（元）" value="'+val+'"><button class="primary" id="bsend">发送报价</button></div>');
 const sync=v=>{val=Math.max(1,Math.min(p.price,Math.round(v)||1));
  $('#bp').textContent='¥'+val;$('#br').value=val;$('#bnum').value=val;const r=$('#br');const f=(val-r.min)/(r.max-r.min);r.style.setProperty('--fill',(f*100)+'%');const bb=$('#rangeBubble');if(bb){bb.textContent='¥'+val;bb.style.left=(f*100)+'%';}const sv=$('#stepVal');if(sv){sv.textContent='¥'+val;sv.classList.remove('step-roll');void sv.offsetWidth;sv.classList.add('step-roll');}};/* MotionLab UI 滑动选择器 */
 sync(val);$('#br').oninput=e=>sync(e.target.value);
 $('#bnum').oninput=e=>sync(e.target.value);
 $$('#sheet .quick button').forEach(b=>b.onclick=()=>sync(p.price*+b.dataset.k));
 $('#stepMinus').onclick=()=>{sync(val-1);buzz(10);};$('#stepPlus').onclick=()=>{sync(val+1);buzz(10);};
 const brEl=$('#br');brEl.addEventListener('pointerdown',()=>document.querySelector('.range-wrap').classList.add('dragging'));
 ['pointerup','pointercancel'].forEach(ev=>brEl.addEventListener(ev,()=>{document.querySelector('.range-wrap').classList.remove('dragging');buzz(10);}));
 $('#bsend').onclick=e=>successBtn(e.currentTarget,'报价已发',()=>{closeSheet();openChat(p,val);});}
function openChat(p,offer){if(needLogin())return;
 const key='p'+p.id;db.chats[key]=db.chats[key]||[
  {me:false,t:'你好，这个还在的，成色和描述一致。'}];
 if(offer)db.chats[key].push({me:true,t:'我出价 ¥'+offer+'，今天可以面交吗？',offer:offer});
 save();
 const draw=()=>{$('#chatlog').innerHTML=db.chats[key].map(m=>
   m.offer?'<div class="offer-card">报价卡片<br><b>¥'+m.offer+'</b><br><span class="kv-label">'+(m.state||'等待卖家确认')+'</span></div>'
   :'<div class="bubble'+(m.me?' me':'')+'">'+esc(m.t)+'</div>').join('');
  $('#chatlog').scrollTop=1e6;};
 openSheet('<h3>'+p.seller+' · '+esc(p.title)+'</h3><p style="color:var(--price);font-weight:700">¥'+p.price+' · '+p.place
  +' <button class="ghost" id="chatBargain" style="margin-left:8px">砍价</button></p>'
  +'<div class="chatlog" id="chatlog"></div>'
  +'<div class="quick" style="justify-content:flex-start;flex-wrap:wrap">'
  +['你好，这个还在吗？','可以便宜一点吗？','什么时候方便面交？','在哪个校区？'].map(q=>'<button>'+q+'</button>').join('')+'</div>'
  +'<div class="chat-input"><input id="cinput" aria-label="发消息" placeholder="发消息…"><button class="primary" id="csend">发送</button></div>');
 draw();
 const cb=$('#chatBargain');if(cb)cb.onclick=()=>openBargain(p);
 const send=t=>{if(!t.trim())return;db.chats[key].push({me:true,t:t});save();draw();
  setTimeout(()=>{db.chats[key].push({me:false,t:'可以的，'+p.place+'见，到了发我消息。'});save();draw();},800);};
 $('#csend').onclick=()=>{send($('#cinput').value);$('#cinput').value='';};
 $('#cinput').addEventListener('keydown',e=>{if(e.key==='Enter')$('#csend').click();});
 $$('#sheet .quick button').forEach(b=>b.onclick=()=>send(b.textContent));
 if(offer)setTimeout(()=>{const m=db.chats[key].find(x=>x.offer===offer&&!x.state);
  if(m){m.state='卖家已接受 · 预约按 ¥'+offer+' 成交';
   reserveProduct(p,offer,'confirmed','已预订（议价价）');draw();render(true);syncReserveBtn();
   toast('卖家接受报价，订单金额 ¥'+offer);}},1600);}

/* ---------- swipe 随便逛逛 ---------- */
function openSwipe(){
 let pool=products.filter(p=>p.status==='on_sale'),idx=0,history=[];
 const cardHtml=(p,depth)=>'<div class="swipe-card" data-id="'+p.id+'" style="transform:scale('+(1-depth*.05)+') translateY('+(depth*14)+'px);opacity:'+(1-depth*.25)+';z-index:'+(10-depth)+'">'
  +'<div class="thumb" style="background:'+grad(p)+'">'+thumbImg(p.icon)+'<span class="stamp like">收藏 ♥</span><span class="stamp skip">跳过</span></div>'
  +'<div class="body"><h3>'+esc(p.title)+'</h3><div class="price"><span>¥'+p.price+'</span><span class="orig">¥'+p.orig+'</span></div>'
  +'<div class="meta"><span>'+p.cond+' · '+p.campus+'</span><span>'+p.seller+'</span></div></div></div>';
 function draw(){const wrap=$('#swipeWrap');if(!wrap)return;
  wrap.innerHTML=[0,1,2].map(d=>pool[idx+d]?cardHtml(pool[idx+d],d):'').join('')
   ||'<div class="empty glass">逛完了，点撤销可以回看上一件。</div>';
  $('#swipeCount').textContent=Math.min(idx+1,pool.length)+' / '+pool.length;
  bindTop();}
 function bindTop(){const el=$('#swipeWrap .swipe-card');if(!el)return;
  let sx=0,sy=0,drag=false;
  el.addEventListener('pointerdown',e=>{drag=true;sx=e.clientX;sy=e.clientY;el.setPointerCapture(e.pointerId);});
  el.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-sx,dy=e.clientY-sy;
   el.style.transform='translate('+dx+'px,'+dy*.4+'px) rotate('+dx/18+'deg)';
   el.querySelector('.like').style.opacity=Math.max(0,dx/90);
   el.querySelector('.skip').style.opacity=Math.max(0,-dx/90);});
  el.addEventListener('pointercancel',()=>{drag=false;el.style.transition='transform .45s cubic-bezier(.22,1.36,.36,1)';el.style.transform='';});
  el.addEventListener('pointerup',e=>{drag=false;const dx=e.clientX-sx;
   if(Math.abs(dx)>90){const kind=dx>0?'like':'skip'; /* MotionLab card/swipecard 飞出 */
    el.style.transition='transform .32s cubic-bezier(.22,1,.36,1),opacity .32s';
    el.style.transform='translate('+(dx>0?innerWidth:-innerWidth)+'px,'+(e.clientY-sy)*.3+'px) rotate('+(dx>0?18:-18)+'deg)';el.style.opacity='0';
    setTimeout(()=>act(kind),db.settings.motion==='reduce'?0:300);}
   else if(Math.abs(dx)<8&&Math.abs(e.clientY-sy)<8){closeSheet();openDetail(+el.dataset.id);}
   else{el.style.transition='transform .4s cubic-bezier(.22,1.36,.36,1)';el.style.transform='';}});}
 function act(kind){const p=pool[idx];if(!p)return;history.push(idx);
  if(kind==='like'&&!db.favs.includes(p.id)){db.favs.push(p.id);save();toast('已收藏：'+p.title);}
  idx++;draw();}
 openSheet('<h3>随便逛逛 <span id="swipeCount" style="color:var(--sub);font-size:13px"></span></h3>'
  +'<div class="swipe-wrap" id="swipeWrap"></div>'
  +'<div class="swipe-actions"><button id="swSkip" aria-label="跳过">✕</button>'
  +'<button id="swUndo" aria-label="撤销">↩</button><button id="swLike" aria-label="收藏">♥</button></div>'
  +'<p style="text-align:center;color:var(--sub);margin-top:10px">左滑跳过 · 右滑收藏 · 点击看详情，不会自动下单</p>');
 draw();
 $('#swSkip').onclick=()=>act('skip');$('#swLike').onclick=()=>act('like');
 $('#swUndo').onclick=()=>{if(history.length){idx=history.pop();draw();}};}

/* ===== 页面：求购 / 消息 / 我的 ===== */
function renderWants(){$('#wantList').innerHTML=db.wants.map(w=>
 '<div class="row-card glass"><div class="thumb" style="background:linear-gradient(140deg,#3478ff,#8b5cf6)">'+thumbImg('book')+'</div>'
 +'<div><b>'+esc(w.title)+'</b><p>'+w.who+' · '+w.school+'</p></div>'
 +'<div class="sp"><span class="price" style="font-size:16px">'+esc(w.budget)+'</span><br><button class="ghost" data-reply="'+w.id+'">带商品回复</button></div></div>').join('');
 $$('#wantList [data-reply]').forEach(b=>b.onclick=()=>{if(needLogin())return;toast('已把你的在售商品发给求购同学（演示）');});}
$('#addWant').onclick=()=>{if(needLogin())return;
 openSheet('<h3>发布求购</h3><div class="chat-input"><input id="wantTitle" aria-label="想要的商品" placeholder="想要什么？如：二手显示器">'
  +'<input id="wantBudget" aria-label="预算" placeholder="预算" style="max-width:110px"></div>'
  +'<button class="primary wide" id="wantSubmit">发布</button>');
 $('#wantSubmit').onclick=e=>{const t=$('#wantTitle').value.trim();if(!t){shake($('#wantTitle'));toast('先写想要的商品');return;}
  db.wants.unshift({id:Date.now(),title:t,budget:($('#wantBudget').value.trim()||'面议'),who:db.user.name,school:'嘉兴南湖学院'});
  save();successBtn(e.currentTarget,'已发布',()=>{closeSheet();renderWants();toast('求购已发布，匹配到会站内提醒');});};};
function renderChats(){const keys=Object.keys(db.chats);
 $('#msgDot').hidden=!keys.length;$('#msgDot').textContent=keys.length||'';
 $('#chatList').innerHTML=keys.length?keys.map(k=>{const p=products.find(x=>'p'+x.id===k);if(!p)return '';
  const last=db.chats[k][db.chats[k].length-1];
  return '<div class="swipe-row"><div class="swipe-actions-row"><button data-del-chat="'+p.id+'">删除</button></div><div class="row-card glass" data-chat="'+p.id+'"><div class="thumb" style="background:'+grad(p)+'">'+thumbImg(p.icon)+'</div>'
  +'<div><b>'+p.seller+'</b><p>'+esc(last.t||('报价 ¥'+last.offer))+'</p></div>'
  +'<div class="sp"><span class="price" style="font-size:16px">¥'+p.price+'</span></div></div></div>';}).join('')
 :'<div class="empty glass">还没有聊天，去商品详情点「沟通」试试。</div>';
 $$('#chatList [data-chat]').forEach(el=>{bindSwipe(el);el.onclick=()=>{if(el.dataset.swiped)return;openChat(products.find(p=>p.id===+el.dataset.chat));};});
 $$('#chatList [data-del-chat]').forEach(b=>b.onclick=()=>{delete db.chats['p'+b.dataset.delChat];save();renderChats();toast('聊天已删除');});}
/* 列表左滑操作：跟手、松手吸附、过阈值轻震 */
function bindSwipe(el){let x0=null,dx=0,raf=false;
 el.addEventListener('pointerdown',e=>{x0=e.clientX;dx=parseFloat(el.dataset.dx||0);el.style.transition='none';});
 el.addEventListener('pointermove',e=>{if(x0===null)return;const d=Math.max(-88,Math.min(0,dx+e.clientX-x0));if(raf)return;raf=true;requestAnimationFrame(()=>{raf=false;el.style.transform='translateX('+d+'px)';el.dataset.cur=d;});});
 const end=()=>{if(x0===null)return;x0=null;const cur=parseFloat(el.dataset.cur||0);const open=cur<-44;el.dataset.dx=open?-88:0;el.dataset.swiped=open?'1':'';if(open)buzz(12);el.style.transition='transform .4s cubic-bezier(.34,1.4,.64,1)';el.style.transform='translateX('+(open?-88:0)+'px)';setTimeout(()=>delete el.dataset.swiped,350);};
 el.addEventListener('pointerup',end);el.addEventListener('pointercancel',end);}
function renderMe(){const u=db.user;
 $('#nick').textContent=u?u.name:'游客';
 $('#avatar').textContent=u?u.name[0]:'客';
 $('#profileSub').textContent=u?'嘉兴南湖学院 · 主校区':'登录后体验收藏、议价与发布';
 $('#authBadge').textContent=u?'演示账号 · 未做真实学生认证':'未登录';
 $('#loginBtn').textContent=u?u.name[0]:'客';$('#loginBtn').title=u?u.name:'验证码登录（演示）';
 const done=db.orders.length;
 $('#stats').innerHTML=[[db.favs.length,'收藏'],[done,'预约订单'],[u?products.filter(p=>p.seller===u.name&&p.status==='on_sale').length:0,'在售'],[5,'收到评价']]
  .map(s=>'<div><b data-count="'+s[0]+'">0</b><span>'+s[1]+'</span></div>').join('');
 $$('#stats [data-count]').forEach(el=>{const end=+el.dataset.count;
  if(db.settings.motion==='reduce'||db.settings.motion==='eco'){el.textContent=end;return;}
  const t0=performance.now();const tick=t=>{const k=Math.min(1,(t-t0)/650);
   el.textContent=Math.round(end*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(tick);};
  requestAnimationFrame(tick);});/* 数字滚动 countup */
 $('#meMenu').innerHTML=['我的收藏','我的预约','我的求购','毕业清仓','黑名单','意见反馈']
  .map(m=>'<button data-m="'+m+'">'+m+'<span>›</span></button>').join('');
 $$('#meMenu button').forEach(b=>b.onclick=()=>{const m=b.dataset.m;
  if(m==='我的收藏'){setPage('home');db.channel='推荐';subChip='推荐';searchQ='';renderCats();
   const favs=products.filter(p=>db.favs.includes(p.id));
   toast(favs.length?'你收藏了 '+favs.length+' 件商品':'还没有收藏');render();}
  else if(m==='毕业清仓')setChannel('毕业清仓'),setPage('home');
  else toast(m+'（演示）');});
 $$('#themeSeg button').forEach(b=>{const on=b.dataset.v===db.settings.theme;b.classList.toggle('active',on);b.setAttribute('aria-pressed',on);});
 $$('#motionSeg button').forEach(b=>{const on=b.dataset.v===db.settings.motion;b.classList.toggle('active',on);b.setAttribute('aria-pressed',on);});if(typeof renderSettingsExtra==='function')renderSettingsExtra();}
let settingsInit=false;
function applySettings(){const t=db.settings.theme;
 if(settingsInit&&db.settings.motion!=='reduce'){document.documentElement.classList.add('theme-anim');
  clearTimeout(applySettings._t);applySettings._t=setTimeout(()=>document.documentElement.classList.remove('theme-anim'),460);}
 settingsInit=true;/* 主题切换0.4s渐变，首帧不动画 */
 const dark=t==='dark'||(t==='auto'&&matchMedia('(prefers-color-scheme: dark)').matches);
 document.documentElement.dataset.theme=dark?'dark':'light';
 document.body.classList.toggle('light',!dark);
 document.body.dataset.motion=db.settings.motion;}
$('#themeSeg').onclick=e=>{const b=e.target.closest('button');if(!b)return;
 db.settings.theme=b.dataset.v;save();applySettings();renderMe();};
$('#motionSeg').onclick=e=>{const b=e.target.closest('button');if(!b)return;
 db.settings.motion=b.dataset.v;db.motionTouched=true;save();applySettings();renderMe();toast('动效等级已切换');};
function renderSettingsExtra(){const vt=$('#vibrateToggle');if(vt){const on=db.settings.vibrate!==false;vt.classList.toggle('on',on);vt.setAttribute('aria-checked',on);}const sp=String(db.settings.speed||1);$$('#speedSeg button').forEach(b=>{const on=b.dataset.v===sp;b.classList.toggle('active',on);b.setAttribute('aria-pressed',on);});document.documentElement.style.setProperty('--speed',sp);renderPageFx();}
/* V2.8 翻页动效设置：8 种全列，名称+说明，选中蓝边+勾；点选即保存+预览播放 */
function renderPageFx(){const box=$('#pageFxSeg');if(!box)return;const cur=pageFx();
 box.innerHTML=PAGE_FX.map(f=>'<button class="fx-opt'+(f[0]===cur?' active':'')+'" data-fx="'+f[0]+'" role="radio" aria-checked="'+(f[0]===cur)+'"><b>'+f[1]+'</b><small>'+f[2]+'</small></button>').join('');
 const lb=$('#fxPreviewLabel');if(lb)lb.textContent='预览 · '+(PAGE_FX.find(f=>f[0]===cur)||PAGE_FX[0])[1];const fc=$('#fxCur');if(fc)fc.textContent=(PAGE_FX.find(f=>f[0]===cur)||PAGE_FX[0])[1];}
$('#vibrateToggle').onclick=()=>{db.settings.vibrate=db.settings.vibrate===false;save();renderSettingsExtra();buzz(12);toast(db.settings.vibrate?'轻震已开启':'轻震已关闭');};
$('#speedSeg').onclick=e=>{const b=e.target.closest('button');if(!b)return;db.settings.speed=+b.dataset.v;save();renderSettingsExtra();toast('动画速度已切换');};
$('#clearCache').onclick=()=>{db.chats={};save();renderChats();toast('缓存已清理，收藏与设置保留');};
$('#licenseBtn').onclick=()=>openSheet('<h3>版本与许可证</h3><p class="demo-hint">CampusGo V2.8 · 虚构演示数据 · 不接入真实支付/短信。动效参考 MotionLab（同源改写）；小程序迁移参考 TDesign Miniprogram、微信官方 miniprogram-demo、awesome-skyline，许可证迁移前需复核（见 MIGRATION.md）。</p>');
$('#retryBtn').onclick=()=>{$('#errorState').hidden=true;showSkeleton();setTimeout(render,420);};
$('#replaySplash').onclick=()=>{db.seenSplash=false;save();location.reload();};
$('#resetData').onclick=()=>{storage.remove(KEY);location.reload();};
$('#loginBtn').onclick=()=>{if(db.user){setPage('me');}else openLogin();};
$('#schoolBtn').onclick=()=>openSheet('<h3>选择学校</h3>'
 +['嘉兴南湖学院','嘉兴学院','嘉兴职业技术学院','浙江传媒学院','杭州电子科技大学','浙江大学']
  .map(s=>'<button class="ghost wide" data-school="'+s+'">'+s+'</button>').join(''));
document.addEventListener('click',e=>{const b=e.target.closest('[data-school]');
 if(b){const sb=$('#schoolBtn');sb.querySelector('.school-full').textContent=b.dataset.school;sb.querySelector('.school-short').textContent=b.dataset.school.replace(/^嘉兴/,'');closeSheet();toast('已切换到 '+b.dataset.school+'（演示商品以南湖学院为主）');}});

/* ===== 页面：发布（中央 + 直达发布闲置弹层；迁移时拆为独立小程序页面）/ 底部导航 ===== */
const PAGE_ORDER=['home','want','msg','me'];let curPage='home';
const pageScroll={};
function setPage(name){pageScroll[curPage]=scrollY;const dir=PAGE_ORDER.indexOf(name)>=PAGE_ORDER.indexOf(curPage)?1:-1;curPage=name;
 $$('.page').forEach(p=>{const on=p.id==='page-'+name;p.classList.toggle('active',on);
  if(on){p.classList.remove('from-right','from-left');void p.offsetWidth;
   p.classList.add(dir>0?'from-right':'from-left');playPageFx(p,dir);}});/* tab切换按所选翻页动效进场 */
 $$('#dock button[data-page]').forEach(b=>{const on=b.dataset.page===name;b.classList.toggle('active',on);if(on)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');});
 buzz(10);movePill();window.scrollTo({top:pageScroll[name]||0});/* V2.1 保留各页滚动位置 */
 if(name==='want')renderWants();if(name==='msg')renderChats();if(name==='me')renderMe();}
function movePill(){const b=$('#dock button.active'),pill=$('#dockPill');if(!b)return;
 const from=parseFloat(pill.dataset.x||b.offsetLeft),to=b.offsetLeft,dist=Math.abs(to-from);
 pill.dataset.x=to;
 pill.style.transform='translateX('+to+'px) scaleX('+(1+Math.min(.55,dist/260))+')';/* 液态滑块先拉长 */
 pill.style.width=b.offsetWidth+'px';
 clearTimeout(pill._sq);pill._sq=setTimeout(()=>{pill.style.transform='translateX('+to+'px) scaleX(.94)';
  pill._sq=setTimeout(()=>pill.style.transform='translateX('+to+'px) scaleX(1)',110);},300);}/* 到达挤压回弹，可连点追赶 */
$$('#dock button[data-page]').forEach(b=>b.onclick=()=>setPage(b.dataset.page));
$('#publishBtn').onclick=()=>{buzz(10);if(needLogin())return;openPublishForm('idle');};/* V2.3 发布直达表单，无四项弹层 */
let lastY=0,dockTimer=null;
const onScroll=rafThrottle(()=>{const y=scrollY;
 if($('#detail').hidden)lastScroll=y;
 const ht=$('#homeTop');if(ht)ht.classList.toggle('scrolled',y>8);/* 吸顶区滚动加阴影 */
 const dy=y-lastY;/* V2.3 快速下滑隐藏底栏，上滑/回顶/停900ms恢复 */
 if(y<80||dy<-4)$('#dock').classList.remove('hide');
 else if(dy>14&&y>320)$('#dock').classList.add('hide');
 clearTimeout(dockTimer);dockTimer=setTimeout(()=>$('#dock').classList.remove('hide'),900);
 lastY=y;
 const k=Math.min(1,Math.max(0,y/140));
 document.documentElement.style.setProperty('--shrink',k.toFixed(3));/* 顶栏随滚动连续收缩 */
 if(db.settings.motion==='max'||db.settings.motion==='std')
  document.documentElement.style.setProperty('--parallax',(Math.min(30,y*.04)).toFixed(1)+'px');});/* 光晕视差≤30px */
addEventListener('scroll',onScroll,{passive:true});
let rzT;addEventListener('resize',()=>{movePill();moveIndicator();clearTimeout(rzT);rzT=setTimeout(render,200);});


/* MotionLab button/ripple 水波纹（委托，触屏生效） */
document.addEventListener('pointerdown',e=>{
 if(db.settings.motion==='reduce'||db.settings.motion==='eco')return;
 const t=e.target.closest('button,.entry,.row-card');if(!t)return;/* 水波纹从触摸点扩散 */
 const r=t.getBoundingClientRect(),d=Math.max(r.width,r.height);
 const sp=document.createElement('span');sp.className='ripple';
 sp.style.cssText='width:'+d+'px;height:'+d+'px;left:'+(e.clientX-r.left-d/2)+'px;top:'+(e.clientY-r.top-d/2)+'px';
 t.appendChild(sp);setTimeout(()=>sp.remove(),600);});
/* MotionLab trans/pullrefresh 下拉刷新（首页顶部下拉，骨架屏后重渲染） */
(function(){let y0=null,pulling=false;
 addEventListener('touchstart',e=>{if(scrollY<=0&&$('#page-home').classList.contains('active')&&$('#detail').hidden)y0=e.touches[0].clientY;},{passive:true});
 addEventListener('touchmove',e=>{if(y0===null)return;const dy=e.touches[0].clientY-y0;
  if(dy>24){pulling=true;const h=$('#pullHint');h.classList.add('show');h.classList.toggle('ready',dy>84);
   h.textContent=dy>84?'↑ 松开刷新':'↓ 下拉刷新';}},{passive:true});
 addEventListener('touchend',()=>{if(pulling&&$('#pullHint').classList.contains('ready')){
   $('#pullHint').textContent='刷新中…';showSkeleton();
   setTimeout(()=>{render();toast('已刷新');$('#pullHint').classList.remove('show','ready');},650);}
  else $('#pullHint').classList.remove('show','ready');
  y0=null;pulling=false;});})();
/* 触底加载分页（IntersectionObserver，演示数据分页） */
new IntersectionObserver(es=>{if(es[0].isIntersecting&&$('#page-home').classList.contains('active')){
 const total=filtered().length;
 if(shown<total){shown+=PAGE;render(true);}}},{rootMargin:'320px'}).observe($('#loadMore'));
$('#emptyReset').onclick=()=>{searchQ='';$('#search').value='';$('#clearSearch').hidden=true;db.cat='全部';db.channel='推荐';subChip='推荐';save();renderCats();renderActiveFilters();render();};

/* init */
applySettings();renderCats();showSkeleton();setTimeout(render,db.settings.motion==='reduce'?0:520);renderWants();renderChats();renderMe();
/* #p 直达详情：分享链接打开即定位商品；hash 清除则关闭详情 */
function openFromHash(){const m=location.hash.match(/^#p(\d+)$/);
 if(m){const id=+m[1];if(products.some(p=>p.id===id)){if(!cur||cur.id!==id||$('#detail').hidden)openDetail(id);}
  else toast('链接里的商品不存在（演示数据）');}
 else if(!$('#detail').hidden)closeDetail();}
addEventListener('hashchange',openFromHash);
setTimeout(openFromHash,db.settings.motion==='reduce'?60:600);
requestAnimationFrame(()=>{movePill();moveIndicator();});

/* ===== 迭代第3组 MotionLab ===== */
/* MotionLab nav/dock + button/magnetic：仅桌面精细指针，移动端关闭 */
if(matchMedia('(hover:hover) and (pointer:fine)').matches){
 const dock=$('#dock');
 dock.addEventListener('pointermove',e=>{if(db.settings.motion==='reduce'||db.settings.motion==='eco')return;
  $$('#dock button').forEach(b=>{const r=b.getBoundingClientRect(),d=Math.abs(e.clientX-(r.left+r.width/2));
   const k=Math.max(0,1-d/110);b.style.setProperty('--mag',(1+k*.22).toFixed(3));b.style.setProperty('--lift',(-k*6).toFixed(1)+'px');});});
 dock.addEventListener('pointerleave',()=>$$('#dock button').forEach(b=>{b.style.removeProperty('--mag');b.style.removeProperty('--lift');}));
 /* MotionLab card/tilt 桌面倾斜已在卡片 pointermove(mouse) 实现，移动端不启用 */
}
/* MotionLab trans/drawer + trans/spring：抽屉手势跟随、遮罩同步、按速度甩关/弹回 */
(function(){const sheet=$('#sheet'),scrim=$('#scrim');
 let y0=null,dy=0,lastY=0,lastT=0,vel=0,h=1,raf=false;
 sheet.addEventListener('pointerdown',e=>{
  if(!e.target.closest('.sheet-handle')&&e.target!==sheet)return;
  y0=lastY=e.clientY;lastT=performance.now();dy=0;vel=0;h=sheet.offsetHeight||1;
  sheet.style.transition='none';sheet.setPointerCapture&&e.pointerId!==undefined&&sheet.setPointerCapture(e.pointerId);});
 sheet.addEventListener('pointermove',e=>{if(y0===null)return;
  const now=performance.now(),dt=Math.max(1,now-lastT);
  vel=(e.clientY-lastY)/dt;lastY=e.clientY;lastT=now;
  dy=Math.max(0,e.clientY-y0);if(raf)return;raf=true;
  requestAnimationFrame(()=>{raf=false;if(y0===null)return;
   sheet.style.transform='translateX(-50%) translateY('+dy+'px)';/* 拖多少跟多少，只transform */
   scrim.style.opacity=String(Math.max(0,1-dy/(h*.85)));});});/* 遮罩透明度同步 */
 const end=()=>{if(y0===null)return;y0=null;
  if(vel>.55||dy>h*.45){buzz(12);closeSheet();}/* 快速下甩/过半关闭 */
  else{sheet.style.transition='transform .5s cubic-bezier(.34,1.4,.64,1)';
   sheet.style.transform='translateX(-50%) translateY(0)';scrim.style.opacity='1';
   setTimeout(()=>{sheet.style.transition='';},520);}};/* 未过半弹性弹回 */
 sheet.addEventListener('pointerup',end);sheet.addEventListener('pointercancel',end);})();

/* ===== 丝滑加强版 ===== */
/* 详情边缘滑动返回：左边缘24px起手跟手，底层视差，松手按速度决定 */
(function(){const d=$('#detail');let x0=null,dx=0,lastX=0,lastT=0,vel=0,raf=false;
 d.addEventListener('pointerdown',e=>{if(e.clientX>28||d.hidden)return;
  x0=lastX=e.clientX;lastT=performance.now();dx=0;vel=0;d.style.transition='none';});
 d.addEventListener('pointermove',e=>{if(x0===null)return;
  const now=performance.now();vel=(e.clientX-lastX)/Math.max(1,now-lastT);
  lastX=e.clientX;lastT=now;dx=Math.max(0,e.clientX-x0);if(raf)return;raf=true;
  requestAnimationFrame(()=>{raf=false;if(x0===null)return;
   d.style.transform='translateX('+dx+'px)';
   d.style.opacity=String(1-Math.min(.35,dx/innerWidth*.5));
   document.querySelector('main').style.transform='translateX('+(-24+dx*.08)+'px)';});});
 const end=()=>{if(x0===null)return;const go=vel>.5||dx>innerWidth*.38;x0=null;
  d.style.transition='transform .38s cubic-bezier(.22,1,.36,1),opacity .38s';
  document.querySelector('main').style.transition='transform .38s cubic-bezier(.22,1,.36,1)';
  document.querySelector('main').style.transform='';
  if(go){buzz(12);d.style.transform='translateX(105%)';d.style.opacity='0';
   setTimeout(()=>{closeDetail();d.style.transform='';d.style.opacity='';d.style.transition='';},390);}
  else{d.style.transform='';d.style.opacity='';
   setTimeout(()=>{d.style.transition='';},400);}};
 d.addEventListener('pointerup',end);d.addEventListener('pointercancel',end);})();
/* toast 上滑手动 dismiss（队列继续下一条） */
(function(){const t=$('#toast');let y0=null;
 t.addEventListener('pointerdown',e=>y0=e.clientY);
 t.addEventListener('pointermove',e=>{if(y0!==null&&y0-e.clientY>36){y0=null;clearTimeout(t._h);
  t.classList.add('toast-out');setTimeout(nextToast,200);}});})();
/* 低帧自动降级：持续<45fps 降一档并记住（不覆盖用户手动简洁） */
(function(){if(db.lowFps){document.body.classList.add('lowfps');return;}
 let frames=0,t0=performance.now(),slow=0;
 const loop=t=>{frames++;
  if(t-t0>=1000){const fps=frames*1000/(t-t0);frames=0;t0=t;
   if(fps<45&&document.visibilityState==='visible'){if(++slow>=3){
    db.lowFps=true;document.body.classList.add('lowfps');
    if(db.settings.motion==='max')db.settings.motion='std';
    else if(db.settings.motion==='std')db.settings.motion='eco';
    save();applySettings();renderMe();toast('检测到帧率较低，已自动降低动效保流畅');return;}}
   else slow=0;}
  if(t<30000)requestAnimationFrame(loop);};
 requestAnimationFrame(loop);})();
/* 离屏暂停：切后台停光晕呼吸/视差，回前台恢复（性能规范） */
document.addEventListener('visibilitychange',()=>{document.body.classList.toggle('offscreen',document.hidden);});

/* ================================================================
   CampusGo V2.1 商业级移动端（演示数据，不接真实支付）
   分层（小程序迁移准备，见 MIGRATION.md）：
   - 数据层 Data：products / db.orders / db.wants / db.chats（字段固定）
   - 存储层 Storage：storage.get/set/remove（迁移换 wx.getStorageSync）
   - 接口层 Api：api.* 本地演示实现（迁移换 wx.request / 云函数，签名不变）
   - 业务层 Service：状态机 createOrder/transitionOrder、求购匹配 matchWant、
     搜索别名 matchQuery、面交重合 overlapSlots、信用 creditOf
   - 渲染层 View：render/open 函数 只读业务层结果，不直连存储细节
   - 平台层 Platform：登录 loginAs、上传 compressImage、分享 shareProduct、
     通知 notify（迁移分别换 wx.login / wx.chooseMedia+uploadFile /
     onShareAppMessage / 订阅消息）
   ================================================================ */
window.__seenCards=new Set();
const MEET_PLACES=['图书馆门口','教学楼A座大厅','食堂二楼','南门停车区','体育馆门口','快递站旁'];
const TIME_SLOTS=['今天 12:30','今天 17:30','今天 19:00','明天 12:30','明天 17:30','明天 19:00'];
const IDENTITIES={buyer:{id:2,name:'小林同学',username:'alice',account:'alice',school:'嘉兴南湖学院',campus:'主校区',auth_status:'demo'},
 seller:{id:3,name:'阿哲',username:'azhe',account:'azhe',school:'嘉兴南湖学院',campus:'主校区',auth_status:'demo'}};
function ensureDb(){
 db.identity=db.identity||'buyer';
 db.searchHistory=Array.isArray(db.searchHistory)?db.searchHistory:[];
 db.notifications=Array.isArray(db.notifications)?db.notifications:[];
 db.chatMeta=(db.chatMeta&&typeof db.chatMeta==='object')?db.chatMeta:{};
 db.chatUnread=(db.chatUnread&&typeof db.chatUnread==='object')?db.chatUnread:{};
 db.priceAlerts=Array.isArray(db.priceAlerts)?db.priceAlerts:[];
 db.blacklist=Array.isArray(db.blacklist)?db.blacklist:[];
 db.reports=Array.isArray(db.reports)?db.reports:[];
 db.reviews=Array.isArray(db.reviews)?db.reviews:[];
 db.history=Array.isArray(db.history)?db.history:[];
 db.feedbacks=Array.isArray(db.feedbacks)?db.feedbacks:[];
 db.draft=db.draft||null;db.clearance=db.clearance||null;
 db.settings.intensity=db.settings.intensity||'std';
 if(!PAGE_FX.some(f=>f[0]===db.settings.pageFx))db.settings.pageFx='slide';
 db.wants.forEach(w=>{w.status=w.status||'open';w.cat=w.cat||'全部';w.campus=w.campus||'主校区';
  if(w.budgetNum==null){const m=String(w.budget||'').match(/\d+/);w.budgetNum=m?+m[0]:0;}
  w.expiresAt=w.expiresAt||new Date(Date.now()+7*864e5).toISOString();});
 db.orders.forEach(o=>{o.stage=o.stage||(o.status==='cancelled'?'cancelled':o.status==='confirmed'?'confirmed':'pending');
  o.buyer=o.buyer||'小林同学';o.expiresAt=o.expiresAt||new Date(Date.now()+864e5).toISOString();});
 checkOrderTimeouts(false);
}
const api={ /* 接口层：本地演示实现，迁移时替换为真实请求，调用方不变 */
 listProducts:()=>products, save:()=>save(),
 publishProduct:p=>{products.unshift(p);db.myProducts.unshift(p);save();return p;}};
function notify(type,title,body,productId){ensureDbLite();
 db.notifications.unshift({id:Date.now()+Math.random(),type:type,title:title,body:body||'',
  productId:productId||null,read:false,at:new Date().toISOString()});
 db.notifications=db.notifications.slice(0,60);save();syncMsgBadge();}
function ensureDbLite(){if(!Array.isArray(db.notifications))db.notifications=[];}
function unreadCount(){ensureDbLite();
 const n=db.notifications.filter(x=>!x.read).length;
 const c=Object.values(db.chatUnread||{}).reduce((a,b)=>a+(+b||0),0);
 return n+c;}
function syncMsgBadge(){const n=unreadCount();const d=$('#msgDot');
 if(d){d.hidden=n===0;d.textContent=n>99?'99+':(n||'');}
 const bb=$('#bellBadge');if(bb){bb.hidden=n===0;bb.textContent=n>99?'99+':(n||'');}} /* 真实未读，无消息无假红点 */

/* ---------- 搜索：别名/模糊/组合筛选 ---------- */
/* ALIAS 已提前定义于文件顶部（初始化期求购匹配要用） */
function expandQuery(q){const toks=String(q||'').toLowerCase().split(/\s+/).filter(Boolean);
 const out=[];toks.forEach(t=>{out.push(t);if(ALIAS[t])ALIAS[t].toLowerCase().split(/\s+/).forEach(x=>out.push(x));});
 return out;}
function matchQuery(p,q){const toks=String(q||'').toLowerCase().split(/\s+/).filter(Boolean);
 if(!toks.length)return true;
 const hay=(p.title+' '+p.cat+' '+p.place+' '+p.seller+' '+p.cond+' '+p.school+' '+p.campus+' '+(p.tags||[]).join(' ')).toLowerCase();
 return toks.every(t=>{if(hay.includes(t))return true;
  const al=ALIAS[t];if(al&&al.toLowerCase().split(/\s+/).some(x=>hay.includes(x)))return true;
  /* 模糊：字符顺序子序列（如 高等数 学） */
  let i=0;for(const ch of hay){if(ch===t[i])i++;if(i>=t.length)return true;}return false;});}
/* FILTERS 已提前定义于文件顶部 */
function textbookMeta(p){const t=p.title;
 return{course:/高等数学/.test(t)?'高等数学':/线性代数/.test(t)?'线性代数':/英语/.test(t)?'大学英语':
  /数据结构/.test(t)?'数据结构':/物理/.test(t)?'大学物理':/概率/.test(t)?'概率论':/政治/.test(t)?'考研政治':'通识课程',
  major:/数据结构/.test(t)?'计算机':/政治/.test(t)?'考研':'理工类',
  grade:/高等数学|英语|物理/.test(t)?'大一':/数据结构|概率/.test(t)?'大二':'通用',
  version:/第七版/.test(t)?'同济第七版':/2024/.test(t)?'2024版':'通用版',
  isbn:'978-7-04-'+String(100000+p.id*137).slice(0,6)+'-'+(p.id%10),
  notes:p.id%3===0?'有笔记':p.id%3===1?'少量划线':'无笔记'};}
function applyFilters(list){let out=list;
 if(FILTERS.min!=='')out=out.filter(p=>p.price>=+FILTERS.min);
 if(FILTERS.max!=='')out=out.filter(p=>p.price<=+FILTERS.max);
 if(FILTERS.campus)out=out.filter(p=>p.campus===FILTERS.campus);
 if(FILTERS.cond)out=out.filter(p=>p.cond===FILTERS.cond);
 if(FILTERS.area)out=out.filter(p=>String(p.place||'').includes(FILTERS.area));/* V2.6 交易地点区域 */
 const tb=['course','major','grade','version','isbn','notes'].filter(k=>FILTERS[k]);
 if(tb.length)out=out.filter(p=>{if(p.cat!=='教材书籍')return false;const m=textbookMeta(p);
  return tb.every(k=>String(m[k]).includes(FILTERS[k]));});
 return out;}
function activeFilterCount(){return Object.values(FILTERS).filter(v=>v!=='').length
 +(db.cat&&db.cat!=='全部'?1:0)+(sortVal!=='new'?1:0);}
function renderActiveFilters(){const box=$('#activeFilters');if(!box)return;
 const items=Object.entries(FILTERS).filter(([,v])=>v!=='');
 if(db.cat&&db.cat!=='全部')items.unshift(['__cat',db.cat]);
 if(sortVal!=='new')items.push(['__sort',SORTS.find(s=>s[0]===sortVal)[1]]);
 if(!CHANNELS.includes(db.channel))items.unshift(['__channel',db.channel]);
 box.hidden=!items.length;
 box.innerHTML=items.map(([k,v])=>'<button data-clear-filter="'+k+'">'
  +({min:'≥¥',max:'≤¥',campus:'',cond:'',area:'区域:',course:'课程:',major:'专业:',grade:'',version:'',isbn:'ISBN:',notes:'',__cat:'分类:',__sort:'排序:',__channel:'频道:'}[k])+esc(v)+' ×</button>').join('')
  +(items.length?'<button data-clear-filter="__all">清空筛选</button>':'');
 box.querySelectorAll('[data-clear-filter]').forEach(b=>b.onclick=()=>{
  const k=b.dataset.clearFilter;
  if(k==='__all'){Object.keys(FILTERS).forEach(x=>FILTERS[x]='');db.cat='全部';sortVal='new';if(!CHANNELS.includes(db.channel))db.channel='推荐';subChip=deriveSub();save();renderCats();}
  else if(k==='__cat'){db.cat='全部';subChip=deriveSub();save();renderCats();}
  else if(k==='__sort'){sortVal='new';}
  else if(k==='__channel'){setChannel('推荐');return;}
  else FILTERS[k]='';renderActiveFilters();render();});}
function openFilterSheet(){
 const conds=['','全新','九五新','九成新','八五新','八成新','七五新','七成新'];
 openSheet('<h3>筛选与排序 <small class="filter-match">约 '+filtered().length+' 件匹配</small></h3><div class="form-grid">'
 +'<div class="form-2"><label>分类<select id="fCat">'+CATS.map(c=>'<option '+(db.cat===c?'selected':'')+'>'+c+'</option>').join('')+'</select></label>'
 +'<label>排序<select id="fSort">'+SORTS.map(s=>'<option value="'+s[0]+'" '+(sortVal===s[0]?'selected':'')+'>'+s[1]+'</option>').join('')+'</select></label></div>'
 +'<div class="form-2"><label>最低价（元）<input id="fMin" type="number" inputmode="numeric" value="'+FILTERS.min+'" placeholder="不限"></label>'
 +'<label>最高价（元）<input id="fMax" type="number" inputmode="numeric" value="'+FILTERS.max+'" placeholder="不限"></label></div>'
 +'<div class="form-2"><label>校区<select id="fCampus"><option value="">全部校区</option>'
 +['主校区','东校区'].map(c=>'<option '+(FILTERS.campus===c?'selected':'')+'>'+c+'</option>').join('')+'</select></label>'
 +'<label>成色<select id="fCond">'+conds.map(c=>'<option value="'+c+'" '+(FILTERS.cond===c?'selected':'')+'>'+(c||'全部成色')+'</option>').join('')+'</select></label></div>'
 +'<div><span class="filter-label">价格上限</span><div class="chip-row" id="fPriceChips">'+[0,10,30,50,100].map(v=>'<button type="button" data-price-chip="'+v+'" class="'+((FILTERS.max===(v?String(v):''))?'on':'')+'">'+(v===0?'不限':v+'元以内')+'</button>').join('')+'</div></div>'
 +'<div><span class="filter-label">交易地点区域</span><div class="chip-row" id="fAreaChips">'+['全部区域','图书馆','食堂','教学楼','体育馆','宿舍','其他'].map(v=>'<button type="button" data-area-chip="'+v+'" class="'+(((FILTERS.area||'全部区域')===v)?'on':'')+'">'+v+'</button>').join('')+'</div></div>'
 +'<h4 style="margin-top:6px">教材专区筛选（课程 / 专业 / 年级 / 版本 / ISBN / 笔记）</h4>'
 +'<div class="form-2"><label>课程<input id="fCourse" value="'+esc(FILTERS.course)+'" placeholder="如 高等数学"></label>'
 +'<label>专业<input id="fMajor" value="'+esc(FILTERS.major)+'" placeholder="如 计算机"></label></div>'
 +'<div class="form-2"><label>年级<select id="fGrade"><option value="">全部年级</option>'
 +['大一','大二','通用'].map(c=>'<option '+(FILTERS.grade===c?'selected':'')+'>'+c+'</option>').join('')+'</select></label>'
 +'<label>版本<input id="fVersion" value="'+esc(FILTERS.version)+'" placeholder="如 同济第七版"></label></div>'
 +'<div class="form-2"><label>ISBN<input id="fIsbn" value="'+esc(FILTERS.isbn)+'" placeholder="978-7-04-…"></label>'
 +'<label>笔记情况<select id="fNotes"><option value="">不限</option>'
 +['有笔记','少量划线','无笔记'].map(c=>'<option '+(FILTERS.notes===c?'selected':'')+'>'+c+'</option>').join('')+'</select></label></div>'
 +'</div><div class="filter-actions"><button class="ghost" id="fClear">重置</button>'
 +'<button class="ghost" id="fCancel">取消</button>'
 +'<button class="primary" id="fApply">查看 '+filtered().length+' 件</button></div>');
 $$('#fPriceChips [data-price-chip]').forEach(c=>c.onclick=()=>{const v=c.dataset.priceChip;
  $('#fMax').value=v==='0'?'':v;$$('#fPriceChips button').forEach(x=>x.classList.toggle('on',x===c));});
 $$('#fAreaChips [data-area-chip]').forEach(c=>c.onclick=()=>{FILTERS.area=c.dataset.areaChip==='全部区域'?'':c.dataset.areaChip;
  $$('#fAreaChips button').forEach(x=>x.classList.toggle('on',x===c));});
 $('#fCancel').onclick=()=>closeSheet();
 $('#fApply').onclick=()=>{db.cat=$('#fCat').value;sortVal=$('#fSort').value;save();FILTERS.min=$('#fMin').value;FILTERS.max=$('#fMax').value;
  FILTERS.campus=$('#fCampus').value;FILTERS.cond=$('#fCond').value;
  FILTERS.course=$('#fCourse').value.trim();FILTERS.major=$('#fMajor').value.trim();
  FILTERS.grade=$('#fGrade').value;FILTERS.version=$('#fVersion').value.trim();
  FILTERS.isbn=$('#fIsbn').value.trim();FILTERS.notes=$('#fNotes').value;
  if(tbActive())db.cat='教材书籍';subChip=deriveSub();save();renderCats();
  closeSheet();renderActiveFilters();render();toast('筛选已应用');};
 function tbActive(){return ['course','major','grade','version','isbn','notes'].some(k=>FILTERS[k]);}
 $('#fClear').onclick=()=>{Object.keys(FILTERS).forEach(k=>FILTERS[k]='');db.cat='全部';sortVal='new';subChip=deriveSub();save();renderCats();
  closeSheet();renderActiveFilters();render();};}

/* ---------- 交易状态机 ---------- */
const STAGE_LABEL={pending:'待卖家确认',confirmed:'待线下面交',completed:'已完成待评价',
 reviewed:'已完成',cancelled:'已取消',timeout:'预约超时已释放',no_show:'爽约已记录'};
const ACTIVE_STAGES=['pending','confirmed'];
function activeOrderFor(pid){return db.orders.find(o=>o.product_id===pid&&ACTIVE_STAGES.includes(o.stage));}
function createOrder(p,price,slot){
 ensureDb();
 if(!db.user)return{ok:false,msg:'先登录再操作'};
 if(p.seller===db.user.name)return{ok:false,msg:'不能预约自己发布的商品'};
 if(p.status==='sold')return{ok:false,msg:'该商品已售出'};
 const exist=activeOrderFor(p.id);
 if(exist)return{ok:false,msg:exist.buyer===db.user.name?'你已预约过这件商品':'该商品已被其他同学锁定，不能同时预约'};
 const o={id:Date.now(),product_id:p.id,buyer:db.user.name,buyer_id:db.user.id,seller:p.seller,
  price:price,stage:'pending',status:'pending',state:STAGE_LABEL.pending,
  slot:slot||'',place:p.place,created_at:new Date().toISOString(),
  expiresAt:new Date(Date.now()+864e5).toISOString(),buyerDone:false,sellerDone:false,
  buyerReview:null,sellerReview:null,free:p.price===0};
 db.orders.unshift(o);p.status='reserved';
 if(!db.reservedIds.includes(p.id))db.reservedIds.push(p.id);
 save();notify('reserve','新的预约',db.user.name+' 预约了「'+p.title+'」'+(slot?' · '+slot:''),p.id);
 syncAll();return{ok:true,order:o};}
function unlockProduct(p){if(!p)return;if(p.status==='reserved')p.status='on_sale';
 db.reservedIds=db.reservedIds.filter(id=>id!==p.id);}
function transitionOrder(o,action,extra){
 const p=products.find(x=>x.id===o.product_id);
 const me=db.user?db.user.name:'';
 const isBuyer=me===o.buyer,isSeller=me===o.seller;
 const fail=msg=>{toast(msg);return false;};
 if(action==='confirm'){if(!isSeller)return fail('只有卖家可以确认预约（切到卖家身份试试）');
  if(o.stage!=='pending')return fail('当前状态不能确认');o.stage='confirmed';}
 else if(action==='reschedule'){if(!isSeller&&!isBuyer)return fail('只有交易双方可以改期');
  if(!ACTIVE_STAGES.includes(o.stage))return fail('当前状态不能改期');o.slot=extra||o.slot;o.stage='confirmed';}
 else if(action==='cancel'){if(!isBuyer&&!isSeller)return fail('只有交易双方可以取消');
  if(!ACTIVE_STAGES.includes(o.stage))return fail('当前状态不能取消');
  o.stage='cancelled';o.status='cancelled';unlockProduct(p);}
 else if(action==='timeout'){if(o.stage!=='pending')return fail('只有待确认预约会超时');
  o.stage='timeout';o.status='cancelled';unlockProduct(p);}
 else if(action==='no_show'){if(!isBuyer&&!isSeller)return fail('只有交易双方可以反馈爽约');
  if(o.stage!=='confirmed')return fail('确认面交后才能反馈爽约');
  o.stage='no_show';o.noShowBy=isBuyer?o.seller:o.buyer;unlockProduct(p);}
 else if(action==='complete'){if(!isBuyer&&!isSeller)return fail('只有交易双方可以确认完成');
  if(o.stage!=='confirmed')return fail('卖家确认预约后才能完成面交');
  if(isBuyer)o.buyerDone=true;if(isSeller)o.sellerDone=true;
  if(o.buyerDone&&o.sellerDone){o.stage='completed';if(p){p.status='sold';
   db.reservedIds=db.reservedIds.filter(id=>id!==p.id);syncBundleSold(p);}}
  else toast('已确认，等待对方确认完成');}
 else if(action==='relist'){if(!isSeller)return fail('只有卖家可以重新上架');
  if(!['cancelled','timeout','no_show'].includes(o.stage))return fail('当前状态不能重新上架');
  unlockProduct(p);if(p)p.status='on_sale';toast('已重新上架');}
 else return fail('未知操作');
 o.state=STAGE_LABEL[o.stage]||o.stage;save();
 notify('order','预约状态更新','「'+(p?p.title:'商品')+'」'+o.state,o.product_id);
 syncAll();return true;}
function checkOrderTimeouts(announce){let changed=false;
 (db.orders||[]).forEach(o=>{if(o.stage==='pending'&&o.expiresAt&&Date.now()>Date.parse(o.expiresAt)){
  o.stage='timeout';o.status='cancelled';o.state=STAGE_LABEL.timeout;changed=true;
  const p=products.find(x=>x.id===o.product_id);unlockProduct(p);}});
 if(changed){save();if(announce)toast('有预约已超时释放');}}
function syncBundleSold(p){(p.bundleIds||[]).forEach(id=>{const it=products.find(x=>x.id===id);
 if(it)it.status='sold';});}
function syncAll(){render(true);renderMe();renderChats();renderWants();syncMsgBadge();
 if(cur&&!$('#detail').hidden)syncReserveBtn();}
function overlapSlots(a,b){return (a||[]).filter(s=>(b||[]).includes(s));}
function creditOf(name){ensureDb();
 const sold=db.orders.filter(o=>o.seller===name&&['completed','reviewed'].includes(o.stage)).length;
 const bought=db.orders.filter(o=>o.buyer===name&&['completed','reviewed'].includes(o.stage)).length;
 const noShow=db.orders.filter(o=>o.noShowBy===name).length;
 const seedReviews=seedReviewsFor(name);
 const myReviews=db.reviews.filter(r=>r.to===name);
 const all=seedReviews.concat(myReviews);
 const avg=all.length?(all.reduce((a,r)=>a+r.stars,0)/all.length):0;
 const score=Math.max(60,Math.min(100,Math.round(88+sold*2+bought+(avg? (avg-4.5)*6:0)-noShow*12)));
 return{sold:sold,bought:bought,noShow:noShow,reviews:all,avg:avg,score:score};}
function seedReviewsFor(name){const base={'小林同学':[['一颗橙子',5,'面交准时，书保存得很好'],['大卫',5,'描述属实，沟通顺畅']],
 '阿哲':[['Emma',5,'鼠标和描述一致，验货很耐心'],['小林同学',4,'地点好找，稍微等了几分钟']],
 '一颗橙子':[['小林同学',5,'教材笔记很全']],'大卫':[['阿哲',5,'耳机成色不错']],
 'Emma':[['一颗橙子',5,'衣服几乎全新']],'校易集管理员':[['小林同学',5,'官方演示账号']]}[name]||[];
 return base.map((r,i)=>({from:r[0],to:name,stars:r[1],text:r[2],seed:true,at:''}));}

/* ---------- 详情 V2.1：轮播/全屏缩放/参数/评价/相似/价格记录 ---------- */
let carouselIdx=0;
function productSlides(p){
 if(p.images&&p.images.length)return p.images.map((src,i)=>({img:src,label:'实拍图 '+(i+1)}));
 return[{icon:p.icon,label:'商品图（演示占位插图）'},{icon:p.icon,label:'成色细节（演示）'},{icon:'box',label:'面交地点 · '+p.place}];}
function priceHistory(p){const base=p.orig&&p.orig>p.price?p.orig:Math.round(p.price*1.25)||p.price;
 const pts=[base,Math.round(base*.92),Math.round((base+p.price)/2),p.price].filter((v,i,a)=>i===0||v!==a[i-1]);
 return pts.length>1?pts:[p.price,p.price];}
function flawText(p){return {'全新':'全新未拆封，无瑕疵。','九五新':'仅试用，几乎无使用痕迹。',
 '九成新':'轻微使用痕迹，功能完好，无明显划痕。','八五新':'边角轻微磨损，不影响使用。',
 '八成新':'有正常使用痕迹，功能完好，面交可验。','七五新':'磨损较明显，已在价格中体现。',
 '七成新':'使用痕迹明显，适合预算有限同学，面交验货。'}[p.cond]||'成色如实描述，面交验货。';}
function paramRows(p){const rows=[['分类',p.cat],['成色',p.cond],['学校 / 校区',p.school+' · '+p.campus],
 ['面交地点',p.place],['发布时间',p.days===0?'今天':p.days+' 天前'],['浏览 / 收藏',p.views+' / '+p.fav]];
 if(p.cat==='教材书籍'){const m=textbookMeta(p);
  rows.push(['课程',m.course],['专业',m.major],['年级',m.grade],['版本',m.version],['ISBN',m.isbn],['笔记情况',m.notes]);}
 if(p.params)Object.entries(p.params).forEach(([k,v])=>{if(v)rows.push([k,v]);});
 return rows;}
function openDetail(id,cardEl){
 ensureDb();cur=products.find(p=>p.id===id);if(!cur)return;
 if(db.user){db.history=[cur.id].concat(db.history.filter(x=>x!==cur.id)).slice(0,30);save();}
 carouselIdx=0;
 const show=()=>{const d=$('#detail');d.hidden=false;
  document.body.classList.add('detail-open');
  document.body.style.top=(-lastScroll)+'px';document.body.classList.add('locked');
  const slides=productSlides(cur);
  $('#detailHero').style.background=grad(cur);
  $('#detailHero').innerHTML='<div class="carousel"><div class="carousel-track" id="carTrack">'
   +slides.map(s=>'<div class="carousel-slide" style="background:'+grad(cur)+'">'
     +(s.img?'<img src="'+s.img+'" alt="'+esc(s.label)+'" style="max-width:100%;max-height:100%;object-fit:contain">':thumbImg(s.icon))
     +'<span class="tag" style="top:auto;bottom:52px">'+esc(s.label)+'</span></div>').join('')
   +'</div><div class="carousel-dots" id="carDots">'+slides.map((_,i)=>'<i class="'+(i===0?'on':'')+'"></i>').join('')+'</div></div>';
  const track=$('#carTrack');let sx=null;
  track.addEventListener('pointerdown',e=>{sx=e.clientX;});
  track.addEventListener('pointerup',e=>{if(sx===null)return;const dx=e.clientX-sx;sx=null;
   if(Math.abs(dx)<36){openViewer(cur,carouselIdx);return;}
   carouselIdx=Math.max(0,Math.min(slides.length-1,carouselIdx+(dx<0?1:-1)));
   track.style.transform='translateX('+(-carouselIdx*100)+'%)';
   $$('#carDots i').forEach((el,i)=>el.classList.toggle('on',i===carouselIdx));buzz(8);});
  const credit=creditOf(cur.seller);
  const hist=priceHistory(cur);const hMax=Math.max.apply(null,hist.concat([1]));
  const similar=products.filter(p=>p.id!==cur.id&&p.cat===cur.cat&&p.status==='on_sale').slice(0,8);
  const sellerOthers=products.filter(p=>p.seller===cur.seller&&p.id!==cur.id&&p.status==='on_sale');
  const alertOn=db.priceAlerts.includes(cur.id);
  $('#detailBody').innerHTML='<span class="tag" style="position:static">'+cur.cat+' · '+cur.cond+'</span>'
   +(cur.price===0?' <span class="tag" style="position:static">免费赠送</span>':'')
   +'<h2>'+esc(cur.title)+'</h2>'
   +'<div class="price" style="font-size:30px"><span>'+(cur.price?'¥'+cur.price:'免费')+'</span>'
   +(cur.orig?'<span class="orig">原价 ¥'+cur.orig+'</span>':'')+'</div>'
   +'<p class="desc">'+esc(flawText(cur))+'支持校内公共场所面交验货，确认无误再付款；请勿提前转账或付定金。</p>'
   +'<div class="kv">'+paramRows(cur).map(r=>'<div><span class="kv-label">'+esc(r[0])+'</span>'+esc(r[1])+'</div>').join('')+'</div>'
   +'<h3 style="margin:16px 0 6px">价格变化记录</h3><div class="price-hist">'
   +hist.map(v=>'<div style="flex:1"><i style="height:'+Math.max(10,Math.round(v/hMax*52))+'px;display:block"></i><span>¥'+v+'</span></div>').join('')+'</div>'
   +'<div class="order-actions"><button id="alertBtn" aria-pressed="'+alertOn+'">'+(alertOn?'✓ 已设降价提醒':'降价提醒')+'</button>'
   +'<button id="reportBtn">举报</button></div>'
   +'<h3 style="margin:18px 0 6px">卖家信息</h3><div class="kv">'
   +'<div><span class="kv-label">卖家（演示账号）</span>'+esc(cur.seller)+'</div>'
   +'<div><span class="kv-label">校园信用（演示）</span>'+credit.score+' 分 · 成交 '+(credit.sold+credit.bought)+' · 爽约 '+credit.noShow+'</div>'
   +'<div><span class="kv-label">评价</span>'+(credit.avg?credit.avg.toFixed(1)+' 分 · '+credit.reviews.length+' 条':'暂无评价')+'</div></div>'
   +(credit.reviews.length?'<div>'+credit.reviews.slice(0,3).map(r=>'<div class="review-row"><b>'+esc(r.from)+'</b> '+'★'.repeat(r.stars)+'<p style="color:var(--sub)">'+esc(r.text)+'</p></div>').join('')+'</div>':'')
   +'<button class="ghost wide" id="sellerMore">查看卖家其他在售商品（'+sellerOthers.length+'）</button>'
   +(similar.length?'<h3 style="margin:18px 0 8px">相似商品推荐</h3><div class="similar-row">'
     +similar.map(p=>'<button class="similar-card" data-similar="'+p.id+'"><span class="thumb" style="background:'+grad(p)+'">'+thumbImg(p.icon)+'</span>'
       +'<span class="body" style="display:block"><h4>'+esc(p.title)+'</h4><span class="price" style="font-size:16px">'+(p.price?'¥'+p.price:'免费')+'</span></span></button>').join('')+'</div>':'');
  $('#sellerMore').onclick=()=>{const seller=cur.seller;closeDetail();
   searchQ=seller;$('#search').value=seller;$('#clearSearch').hidden=false;
   db.cat='全部';db.channel='推荐';save();renderCats();
   subChip='推荐';renderSubChips();
   toast(seller+' 共有 '+sellerOthers.length+' 件在售');render();window.scrollTo({top:0});};
  $$('#detailBody [data-similar]').forEach(b=>b.onclick=()=>openDetail(+b.dataset.similar));
  $('#alertBtn').onclick=e=>{if(needLogin())return;
   if(db.priceAlerts.includes(cur.id)){db.priceAlerts=db.priceAlerts.filter(x=>x!==cur.id);toast('已取消降价提醒');}
   else{db.priceAlerts.push(cur.id);toast('已设降价提醒，降价会站内通知');}
   save();e.currentTarget.textContent=db.priceAlerts.includes(cur.id)?'✓ 已设降价提醒':'降价提醒';};
  $('#reportBtn').onclick=()=>openReport(cur.seller,cur.id);
  syncDetailFav();syncReserveBtn();d.scrollTop=0;
  try{history.replaceState(null,'','#p'+cur.id);}catch(e){}};
 if(cardEl&&db.settings.motion!=='reduce'&&db.settings.intensity!=='soft'){
  const thumb=cardEl.querySelector('.thumb'),r=thumb.getBoundingClientRect();
  const clone=document.createElement('div');clone.className='flip-clone';
  clone.style.cssText='left:'+r.left+'px;top:'+r.top+'px;width:'+r.width+'px;height:'+r.height+'px;background:'+grad(cur);
  clone.innerHTML=thumbImg(cur.icon);clone.classList.add('shared-clone');document.body.appendChild(clone);
  clone.animate([{transform:'none',borderRadius:'17px'},
   {transform:'translate('+(innerWidth/2-r.left-r.width/2)+'px,'+(-r.top)+'px) scale('+(innerWidth/r.width)+','+(innerHeight*.46/r.height)+')',borderRadius:'0'}],
   {duration:380,easing:'cubic-bezier(.22,1,.36,1)'}).onfinish=()=>{clone.remove();show();};
 }else show();
}
function closeDetailV21(){document.body.classList.remove('detail-open');}
const _closeDetail=closeDetail;
closeDetail=function(){closeDetailV21();_closeDetail();};
$('#detailBack').onclick=()=>closeDetail();
function openReport(who,pid){if(needLogin())return;
 openSheet('<h3>举报</h3><p class="demo-hint">举报对象：'+esc(who)+'（演示，本地记录）</p>'
  +['商品与描述不符','疑似诈骗/要求提前转账','辱骂骚扰','违禁品'].map(r=>'<button class="ghost wide" data-report="'+r+'">'+r+'</button>').join('')
  +'<button class="ghost wide" id="blockBtn">拉黑该用户</button>');
 $$('#sheet [data-report]').forEach(b=>b.onclick=()=>{db.reports.push({who:who,pid:pid,reason:b.dataset.report,at:new Date().toISOString()});
  save();closeSheet();toast('举报已提交（演示），平台会核查');});
 $('#blockBtn').onclick=()=>{if(!db.blacklist.includes(who))db.blacklist.push(who);save();closeSheet();toast('已拉黑 '+who);renderChats();};}
/* 全屏预览：双指缩放 + 按钮缩放等价路径 */
let viewerScale=1,viewerPid=null;
function openViewer(p,idx){viewerPid=p.id;viewerScale=1;
 const slides=productSlides(p);const s=slides[idx||0]||slides[0];
 $('#viewerStage').innerHTML='<div class="viewer-img" id="viewerImg" style="background:'+grad(p)+'">'
  +(s.img?'<img src="'+s.img+'" alt="" style="max-width:100%;max-height:100%;object-fit:contain">':thumbImg(s.icon))+'</div>';
 $('#viewer').hidden=false;syncViewer();}
function syncViewer(){$('#viewerScale').textContent=Math.round(viewerScale*100)+'%';
 const img=$('#viewerImg');if(img)img.style.transform='scale('+viewerScale+')';}
$('#viewerZoomIn').onclick=()=>{viewerScale=Math.min(4,viewerScale*1.3);syncViewer();};
$('#viewerZoomOut').onclick=()=>{viewerScale=Math.max(.6,viewerScale/1.3);syncViewer();};
$('#viewerClose').onclick=()=>{$('#viewer').hidden=true;};
(function(){const st=$('#viewerStage');let d0=0,s0=1;
 st.addEventListener('touchstart',e=>{if(e.touches.length===2){d0=Math.hypot(
  e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);s0=viewerScale;}},{passive:true});
 st.addEventListener('touchmove',e=>{if(e.touches.length===2&&d0){const d=Math.hypot(
  e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);
  viewerScale=Math.max(.6,Math.min(4,s0*d/d0));syncViewer();}},{passive:true});
 st.addEventListener('dblclick',()=>{viewerScale=viewerScale>1.4?1:2.2;syncViewer();});})();
/* 预约确认：下课面交选时间（双方重合推荐） */
function openReserveConfirm(p){
 const sellerSlots=TIME_SLOTS.filter((_,i)=>(i+p.id)%2===0); /* 演示卖家可面交时间 */
 let mine=[];
 const draw=()=>{const over=overlapSlots(mine,sellerSlots);
  $('#slotHint').textContent=over.length?('重合时间：'+over.join('、')+'，推荐 '+over[0]+' 在'+p.place)
   :'选你的可面交时间，系统自动算与卖家的重合时间';};
 openSheet('<h3>'+(p.price===0?'确认申请领取':'确认预约面交')+'</h3>'
  +'<p class="demo-hint">'+esc(p.title)+' · '+(p.price?'¥'+p.price:'免费')+'</p>'
  +'<div class="kv"><div><span class="kv-label">面交地点（校内公共场所）</span>'+esc(p.place)+'（'+esc(p.campus)+'）</div>'
  +'<div><span class="kv-label">卖家</span>'+esc(p.seller)+'（演示账号）</div></div>'
  +'<p style="font-size:13px;color:var(--sub)">你的可面交时间（可多选）</p><div class="slot-row" id="mySlots">'
  +TIME_SLOTS.map(s=>'<button data-slot="'+s+'" aria-pressed="false">'+s+'</button>').join('')+'</div>'
  +'<p class="demo-hint" id="slotHint"></p>'
  +'<p class="demo-hint">线下公共场所验货后付款，请勿提前转账。同一商品只能被一人锁定。</p>'
  +'<button class="primary wide" id="reserveConfirm">确认预约</button>'
  +'<button class="ghost wide" id="reserveCancel">再想想</button>');
 $$('#mySlots [data-slot]').forEach(b=>b.onclick=()=>{const s=b.dataset.slot;
  if(mine.includes(s))mine=mine.filter(x=>x!==s);else mine.push(s);
  b.classList.toggle('on',mine.includes(s));b.setAttribute('aria-pressed',mine.includes(s));
  b.classList.toggle('overlap',mine.includes(s)&&sellerSlots.includes(s));draw();});
 draw();
 $('#reserveConfirm').onclick=()=>{const over=overlapSlots(mine,sellerSlots);
  closeSheet();doReserve(over[0]||mine[0]||'');};
 $('#reserveCancel').onclick=closeSheet;}
function shareProduct(p){const url=location.href.split('#')[0]+'#p'+p.id;
 const text='校易集 CampusGo：'+p.title+' '+(p.price?'¥'+p.price:'免费')+' '+url;
 if(navigator.share)navigator.share({title:p.title,text:text,url:url}).catch(()=>{});
 else if(navigator.clipboard)navigator.clipboard.writeText(text).then(()=>toast('分享文案已复制'));
 else toast(url);}
$('#shareBtn').onclick=()=>{if(cur)shareProduct(cur);};

/* ---------- 发布 V2.3：取消四项弹层，点发布直达闲置表单（未登录由 needLogin 拦截） ---------- */
$('#publishBtn').onclick=()=>{buzz(10);if(needLogin())return;openPublishForm('idle');};
$('#scrim').onclick=()=>closeSheet();
/* 图片压缩（平台层：迁移换 wx.chooseMedia + uploadFile） */
function compressImage(file){return new Promise((res,rej)=>{
 const url=URL.createObjectURL(file);const img=new Image();
 img.onload=()=>{try{const max=720;const k=Math.min(1,max/Math.max(img.width,img.height));
  const c=document.createElement('canvas');c.width=Math.round(img.width*k);c.height=Math.round(img.height*k);
  c.getContext('2d').drawImage(img,0,0,c.width,c.height);
  URL.revokeObjectURL(url);res(c.toDataURL('image/jpeg',.78));}catch(e){rej(e);}};
 img.onerror=rej;img.src=url;});}
const CAT_PARAMS={'教材书籍':['课程','专业','年级','版本','ISBN','笔记情况'],
 '数码产品':['型号','存储/规格','电池健康'],'生活用品':['尺寸','材质'],
 '运动器材':['规格','适用人群'],'游戏设备':['型号','配件'],'服装':['尺码','颜色'],'其他':['规格']};
function openPublishForm(type,prefill){
 ensureDb();const draft=(db.draft&&db.draft.type===type)?db.draft:{};
 const v=Object.assign({title:'',price:type==='free'?'0':'',orig:'',cat:'其他',cond:'九成新',
  place:'图书馆门口',desc:'',params:{},bargain:true,swap:false},draft,prefill||{});
 let images=(v.images||[]).slice();let coverIdx=0;let submitting=false;
 let bargain=v.bargain!==false,swap=!!v.swap;/* V2.7 议价/换物胶囊（同步小程序价格区），存草稿与商品字段，旧草稿无此字段默认可议价 */
 const DESC_TAGS=['九成新','配件齐全','可小刀','急出','支持自提','无拆无修'];
 const secHead=(n,t,id)=>'<div class="pub-sec-head"><span class="pub-sec-no" aria-hidden="true">'+n+'</span><h4>'+t+'</h4><span class="pub-sec-status" id="'+id+'"></span></div>';
 const paramHtml=cat=>(CAT_PARAMS[cat]||[]).map(k=>'<label>'+k+
  '<input data-param="'+k+'" value="'+esc((v.params||{})[k]||'')+'" placeholder="'+k+'"></label>').join('');
 openSheet('<button type="button" class="pub-back" id="pubBack" aria-label="返回上一页">‹ 返回</button><h3>'+(type==='free'?'免费赠送':'发布闲置')+'（演示）</h3>'
  +'<div class="pub-modes" role="group" aria-label="发布模式">'
  +[['idle','闲置'],['free','免费赠送'],['clearance','毕业清仓'],['want','求购']].map(m=>'<button type="button" data-pub-mode="'+m[0]+'" aria-pressed="'+(type===m[0])+'" class="'+(type===m[0]?'active':'')+'">'+m[1]+'</button>').join('')
  +'</div>'
  /* V2.7 四区层级（同步小程序阶段③）：01图片 02基本信息 03出售价格 04描述与面交，区头=序号+标题+状态胶囊 */
  +'<div class="form-grid pub-form">'
  +'<section class="pub-sec" aria-label="商品图片">'+secHead(1,'商品图片','pubSt1')
  +'<div><span style="font-size:13px;color:var(--sub)">图片（多选 · 自动压缩 · 拖动排序 · 点封面设封面）</span>'
  +'<div class="img-strip" id="imgStrip" style="margin-top:8px"></div>'
  +'<label class="ghost wide" style="display:grid;place-items:center;cursor:pointer">选择图片'
  +'<input id="pubFiles" type="file" accept="image/*" multiple hidden></label>'
  +'<p class="demo-hint" id="imgHint"></p></div></section>'
  +'<section class="pub-sec" aria-label="基本信息">'+secHead(2,'基本信息','pubSt2')
  +'<label>商品标题<input id="pubTitle" aria-label="商品标题" value="'+esc(v.title)+'" placeholder="如：高等数学同济第七版"></label>'
  +'<div class="form-2"><label>分类<select id="pubCat">'+CATS.slice(1).map(c=>'<option '+(v.cat===c?'selected':'')+'>'+c+'</option>').join('')+'</select></label>'
  +'<label>成色<select id="pubCond">'+['全新','九五新','九成新','八五新','八成新','七五新','七成新'].map(c=>'<option '+(v.cond===c?'selected':'')+'>'+c+'</option>').join('')+'</select></label></div>'
  +'<div class="form-2" id="pubParams">'+paramHtml(v.cat)+'</div></section>'
  +'<section class="pub-sec" aria-label="出售价格">'+secHead(3,'出售价格','pubSt3')
  +'<div class="pub-price-box"><div class="pub-price-row">'
  +'<label class="pub-price-main">售价（元）<span class="pub-price-input"><i aria-hidden="true">¥</i><input id="pubPrice" type="number" inputmode="decimal" value="'+esc(v.price)+'" '+(type==='free'?'disabled':'')+' placeholder="0 为免费"></span></label>'
  +'<label class="pub-price-orig">原价（元）<input id="pubOrig" type="number" inputmode="decimal" value="'+esc(v.orig)+'" placeholder="选填"></label></div>'
  +'<div class="pub-flags" role="group" aria-label="交易方式">'
  +'<button type="button" class="pub-flag" data-pub-flag="bargain" aria-pressed="'+bargain+'">可议价</button>'
  +'<button type="button" class="pub-flag" data-pub-flag="swap" aria-pressed="'+swap+'">可换物</button>'
  +'<span class="pub-price-hint" id="pubPriceHint"></span></div></div></section>'
  +'<section class="pub-sec" aria-label="描述与面交">'+secHead(4,'描述与面交','pubSt4')
  +'<label>描述<textarea id="pubDesc" placeholder="成色、瑕疵、配件如实写">'+esc(v.desc)+'</textarea></label>'
  +'<div class="desc-tags" role="group" aria-label="描述快捷标签">'
  +DESC_TAGS.map(t=>'<button type="button" class="desc-tag" data-desc-tag="'+t+'" aria-pressed="false">＋'+t+'</button>').join('')+'</div>'
  +'<label>面交地点<select id="pubPlace">'+MEET_PLACES.map(c=>'<option '+(v.place===c?'selected':'')+'>'+c+'</option>').join('')+'</select></label>'
  +'<div class="meet-chips" role="group" aria-label="常用面交点">'
  +MEET_PLACES.map(c=>'<button type="button" class="meet-chip" data-meet="'+c+'" aria-pressed="false">'+c+'</button>').join('')+'</div></section>'
  +'</div><p class="demo-hint" id="draftHint">'+(db.draft?'已恢复自动保存的草稿':'草稿会自动保存')+'</p>'
  /* V2.7 底部降级玻璃栏：sticky 贴弹层底 + 安全区预留，不依赖 backdrop-filter */
  +'<div class="pub-bottom-bar" id="pubBottomBar">'
  +'<button class="ghost wide" id="pubPreview">发布前预览</button>'
  +'<button class="primary wide" id="pubSubmit">发布</button></div>');
 const collect=()=>{const params={};$$('#pubParams [data-param]').forEach(i=>params[i.dataset.param]=i.value.trim());
  return{type:type,title:$('#pubTitle').value.trim(),price:$('#pubPrice').value,orig:$('#pubOrig').value,
   cat:$('#pubCat').value,cond:$('#pubCond').value,place:$('#pubPlace').value,
   desc:$('#pubDesc').value.trim(),params:params,images:images,bargain:bargain,swap:swap};};
 /* V2.7 四区状态胶囊/已填态/标签与面交点选中/折扣提示，随字段实时刷新 */
 function refreshPubState(){
  const st=(id,txt,done)=>{const el=$('#'+id);if(el){el.textContent=txt;el.classList.toggle('done',!!done);}};
  st('pubSt1',images.length?'封面已就绪 · '+images.length+'/9':'未选图 · 还可加 9 张',images.length>0);
  const title=$('#pubTitle').value.trim();
  st('pubSt2',title?'已填写':'待填写',!!title);
  const price=$('#pubPrice').value,orig=+$('#pubOrig').value||0;
  st('pubSt3',type==='free'?'免费赠送':(price!==''&&+price>=0?'已定价':'待定价'),type==='free'||price!=='');
  const desc=$('#pubDesc').value;
  st('pubSt4',desc.trim()?'已填写':'选填',!!desc.trim());
  ['pubTitle','pubPrice','pubOrig','pubDesc'].forEach(id=>{const el=$('#'+id);el.classList.toggle('is-filled',String(el.value).trim()!=='');});
  $$('#pubParams [data-param]').forEach(i=>i.classList.toggle('is-filled',i.value.trim()!==''));
  $$('#sheet [data-desc-tag]').forEach(b=>{const on=desc.indexOf(b.dataset.descTag)>=0;
   b.classList.toggle('on',on);b.setAttribute('aria-pressed',String(on));});
  const place=$('#pubPlace').value;
  $$('#sheet [data-meet]').forEach(b=>{const on=b.dataset.meet===place;
   b.classList.toggle('on',on);b.setAttribute('aria-pressed',String(on));});
  $$('#sheet [data-pub-flag]').forEach(b=>{const on=b.dataset.pubFlag==='bargain'?bargain:swap;
   b.classList.toggle('on',on);b.setAttribute('aria-pressed',String(on));});
  const hint=$('#pubPriceHint');
  if(hint)hint.textContent=(orig>0&&+price>0&&+price<orig)?'约为原价的 '+(Math.round(+price/orig*100)/10)+' 折':'';}
 const autosave=()=>{refreshPubState();db.draft=collect();save();$('#draftHint').textContent='草稿已自动保存 '+new Date().toLocaleTimeString();};
 ['pubTitle','pubPrice','pubOrig','pubDesc'].forEach(id=>$('#'+id).addEventListener('input',autosave));
 const bindParams=()=>$$('#pubParams [data-param]').forEach(i=>i.addEventListener('input',autosave));
 bindParams();
 $('#pubCat').onchange=e=>{$('#pubParams').innerHTML=paramHtml(e.target.value);bindParams();autosave();};
 $('#pubCond').onchange=autosave;$('#pubPlace').onchange=autosave;
 $$('#sheet [data-pub-flag]').forEach(b=>b.onclick=()=>{buzz(10);
  if(b.dataset.pubFlag==='bargain')bargain=!bargain;else swap=!swap;autosave();});
 $$('#sheet [data-desc-tag]').forEach(b=>b.onclick=()=>{buzz(10);const ta=$('#pubDesc'),t=b.dataset.descTag;
  ta.value=ta.value.indexOf(t)>=0?ta.value.replace(t,'').replace(/^[，、\s]+|[，、\s]+$/g,'').replace(/，{2,}/g,'，')
   :(ta.value.trim()?ta.value.replace(/[，、\s]+$/,'')+'，'+t:t);autosave();});
 $$('#sheet [data-meet]').forEach(b=>b.onclick=()=>{buzz(10);$('#pubPlace').value=b.dataset.meet;autosave();});
 function drawImgs(){const strip=$('#imgStrip');
  strip.innerHTML=images.map((src,i)=>'<div class="img-thumb'+(i===coverIdx?' is-cover':'')+'" data-img="'+i+'" draggable="true">'
   +'<img src="'+src+'" alt="商品图'+(i+1)+'"><button class="img-del" data-del="'+i+'" aria-label="删除图片">×</button>'
   +'<button class="img-cover" data-cover="'+i+'">'+(i===coverIdx?'封面':'设封面')+'</button></div>').join('')
   ||'<span class="demo-hint">还没选图，将使用品类占位插图</span>';
  strip.querySelectorAll('[data-del]').forEach(b=>b.onclick=e=>{e.stopPropagation();
   images.splice(+b.dataset.del,1);coverIdx=0;drawImgs();autosave();});
  strip.querySelectorAll('[data-cover]').forEach(b=>b.onclick=e=>{e.stopPropagation();
   coverIdx=+b.dataset.cover;drawImgs();});
  strip.querySelectorAll('.img-thumb').forEach(el=>{
   el.addEventListener('dragstart',e=>e.dataTransfer.setData('text/plain',el.dataset.img));
   el.addEventListener('dragover',e=>e.preventDefault());
   el.addEventListener('drop',e=>{e.preventDefault();const from=+e.dataTransfer.getData('text/plain');
    const to=+el.dataset.img;const m=images.splice(from,1)[0];images.splice(to,0,m);drawImgs();autosave();});
   let sx=null;el.addEventListener('pointerdown',e=>{sx=e.clientX;});
   el.addEventListener('pointerup',e=>{if(sx===null)return;const dx=e.clientX-sx;sx=null;
    const i=+el.dataset.img;const j=dx>40?Math.min(images.length-1,i+1):dx<-40?Math.max(0,i-1):i;
    if(j!==i){const m=images.splice(i,1)[0];images.splice(j,0,m);drawImgs();autosave();toast('图片已排序');}});});
  refreshPubState();}
 drawImgs();refreshPubState();
 $$('#sheet [data-pub-mode]').forEach(b=>b.onclick=()=>{const k=b.dataset.pubMode;if(k===type)return;buzz(10);
  const d=collect();/* 模式切换保留已填标题等，入口不丢：闲置/免费赠送/毕业清仓/求购 */
  if(k==='want')openWantForm({title:d.title,cat:d.cat});
  else if(k==='clearance')openClearance();
  else openPublishForm(k,d);});
 $('#pubFiles').onchange=async e=>{const files=[...e.target.files].slice(0,9-images.length);
  for(const f of files){try{images.push(await compressImage(f));}
   catch(err){$('#imgHint').innerHTML='有图片处理失败 <button class="ghost" id="imgRetry" style="min-height:36px;padding:4px 12px">重试选择</button>';
    const rb=$('#imgRetry');if(rb)rb.onclick=()=>$('#pubFiles').click();}}
  drawImgs();autosave();toast('图片已压缩添加 '+files.length+' 张');};
 const validate=d=>{if(!d.title)return'先写商品标题';
  if(type!=='free'&&(d.price===''||+d.price<0))return'填一下价格（0 为免费）';
  if(+d.orig>0&&+d.price>+d.orig)return'现价不能高于原价';return'';};
 $('#pubPreview').onclick=()=>{const d=collect();const err=validate(d);
  if(err){shake($('#pubTitle'));toast(err);return;}
  openSheet('<h3>发布前预览</h3><div class="card" style="max-width:280px;margin:12px auto">'
   +'<div class="thumb" style="height:170px;background:linear-gradient(140deg,#0284c7,#6366f1)">'
   +(images[coverIdx]?'<img src="'+images[coverIdx]+'" style="width:100%;height:100%;object-fit:cover">':thumbImg('box'))
   +'<span class="tag">'+esc(d.cond)+' · 主校区</span></div><div class="body"><h3>'+esc(d.title)+'</h3>'
   +'<div class="price"><span>'+(+d.price?'¥'+d.price:'免费')+'</span></div>'
   +'<div class="meta"><span>'+esc(db.user.name)+'（演示）</span><span>'+esc(d.place)+'</span></div></div></div>'
   +'<button class="ghost wide" id="backEdit">返回修改</button>');
  $('#backEdit').onclick=()=>openPublishForm(type,d);};
 $('#pubSubmit').onclick=e=>{if(submitting)return;const d=collect();const err=validate(d);
  if(err){shake($('#pubTitle'));toast(err);return;}
  submitting=true;const btn=e.currentTarget;const old=btn.innerHTML;const bar=$('#pubBottomBar');if(bar)bar.classList.add('is-submitting');
  btn.disabled=true;btn.innerHTML='发布中…';
  setTimeout(()=>{const np={id:Date.now(),title:d.title,price:type==='free'?0:+d.price||0,
    orig:+d.orig||0,cond:d.cond,cat:d.cat,place:d.place,cover:'box',icon:'box',
    tags:((type==='free'||+d.price===0)?['free']:[]).concat(d.bargain?['bargain']:[],d.swap?['swap']:[]),bargain:!!d.bargain,swap:!!d.swap,seller:db.user.name,school:'嘉兴南湖学院',
    campus:'主校区',status:'on_sale',fav:0,views:1,createdAt:new Date().toISOString(),
    h:150,drop:false,days:0,images:images.length?[images[coverIdx]].concat(images.filter((_,i)=>i!==coverIdx)):[],
    params:d.params,desc:d.desc};
   api.publishProduct(np);db.draft=null;save();
   matchWantsForProduct(np);
   successBtn(btn,'发布成功',()=>{submitting=false;if(bar)bar.classList.remove('is-submitting');
    openSheet('<h3>发布成功（演示）</h3><p class="demo-hint">已上架到首页瀑布流，刷新不丢。</p>'
     +'<button class="primary wide" id="pubView">查看商品</button>'
     +'<button class="ghost wide" id="pubAgain">继续发布</button>'
     +'<button class="ghost wide" id="pubManage">管理商品</button>');
    $('#pubView').onclick=()=>{closeSheet();setPage('home');render();openDetail(np.id);};
    $('#pubAgain').onclick=()=>openPublishForm(type);
    $('#pubManage').onclick=()=>openMyProducts();});
   btn.innerHTML=old;},db.settings.motion==='reduce'?60:520);};}
/* ---------- 求购智能匹配 ---------- */
function matchWant(w){ensureDb();
 return products.filter(p=>p.status==='on_sale'&&matchQuery(p,(w.keyword||w.title).replace(/^求购|^求/,''))
  &&(!w.budgetNum||p.price<=w.budgetNum)
  &&(!w.cat||w.cat==='全部'||p.cat===w.cat)
  &&(!w.campus||p.campus===w.campus||p.school==='嘉兴南湖学院'));}
function matchWantsForProduct(p){db.wants.filter(w=>w.status==='open').forEach(w=>{
 if(matchWant(w).some(x=>x.id===p.id))
  notify('want','求购匹配提醒','「'+w.title+'」匹配到新上架「'+p.title+'」¥'+p.price,p.id);});}
function openWantForm(prefill){if(needLogin())return;ensureDb();
 const pf=prefill||{};
 openSheet('<button type="button" class="pub-back" id="pubBack" aria-label="返回上一页">‹ 返回</button><h3>发布求购（演示）</h3><div class="form-grid">'
  +'<label>想要什么<input id="wantTitle" aria-label="想要的商品" value="'+esc(pf.title||'')+'" placeholder="如：高等数学同济第七版"></label>'
  +'<label>匹配关键词<input id="wantKeyword" aria-label="匹配关键词" value="'+esc(pf.keyword||'')+'" placeholder="如：高等数学"></label>'
  +'<div class="form-2"><label>预算（元）<input id="wantBudget" type="number" value="'+esc(pf.budget||'')+'" placeholder="如 30"></label>'
  +'<label>分类<select id="wantCat">'+CATS.map(c=>'<option '+(pf.cat===c?'selected':'')+'>'+c+'</option>').join('')+'</select></label></div>'
  +'<label>校区<select id="wantCampus"><option>主校区</option><option>东校区</option></select></label></div>'
  +'<p class="demo-hint">发布后按关键词、预算、分类、校区自动匹配在售商品，匹配到站内提醒；7 天后过期。</p>'
  +'<button class="primary wide" id="wantSubmit">发布求购</button>');
 $('#wantSubmit').onclick=e=>{const t=$('#wantTitle').value.trim();
  if(!t){shake($('#wantTitle'));toast('先写想要的商品');return;}
  const w={id:Date.now(),title:t,keyword:$('#wantKeyword').value.trim()||t,budget:($('#wantBudget').value?$('#wantBudget').value+' 以内':'面议'),
   budgetNum:+$('#wantBudget').value||0,cat:$('#wantCat').value,campus:$('#wantCampus').value,
   who:db.user.name,school:'嘉兴南湖学院',status:'open',
   expiresAt:new Date(Date.now()+7*864e5).toISOString()};
  db.wants.unshift(w);save();
  const hits=matchWant(w);
  if(hits.length)notify('want','求购已匹配 '+hits.length+' 件','「'+t+'」有 '+hits.length+' 件在售符合预算',hits[0].id);
  successBtn(e.currentTarget,'已发布',()=>{closeSheet();setPage('want');renderWants();
   toast(hits.length?'求购已发布，已匹配 '+hits.length+' 件':'求购已发布，匹配到会提醒');});};}
/* V2.2 求购页内嵌表单（同步小程序 wants 页）：收起/发布求购切换 */
(function(){const form=$('#wantInlineForm'),btn=$('#addWant'),catSel=$('#wantInlineCat');
 if(!form||!btn)return;
 if(catSel)catSel.innerHTML=CATS.map(c=>'<option>'+c+'</option>').join('');
 btn.onclick=()=>{if(form.hidden&&needLogin())return;
  form.hidden=!form.hidden;btn.textContent=form.hidden?'＋ 发布求购':'收起';
  btn.setAttribute('aria-expanded',String(!form.hidden));
  if(!form.hidden)$('#wantInlineTitle').focus();};
 form.addEventListener('submit',e=>{e.preventDefault();if(needLogin())return;ensureDb();
  const t=$('#wantInlineTitle').value.trim();
  if(!t){shake($('#wantInlineTitle'));toast('先写想要什么');return;}
  const mn=+$('#wantInlineMin').value||0,mx=+$('#wantInlineMax').value||0;
  if(mn&&mx&&mn>mx){shake($('#wantInlineMax'));toast('预算最高不能低于最低');return;}
  const days=Math.max(1,Math.min(30,+$('#wantInlineDays').value||7));
  const w={id:Date.now(),title:t,keyword:$('#wantInlineKeyword').value.trim()||t,
   budget:(mn||mx)?('¥'+mn+'–'+(mx||'不限')):'面议',budgetNum:mx,cat:catSel.value,campus:'主校区',
   condition:$('#wantInlineCond').value.trim(),expire_days:days,
   who:db.user.name,school:'嘉兴南湖学院',status:'open',
   expiresAt:new Date(Date.now()+days*864e5).toISOString()};
  db.wants.unshift(w);save();
  const hits=matchWant(w);
  if(hits.length)notify('want','求购已匹配 '+hits.length+' 件','「'+t+'」有 '+hits.length+' 件在售符合预算',hits[0].id);
  successBtn($('#wantInlineSubmit'),'已发布',()=>{form.reset();$('#wantInlineDays').value='7';
   form.hidden=true;btn.textContent='＋ 发布求购';btn.setAttribute('aria-expanded','false');
   renderWants();toast(hits.length?'求购已发布，已匹配 '+hits.length+' 件':'求购已发布，匹配到会站内提醒');});});})();
function renderWants(){ensureDb();
 const now=Date.now();
 db.wants.forEach(w=>{if(w.status==='open'&&w.expiresAt&&now>Date.parse(w.expiresAt))w.status='expired';});
 const mine=db.user?db.wants.filter(w=>w.who===db.user.name&&w.status==='open'):[];
 const hint=$('#wantMatchHint');
 if(hint)hint.innerHTML=mine.length?'<div class="notify-card glass"><span class="dot-n"></span><div><b>智能匹配</b><p style="color:var(--sub)">你的 '+mine.length+' 条求购共匹配 '
  +mine.reduce((a,w)=>a+matchWant(w).length,0)+' 件在售商品</p></div></div>':'';
 $('#wantList').innerHTML=db.wants.map(w=>{const hits=w.status==='open'?matchWant(w):[];
  const st={open:'求购中',found:'已找到',closed:'已关闭',expired:'已过期'}[w.status]||w.status;
  return '<div class="row-card glass"><div class="thumb" style="background:linear-gradient(140deg,#0284c7,#6366f1)">'+thumbImg('book')+'</div>'
  +'<div style="min-width:0"><b>'+esc(w.title)+'</b><p>'+esc(w.who)+' · '+esc(w.school)+' · '+esc(w.campus||'主校区')+'</p>'
  +'<p><span class="state-tag'+(w.status!=='open'?' warn':'')+'">'+st+'</span>'
  +(hits.length?' <span class="state-tag">已匹配 '+hits.length+' 件</span>':'')+'</p></div>'
  +'<div class="sp"><span class="price" style="font-size:16px">'+esc(w.budget)+'</span><br>'
  +(w.status==='open'?'<button class="ghost" data-reply="'+w.id+'" style="min-height:44px">我有，带商品回复</button>':'')
  +(db.user&&w.who===db.user.name&&w.status==='open'
    ?'<br><button class="ghost" data-want-found="'+w.id+'" style="min-height:44px">已找到</button>'
     +'<button class="ghost" data-want-close="'+w.id+'" style="min-height:44px">关闭</button>':'')
  +'</div></div>'
  +(hits.length?'<div class="similar-row" style="margin:-4px 0 12px">'+hits.slice(0,6).map(p=>
    '<button class="similar-card" data-want-hit="'+p.id+'"><span class="thumb" style="background:'+grad(p)+'">'+thumbImg(p.icon)+'</span>'
    +'<span class="body" style="display:block"><h4>'+esc(p.title)+'</h4><span class="price" style="font-size:15px">¥'+p.price+'</span></span></button>').join('')+'</div>':'');
 }).join('')||'<div class="empty glass">暂无求购，来发第一条吧</div>';
 $$('#wantList [data-want-hit]').forEach(b=>b.onclick=()=>openDetail(+b.dataset.wantHit));
 $$('#wantList [data-reply]').forEach(b=>b.onclick=()=>{if(needLogin())return;
  const w=db.wants.find(x=>x.id===+b.dataset.reply);
  const mineP=products.filter(p=>p.seller===db.user.name&&p.status==='on_sale');
  if(!mineP.length){toast('你还没有在售商品，先发布一件再带商品回复');openPublishForm('idle');return;}
  openSheet('<h3>带商品回复求购</h3><p class="demo-hint">'+esc(w.title)+' · '+esc(w.budget)+'</p>'
   +mineP.map(p=>'<button class="ghost wide" data-reply-p="'+p.id+'">'+esc(p.title)+' · ¥'+p.price+'</button>').join(''));
  $$('#sheet [data-reply-p]').forEach(x=>x.onclick=()=>{closeSheet();
   notify('want','求购回应已发送','已把你的商品发给 '+w.who+'（演示）',+x.dataset.replyP);
   toast('已带商品回复 '+w.who+'（演示）');});});
 $$('#wantList [data-want-found]').forEach(b=>b.onclick=()=>{const w=db.wants.find(x=>x.id===+b.dataset.wantFound);
  w.status='found';save();renderWants();toast('已标记已找到');});
 $$('#wantList [data-want-close]').forEach(b=>b.onclick=()=>{const w=db.wants.find(x=>x.id===+b.dataset.wantClose);
  w.status='closed';save();renderWants();toast('求购已关闭');});}
/* ---------- 毕业清仓 ---------- */
function openClearance(){if(needLogin())return;ensureDb();
 const mine=products.filter(p=>p.seller===db.user.name&&p.status==='on_sale');
 const leave=db.clearance&&db.clearance.leaveDate?db.clearance.leaveDate:'';
 const days=leave?Math.max(0,Math.ceil((Date.parse(leave)-Date.now())/864e5)):null;
 openSheet('<button type="button" class="pub-back" id="pubBack" aria-label="返回上一页">‹ 返回</button><h3>毕业清仓（演示）</h3>'
  +(days!==null?'<p class="demo-hint">离校倒计时：'+days+' 天</p>':'')
  +'<div class="form-grid"><label>离校日期<input id="clrDate" type="date" value="'+esc(leave)+'"></label>'
  +'<label>集中取货地点<select id="clrPlace">'+MEET_PLACES.map(c=>'<option>'+c+'</option>').join('')+'</select></label>'
  +'<label>打包价（元，整包）<input id="clrBundle" type="number" placeholder="如 299"></label></div>'
  +'<p style="font-size:13px;color:var(--sub);margin-top:12px">勾选要打包的在售商品（也可单买，单买走各自详情）</p>'
  +(mine.length?mine.map(p=>'<label class="row-card glass" style="cursor:pointer"><input type="checkbox" data-clr="'+p.id+'" style="width:22px;height:22px">'
    +'<div><b>'+esc(p.title)+'</b><p>单买 ¥'+p.price+'</p></div></label>').join('')
    :'<p class="demo-hint">你还没有在售商品，先发布几件再打包清仓。</p>')
  +'<button class="primary wide" id="clrSubmit">发布清仓打包</button>');
 $('#clrSubmit').onclick=e=>{const ids=$$('#sheet [data-clr]:checked').map(x=>+x.dataset.clr);
  const bundle=+$('#clrBundle').value||0;
  if(!ids.length){toast('先勾选要打包的商品');return;}
  if(!bundle){shake($('#clrBundle'));toast('填打包价');return;}
  db.clearance={leaveDate:$('#clrDate').value,place:$('#clrPlace').value,ids:ids,bundle:bundle};
  const items=products.filter(p=>ids.includes(p.id));
  const np={id:Date.now(),title:'毕业清仓打包 '+items.length+' 件（'+items.map(p=>p.title.slice(0,8)).join('、')+'）',
   price:bundle,orig:items.reduce((a,p)=>a+p.price,0),cond:'八成新',cat:'生活用品',
   place:$('#clrPlace').value,cover:'box',icon:'box',tags:['clearance','bundle'],bundleIds:ids,
   seller:db.user.name,school:'嘉兴南湖学院',campus:'主校区',status:'on_sale',fav:0,views:1,
   createdAt:new Date().toISOString(),h:160,drop:true,days:0};
  api.publishProduct(np);save();
  successBtn(e.currentTarget,'清仓已发布',()=>{closeSheet();setChannel('毕业清仓');setPage('home');
   toast('清仓打包已上架，整包预约后单件自动同步已售');});};}

/* ---------- 消息中心 V2.1 ---------- */
function chatMeta(k){db.chatMeta[k]=db.chatMeta[k]||{pinned:false,muted:false,blocked:false};return db.chatMeta[k];}
function renderChats(){ensureDb();
 const nl=$('#notifyList');
 if(nl){const notes=db.notifications.slice(0,8);
  nl.innerHTML=notes.length?'<h3 style="margin:8px 2px">通知</h3>'+notes.map(n=>
   '<div class="notify-card glass" data-notify="'+n.id+'">'+(n.read?'':'<span class="dot-n"></span>')
   +'<div style="min-width:0"><b>'+esc(n.title)+'</b><p style="color:var(--sub);font-size:13px">'+esc(n.body)+'</p></div></div>').join('')
   +'<button class="ghost wide" id="readAll">全部标为已读</button>':'';
  const ra=$('#readAll');if(ra)ra.onclick=()=>{db.notifications.forEach(n=>n.read=true);save();renderChats();syncMsgBadge();};
  nl.querySelectorAll('[data-notify]').forEach(el=>el.onclick=()=>{
   const n=db.notifications.find(x=>String(x.id)===el.dataset.notify);
   if(n){n.read=true;save();syncMsgBadge();if(n.productId&&products.some(p=>p.id===n.productId))openDetail(n.productId);else renderChats();}});}
 let keys=Object.keys(db.chats).filter(k=>products.some(p=>'p'+p.id===k));
 keys.sort((a,b)=>(chatMeta(b).pinned?1:0)-(chatMeta(a).pinned?1:0));
 $('#chatList').innerHTML=keys.length?'<h3 style="margin:14px 2px 8px">私信</h3>'+keys.map(k=>{
  const p=products.find(x=>'p'+x.id===k);const last=db.chats[k][db.chats[k].length-1]||{};
  const m=chatMeta(k);const un=db.chatUnread[k]||0;
  return '<div class="swipe-row"><div class="swipe-actions-row"><button data-del-chat="'+p.id+'">删除</button></div>'
  +'<div class="row-card glass" data-chat="'+p.id+'"><div class="thumb" style="background:'+grad(p)+'">'+thumbImg(p.icon)+'</div>'
  +'<div style="min-width:0"><b>'+esc(p.seller)+(m.pinned?' · 置顶':'')+(m.muted?' · 静音':'')+(m.blocked?' · 已拉黑':'')+'</b>'
  +'<p>'+esc(last.t||('报价 ¥'+last.offer))+'</p></div>'
  +'<div class="sp"><span class="price" style="font-size:16px">¥'+p.price+'</span>'
  +(un?'<br><span class="state-tag warn">'+un+' 未读</span>':'')+'</div></div></div>';}).join('')
  :'<div class="empty glass">还没有聊天，去商品详情点「沟通议价」试试。</div>';
 $$('#chatList [data-chat]').forEach(el=>{bindSwipe(el);
  el.onclick=()=>{if(el.dataset.swiped)return;openChat(products.find(p=>p.id===+el.dataset.chat));};});
 $$('#chatList [data-del-chat]').forEach(b=>b.onclick=()=>{delete db.chats['p'+b.dataset.delChat];
  delete db.chatUnread['p'+b.dataset.delChat];save();renderChats();syncMsgBadge();toast('聊天已删除');});
 syncMsgBadge();}
function openChat(p,offer){if(needLogin())return;ensureDb();
 const key='p'+p.id;const meta=chatMeta(key);
 db.chats[key]=db.chats[key]||[{me:false,from:p.seller,t:'你好，这个还在的，成色和描述一致。',at:new Date().toISOString()}];
 if(offer&&!db.chats[key].some(m=>m.offer===offer&&m.state==='pending'))
  db.chats[key].push({me:true,from:db.user.name,t:'我出价 ¥'+offer+'，今天可以面交吗？',
   offer:offer,state:'pending',at:new Date().toISOString()});
 db.chatUnread[key]=0;save();syncMsgBadge();
 const order=activeOrderFor(p.id);
 const fmtT=at=>at?new Date(at).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'}):'';
 const draw=()=>{const log=$('#chatlog');if(!log)return;
  log.innerHTML=db.chats[key].map((m,i)=>{
   if(m.offer){const st={pending:'等待卖家确认',accepted:'卖家已接受',rejected:'卖家已拒绝',countered:'卖家已还价'}[m.state]||m.state;
    const canAct=m.state==='pending'&&db.user.name===p.seller;
    return '<div class="offer-card">议价卡片<br><b>¥'+m.offer+'</b><br><span class="kv-label">'+st+'</span>'
     +(canAct?'<div class="order-actions" style="justify-content:center">'
       +'<button class="primary" data-offer-accept="'+i+'">接受</button>'
       +'<button data-offer-reject="'+i+'">拒绝</button>'
       +'<button data-offer-counter="'+i+'">还价</button></div>'
       :m.state==='pending'?'<p class="demo-hint">切到卖家身份可接受/拒绝/还价</p>':'')+'</div>';}
   if(m.reserve)return '<div class="offer-card">预约卡片<br><b>'+esc(m.reserve)+'</b><br><span class="kv-label">'+esc(m.t)+'</span></div>';
   return '<div class="bubble'+(m.me?' me':'')+'">'+esc(m.t)
    +(m.failed?'<button class="retry" data-retry="'+i+'">发送失败 · 重试</button>':'')
    +'<div style="font-size:10px;opacity:.65;text-align:right">'+fmtT(m.at)+'</div></div>';}).join('');
  log.scrollTop=1e6;
  log.querySelectorAll('[data-retry]').forEach(b=>b.onclick=()=>{const m=db.chats[key][+b.dataset.retry];
   m.failed=false;save();draw();replySoon();});
  log.querySelectorAll('[data-offer-accept]').forEach(b=>b.onclick=()=>{
   const m=db.chats[key][+b.dataset.offerAccept];m.state='accepted';
   const r=createOrder(p,m.offer,'');
   db.chats[key].push({me:false,from:p.seller,reserve:'已按 ¥'+m.offer+' 锁定',
    t:r.ok?'卖家接受报价，待线下面交':'接受报价但商品已被锁定',at:new Date().toISOString()});
   save();draw();toast(r.ok?'已接受报价，订单 ¥'+m.offer:'商品已被锁定');});
  log.querySelectorAll('[data-offer-reject]').forEach(b=>b.onclick=()=>{
   db.chats[key][+b.dataset.offerReject].state='rejected';save();draw();toast('已拒绝报价');});
  log.querySelectorAll('[data-offer-counter]').forEach(b=>b.onclick=()=>{
   const m=db.chats[key][+b.dataset.offerCounter];
   openSheet('<h3>还价</h3><div class="chat-input"><input id="counterPrice" type="number" value="'+Math.round((m.offer+p.price)/2)+'" aria-label="还价金额">'
    +'<button class="primary" id="counterSend">发送还价</button></div>');
   $('#counterSend').onclick=()=>{const v=+$('#counterPrice').value||p.price;
    m.state='countered';db.chats[key].push({me:false,from:p.seller,
     t:'最低 ¥'+v+'，可以的话你预约我确认。',at:new Date().toISOString()});
    save();closeSheet();openChat(p);toast('还价已发送');};});};
 openSheet('<h3>'+esc(p.seller)+' · '+esc(p.title)+'</h3>'
  +'<div class="chat-prod"><div class="thumb" style="width:52px;height:52px;border-radius:12px;display:grid;place-items:center;background:'+grad(p)+'">'+thumbImg(p.icon)+'</div>'
  +'<div style="min-width:0;flex:1"><b>'+esc(p.title)+'</b><p style="color:var(--price);font-weight:700">'+(p.price?'¥'+p.price:'免费')+' · '+esc(p.place)+'</p></div>'
  +'<button class="ghost" id="chatView" style="min-height:44px">查看</button></div>'
  +(order?'<p class="demo-hint">当前预约：'+STAGE_LABEL[order.stage]+(order.slot?' · '+esc(order.slot):'')+'</p>':'')
  +'<div class="quick" style="justify-content:flex-start;flex-wrap:wrap">'
  +'<button id="chatBargain">砍价</button><button id="chatPin">'+(meta.pinned?'取消置顶':'置顶')+'</button>'
  +'<button id="chatMute">'+(meta.muted?'取消静音':'静音')+'</button>'
  +'<button id="chatReport">举报</button><button id="chatBlock">'+(meta.blocked?'取消拉黑':'拉黑')+'</button></div>'
  +'<div class="chatlog" id="chatlog"></div>'
  +'<div class="quick" style="justify-content:flex-start;flex-wrap:wrap">'
  +['你好，这个还在吗？','可以便宜一点吗？','什么时候方便面交？','在哪个校区？'].map(q=>'<button data-quick>'+q+'</button>').join('')+'</div>'
  +'<div class="chat-input"><input id="cinput" aria-label="发消息" placeholder="发消息…"><button class="primary" id="csend">发送</button></div>');
 draw();
 $('#chatView').onclick=()=>{closeSheet();openDetail(p.id);};
 $('#chatBargain').onclick=()=>openBargain(p);
 $('#chatPin').onclick=()=>{meta.pinned=!meta.pinned;save();renderChats();toast(meta.pinned?'已置顶':'已取消置顶');};
 $('#chatMute').onclick=()=>{meta.muted=!meta.muted;save();renderChats();toast(meta.muted?'已静音':'已取消静音');};
 $('#chatReport').onclick=()=>openReport(p.seller,p.id);
 $('#chatBlock').onclick=()=>{meta.blocked=!meta.blocked;
  if(meta.blocked&&!db.blacklist.includes(p.seller))db.blacklist.push(p.seller);
  if(!meta.blocked)db.blacklist=db.blacklist.filter(x=>x!==p.seller);
  save();renderChats();toast(meta.blocked?'已拉黑':'已取消拉黑');};
 const replySoon=()=>setTimeout(()=>{if(meta.blocked||meta.muted)return;
  db.chats[key].push({me:false,from:p.seller,t:'可以的，'+p.place+'见，到了发我消息。',at:new Date().toISOString()});
  if($('#chatlog'))draw();else{db.chatUnread[key]=(db.chatUnread[key]||0)+1;syncMsgBadge();}
  save();},800);
 const send=t=>{if(!t.trim())return;
  const failed=!navigator.onLine||t.trim()==='发送失败测试';
  db.chats[key].push({me:true,from:db.user.name,t:t,failed:failed,at:new Date().toISOString()});
  save();draw();if(!failed)replySoon();else toast('发送失败，可点重试');};
 $('#csend').onclick=()=>{send($('#cinput').value);$('#cinput').value='';};
 $('#cinput').addEventListener('keydown',e=>{if(e.key==='Enter')$('#csend').click();});
 $$('#sheet [data-quick]').forEach(b=>b.onclick=()=>send(b.textContent));
 if(offer)toast('报价已发送，切到卖家身份（我的>身份）可接受/拒绝/还价');}
/* 键盘弹起：输入框跟随、最后一条可见（visualViewport） */
if(window.visualViewport){visualViewport.addEventListener('resize',()=>{
 const kb=Math.max(0,innerHeight-visualViewport.height);
 const sh=$('#sheet');if(sh&&!sh.hidden)sh.style.paddingBottom='calc('+(22+kb)+'px + env(safe-area-inset-bottom))';
 const log=$('#chatlog');if(log)log.scrollTop=1e6;});}
/* ---------- 订单/预约列表 ---------- */
function orderCard(o){const p=products.find(x=>x.id===o.product_id);
 const me=db.user?db.user.name:'';const isBuyer=me===o.buyer,isSeller=me===o.seller;
 const acts=[];
 if(o.stage==='pending'&&isSeller)acts.push(['confirm','确认预约'],['reschedule','改期'],['cancel','取消预约']);
 if(o.stage==='pending'&&isBuyer)acts.push(['cancel','取消预约']);
 if(o.stage==='confirmed')acts.push(['complete','确认完成面交'],['reschedule','改期'],['cancel','取消预约'],['no_show','对方爽约']);
 if(['cancelled','timeout','no_show'].includes(o.stage)&&isSeller)acts.push(['relist','重新上架']);
 if(o.stage==='pending')acts.push(['timeout','模拟超时（演示）']);
 const needReview=o.stage==='completed'&&((isBuyer&&!o.buyerReview)||(isSeller&&!o.sellerReview));
 return '<div class="row-card glass" style="align-items:flex-start"><div class="thumb" style="background:'+(p?grad(p):'#888')+'">'+thumbImg(p?p.icon:'box')+'</div>'
 +'<div style="min-width:0;flex:1"><b>'+esc(p?p.title:'商品已下架')+'</b>'
 +'<p>'+(o.free?'免费领取':'¥'+o.price)+' · 买家 '+esc(o.buyer)+' · 卖家 '+esc(o.seller)+'</p>'
 +'<p>'+esc(o.place||'')+(o.slot?' · '+esc(o.slot):'')+'</p>'
 +'<p><span class="state-tag'+(['cancelled','timeout','no_show'].includes(o.stage)?' warn':'')+'">'+STAGE_LABEL[o.stage]+'</span>'
 +(o.stage==='confirmed'?' <span class="state-tag">买家'+(o.buyerDone?'已确认':'待确认')+' · 卖家'+(o.sellerDone?'已确认':'待确认')+'</span>':'')+'</p>'
 +'<div class="order-actions">'+acts.map(a=>'<button data-order-act="'+a[0]+'" data-oid="'+o.id+'">'+a[1]+'</button>').join('')
 +(needReview?'<button class="primary" data-order-review="'+o.id+'">评价对方</button>':'')
 +(p?'<button data-order-view="'+p.id+'">看商品</button>':'')+'</div></div></div>';}
function bindOrderActions(root){(root||document).querySelectorAll('[data-order-act]').forEach(b=>b.onclick=()=>{
 const o=db.orders.find(x=>String(x.id)===b.dataset.oid);if(!o)return;
 if(b.dataset.orderAct==='reschedule'){
  openSheet('<h3>改期</h3><div class="slot-row">'+TIME_SLOTS.map(s=>'<button data-reslot="'+s+'">'+s+'</button>').join('')+'</div>');
  $$('#sheet [data-reslot]').forEach(x=>x.onclick=()=>{closeSheet();
   if(transitionOrder(o,'reschedule',x.dataset.reslot))toast('已改期到 '+x.dataset.reslot);
   openOrders(currentOrderTab);});return;}
 if(transitionOrder(o,b.dataset.orderAct))openOrders(currentOrderTab);});
 (root||document).querySelectorAll('[data-order-view]').forEach(b=>b.onclick=()=>{closeSheet();openDetail(+b.dataset.orderView);});
 (root||document).querySelectorAll('[data-order-review]').forEach(b=>b.onclick=()=>{
  const o=db.orders.find(x=>String(x.id)===b.dataset.orderReview);openReview(o);});}
let currentOrderTab='buy';
function openOrders(tab){if(needLogin())return;ensureDb();currentOrderTab=tab||'buy';
 const me=db.user.name;
 const list=db.orders.filter(o=>currentOrderTab==='buy'?o.buyer===me:
  currentOrderTab==='sell'?o.seller===me:(o.buyer===me||o.seller===me));
 openSheet('<h3>'+({buy:'我的预约 / 我买到的',sell:'我卖出的',all:'全部预约'}[currentOrderTab])+'</h3>'
  +'<div class="seg"><button data-otab="buy" class="'+(currentOrderTab==='buy'?'active':'')+'">我买到的</button>'
  +'<button data-otab="sell" class="'+(currentOrderTab==='sell'?'active':'')+'">我卖出的</button>'
  +'<button data-otab="all" class="'+(currentOrderTab==='all'?'active':'')+'">全部</button></div>'
  +(list.length?list.map(orderCard).join(''):'<div class="empty glass">暂无记录，去首页逛逛。</div>'));
 $$('#sheet [data-otab]').forEach(b=>b.onclick=()=>openOrders(b.dataset.otab));
 bindOrderActions($('#sheet'));}
function openReview(o){const me=db.user.name;const isBuyer=me===o.buyer;
 const to=isBuyer?o.seller:o.buyer;let stars=5;
 openSheet('<h3>评价 '+esc(to)+'</h3><div class="slot-row" id="starRow">'
  +[1,2,3,4,5].map(n=>'<button data-star="'+n+'" class="'+(n<=stars?'on':'')+'">'+n+' 星</button>').join('')+'</div>'
  +'<div class="form-grid"><label>评价内容<textarea id="reviewText" placeholder="面交是否准时、描述是否属实…"></textarea></label></div>'
  +'<button class="primary wide" id="reviewSubmit">提交评价</button>');
 $$('#starRow [data-star]').forEach(b=>b.onclick=()=>{stars=+b.dataset.star;
  $$('#starRow [data-star]').forEach(x=>x.classList.toggle('on',+x.dataset.star<=stars));});
 $('#reviewSubmit').onclick=e=>{const text=$('#reviewText').value.trim()||'交易顺利';
  db.reviews.unshift({from:me,to:to,stars:stars,text:text,at:new Date().toISOString()});
  if(isBuyer)o.buyerReview={stars:stars,text:text};else o.sellerReview={stars:stars,text:text};
  if(o.buyerReview&&o.sellerReview)o.stage='reviewed';
  o.state=STAGE_LABEL[o.stage];save();
  successBtn(e.currentTarget,'评价已提交',()=>{closeSheet();syncAll();toast('评价已提交');});};}
/* ---------- 我的商品管理 ---------- */
function openMyProducts(){if(needLogin())return;ensureDb();
 const mine=products.filter(p=>p.seller===db.user.name);
 openSheet('<h3>我的发布 / 管理商品</h3>'
  +(mine.length?mine.map(p=>'<div class="row-card glass" style="align-items:flex-start"><div class="thumb" style="background:'+grad(p)+'">'+thumbImg(p.icon)+'</div>'
   +'<div style="min-width:0;flex:1"><b>'+esc(p.title)+'</b><p>¥'+p.price+' · '+({on_sale:'在售',reserved:'已锁定',sold:'已售',off:'已下架'}[p.status]||p.status)+'</p>'
   +'<div class="order-actions"><button data-mp-view="'+p.id+'">查看</button>'
   +'<button data-mp-edit="'+p.id+'">编辑</button><button data-mp-price="'+p.id+'">降价</button>'
   +(p.status==='on_sale'?'<button data-mp-off="'+p.id+'">下架</button>':'')
   +(p.status==='off'?'<button data-mp-on="'+p.id+'">重新上架</button>':'')
   +'<button data-mp-orders="'+p.id+'">管理预约</button></div></div></div>').join('')
   :'<div class="empty glass">还没有发布，点底部 + 发布第一件。</div>'));
 const byId=id=>products.find(p=>String(p.id)===String(id));
 $$('#sheet [data-mp-view]').forEach(b=>b.onclick=()=>{closeSheet();openDetail(+b.dataset.mpView);});
 $$('#sheet [data-mp-edit]').forEach(b=>b.onclick=()=>{const p=byId(b.dataset.mpEdit);
  openPublishForm(p.price===0?'free':'idle',{title:p.title,price:p.price,orig:p.orig,cat:p.cat,
   cond:p.cond,place:p.place,desc:p.desc||'',params:p.params||{},images:p.images||[]});
  toast('编辑后发布将生成新商品（演示），原商品可下架');});
 $$('#sheet [data-mp-price]').forEach(b=>b.onclick=()=>{const p=byId(b.dataset.mpPrice);
  openSheet('<h3>降价</h3><p class="demo-hint">'+esc(p.title)+' 当前 ¥'+p.price+'</p>'
   +'<div class="chat-input"><input id="newPrice" type="number" value="'+Math.max(0,Math.round(p.price*.9))+'" aria-label="新价格">'
   +'<button class="primary" id="priceOk">确认降价</button></div>');
  $('#priceOk').onclick=()=>{const v=+$('#newPrice').value;
   if(!(v>=0)||v>=p.price){toast('新价格要低于当前价');return;}
   p.price=v;p.drop=true;const mp=db.myProducts.find(x=>x.id===p.id);if(mp)mp.price=v;
   save();if(db.priceAlerts.includes(p.id))notify('price','降价提醒','「'+p.title+'」已降到 ¥'+v,p.id);
   closeSheet();render(true);toast('已降价到 ¥'+v);};});
 $$('#sheet [data-mp-off]').forEach(b=>b.onclick=()=>{const p=byId(b.dataset.mpOff);
  if(activeOrderFor(p.id)){toast('有进行中的预约，不能下架');return;}
  p.status='off';save();render(true);openMyProducts();toast('已下架');});
 $$('#sheet [data-mp-on]').forEach(b=>b.onclick=()=>{const p=byId(b.dataset.mpOn);
  p.status='on_sale';save();render(true);openMyProducts();toast('已重新上架');});
 $$('#sheet [data-mp-orders]').forEach(b=>b.onclick=()=>openOrders('sell'));}

/* ---------- 个人中心 V2.1 ---------- */
const MENU_ICONS={box:'box',heart:'other',want:'book',cal:'watch',sell:'bag',buy:'bag',
 hist:'watch',draft:'kb',alert:'head',credit:'other',clear:'box',block:'other',feed:'chat',set:'other'};
function renderMe(){ensureDb();const u=db.user;
 $('#nick').textContent=u?u.name:'游客';
 $('#avatar').textContent=u?u.name[0]:'客';
 $('#profileSub').textContent=u?'嘉兴南湖学院 · 主校区 · '+(db.identity==='seller'?'卖家身份':'买家身份')
  :'登录后体验收藏、议价与发布';
 $('#authBadge').textContent=u?'演示账号 · 未做真实学生认证':'未登录';
 $('#loginBtn').textContent=u?u.name[0]:'客';
 $('#loginBtn').title=u?u.name:'验证码登录（演示）';
 $$('#identitySeg button').forEach(b=>{const on=b.dataset.v===db.identity;
  b.classList.toggle('active',on);b.setAttribute('aria-pressed',on);});
 /* 游客数据合理：未登录全部为 0，不显示虚构评价 */
 const credit=u?creditOf(u.name):{score:0,reviews:[],sold:0,bought:0,noShow:0,avg:0};
 const stats=u?[[db.favs.length,'收藏','fav'],
   [db.orders.filter(o=>o.buyer===u.name||o.seller===u.name).length,'预约订单','orders'],
   [products.filter(p=>p.seller===u.name&&p.status==='on_sale').length,'在售','selling'],
   [credit.reviews.length,'收到评价','reviews']]
  :[[0,'收藏','fav'],[0,'预约订单','orders'],[0,'在售','selling'],[0,'收到评价','reviews']];
 $('#stats').innerHTML=stats.map(s=>'<button data-stat="'+s[2]+'" aria-label="'+s[1]+' '+s[0]+'">'
  +'<b data-count="'+s[0]+'">0</b><span>'+s[1]+'</span></button>').join('');
 $$('#stats [data-count]').forEach(el=>{const end=+el.dataset.count;
  if(db.settings.motion==='reduce'||db.settings.motion==='eco'){el.textContent=end;return;}
  const t0=performance.now();const tick=t=>{const k=Math.min(1,(t-t0)/650);
   el.textContent=Math.round(end*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(tick);};
  requestAnimationFrame(tick);});
 $$('#stats [data-stat]').forEach(b=>b.onclick=()=>menuAction(
  {fav:'我的收藏',orders:'我的预约',selling:'我的发布',reviews:'信用评价'}[b.dataset.stat]));
 const cc=$('#creditCard');
 if(cc)cc.innerHTML=u?'<div class="set-row"><span>校园信用（演示数据）</span><b>'+credit.score+' 分</b></div>'
   +'<p class="demo-hint">成交 '+(credit.sold+credit.bought)+' 单 · 评价 '+(credit.avg?credit.avg.toFixed(1):'暂无')
   +' · 爽约 '+credit.noShow+' 次。演示账号明确标注，不伪造真实学生认证。</p>'
  :'<div class="set-row"><span>校园信用</span><b>登录后查看</b></div><p class="demo-hint">游客不显示信用与评价数据。</p>';
 const groups=[['交易',['我的发布','我的收藏','我的求购','我的预约','我卖出的','我买到的']],
  ['校园',['浏览历史','发布草稿','降价提醒','信用评价','毕业清仓']],
  ['其他',['个人资料','校园身份','黑名单','意见反馈','设置中心']]];
 $('#meMenu').innerHTML=groups.map(g=>'<div class="menu-group"><h3>'+g[0]+'</h3>'
  +g[1].map(m=>'<button data-m="'+m+'"><span class="mi">'+svg('box')+m+'</span><span>›</span></button>').join('')
  +'</div>').join('');
 $$('#meMenu button').forEach(b=>b.onclick=()=>menuAction(b.dataset.m));
 $$('#themeSeg button').forEach(b=>{const on=b.dataset.v===db.settings.theme;
  b.classList.toggle('active',on);b.setAttribute('aria-pressed',on);});
 $$('#motionSeg button').forEach(b=>{const on=b.dataset.v===db.settings.motion;
  b.classList.toggle('active',on);b.setAttribute('aria-pressed',on);});
 $$('#intensitySeg button').forEach(b=>{const on=b.dataset.v===db.settings.intensity;
  b.classList.toggle('active',on);b.setAttribute('aria-pressed',on);});
 document.body.dataset.intensity=db.settings.intensity;
 if(typeof renderSettingsExtra==='function')renderSettingsExtra();}
function menuAction(m){ensureDb();
 if(m==='意见反馈'){openSheet('<h3>意见反馈</h3><div class="form-grid"><label>想说什么<textarea id="fbText" placeholder="功能建议、遇到的问题…"></textarea></label></div>'
   +'<button class="primary wide" id="fbSend">提交（本地演示）</button>');
  $('#fbSend').onclick=e=>{const tx=$('#fbText').value.trim();if(!tx){shake($('#fbText'));return;}
   ensureDb();db.feedbacks.unshift({id:Date.now(),text:tx,at:new Date().toISOString()});save();
   successBtn(e.currentTarget,'已收到',()=>{closeSheet();toast('反馈已记录（本地演示）');});};return;}
 if(m==='设置中心'){const p=$('#settingsPanel');p.hidden=false;p.scrollIntoView({behavior:'smooth'});return;}
 if(needLogin())return;
 if(m==='我的收藏'){const favs=products.filter(p=>db.favs.includes(p.id));
  openSheet('<h3>我的收藏</h3>'+(favs.length?favs.map(p=>
   '<div class="row-card glass" data-fav-open="'+p.id+'"><div class="thumb" style="background:'+grad(p)+'">'+thumbImg(p.icon)+'</div>'
   +'<div><b>'+esc(p.title)+'</b><p>'+(p.price?'¥'+p.price:'免费')+' · '+esc(p.seller)+'</p></div></div>').join('')
   :'<div class="empty glass">还没有收藏，去首页点爱心。</div>'));
  $$('#sheet [data-fav-open]').forEach(el=>el.onclick=()=>{closeSheet();openDetail(+el.dataset.favOpen);});}
 else if(m==='我的发布')openMyProducts();
 else if(m==='我的求购'){setPage('want');}
 else if(m==='我的预约'||m==='我买到的')openOrders('buy');
 else if(m==='我卖出的')openOrders('sell');
 else if(m==='毕业清仓')openClearance();
 else if(m==='浏览历史'){const list=db.history.map(id=>products.find(p=>p.id===id)).filter(Boolean);
  openSheet('<h3>浏览历史</h3>'+(list.length?list.map(p=>
   '<div class="row-card glass" data-hist-open="'+p.id+'"><div class="thumb" style="background:'+grad(p)+'">'+thumbImg(p.icon)+'</div>'
   +'<div><b>'+esc(p.title)+'</b><p>¥'+p.price+'</p></div></div>').join('')
   :'<div class="empty glass">还没有浏览记录。</div>'));
  $$('#sheet [data-hist-open]').forEach(el=>el.onclick=()=>{closeSheet();openDetail(+el.dataset.histOpen);});}
 else if(m==='发布草稿'){if(db.draft&&db.draft.title)openPublishForm(db.draft.type||'idle',db.draft);
  else toast('暂无草稿，发布时会自动保存');}
 else if(m==='降价提醒'){const list=db.priceAlerts.map(id=>products.find(p=>p.id===id)).filter(Boolean);
  openSheet('<h3>降价提醒</h3>'+(list.length?list.map(p=>
   '<div class="row-card glass"><div class="thumb" style="background:'+grad(p)+'">'+thumbImg(p.icon)+'</div>'
   +'<div style="flex:1"><b>'+esc(p.title)+'</b><p>当前 ¥'+p.price+'</p></div>'
   +'<button class="ghost" data-alert-off="'+p.id+'" style="min-height:44px">取消提醒</button></div>').join('')
   :'<div class="empty glass">暂无降价提醒，在商品详情里设置。</div>'));
  $$('#sheet [data-alert-off]').forEach(b=>b.onclick=()=>{
   db.priceAlerts=db.priceAlerts.filter(x=>x!==+b.dataset.alertOff);save();menuAction('降价提醒');});}
 else if(m==='信用评价'){const c=creditOf(db.user.name);
  openSheet('<h3>信用评价（演示）</h3><div class="kv">'
   +'<div><span class="kv-label">信用分</span>'+c.score+'</div>'
   +'<div><span class="kv-label">成交</span>'+(c.sold+c.bought)+' 单</div>'
   +'<div><span class="kv-label">爽约</span>'+c.noShow+' 次</div>'
   +'<div><span class="kv-label">平均评价</span>'+(c.avg?c.avg.toFixed(1):'暂无')+'</div></div>'
   +(c.reviews.length?c.reviews.map(r=>'<div class="review-row"><b>'+esc(r.from)+'</b> '+'★'.repeat(r.stars)
     +'<p style="color:var(--sub)">'+esc(r.text)+'</p></div>').join(''):'<p class="demo-hint">暂无评价</p>'));}
 else if(m==='个人资料'){openSheet('<h3>个人资料（演示）</h3><div class="kv">'
   +'<div><span class="kv-label">昵称</span>'+esc(db.user.name)+'</div>'
   +'<div><span class="kv-label">账号</span>'+esc(db.user.username)+'</div>'
   +'<div><span class="kv-label">学校</span>嘉兴南湖学院</div>'
   +'<div><span class="kv-label">校区</span>主校区</div></div>'
   +'<button class="ghost wide" id="logoutBtn">退出登录</button>');
  $('#logoutBtn').onclick=()=>{db.user=null;save();closeSheet();renderMe();toast('已退出登录');};}
 else if(m==='校园身份'){openSheet('<h3>校园身份</h3><p class="demo-hint">当前为演示账号，未做真实学生认证。'
   +'正式版将通过学校邮箱/学信网核验，核验前不展示「已认证」标识。</p>'
   +'<div class="kv"><div><span class="kv-label">身份</span>'+(db.identity==='seller'?'卖家 · 阿哲':'买家 · 小林同学')+'</div>'
   +'<div><span class="kv-label">认证状态</span>演示未认证</div></div>');}
 else if(m==='黑名单'){openSheet('<h3>黑名单</h3>'+(db.blacklist.length?db.blacklist.map(n=>
   '<div class="row-card glass"><div style="flex:1"><b>'+esc(n)+'</b></div>'
   +'<button class="ghost" data-unblock="'+esc(n)+'" style="min-height:44px">移出</button></div>').join('')
   :'<div class="empty glass">黑名单为空。</div>'));
  $$('#sheet [data-unblock]').forEach(b=>b.onclick=()=>{
   db.blacklist=db.blacklist.filter(x=>x!==b.dataset.unblock);save();menuAction('黑名单');});}
 else toast(m+'（演示）');}
$('#identitySeg').onclick=e=>{const b=e.target.closest('button');if(!b)return;
 ensureDb();db.identity=b.dataset.v;db.user=Object.assign({},IDENTITIES[db.identity]);
 save();renderMe();renderChats();renderWants();render(true);
 toast('已切换为'+(db.identity==='seller'?'卖家 · 阿哲':'买家 · 小林同学')+'（演示账号）');};
$('#intensitySeg').onclick=e=>{const b=e.target.closest('button');if(!b)return;
 db.settings.intensity=b.dataset.v;save();renderMe();toast('动画强度已切换');};
/* V2.8 翻页动效点选：保存+选中态刷新+即时预览+toast */
$('#pageFxSeg').onclick=e=>{const b=e.target.closest('[data-fx]');if(!b)return;
 db.settings.pageFx=b.dataset.fx;save();buzz(10);renderPageFx();$('#pageFxSeg').hidden=true;$('#fxToggle').textContent='设置 ▾';playPageFx($('#fxPreviewStage'),1);
 toast('翻页动效已切换为「'+(PAGE_FX.find(f=>f[0]===b.dataset.fx)||[])[1]+'」');};
$('#fxToggle').onclick=()=>{const g=$('#pageFxSeg');g.hidden=!g.hidden;$('#fxToggle').textContent=g.hidden?'设置 ▾':'收起 ▴';};
$('#gearBtn').onclick=()=>{const p=$('#settingsPanel');p.hidden=!p.hidden;if(!p.hidden)p.scrollIntoView({behavior:'smooth'});};
/* 底栏整条下滑隐藏/上滑回顶恢复（含发布钮） */
(function(){let lastY=scrollY,acc=0;addEventListener('scroll',()=>{const y=scrollY,dy=y-lastY;lastY=y;acc+=dy;const d=$('#dock');if(!d)return;if(y<80){d.classList.remove('dock-hidden');acc=0}else if(acc>60){d.classList.add('dock-hidden');acc=0}else if(acc<-40){d.classList.remove('dock-hidden');acc=0}},{passive:true});})();
/* 首页左右滑边界（同步小程序）：45°归纵向/滚中不接管/到头阻尼48回弹220可打断/连滑只排最新/点击抑制/单项与失效安全 */
(function(){const grid=$('#grid');if(!grid||!grid.addEventListener)return;
 let sx=null,sy=0,st=0,dx=0,axis='undecided',busy=false,queue=0,reboundTimer=null,returnTimer=null,lastScrollAt=0;
 addEventListener('scroll',()=>{lastScrollAt=Date.now()},{passive:true});
 const setX=(x,anim)=>{grid.style.transition=anim?'transform .22s cubic-bezier(.22,1,.36,1)':'';grid.style.transform=x?'translateX('+x+'px)':'';};
 const drain=()=>{if(busy)return;const q=queue;queue=0;if(q)go(q);};
 const rebound=()=>{setX(0,true);clearTimeout(reboundTimer);reboundTimer=setTimeout(()=>{reboundTimer=null;drain();},220);};
 function go(step){
  if(busy){queue=step;return;}
  const chips=SUBCHIPS[db.cat]||SUBCHIPS['全部'];
  if(!Array.isArray(chips)||chips.length<2){rebound();return;}
  const i=chips.indexOf(subChip);if(i<0){rebound();return;}
  const next=chips[i+step];if(!next){rebound();return;}
  busy=true;const prev=subChip;
  try{onSubChip(next,{swipe:true});}catch(e){subChip=prev;busy=false;render();rebound();return;}
  setX(step>0?64:-64,false);
  requestAnimationFrame(()=>requestAnimationFrame(()=>{setX(0,true);
   returnTimer=setTimeout(()=>{returnTimer=null;busy=false;grid.style.transition='';drain();},240);}));
 }
 grid.addEventListener('touchstart',e=>{if(e.touches.length!==1){sx=null;return;}
  clearTimeout(reboundTimer);reboundTimer=null; // 只打断回弹，不清回位防 busy 卡死
  sx=e.touches[0].clientX;sy=e.touches[0].clientY;st=Date.now();dx=0;axis='undecided';},{passive:true});
 grid.addEventListener('touchmove',e=>{if(sx===null)return;const t=e.touches[0];dx=t.clientX-sx;const dy=t.clientY-sy;
  if(axis==='undecided'){if(Math.max(Math.abs(dx),Math.abs(dy))<12)return;
   axis=Math.abs(dx)>=Math.abs(dy)*1.4?'horizontal':'vertical';
   if(axis==='horizontal'&&Date.now()-lastScrollAt<300&&Math.abs(dy)>4)axis='vertical';
   if(axis==='horizontal')grid.dataset.suppressTap=String(Date.now()+350);}
  if(axis!=='horizontal')return;
  const chips=SUBCHIPS[db.cat]||SUBCHIPS['全部'],i=chips.indexOf(subChip),step=dx<0?1:-1;
  const atEdge=chips.length<2||i<0||!chips[i+step];
  setX(atEdge?Math.max(-48,Math.min(48,Math.round(dx*.35))):Math.max(-110,Math.min(110,dx)),false);},{passive:true});
 grid.addEventListener('touchend',()=>{if(sx===null)return;sx=null;
  if(document.body.classList.contains('detail-open')){setX(0,true);return;}
  if(axis!=='horizontal'||Math.abs(dx)<56||Date.now()-st>800){rebound();return;}
  go(dx<0?1:-1);},{passive:true});
 grid.addEventListener('touchcancel',()=>{sx=null;rebound();},{passive:true});
 grid.addEventListener('click',e=>{if(Date.now()<Number(grid.dataset.suppressTap||0)){e.stopPropagation();e.preventDefault();}},true);
})();
/* ---------- 搜索面板：只显示搜索历史（同步小程序，无热门搜索） ---------- */
function renderSearchPanel(){ensureDb();const panel=$('#searchPanel');if(!panel)return;
 const hist=db.searchHistory.slice(0,8);
 if(!hist.length){panel.hidden=true;panel.innerHTML='';return;}
 panel.innerHTML='<h4>搜索历史<button id="clearHist" style="color:var(--sub);min-height:32px">清空</button></h4>'
  +'<div class="hot-row">'+hist.map((w,i)=>'<button data-hist="'+esc(w)+'" style="animation-delay:'+(i*30)+'ms">'+esc(w)+'</button>').join('')+'</div>';
 panel.querySelectorAll('[data-hist]').forEach(b=>b.onclick=()=>applySearch(b.dataset.hist));
 const ch=$('#clearHist');if(ch)ch.onclick=()=>{db.searchHistory=[];save();renderSearchPanel();};}
function applySearch(w){$('#search').value=w;searchQ=w;clearKeywordChip();$('#clearSearch').hidden=false;
 pushSearchHistory(w);$('#searchPanel').hidden=true;render();}
function pushSearchHistory(w){ensureDb();w=String(w||'').trim();if(!w)return;
 db.searchHistory=[w].concat(db.searchHistory.filter(x=>x!==w)).slice(0,12);save();}
(function(){const inp=$('#search'),panel=$('#searchPanel');
 inp.addEventListener('focus',()=>{if(!inp.value.trim()){renderSearchPanel();panel.hidden=!db.searchHistory.length;}});
 inp.addEventListener('input',()=>{panel.hidden=!!inp.value.trim();
  if(!inp.value.trim()){renderSearchPanel();panel.hidden=!db.searchHistory.length;}});
 inp.addEventListener('keydown',e=>{if(e.key==='Enter'&&inp.value.trim()){
  pushSearchHistory(inp.value.trim());panel.hidden=true;}});
 document.addEventListener('pointerdown',e=>{if(!e.target.closest('.hero'))panel.hidden=true;});
 const cancel=$('#searchCancel');
 cancel.addEventListener('click',()=>{panel.hidden=true;});})();
$('#filterBtn').onclick=openFilterSheet;
$('#emptyWant').onclick=()=>{if(needLogin())return;
 openWantForm({title:searchQ||'',cat:db.cat!=='全部'?db.cat:'全部',
  budget:FILTERS.max||''});};
/* ---------- V2.3 初始化 ---------- */
ensureDb();renderActiveFilters();renderMe();renderChats();renderWants();syncMsgBadge();
document.body.dataset.intensity=db.settings.intensity;
