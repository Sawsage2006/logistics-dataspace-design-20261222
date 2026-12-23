
(() => {
'use strict';
const id=location.pathname.split('/').pop().replace('.html','');
const navMap={'首页':'01-home','空间广场':'02-spaces','数联宝':'03-shulianbao','开放应用':'05-apps','场景展厅':'06-scenes','互联互通':'07-interconnect'};
function send(action,extra){const data={channel:'design-preview',action,...extra};if(parent!==window)parent.postMessage(data,'*');else if(action==='navigate')location.href='../index.html#/page/'+extra.id;else if(action==='search')location.href='../index.html#/overview';else{document.querySelector('.demo-local-toast')?.remove();const e=document.createElement('div');e.className='demo-local-toast';e.role='status';e.textContent=extra.message;document.body.append(e);setTimeout(()=>e.remove(),4000)}}
function go(target){send('navigate',{id:target})}
function notice(text){send('notice',{message:text||'这是设计演示，当前操作仅展示页面与流程方向，不会提交业务数据。'})}
function bind(el,fn){el.setAttribute('role','button');el.setAttribute('tabindex','0');el.dataset.demoAction='1';el.addEventListener('click',e=>{e.stopPropagation();fn(e)});el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();fn(e)}})}
function menu(el,items){document.querySelector('.demo-menu')?.remove();const m=document.createElement('div');m.className='demo-menu';m.setAttribute('role','menu');const rect=el.getBoundingClientRect();m.style.top=rect.bottom+7+'px';m.style.left=Math.min(rect.left,1230)+'px';for(const [label,target] of items){const b=document.createElement('button');b.type='button';b.textContent=label;b.setAttribute('role','menuitem');b.addEventListener('click',()=>{m.remove();go(target)});m.append(b)}document.body.append(m);m.querySelector('button').focus()}
document.addEventListener('click',()=>document.querySelector('.demo-menu')?.remove());document.addEventListener('keydown',e=>{if(e.key==='Escape')document.querySelector('.demo-menu')?.remove()});
document.querySelectorAll('.nav span').forEach(el=>{const label=el.textContent.trim();bind(el,()=>{if(label==='供需大厅')menu(el,[['数据资源录入','04a-resource'],['需求大厅','04b-demands']]);else if(label==='更多')menu(el,[['接入连接器','08-connectors'],['连接器在线平台','09-platform-login'],['使用教程','10-tutorial'],['新闻文章','11-news'],['运行与录入大屏','12-dashboard'],['全站规范','13-system']]);else if(navMap[label])go(navMap[label])})});
document.querySelectorAll('.search .field').forEach(el=>{const placeholder=el.textContent.trim();if(!placeholder.startsWith('搜索')&&!placeholder.startsWith('在本空间搜索'))return;const input=document.createElement('input');input.type='search';input.className='field';input.setAttribute('style',el.getAttribute('style')||'');input.placeholder=placeholder;input.setAttribute('aria-label',placeholder);input.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();search(input)}});el.replaceWith(input)});
function search(input){const query=(input?.value||'').trim();if(query)send('search',{query});else notice('可输入关键词，在18个页面方案中查找相关内容。')}
function action(text,el){
if(/^搜索$|^查询$/.test(text)){search(el.closest('.search')?.querySelector('input'));return}
if(text==='重置'){document.querySelectorAll('input[type=search]').forEach(x=>x.value='');notice('检索词已清空。');return}
if(/首页|返回门户/.test(text)){go('01-home');return}
if(/返回数据全景|前往完整平台|找数据/.test(text)){go('03-shulianbao');return}
if(/查看空间|访问空间/.test(text)){go('02b-space-detail');return}
if(/进入数据空间市场|进入完整目录|进入市场/.test(text)){go('07-interconnect');return}
if(/查看场景|查看全部场景/.test(text)){go(text.includes('全部')?'06-scenes':'06b-scene-detail');return}
if(/找应用|接应用/.test(text)){go('05-apps');return}
if(/发布需求/.test(text)){if(id==='04b-demands'){notice('发布需求为流程演示。正式发布前需要登录并填写需求信息。')}else go('04b-demands');return}
if(/接入空间|了解接入方式|连接器|接入方式/.test(text)&&!text.includes('获取')){go('08-connectors');return}
if(/教程|手册|录入指南|在线文档/.test(text)){go('10-tutorial');return}
if(/录入情况|运行大屏|空间大屏/.test(text)){go('12-dashboard');return}
if(/登录|注册|获取连接器|前往试用/.test(text)){if(id==='09-platform-login')notice('当前是登录页设计演示，不收集账号、密码或验证码。');else go('09-platform-login');return}
if(/查看产品详情|查看详情/.test(text)){if(id==='05-apps'){notice('应用详情需登录。此处展示入口设计，未连接实际应用后台。')}else go('03b-product-detail');return}
if(/^查看\s*→?$/.test(text)||(/所需数据|数据产品/.test(text)&&id==='06b-scene-detail')){go('03b-product-detail');return}
if(/返回列表/.test(text)){go('06-scenes');return}
if(/查看需求|我感兴趣/.test(text)){notice('需求详情与对接流程为演示方向，当前不会发出联系或申请。');return}
if(/敬请期待/.test(text)){notice('该版本目前为“敬请期待”，尚未开放获取。');return}
if(/咨询|申请|订购|保存|草稿|进度|意向|下载|复制/.test(text)){notice('“'+text.replace(/[→↗]/g,'').trim()+'”为流程演示，当前不会创建申请、提交信息或连接业务后台。');return}
if(el.classList.contains('pill')||el.closest('.tabs')||el.classList.contains('sideitem')){notice('当前展示“'+text+'”的交互位置。可使用左侧目录切换已完成的页面方案。');return}
notice();
}
document.querySelectorAll('.btn,.link,.pill,.tabs span,.pagination span,.sideitem,.more').forEach(el=>{if(el.dataset.demoAction||el.closest('.nav'))return;bind(el,()=>action(el.textContent.trim().replace(/[①②③④]/g,''),el))});
document.querySelectorAll('.g4>.card').forEach(el=>{if(id==='01-home')bind(el,()=>action(el.textContent,el))});
document.querySelectorAll('.login').forEach(el=>bind(el,()=>go('09-platform-login')));
document.querySelectorAll('.field:not(input)').forEach(el=>bind(el,()=>notice('这是字段与控件的设计示意，当前不收集填写内容。')));
document.querySelectorAll('form').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();notice()}));
})();
