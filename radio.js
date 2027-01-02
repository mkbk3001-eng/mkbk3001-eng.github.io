const $=id=>document.getElementById(id),root=document.documentElement,dialog=document.querySelector('dialog')
const posts=[
{cat:'项目实验',title:'两个标签页都点了「继续」，任务会跑两步吗？',pic:'desk.png',pos:'55% 50%',tags:['DeepScout','Python','回归测试'],summary:'12 月 28 日 · 给 DeepScout 做了一次重复提交测试。第二个标签页还停在旧进度，服务器该听谁的？',body:[
'假设你在电脑上开了两个标签页，里面是同一份调研计划。左边点了「继续」，采集完成了。切到右边，按钮还亮着。再点一下，会不会跳过你想亲自检查的那一步？',
'DeepScout 给每个保存点分配了一个版本号。两个页面打开时拿到的号码相同。左边完成采集后，服务器换了新号码，右边再拿旧号码来，就会收到一条错误消息。',
'这次我在测试里把同一个请求发了两遍。第二次被拒绝后，我又读了一遍数据库里的任务，确认版本号和下一步都停在第一次成功的位置。',
'还有一种情况更难判断。点完「继续」就断了网，你没收到回复，服务器却可能已经跑完了。重连时先查进度，看看结果，再决定要不要继续。'],link:['查看这次回归测试','https://github.com/mkbk3001-eng/DeepScout/commit/7196a2f']},
{cat:'建站手记',title:'把个人主页改成了一家电台',pic:'day.png',pos:'78% 40%',tags:['个人网站','设计'],summary:'从求职作品集到粒子实验室，再到这条可以切换昼夜的唱片街。',body:[
'最开始，主页上最醒目的几行字是工作年限、求职城市和技术栈。信息很全，但我发现，换掉名字它也可以是别人的主页。',
'第二版里，我把屏幕让给了一团可以用鼠标拨动的粒子。后来又想，能不能有个地方，既装得下那些小实验，也允许人进来随便逛逛？',
'于是有了 3001 号电台。白天是唱片街，切到夜晚，镜头就进了工作室。白天逛逛，晚上写点东西。两种壁纸都能在右下角切换。',
'顺便留一个暗号。找到站长头像，连续点三次。']},
{cat:'项目实验',title:'搜「在家工作」，为什么找到了报销单？',pic:'desk.png',pos:'50% 42%',tags:['MindBase','RAG','Python'],summary:'「工作」和「工作日」撞了个正着。一次小小的检索翻车，给 MindBase 加了第二条检索路径。',body:[
'我在模拟员工手册里写了三条规定，分别是试用期、差旅报销和远程办公。输入「在家工作」，关键词检索第一条给出的却是差旅报销。',
'原因藏在「15 个工作日」里。中文双字拆分让两边都有了「工作」，真正想找的「远程办公」反而没有直接命中。',
'后来我给问题加了同义词归一化，用本地 BGE 编码器和 sqlite-vec 查找语义相近的段落，再用 RRF 合并关键词和向量候选，最后加入余弦相似度和词覆盖率重排。',
'这一次，首条变成了远程办公规定。10 道开发题里，BM25 命中 7 道，混合模式命中 10 道。这些题参与过调参，保留它们是为了回归测试。要判断泛化能力，还得换一套独立问题。']},
{cat:'项目实验',title:'11 条论文记录，最后能用几条？',pic:'night.png',pos:'66% center',tags:['DeepScout','LangGraph','Agent'],summary:'一次真实的 Crossref 检索。从三个方向出发，给每条引用找一个能核对的出处。',body:[
'DeepScout 的第一次联网测试里，一个方向连接失败，另外两个方向拿到了 8 篇带摘要的论文。把失败当成没有论文，会让人误判这个方向的研究现状。',
'我给每个方向加了有限重试，把连接失败和空结果分开记录。再跑一轮，方法、评测和局限三个方向分别带回 4、3、4 条记录。',
'按 DOI 去重后还剩 10 条，其中 8 条有摘要。另两条仍留在来源列表，读者可以自行查阅，但写作阶段不会把题名当成证据。',
'这轮联网测试用本地规则整理材料。模型规划、审核和写作用模拟响应做了测试。引用编号通过检查，也还要回到原文核对结论。'],link:['前往 Crossref','https://www.crossref.org/']},
{cat:'技术笔记',title:'给知识库换一本真正的手册',pic:'cover.png',pos:'66% center',tags:['Python','asyncio','MindBase'],summary:'导入 Python 官方中文文档后，我挑了三个异步编程问题，看看它能不能找到原文。',body:[
'模拟手册很适合重现问题，但三段话很难代表技术文档。我从 Python 3.12 官方中文文档《协程与任务》里提取了 177 段正文，保留章节和 API 名称。',
'第一个问题是 asyncio.gather 的返回值按什么顺序排列。首条结果指向第 52 段，顺序跟传入的可等待对象一致。',
'第二个问题问 asyncio.wait_for 超时会怎样。第 92 段解释了任务取消和 TimeoutError。第三个问题问 asyncio.to_thread，第 113 段给出把阻塞操作移到另一个线程的例子。',
'这三个问题都有明确 API 名称，比较容易。下一轮更想试试把函数名拿掉，只描述现象。'],link:['查看 Python 官方文档','https://docs.python.org/zh-cn/3.12/library/asyncio-task.html']},
{cat:'建站手记',title:'给一团粒子留个秘密入口',pic:'desk.png',pos:'99% center',tags:['JavaScript','设计'],summary:'一个看起来像装饰的像素头像，背后藏着第四种粒子形态。',body:[
'数字实验室原本有三个按钮，分别对应纽结、行星和波场。它们实际上共用同一批粒子，只是每个点的目标坐标不同。',
'第四种形态藏在左上角。我用字符排出一张像素脸，让每个粒子随机落在一个亮起的格子里。点三下头像，粒子就会从纽结飞到新的位置。',
'现在这只小家伙也搬到了电台里。它藏在一台老式收音机的屏幕里，依然记得以前的暗号。']}
]
const cats=[...new Set(posts.map(p=>p.cat))],tags=[...new Set(posts.flatMap(p=>p.tags))]
const el=(tag,text,cls)=>{const e=document.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;return e}
const btn=(s,func,cls)=>{const b=el('button',s,cls);b.onclick=func;return b}
const box=$('inside'),list=$('posts')
let filter='全部',night=false,grid=false,custom=false,clicks=0,timer
function modal(title){box.replaceChildren();$('heading').textContent=title;if(!dialog.open)dialog.showModal();dialog.scrollTop=0}
function notice(text){const o=document.querySelector('output');o.textContent=text;o.hidden=false;clearTimeout(timer);timer=setTimeout(()=>o.hidden=true,2600)}
function choose(label){filter=label;dialog.close();render();$('feed').scrollIntoView()}
function chips(labels){const wrap=el('div','','chips');labels.forEach(l=>wrap.append(btn(l,()=>choose(l),l===filter?'on':'')));return wrap}
function external(label,url){const a=el('a',label+' ↗');a.href=url;a.target='_blank';a.rel='noopener';return a}
function read(i){
 const p=posts[i];modal('ARTICLE　/　0'+(i+1))
 box.append(el('span',p.cat,'label'),el('h2',p.title),chips(p.tags))
 p.body.forEach(t=>box.append(el('p',t)))
 if(p.link)box.append(external(...p.link))
 box.append(btn('下一篇　→　'+posts[(i+1)%posts.length].title,()=>read((i+1)%posts.length),'entry'))
}
function render(){
 $('chips').replaceChildren(...chips(['全部',...cats,...(tags.includes(filter)?[filter]:[])]).children)
 list.replaceChildren()
 posts.forEach((p,i)=>{
 if(filter!=='全部'&&p.cat!==filter&&!p.tags.includes(filter))return
 const a=el('article'),pic=el('div','','pic'),info=el('div','','info'),h=el('h3')
 pic.style.backgroundImage='url('+p.pic+')';pic.style.backgroundPosition=p.pos;pic.dataset.no='0'+(i+1)
 if(p.pic==='desk.png')pic.style.backgroundSize='auto 112%'
 h.append(btn(p.title,()=>read(i)))
 info.append(el('b',p.cat),h,el('p',p.summary),el('small',p.tags.map(t=>'#'+t).join('　')))
 a.append(pic,info);a.onclick=e=>{if(!e.target.closest('button'))read(i)};list.append(a)
 })
}
function pref(key,val){try{if(val===undefined)return localStorage.getItem('fm3001-'+key);localStorage.setItem('fm3001-'+key,val)}catch{}}
function style(){
 root.classList.toggle('night',night);list.classList.toggle('grid',grid)
 $('scene').textContent=night?'02　雨夜录音室':'01　唱片街'
 $('view').textContent=grid?'☰':'▦'
 pref('wall',night?'night':'day');pref('view',grid?'grid':'list')
}
function menu(type){
 if(type==='settings'){
 modal('外观设置')
 box.append(el('h2','壁纸与阅读'))
 box.append(btn('切换到'+(night?'白天 · 唱片街':'夜晚 · 雨夜录音室'),()=>{night=!night;style();menu(type)},'entry'),btn('切换为'+(grid?'列表':'网格')+'布局',()=>{grid=!grid;style();menu(type)},'entry'))
 box.append(el('p','主题色'))
 const row=el('div','','chips')
 ;[['酸橙','#d0ff19'],['橘汽水','#ff923f'],['薄荷','#43f8c1']].forEach(([n,c])=>row.append(btn(n,()=>{root.style.setProperty('--acid',c);pref('color',c);menu(type)},getComputedStyle(root).getPropertyValue('--acid').trim()===c?'on':'')))
 box.append(row);return
 }
 if(type==='about'){
 modal('关于本站');box.append(el('h2','你好，我是 mkbk3001。'),el('p','写 Python，做 AI 应用。这间电台用来放项目笔记、奇怪的测试结果，还有一些只为了好玩才做的东西。'),el('p','唱片街和雨夜录音室是为本站生成的原创插画。想换个氛围，可以在右上角调整主题色和文章布局。'),external('GitHub · mkbk3001-eng','https://github.com/mkbk3001-eng'));return
 }
 if(type==='categories'||type==='tags'){modal(type==='categories'?'文章分类':'全部标签');box.append(chips(type==='categories'?cats:tags));return}
 modal(type==='find'?'站内搜索':'文章归档')
 const results=el('div')
 function find(q){results.replaceChildren();posts.forEach((p,i)=>{
 if(![p.title,p.summary,p.cat,...p.body,...p.tags].join(' ').toLowerCase().includes(q.trim().toLowerCase()))return
 const b=btn(p.title,()=>read(i),'entry');b.prepend(el('small','0'+(i+1)+'　/　'+p.cat));results.append(b)
 });if(!results.children.length)results.append(el('p','没搜到，换个关键词试试。'))}
 if(type==='find'){const input=el('input');input.type='search';input.placeholder='搜文章、标签或正文';input.oninput=()=>find(input.value);box.append(input);input.focus()}
 else box.append(el('h2','全部文章 · '+posts.length),chips(cats))
 box.append(results);find('')
}
$('total').textContent=posts.length;$('numCats').textContent=cats.length;$('numTags').textContent=tags.length
document.querySelectorAll('[data-panel]').forEach(b=>b.onclick=()=>menu(b.dataset.panel))
$('wall').onclick=()=>{night=!night;style()}
$('view').onclick=()=>{grid=!grid;style()}
$('close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}}
document.onkeydown=e=>{if(!dialog.open&&e.key==='/'){e.preventDefault();menu('find')}}
$('face').onclick=()=>{if(++clicks%3){notice('收到信号　'+clicks%3+' / 3');return}document.querySelector('output').hidden=true;modal('隐藏频道　/　FM 03');box.append(el('h2','抓到你了！'),el('p','上个实验室的访客，原来躲进了老屏幕。'));const d=el('div');d.style.cssText='background:url(desk.png) right center/300% 100%;aspect-ratio:1;max-width:320px;margin:auto;border-radius:14px';box.append(d,el('p','喵。今天的程序是我写的，报错是人类写的。'))}
const lines=['留一盏灯，给还没写完的点子。','程序跑通了。先别动它。','今天也给好奇心留个座位。','有些按钮，得按第三下才有用。']
let n=Math.floor(Date.now()/86400000)%lines.length
$('line').textContent=lines[n];$('refresh').onclick=()=>$('line').textContent=lines[++n%lines.length]
$('memo').onclick=()=>{modal('频道便签');box.append(el('h2','寻猫启事'),el('p','有一位不速之客，躲进了站长头像的屏幕里。听说敲三下，它就会出来。'),btn('去找它 →',()=>{dialog.close();$('face').scrollIntoView({block:'center'});$('face').focus()},'entry'))}
night=pref('wall')==='night';grid=pref('view')==='grid'
if(pref('color'))root.style.setProperty('--acid',pref('color'))
render();style()

