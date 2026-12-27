'use strict';
/* 校易集 CampusGo V2.0 演示站 — 虚构演示数据，存 localStorage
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
const GRADS=[['#3478ff','#00e5ff'],['#8b5cf6','#3478ff'],['#00b8a9','#00e5ff'],['#ff7849','#8b5cf6'],['#2563eb','#7c3aed'],['#0891b2','#34d399'],['#db2777','#8b5cf6'],['#f59e0b','#ff7849']];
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
const CHANNELS=['推荐','最新','同校区','今日降价','毕业清仓','随便逛逛'];
const ENTRIES=[['数码电子','phone','数码产品'],['教材书籍','book','教材书籍'],['宿舍生活','lamp','生活用品'],['校园出行','bike','运动器材'],['毕业清仓','box','毕业清仓'],['免费赠送','plant','免费'],['低价捡漏','other','捡漏'],['更多分类','bag','全部']];
const KEY='campusgo_demo_v2';
let db;
function seedDb(){return{user:null,favs:[],orders:[],chats:{},wants:[
 {id:1,title:'求购高等数学同济第七版',budget:'30 以内',who:'一颗橙子',school:'嘉兴南湖学院'},
 {id:2,title:'求一辆二手自行车代步',budget:'300 以内',who:'Emma',school:'嘉兴南湖学院'},
 {id:3,title:'求 Switch 健身环',budget:'200 以内',who:'大卫',school:'嘉兴学院'}],
 reservedIds:[],myProducts:[],settings:{theme:'light',motion:(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)?'reduce':'std'},themeLightDefaultMigrated:true,seenSplash:false,channel:'推荐',cat:'全部'};}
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
const products=SEED.map((s,i)=>({id:i+1,title:s[0],price:s[1],orig:s[2],cond:s[3],cat:s[4],place:s[5],cover:s[6],icon:s[6],tags:(/清仓|打包/.test(s[0])?['clearance']:[]).concat(s[1]===0?['free']:[]),seller:SELLERS[s[7]],school:i%7===6?'嘉兴学院':'嘉兴南湖学院',campus:i%5===4?'东校区':'主校区',status:i%13===12?'reserved':'on_sale',fav:3+((i*7)%40),views:40+((i*37)%600),createdAt:new Date(Date.now()-(i%9)*864e5).toISOString(),h:150+((i*53)%110),drop:i%4===0,days:i%9}));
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
  db.user={id:2,name:'小林同学',username:'alice',account:'alice',school:'嘉兴南湖学院',campus:'主校区',auth_status:'verified'};
  save();closeSheet();renderMe();toast('已登录 alice（演示账号），刚才的操作请再点一次');};}

/* ---------- splash ---------- */
(function(){
 const sp=$('#splash');
 $$('.splash-name span').forEach((el,i)=>el.style.setProperty('--i',i));
 function close(){sp.classList.add('gone');db.seenSplash=true;save();setTimeout(()=>sp.remove(),450);}
 $('#skipSplash').onclick=close;
 if(db.seenSplash||db.settings.motion==='reduce'){sp.remove();return;}
 setTimeout(()=>{if(document.body.contains(sp))close();},1750);
 window._replaySplash=()=>location.reload();
})();
/* 星空为 CSS 背景（浅色隐藏），无 canvas 背景动画，便于迁移小程序。
   仅网页效果（迁移小程序需降级）：rAF 低帧检测、收藏粒子/飞心、共享元素克隆转场、backdrop-filter 毛玻璃——小程序用 CSS 动画+半透明底替代。 */

/* ===== 页面：首页 ===== */
$('#entries').innerHTML=ENTRIES.map((e,i)=>'<button class="entry" style="animation-delay:'+(i*40)+'ms" data-k="'+e[2]+'">'+svg(e[1])+'<span>'+e[0]+'</span></button>').join('');
$('#entries').onclick=e=>{const b=e.target.closest('.entry');if(!b)return;const k=b.dataset.k;
 if(k==='毕业清仓')setChannel('毕业清仓');
 else if(k==='免费'){searchQ='免费';$('#search').value='免费';$('#clearSearch').hidden=false;render();}
 else if(k==='捡漏'){setChannel('今日降价');}
 else{db.cat=k;save();renderCats();render();}
 document.querySelector('main').scrollIntoView({behavior:'smooth'});};
let sortVal='new';
const SORTS=[['new','最新发布'],['low','价格从低到高'],['high','价格从高到低'],['drop','降价幅度']];
function renderCats(){$('#catChips').innerHTML='<span id="catPill" aria-hidden="true"></span>'+CATS.map(c=>'<button role="tab" aria-selected="'+(db.cat===c)+'" data-cat="'+c+'" class="'+(db.cat===c?'active':'')+'">'+c+'</button>').join('');requestAnimationFrame(moveCatPill);}
function moveCatPill(){const box=$('#catChips'),b=box.querySelector('button.active'),pill=$('#catPill');if(!b||!pill)return;const from=parseFloat(pill.dataset.x||b.offsetLeft),to=b.offsetLeft;pill.dataset.x=to;pill.style.width=b.offsetWidth+'px';pill.style.transform='translateX('+to+'px) scaleX('+(1+Math.min(.35,Math.abs(to-from)/300))+')';clearTimeout(pill._t);pill._t=setTimeout(()=>pill.style.transform='translateX('+to+'px) scaleX(1)',320);b.scrollIntoView({block:'nearest',inline:'center',behavior:db.settings.motion==='reduce'?'auto':'smooth'});}
$('#catChips').onclick=e=>{const b=e.target.closest('[data-cat]');if(!b)return;
 db.cat=b.dataset.cat;save();$$('#catChips button').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-selected',x===b);});moveCatPill();buzz(10);render();};
$('#sortBtn').onclick=()=>openSheet('<h3>排序方式</h3>'+SORTS.map(s=>
 '<button class="ghost wide" data-sort="'+s[0]+'">'+(sortVal===s[0]?'✓ ':'')+s[1]+'</button>').join(''));
document.addEventListener('click',e=>{const b=e.target.closest('[data-sort]');if(!b)return;
 sortVal=b.dataset.sort;$('#sortBtn').textContent=SORTS.find(s=>s[0]===sortVal)[1]+' ▾';closeSheet();render();});
let deb;$('#search').addEventListener('input',e=>{clearTimeout(deb);const v=e.target.value.trim();
 $('#clearSearch').hidden=!v;
 deb=setTimeout(()=>{searchQ=v;render();},220);});
$('#clearSearch').onclick=()=>{$('#search').value='';searchQ='';$('#clearSearch').hidden=true;render();$('#search').focus();};
/* MotionLab trans/fade 搜索建议下拉：最多5条匹配商品，标题高亮+价格，点击直达，外部/失焦关闭 */
(function(){const inp=$('#search'),box=$('#searchSuggest');if(!box)return;
 let active=-1; /* 键盘导航高亮项（无障碍增量，触摸行为不变） */
 const paint=()=>{box.querySelectorAll('[data-suggest]').forEach((b,i)=>{b.classList.toggle('kb-active',i===active);b.setAttribute('aria-selected',i===active);});
  if(active>=0)inp.setAttribute('aria-activedescendant','suggest-opt-'+active);else inp.removeAttribute('aria-activedescendant');};
 const close=()=>{box.hidden=true;box.innerHTML='';active=-1;inp.setAttribute('aria-expanded','false');inp.removeAttribute('aria-activedescendant');};
 const show=v=>{v=v.trim();if(!v){close();return;}
  const toks=v.toLowerCase().split(/\s+/).filter(Boolean);
  const hits=products.filter(p=>p.status==='on_sale'&&toks.every(t=>(p.title+' '+p.cat+' '+p.place).toLowerCase().includes(t))).slice(0,5);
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

const chBox=$('#channels');
chBox.insertAdjacentHTML('beforeend',CHANNELS.map(c=>'<button data-c="'+c+'" aria-pressed="'+(db.channel===c)+'" class="'+(db.channel===c?'active':'')+'">'+c+'</button>').join(''));/* 首屏恢复已保存频道高亮+指示条 */
function moveIndicator(){const b=chBox.querySelector('button.active'),ind=chBox.querySelector('.indicator');/* MotionLab nav/indicator 动态指示条 */ind.classList.add('stretch');setTimeout(()=>ind.classList.remove('stretch'),380);
 if(b){ind.style.left=b.offsetLeft+'px';ind.style.width=b.offsetWidth+'px';}}
function setChannel(c){db.channel=c;save();
 $$('#channels button').forEach(b=>{const on=b.dataset.c===c;b.classList.toggle('active',on);b.setAttribute('aria-pressed',on);});moveIndicator();
 if(c==='随便逛逛'){openSwipe();return;} render();}
chBox.onclick=e=>{const b=e.target.closest('button');if(b)setChannel(b.dataset.c);};

function filtered(){
 let list=products.slice();
 if(db.cat&&db.cat!=='全部')list=list.filter(p=>p.cat===db.cat);
 if(searchQ){const toks=searchQ.toLowerCase().split(/\s+/).filter(Boolean);
  list=list.filter(p=>{const hay=(p.title+' '+p.cat+' '+p.place+' '+p.seller+' '+p.cond+' '+p.school+' '+p.campus).toLowerCase();
   return toks.every(t=>hay.includes(t));});}
 list=list.filter(p=>p.status==='on_sale'); /* 默认只显示在售 */
 if(db.channel==='同校区')list=list.filter(p=>p.campus==='主校区');
 if(db.channel==='今日降价')list=list.filter(p=>p.drop);
 if(db.channel==='毕业清仓')list=list.filter(p=>(p.tags||[]).includes('clearance'));
 const s=sortVal;
 if(s==='low')list.sort((a,b)=>a.price-b.price);
 else if(s==='high')list.sort((a,b)=>b.price-a.price);
 else if(s==='drop')list.sort((a,b)=>(b.orig-b.price)-(a.orig-a.price));
 else if(db.channel==='最新'||s==='new')list.sort((a,b)=>a.days-b.days); /* 最新频道强制按发布时间 */
 return list;}
let shown=20;const PAGE=20;
/* MotionLab load/skeleton 骨架屏 */
function showSkeleton(){const cols=innerWidth>=1100?4:innerWidth>=720?3:2;
 $('#grid').style.setProperty('--cols',cols);
 const one='<div class="skel"><i class="sk-img"></i><i class="sk-line"></i><i class="sk-line sk-short"></i></div>';
 $('#grid').innerHTML=Array.from({length:cols},()=>'<div class="col">'+one+one+'</div>').join('');
 $('#empty').hidden=true;$('#loadMore').textContent='加载中…';}
function render(keep){try{renderInner(keep);}catch(e){$('#errorState').hidden=false;$('#grid').innerHTML='';}}
function renderInner(keep){
 const list=filtered();$('#errorState').hidden=true;if(!keep)shown=PAGE;
 const page=list.slice(0,shown);
 $('#countLabel').textContent=list.length+' 件';
 $('#empty').hidden=list.length>0;
 const cols=innerWidth>=1100?4:innerWidth>=720?3:2;
 $('#grid').style.setProperty('--cols',cols);
 const colHtml=Array.from({length:cols},()=>''),colH=Array(cols).fill(0);
 page.forEach((p,i)=>{let m=0;for(let k=1;k<cols;k++)if(colH[k]<colH[m])m=k;
  colH[m]+=p.h+118;colHtml[m]+=cardHtml(p,i);});
 $('#grid').innerHTML=colHtml.map(h=>'<div class="col">'+h+'</div>').join('');
 $('#loadMore').textContent=list.length===0?'':(shown>=list.length?'— 已经到底啦，共 '+list.length+' 件 —':'上滑加载更多（'+page.length+'/'+list.length+'）');
 function cardHtml(p,i){
  const on=db.favs.includes(p.id);
  return '<article class="card" role="button" data-id="'+p.id+'" style="animation-delay:'+Math.min(i,12)*50+'ms" tabindex="0" aria-label="查看 '+esc(p.title)+'">'
  +'<div class="thumb" style="height:'+p.h+'px;background:'+grad(p)+'">'+thumbImg(p.icon)
  +'<span class="tag">'+p.cond+' · '+p.campus+'</span><span class="glare"></span>'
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
  card.addEventListener('click',e=>{const f=e.target.closest('[data-fav]');
   if(f){e.stopPropagation();toggleFav(+f.dataset.fav,f);return;}
   openDetail(+card.dataset.id,card);});
  card.addEventListener('keydown',e=>{if(e.target.closest('[data-fav]'))return;
   if(e.key==='Enter'||e.key===' '){e.preventDefault();openDetail(+card.dataset.id,card);}});});
}
function particles(x,y){if(db.settings.motion==='reduce'||db.settings.motion==='eco')return;
 const N=db.settings.motion==='max'?14:9;for(let i=0;i<N;i++){const s=document.createElement('i');s.className='particle heart-p';s.textContent='♥';
  s.style.cssText='left:'+x+'px;top:'+y+'px;background:'+['#ff4d6d','#00e5ff','#8b5cf6','#ffd166'][i%4];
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
   $$('#channels button').forEach(b=>{const on=b.dataset.c==='推荐';b.classList.toggle('active',on);b.setAttribute('aria-pressed',on);});moveIndicator();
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
 const b=$('#favBtn');b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);b.textContent=on?'♥':'♡';b.classList.remove('fav-morph');void b.offsetWidth;if(on)b.classList.add('fav-morph');}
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
function doReserve(){if(needLogin()||!cur)return;
 if(cur.status!=='on_sale'){toast('该商品已被预订');syncReserveBtn();return;}
 if(!reserveProduct(cur,cur.price,'pending','待卖家确认')){toast('你已预约过这件商品');return;}
 buzz(14);toast('预约已发送，面交地点：'+cur.place);render(true);closeDetail();}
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
  openSheet('<h3>确认预约面交</h3><p class="demo-hint">'+esc(cur.title)+' · '+(cur.price?'¥'+cur.price:'免费')+'</p>'
   +'<div class="kv"><div><span class="kv-label">面交地点</span>'+esc(cur.place)+'（'+esc(cur.campus)+'）</div>'
   +'<div><span class="kv-label">卖家</span>'+esc(cur.seller)+'</div></div>'
   +'<p class="demo-hint">线下公共场所验货后付款，请勿提前转账。</p>'
   +'<button class="primary wide" id="reserveConfirm">确认预约</button>'
   +'<button class="ghost wide" id="reserveCancel">再想想</button>');
  $('#reserveConfirm').onclick=()=>{closeSheet();doReserve();};
  $('#reserveCancel').onclick=closeSheet;});})();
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
 $('#authBadge').textContent=u?'✓ 学生认证（演示）':'未登录';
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
  if(m==='我的收藏'){setPage('home');db.channel='推荐';searchQ='';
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
function renderSettingsExtra(){const vt=$('#vibrateToggle');if(vt){const on=db.settings.vibrate!==false;vt.classList.toggle('on',on);vt.setAttribute('aria-checked',on);}const sp=String(db.settings.speed||1);$$('#speedSeg button').forEach(b=>{const on=b.dataset.v===sp;b.classList.toggle('active',on);b.setAttribute('aria-pressed',on);});document.documentElement.style.setProperty('--speed',sp);}
$('#vibrateToggle').onclick=()=>{db.settings.vibrate=db.settings.vibrate===false;save();renderSettingsExtra();buzz(12);toast(db.settings.vibrate?'轻震已开启':'轻震已关闭');};
$('#speedSeg').onclick=e=>{const b=e.target.closest('button');if(!b)return;db.settings.speed=+b.dataset.v;save();renderSettingsExtra();toast('动画速度已切换');};
$('#clearCache').onclick=()=>{db.chats={};save();renderChats();toast('缓存已清理，收藏与设置保留');};
$('#licenseBtn').onclick=()=>openSheet('<h3>版本与许可证</h3><p class="demo-hint">CampusGo V2.0 演示站 · 虚构演示数据 · 不接入真实支付。动效参考 MotionLab（本站同源改写）；小程序迁移参考 TDesign Miniprogram（MIT）、微信官方示例（MIT）。</p>');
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
function setPage(name){const dir=PAGE_ORDER.indexOf(name)>=PAGE_ORDER.indexOf(curPage)?1:-1;curPage=name;
 $$('.page').forEach(p=>{const on=p.id==='page-'+name;p.classList.toggle('active',on);
  if(on){p.classList.remove('from-right','from-left');void p.offsetWidth;
   p.classList.add(dir>0?'from-right':'from-left');}});/* 页面方向滑动：去右从右来、回左从左来 */
 $$('#dock button[data-page]').forEach(b=>{const on=b.dataset.page===name;b.classList.toggle('active',on);if(on)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');});
 buzz(10);movePill();window.scrollTo({top:0,behavior:'smooth'});
 if(name==='want')renderWants();if(name==='msg')renderChats();if(name==='me')renderMe();}
function movePill(){const b=$('#dock button.active'),pill=$('#dockPill');if(!b)return;
 const from=parseFloat(pill.dataset.x||b.offsetLeft),to=b.offsetLeft,dist=Math.abs(to-from);
 pill.dataset.x=to;
 pill.style.transform='translateX('+to+'px) scaleX('+(1+Math.min(.55,dist/260))+')';/* 液态滑块先拉长 */
 pill.style.width=b.offsetWidth+'px';
 clearTimeout(pill._sq);pill._sq=setTimeout(()=>{pill.style.transform='translateX('+to+'px) scaleX(.94)';
  pill._sq=setTimeout(()=>pill.style.transform='translateX('+to+'px) scaleX(1)',110);},300);}/* 到达挤压回弹，可连点追赶 */
$$('#dock button[data-page]').forEach(b=>b.onclick=()=>setPage(b.dataset.page));
$('#publishBtn').onclick=()=>{if(needLogin())return;
 openSheet('<h3>发布闲置（演示）</h3><div class="chat-input"><input id="pubTitle" aria-label="商品标题" placeholder="商品标题">'
  +'<input id="pubPrice" type="number" aria-label="价格（元）" placeholder="价格" style="max-width:110px"></div>'
  +'<button class="primary wide" id="pubSubmit">提交审核</button>');
 const ps=$('#pubSubmit');if(ps)ps.onclick=()=>{const t=$('#pubTitle').value.trim();
  if(!t){shake($('#pubTitle'));toast('先写商品标题');return;}
  const np={id:Date.now(),title:t,price:+$('#pubPrice').value||0,orig:0,cond:'九成新',cat:'其他',
   place:'图书馆门口',cover:'box',icon:'box',tags:[],seller:db.user.name,school:'嘉兴南湖学院',campus:'主校区',
   status:'on_sale',fav:0,views:1,createdAt:new Date().toISOString(),h:180,drop:false,days:0};
  products.unshift(np);db.myProducts.unshift(np);save(); /* 发布持久化，刷新不丢 */
  successBtn(ps,'发布成功',()=>{closeSheet();setPage('home');render();toast('发布成功（演示，已上架）');});};};
let lastY=0;
const onScroll=rafThrottle(()=>{const y=scrollY;
 if($('#detail').hidden)lastScroll=y;
 $('#dock').classList.toggle('hide',y>lastY+8&&y>320);
 if(y<lastY-4)$('#dock').classList.remove('hide');lastY=y;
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
$('#emptyReset').onclick=()=>{searchQ='';$('#search').value='';$('#clearSearch').hidden=true;db.cat='全部';save();renderCats();render();};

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
