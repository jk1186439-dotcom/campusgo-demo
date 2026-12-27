// CampusGo V2.1 逻辑测试：Node DOM 桩真实运行 app.js，测别名/筛选/状态机/匹配/角标/游客数据
const fs=require('fs'),vm=require('vm');
function makeEl(){const el={children:[],dataset:{},style:{setProperty(){},removeProperty(){}},classList:{add(){},remove(){},toggle(){},contains:()=>false},
 setAttribute(){},getAttribute:()=>null,removeAttribute(){},addEventListener(){},appendChild(c){return c},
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
 addEventListener(){},
 document:{querySelector:s=>els[s]||(els[s]=makeEl()),querySelectorAll:()=>[],
  createElement:()=>makeEl(),body:makeEl(),documentElement:makeEl(),activeElement:null,
  addEventListener(){},contains:()=>true,hidden:false,visibilityState:'visible'},
};
sandbox.window=sandbox;sandbox.globalThis=sandbox;
sandbox.document.body.classList={add(){},remove(){},toggle(){},contains:()=>false};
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
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail?1:0);
