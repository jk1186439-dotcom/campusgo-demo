// CampusGo V2.3 逻辑测试：Node DOM 桩真实运行 app.js，测别名/筛选/状态机/匹配/角标/游客数据
const fs=require('fs'),vm=require('vm');
function makeEl(){const _cls=new Set();const el={children:[],dataset:{},_ev:{},style:{setProperty(){},removeProperty(){}},classList:{add:(...c)=>c.forEach(x=>_cls.add(x)),remove:(...c)=>c.forEach(x=>_cls.delete(x)),toggle:(c,on)=>{const v=on===undefined?!_cls.has(c):!!on;v?_cls.add(c):_cls.delete(c);return v;},contains:c=>_cls.has(c)},
 setAttribute(){},getAttribute:()=>null,removeAttribute(){},addEventListener(t,f){el._ev[t]=f;},appendChild(c){return c},
 querySelector:()=>makeEl(),querySelectorAll:()=>[],closest:()=>null,focus(){},blur(){},click(){},
 getBoundingClientRect:()=>({left:0,top:0,width:100,height:100,right:100,bottom:100}),
 scrollIntoView(){},animate:()=>({}),setPointerCapture(){},remove(){},insertAdjacentHTML(){},
 textContent:'',innerHTML:'',value:'',hidden:false,disabled:false,offsetLeft:0,offsetWidth:60,offsetHeight:200,scrollTop:0};
 return el;}
const els={};
const store={};
const sandbox={
 console,performance:require('perf_hooks').performance,setTimeout,clearTimeout,setInterval,clearInterval,Date,Math,JSON,Promise,Set,Map,Object,Array,String,Number,Boolean,RegExp,Error,parseInt,parseFloat,isNaN,encodeURIComponent,decodeURIComponent,
 innerWidth:390,innerHeight:844,scrollY:0,
 localStorage:{getItem:k=>store[k]||null,setItem:(k,v)=>store[k]=String(v),removeItem:k=>delete store[k]},
 matchMedia:q=>({matches:false,addEventListener(){}}),
 navigator:{vibrate:()=>true,onLine:true},
 location:{hash:'',href:'http://localhost/',pathname:'/',search:''},
 history:{replaceState(){}},
 requestAnimationFrame:fn=>setTimeout(()=>fn(Date.now()),0),
 cancelAnimationFrame:()=>{},
 IntersectionObserver:class{observe(){}},
 Image:class{},
 URL:{createObjectURL:()=>'blob:x',revokeObjectURL(){}},
 _winEv:{},addEventListener(t,f){(sandbox._winEv[t]=sandbox._winEv[t]||[]).push(f);},
 document:{querySelector:s=>els[s]||(els[s]=makeEl()),querySelectorAll:()=>[],
  createElement:()=>makeEl(),body:makeEl(),documentElement:makeEl(),activeElement:null,
  addEventListener(){},contains:()=>true,hidden:false,visibilityState:'visible'},
};
sandbox.scrollTo=()=>{};sandbox.window=sandbox;sandbox.globalThis=sandbox;
sandbox.document.body.contains=()=>true;sandbox.document.body.classList={add(){},remove(){},toggle(){},contains:()=>false};
sandbox.document.documentElement.dataset={};
sandbox.document.documentElement.style={setProperty(){}};
vm.createContext(sandbox);
const code=fs.readFileSync(process.argv[2]||require('path').join(__dirname,'..','app.js'),'utf8');
try{vm.runInContext(code,sandbox,{filename:'app.js'});console.log('LOAD OK');}
catch(e){console.log('LOAD FAIL',e.stack.split('\n').slice(0,4).join('\n'));process.exit(1);}
const run=s=>vm.runInContext(s,sandbox);
let pass=0,fail=0;const t=(n,c)=>{c?pass++:fail++;console.log((c?'PASS ':'FAIL ')+n);};
// 别名搜索
t('高数匹配高等数学',run(`matchQuery(products.find(p=>p.title.includes('高等数学')),'高数')`));
t('线代匹配线性代数',run(`matchQuery(products.find(p=>p.title.includes('线性代数')),'线代')`));
t('单车匹配自行车',run(`matchQuery(products.find(p=>p.title.includes('自行车')),'单车')`));
t('无关词不匹配',run(`!matchQuery(products[0],'高数')`));
// 组合筛选
t('价格区间筛选',run(`(()=>{FILTERS.max='50';const r=applyFilters(products.filter(p=>p.status==='on_sale'));FILTERS.max='';return r.every(p=>p.price<=50)&&r.length>0})()`));
t('教材筛选',run(`(()=>{FILTERS.course='高等数学';const r=applyFilters(products);FILTERS.course='';return r.length>=1&&r.every(p=>p.cat==='教材书籍')})()`));
// 身份与状态机
run(`db.user=Object.assign({},IDENTITIES.buyer);db.identity='buyer';save();`);
const pid=run(`products.find(p=>p.seller==='阿哲'&&p.status==='on_sale').id`);
t('买家预约成功',run(`createOrder(products.find(p=>p.id===${pid}),products.find(p=>p.id===${pid}).price,'今天 17:30').ok`));
t('重复预约被锁定拒绝',run(`!createOrder(products.find(p=>p.id===${pid}),10,'').ok`));
t('商品已锁定',run(`products.find(p=>p.id===${pid}).status==='reserved'`));
t('买家不能确认(卖家权限)',run(`transitionOrder(db.orders[0],'confirm')===false`));
run(`db.user=Object.assign({},IDENTITIES.seller);db.identity='seller';save();`);
t('卖家确认预约',run(`transitionOrder(db.orders[0],'confirm')&&db.orders[0].stage==='confirmed'`));
t('卖家改期',run(`transitionOrder(db.orders[0],'reschedule','明天 12:30')&&db.orders[0].slot==='明天 12:30'`));
t('卖家确认完成待买家',run(`transitionOrder(db.orders[0],'complete')&&db.orders[0].stage==='confirmed'&&db.orders[0].sellerDone`));
run(`db.user=Object.assign({},IDENTITIES.buyer);db.identity='buyer';save();`);
t('双方确认完成已售',run(`transitionOrder(db.orders[0],'complete')&&db.orders[0].stage==='completed'&&products.find(p=>p.id===${pid}).status==='sold'`));
// 取消/超时/爽约/重新上架
const pid2=run(`products.find(p=>p.seller==='大卫'&&p.status==='on_sale').id`);
run(`createOrder(products.find(p=>p.id===${pid2}),50,'');`);
t('取消预约释放锁定',run(`transitionOrder(db.orders[0],'cancel')&&products.find(p=>p.id===${pid2}).status==='on_sale'`));
run(`createOrder(products.find(p=>p.id===${pid2}),50,'');db.orders[0].expiresAt=new Date(Date.now()-1000).toISOString();checkOrderTimeouts(false);`);
t('预约超时自动释放',run(`db.orders[0].stage==='timeout'&&products.find(p=>p.id===${pid2}).status==='on_sale'`));
run(`db.user={id:5,name:'大卫',username:'david'};save();`);
t('卖家重新上架',run(`transitionOrder(db.orders[0],'relist')&&products.find(p=>p.id===${pid2}).status==='on_sale'`));
// 求购匹配
t('求购匹配高数预算',run(`matchWant({title:'求购高数',budgetNum:30,cat:'教材书籍',campus:'主校区',status:'open'}).length>=1`));
t('求购预算过低无匹配',run(`matchWant({title:'求购高等数学',budgetNum:1,cat:'全部',campus:'',status:'open'}).length===0`));
// 面交重合
t('面交时间重合',run(`overlapSlots(['今天 12:30','今天 17:30'],['今天 17:30','明天 12:30']).join()==='今天 17:30'`));
// 角标真实未读
run(`db.notifications=[];db.chatUnread={};save();`);
t('无未读角标为0',run(`unreadCount()===0`));
run(`notify('test','t','b',null);`);
t('通知后未读1',run(`unreadCount()===1`));
// 游客数据
run(`db.user=null;save();renderMe();`);
t('游客stats全0',run(`document.querySelector('#stats').innerHTML.includes('data-count="0"')&&!document.querySelector('#stats').innerHTML.includes('data-count="5"')`));
// 信用
t('信用计算',run(`creditOf('阿哲').score>=60&&creditOf('阿哲').reviews.length>=2`));
// 免费赠送
t('免费商品存在',run(`products.some(p=>p.price===0&&(p.tags||[]).includes('free'))`));

// V2.3 分类条/subChips/发布直达
t('subChips配对齐全',run(`CATS.every(c=>Array.isArray(SUBCHIPS[c]))&&SUBCHIPS['数码产品'].join()==='综合,键盘,鼠标,iPad,显示器,充电宝,同校区,今日降价'&&SUBCHIPS['全部'].join()==='推荐,最新,默认校区,今日降价'.replace('默认校区','同校区')`));
run(`db.user=Object.assign({},IDENTITIES.buyer);db.identity='buyer';save();setCat('数码产品');`);
t('切分类默认综合且只看该分类',run(`subChip==='综合'&&filtered().length>0&&filtered().every(p=>p.cat==='数码产品')`));
run(`searchQ='鼠标';onSubChip('键盘');`);
t('关键词chip过滤且与搜索框互斥',run(`searchQ===''&&filtered().length>0&&filtered().every(p=>p.title.includes('键盘'))`));
run(`onSubChip('同校区');`);
t('同校区chip走频道',run(`db.channel==='同校区'&&filtered().every(p=>p.campus==='主校区'&&p.cat==='数码产品')`));
run(`setCat('全部');`);
t('回全部保留同校区频道',run(`subChip==='同校区'&&filtered().every(p=>p.campus==='主校区')`));
run(`onSubChip('推荐');setChannel('毕业清仓');`);
t('内部清仓频道保留且子频道无选中',run(`subChip===null&&filtered().length>0&&filtered().every(p=>(p.tags||[]).includes('clearance'))`));
run(`setCat('教材书籍');`);
t('点分类退出内部频道',run(`db.channel==='推荐'&&subChip==='综合'&&filtered().every(p=>p.cat==='教材书籍')`));
run(`setCat('全部');onSubChip('今日降价');`);
t('今日降价chip走频道',run(`filtered().length>0&&filtered().every(p=>p.drop)`));
run(`onSubChip('推荐');render();`);
t('双列网格渲染无瀑布列',run(`document.querySelector('#grid').innerHTML.includes('class="card"')&&!document.querySelector('#grid').innerHTML.includes('class="col"')`));
t('无四项发布菜单函数',run(`typeof openPublishMenu==='undefined'`));
run(`openPublishForm('idle');`);
t('发布表单模式行四入口',run(`document.querySelector('#sheetBody').innerHTML.includes('pub-modes')&&document.querySelector('#sheetBody').innerHTML.includes('免费赠送')&&document.querySelector('#sheetBody').innerHTML.includes('毕业清仓')&&document.querySelector('#sheetBody').innerHTML.includes('求购')`));
t('V2.7发布四区与底部栏渲染',run(`(()=>{const h=document.querySelector('#sheetBody').innerHTML;return h.includes('pub-sec')&&h.includes('pubSt1')&&h.includes('出售价格')&&h.includes('可议价')&&h.includes('pub-bottom-bar')&&h.includes('data-desc-tag')&&h.includes('data-meet')})()`));
run(`openPublishForm('free');`);
t('V2.7免费赠送四区保留价格禁用',run(`document.querySelector('#sheetBody').innerHTML.includes('免费赠送')&&document.querySelector('#sheetBody').innerHTML.includes('pubSt3')`));

/* ===== V2.8 翻页动效 8 种逐种切换 ===== */
t('V2.8 PAGE_FX 8种key齐全',run(`PAGE_FX.length===8&&PAGE_FX.map(f=>f[0]).join()==='slide,cube,stack,elastic,fade,parallax,zoom,fan'&&PAGE_FX.every(f=>f[1]&&f[2])`));
t('V2.8 seed默认slide',run(`seedDb().settings.pageFx==='slide'`));
run(`delete db.settings.pageFx;`);
t('V2.8旧数据无pageFx默认slide',run(`pageFx()==='slide'`));
run(`ensureDb();`);
t('V2.8旧数据ensureDb归一化slide',run(`db.settings.pageFx==='slide'`));
run(`db.settings.pageFx='不存在的动效';`);
t('V2.8非法pageFx回退slide',run(`pageFx()==='slide'&&(()=>{ensureDb();return db.settings.pageFx==='slide'})()`));
['slide','cube','stack','elastic','fade','parallax','zoom','fan'].forEach(k=>{
  run(`db.settings.motion='std';db.settings.pageFx='${k}';save();renderPageFx();playPageFx(document.querySelector('#grid'),1);playPageFx(document.querySelector('#fxPreviewStage'),1);`);
  t('V2.8切换持久化+网格fx类 '+k,run(`JSON.parse(localStorage.getItem('campusgo_demo_v2')).settings.pageFx==='${k}'&&document.querySelector('#grid').classList.contains('fx-anim-${k}')&&document.querySelector('#grid').classList.contains('fx-run')`));
  t('V2.8预览触发+选项选中态 '+k,run(`document.querySelector('#fxPreviewStage').classList.contains('fx-anim-${k}')&&document.querySelector('#pageFxSeg').innerHTML.includes('data-fx="${k}"')&&document.querySelector('#pageFxSeg').innerHTML.includes('fx-opt active" data-fx="${k}"')`));
});
t('V2.8设置8选项全列名称说明',run(`(()=>{const h=document.querySelector('#pageFxSeg').innerHTML;return PAGE_FX.every(f=>h.includes('data-fx="'+f[0]+'"')&&h.includes(f[1])&&h.includes(f[2]))})()`));
// 点选处理器：保存+预览+选中态
run(`document.querySelector('#pageFxSeg').onclick({target:{closest:()=>({dataset:{fx:'fan'}})}});`);
t('V2.8点选fan保存+预览播放',run(`db.settings.pageFx==='fan'&&JSON.parse(localStorage.getItem('campusgo_demo_v2')).settings.pageFx==='fan'&&document.querySelector('#fxPreviewStage').classList.contains('fx-anim-fan')`));
// 方向感知：分类/频道索引比较
run(`db.settings.pageFx='cube';setCat('全部');onSubChip('推荐');setCat('数码产品');`);
t('V2.8切右侧分类从右入',run(`document.querySelector('#grid').classList.contains('fx-anim-cube')&&document.querySelector('#grid').classList.contains('fx-from-r')`));
run(`setCat('全部');`);
t('V2.8切左侧分类从左入',run(`document.querySelector('#grid').classList.contains('fx-from-l')`));
run(`onSubChip('今日降价');`);
t('V2.8切右侧频道从右入',run(`subChip==='今日降价'&&document.querySelector('#grid').classList.contains('fx-from-r')`));
run(`onSubChip('推荐');`);
t('V2.8切左侧频道从左入',run(`subChip==='推荐'&&document.querySelector('#grid').classList.contains('fx-from-l')`));
// 减少动态降级淡入
run(`db.settings.motion='reduce';db.settings.pageFx='cube';playPageFx(document.querySelector('#grid'),1);`);
t('V2.8减少动态降级fade',run(`document.querySelector('#grid').classList.contains('fx-anim-fade')&&!document.querySelector('#grid').classList.contains('fx-anim-cube')`));
run(`db.settings.motion='std';`);
// 左右滑切频道：横向占优触发，纵向不触发，到头不循环
run(`setCat('全部');onSubChip('推荐');`);
const gridEl=sandbox.document.querySelector('#grid');
gridEl._ev.touchstart({touches:[{clientX:300,clientY:400}]});
gridEl._ev.touchmove({touches:[{clientX:220,clientY:408}]});gridEl._ev.touchend({changedTouches:[{clientX:200,clientY:412}]});
t('V2.8左滑切下一频道',run(`subChip==='最新'`));
gridEl._ev.touchstart({touches:[{clientX:200,clientY:300}]});
gridEl._ev.touchmove({touches:[{clientX:195,clientY:450}]});gridEl._ev.touchend({changedTouches:[{clientX:190,clientY:520}]});
t('V2.8纵向滑动不切频道',run(`subChip==='最新'`));
gridEl._ev.touchstart({touches:[{clientX:100,clientY:400}]});
gridEl._ev.touchmove({touches:[{clientX:180,clientY:402}]});gridEl._ev.touchend({changedTouches:[{clientX:210,clientY:405}]});
/* ===== V2.9 底栏常驻：真实触发全部 scroll 监听模拟快速下滑/上滑/回顶 ===== */
const dockEl=sandbox.document.querySelector('#dock');
const fireScroll=y=>{sandbox.scrollY=y;(sandbox._winEv.scroll||[]).forEach(f=>f());};
[0,400,900,1600,2400,1200,300,0].forEach(fireScroll); // 快速下滑到深处再上滑回顶
setTimeout(()=>{ // 等 rafThrottle 的 rAF 回调执行完
 t('V2.9快速下滑后底栏无hide类',!dockEl.classList.contains('hide'));
 t('V2.9快速下滑后底栏无dock-hidden类',!dockEl.classList.contains('dock-hidden'));
 fireScroll(3000);fireScroll(3600);
 setTimeout(()=>{
  t('V2.9深处继续下滑底栏仍常驻',!dockEl.classList.contains('hide')&&!dockEl.classList.contains('dock-hidden'));
  run(`setCat('数码产品');onSubChip('键盘');setCat('全部');onSubChip('推荐');`);
  t('V2.9分类频道切换后底栏仍常驻',!dockEl.classList.contains('hide')&&!dockEl.classList.contains('dock-hidden'));
  run(`setCat('全部');onSubChip('最新');`);fireScroll(0); // 恢复连滑队列测试前状态
setTimeout(()=>{ // 连滑队列在回位380ms后执行(V2.9吸附放慢)
 t('V2.8右滑回上一频道(队列)',run(`subChip==='推荐'`));
 gridEl._ev.touchstart({touches:[{clientX:100,clientY:400}]});
 gridEl._ev.touchmove({touches:[{clientX:190,clientY:402}]});gridEl._ev.touchend({changedTouches:[{clientX:220,clientY:405}]});
 setTimeout(()=>{t('V2.8首频道右滑到头不循环',run(`subChip==='推荐'`));
  console.log(`\n${pass} passed, ${fail} failed`);process.exit(fail?1:0);},350);
},520);
 },30);
},30);
