const root=document.documentElement,modal=document.querySelector('dialog'),box=document.querySelector('#inside')
try{if(localStorage.getItem('fm3001-wall')==='night')root.classList.add('night')
const color=localStorage.getItem('fm3001-color');if(color)root.style.setProperty('--acid',color)}catch{}
const records=[
 ['MindBase · 检索回放','输入「在家工作」，看两种检索方式各自把哪一段排在首位。',['BM25','模拟员工手册 · 第 2 段\n差旅报销规定里的“15 个工作日”匹配了“工作”，结果偏离了问题。'],['混合检索','模拟员工手册 · 第 3 段\n“远程办公每周最多两天，需提前一天在系统申请。”\n\n同义词归一化后，余弦相似度 0.689，重排得分 0.6625。'],['换份文档','Python 3.12 中文文档摘录 · 第 92 段\n查询 asyncio.wait_for 超时后是否取消任务，首条结果说明了任务取消和 TimeoutError。\n\n本次模型重排返回第 92、93、105 段。'],['评测结果','在 16 道 Python 官方文档题上，BM25 与混合规则首条各命中 12 道，混合加模型命中 15 道。跨线程问题的目标段 116 未进入前三。']],
 ['DeepScout · 调研回放','早期 RAG 论文检索与新版网页检索的两次实测。',['01 规划','将 RAG 主题拆成方法、评测与局限三个方向。'],['02 检索','Crossref 分别返回 4、3、4 条记录，合计 11 条。'],['03 审核','DOI 去重后剩 10 条。仅 8 条含摘要，另外 2 条只有标题，留作查阅。'],['04 导出','可导出检索方向、摘要摘录、资料局限和原文链接。该次运行没有使用模型，也未验证全文。'],['V3 网页','通过 MCP 搜索 Python asyncio documentation，返回 5 条网页记录，包含官方文档与教程。使用的是检索摘要，不等同于阅读全文。'],['V3 恢复','离线演示在检索阶段结束后暂停。刷新页面，选择同一任务，从审核阶段继续，再导出 Markdown。']]]
function show(title,wide=false){
 document.querySelector('#heading').textContent=title;modal.classList.toggle('wide',wide);box.replaceChildren();modal.showModal()
}
for(const b of document.querySelectorAll('.shot'))b.onclick=()=>{
 show(b.firstElementChild.alt,true);box.append(b.firstElementChild.cloneNode())
}
for(const b of document.querySelectorAll('.demo'))b.onclick=()=>{
 const [title,q,...steps]=records[b.dataset.id];show(title)
 const p=document.createElement('p'),nav=document.createElement('div'),answer=document.createElement('div')
 p.textContent=q;nav.className='chips';answer.className='record';answer.setAttribute('aria-live','polite');box.append(p,nav,answer)
 for(const [label,text] of steps){
 const t=document.createElement('button');t.textContent=label;t.onclick=()=>{for(const item of nav.children)item.classList.toggle('on',item===t);answer.textContent=text};nav.append(t)
 }
 nav.firstChild.click()
}
document.querySelector('#close').onclick=()=>modal.close()

