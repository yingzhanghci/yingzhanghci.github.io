"use strict";
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const email='yingzhang7@zju.edu.cn';
const emails=[email,'ying.zhang@psy.ox.ac.uk'];
const scholarURL='https://scholar.google.com/citations?user=bjB30jkAAAAJ&hl=en';
let en=document.documentElement.lang==='en', filter='all', expand=false, currentExp=Math.max(0,['#experience','#research-experience','#grants','#teaching'].indexOf(location.hash)), noticeTimer;
const t=(zh,eng)=>en?eng:zh, tr=pair=>pair[+en];
const shape={
  lang:'<circle cx="12" cy="12" r="9.3"/><ellipse cx="12" cy="12" rx="4" ry="9.3"/><path d="M3 12h18"/>',
  mail:'<rect x="2.5" y="4.5" width="19" height="15" rx="2.5"/><path d="m3 6 9 7 9-7"/>',
  cap:'<path d="M1.5 9 12 4l10.5 5L12 14 1.5 9Z M6 11.3v5.5q6 4 12 0v-5.5M22 9v7"/>',
  uni:'<path d="M2.5 9 12 3l9.5 6H2.5ZM5 12v6m4.7-6v6m4.7-6v6m4.6-6v6M2 21h20"/>',
  file:'<path d="M14 2.5H6a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9l-6-6.5ZM14 3v6h5.5M8 13h8m-8 4h5"/>',
  plus:'<circle cx="12" cy="12" r="9.4"/><path d="M12 7.6v8.8M7.6 12h8.8"/>',
  minus:'<circle cx="12" cy="12" r="9.4"/><path d="M7.6 12h8.8"/>',
  copy:'<rect x="8" y="8" width="12.5" height="13" rx="2"/><path d="M15 5V4a1 1 0 0 0-1-1H5a2 2 0 0 0-2 2v9a1 1 0 0 0 1 1h1"/>',
  book:'<path d="M12 6Q8 3 2 4.5v14Q7 17 12 20q5-3 10-1.5v-14Q16 3 12 6v14Z"/>',
  close:'<path d="M5 5l14 14M5 19 19 5"/>',menu:'<path d="M3 6h18M3 12h18M3 18h18"/>'
};
const icon=k=>`<svg width="20" height="20" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${shape[k]}</svg>`;
function ext(url,label,cls='link'){return `<a href="${url}" target="_blank" rel="noopener noreferrer" class="${cls}">${label}</a>`}
const cv=(eng=en,cls="btn primary",label=t("下载简历","Download CV"))=>`<a class="${cls}" href="/assets/Ying-Zhang-CV-${eng?'EN':'ZH'}.pdf" download>${icon("file")}${label}</a>`;
const authors=p=>p.by.replace("Ying Zhang","<strong>Ying Zhang</strong>");
const scholarLink=()=>ext(scholarURL,icon('cap')+'Google Scholar','btn scholar');
const heading=(zh,eng)=>`<div class="title"><h2>${t(zh,eng)}</h2>${en?'':`<span lang="en">${eng}</span>`}</div>`;
const tabs=(key,items,selected)=>`<div class="tabs ${key}">${items.map(([v,name])=>`<button type="button" data-${key}="${v}" aria-pressed="${v==selected}">${name}</button>`).join('')}</div>`;
const menu=[
 ['home','首页','Home'],['research','研究','Research'],['publications','论文','Publications'],['experience','经历','Experience'],['honors','荣誉与展览','Honors'],['contact','联系','Contact']
];
function nav(){
 $('#topbar').innerHTML=`<div class="wrap bar">
 <a class="brand" href="#home"><img src="/assets/mark.svg" alt="Ying Zhang" width="40" height="24"></a>
 <nav id="nav" aria-label="${t('站内导航','Main navigation')}">${menu.map(([id,zh,eng])=>`<a href="#${id}">${t(zh,eng)}</a>`).join('')}</nav>
 <a id="lang" href="${en?'/':'/en/'}" hreflang="${en?'zh-CN':'en'}" lang="${t("en","zh-CN")}" aria-label="${t("Switch to English","切换至中文")}"><span lang="zh-CN" class="zh">中</span><span class="slash">/</span><span lang="en" class="en">EN</span></a>
 <button id="menu" aria-controls="nav" aria-label="${t("导航菜单","Menu")}" aria-expanded="false">${icon("menu")}</button></div>`;
}
function toggleMenu(open){
 $('#nav').classList.toggle('open',open);
 $('#menu').setAttribute('aria-expanded',String(open));
 $('#menu').innerHTML=icon(open?'close':'menu');
}
function activeSection(){
 if(innerHeight+scrollY>=document.documentElement.scrollHeight-3)return 'contact';
 return menu.map(([id])=>id).filter(id=>$('#'+id).getBoundingClientRect().top<=134).pop()||'home';
}
function updateActive(){
 const hash='#'+activeSection();
 $$('#nav a').forEach(a=>{if(a.hash===hash){a.setAttribute("aria-current","location")}else{a.removeAttribute('aria-current')}});
}

function home(){
 $('.intro-text').innerHTML=`
 <h1>${t('张颖 <span lang="en">Ying Zhang</span>','Ying Zhang <span lang="zh-CN">张颖</span>')}</h1>
 <div class="intro-copy"><p>${t('我在<a href="#experience" data-edu>浙江大学</a>攻读人工智能博士学位，目前在<a href="#experience" data-edu>牛津大学</a><span class="unit">实验心理学系</span>访学，合作导师是 Charles&nbsp;Spence 教授。','I’m a PhD student in Artificial Intelligence at <a href="#experience" data-edu>Zhejiang University</a>. I’m currently visiting the Department of Experimental Psychology at the <a href="#experience" data-edu>University of Oxford</a>, where I work with Professor Charles&nbsp;Spence.')}</p>
 <p>${t('我的研究聚焦<strong>人机交互（HCI）</strong>与<strong>人智协同创作</strong>。我关注人们如何在使用 AI 时保留自己的判断。为此，我设计了让人们比较画作解读、为诗句构图和体验古画修复的交互工具。','I study <strong>human–computer interaction (HCI)</strong> and <strong>human–AI creativity</strong>. I design tools that let people question AI interpretations of art, compose images from poetry and practice restoring paintings while making their own creative decisions.')}</p></div>
 <div class="actions">
 <div class="mail-links">${emails.map(address=>`<a class="btn" href="mailto:${address}">${icon('mail')}${address}</a>`).join('')}</div>
 ${scholarLink()}
 ${cv(en,'btn',t('下载简历','Download CV'))}
 </div>`;
}
function projects(){
 $('#research').innerHTML=`<div class="section-head">${heading('代表性研究','Selected Research')}
 <a class="more-link" href="#publications">${t('全部论文','All publications')}</a></div>
 <div class="works">${research.map((p,i)=>`<button class="work" data-project="${p.id}" aria-haspopup="dialog">
 <span class="art"><img src="/assets/${i===1?'egrets':p.image}.jpg" alt="${i===1?t('一行白鹭上青天','Egrets in flight against the blue sky'):tr(p.alt)}"></span>
 <span class="work-title"><span>${p.name}</span><span class="venue">${p.venue}</span></span>
 <span class="topic">${tr(p.topic)}</span></button>`).join('')}</div>`;
}


function papers(){
 $('#publications').innerHTML=`<div class="section-head">${heading("论文与作品","Publications")}${tabs('filter',[['all',t('全部','All')],['first',t('第一作者','First author')],['co',t('合作成果','Co-authored')]],filter)}</div><p id="author-counts" role="status" hidden></p><div id="paper-list"></div><div id="more"></div>`;
 listPapers();
}
function venue(p){
 return p.publication||({chi:'ACM Conference on Human Factors in Computing Systems',ea:'CHI Extended Abstracts',art:'ACM Multimedia · Interactive Art Track'})[p.type];
}
function listPapers(){
 const all=publications.filter(p=>filter==='all'||(filter==='first')===Boolean(p.first||p.student));
 const counts=$('#author-counts');
 counts.hidden=filter!=='first';
 if(!counts.hidden){
  const first=all.filter(p=>p.first).length;
  const student=all.filter(p=>p.student).length;
  counts.textContent=t(`第一作者 ${first} 篇 · 第一学生作者 ${student} 篇`,`${first} as first author · ${student} as first student author`);
 }
 const visible=expand||filter!=='all'?all:all.slice(0,5);
 $('#paper-list').innerHTML=visible.map(p=>{
  const url=p.doi?'https://doi.org/'+p.doi:p.url;
  const label=t('复制引文','Copy citation');
  return `<article class="paper">
   <div class="pub-kind">${p.venue}${p.type==='journal'?' '+p.year:''}<small>${p.accepted?t("已录用","Accepted"):p.type==='journal'?t("期刊论文","Journal article"):p.type==='ea'?t("扩展摘要","Extended abstract"):t('会议论文','Conference paper')}</small></div>
   <div class="pub-main"><h3 lang="en">${url?ext(url,p.title,'paper-link'):`<button data-project="${p.id}" aria-haspopup="dialog">${p.title}</button>`}</h3>
   <p class="authors">${authors(p)}${p.student?` <span class="student">${t('第一学生作者（署名第二）','First student author (listed second)')}</span>`:''}</p>
   <p class="source">${venue(p)}</p></div>
   <div class="pub-tools">${url?ext(url,p.doi?'DOI':t('预印本','Preprint'),'pill'):`<button class="pill" data-project="${p.id}">${t('详情','Details')}</button>`}
   <button class="copy" data-index="${publications.indexOf(p)}" title="${label}" aria-label="${label} · ${p.title}">${icon("copy")}</button></div></article>`
 }).join('');
 $('#more').innerHTML=filter!=='all'||all.length<=5?'':`<button id="expand" aria-expanded="${expand}" aria-controls="paper-list">${icon(expand?'minus':'plus')}${expand?t('收起','Show fewer'):t(`查看全部 ${all.length} 项成果`,`Show all ${all.length} works`)}</button>`;
}

function rows(data){
 return `<div class="rows">${data.map(([date,subject,info])=>`<article class="row"><div class="date">${date}</div><div><h3>${subject}</h3><p>${info}</p></div></article>`).join('')}</div>`;
}
function experience(){
 $('#experience').innerHTML=`<div class="section-head">${heading("学术经历","Experience")}${tabs('exp',[[0,t('教育与访学','Education')],[1,t('科研经历','Research')],[2,t('基金项目','Grants')],[3,t('教学与著作','Teaching & books')]],currentExp)}</div><div id="history"></div>`;
 listExperience();
}
function listExperience(){
 const data=[
 [
 ['2026.10 – 2027.10',t('牛津大学 · 实验心理学系','University of Oxford · Department of Experimental Psychology'),
  t('访问博士生，与 Charles Spence 教授合作开展食品相关研究。预计于 2027 年 10 月 5 日结束访学。','Visiting PhD student collaborating with Professor Charles Spence on food research. The visit runs from 5 October 2026 to 5 October 2027 (expected).')],
 ['2024.09 – 2028.03',t('浙江大学 · 人工智能','Zhejiang University · Artificial Intelligence'),t('博士研究生，专业排名 1/22，预计于 2028 年 3 月毕业。','PhD student, ranked 1st out of 22 in the program. Expected graduation in March 2028.')],
 ['2023.09 – 2024.09',t('浙江大学 · 工业工程','Zhejiang University · Industrial Engineering'),t('硕士阶段专业排名 1/40，2024 年 9 月转入博士阶段。','Ranked 1st out of 40 in the master’s program before transferring to the PhD program in September 2024.')],
 ['2019.09 – 2023.06',t('东华大学 · 艺术与科技','Donghua University · Art and Technology'),t('本科，专业排名 1/31。','Undergraduate degree, ranked 1st out of 31 in the program.')]
 ],[
 [t('项目负责人','Project lead'),t('从看画到读诗 · PrismART 与 PoemPalette','Interpreting paintings and poems · PrismART and PoemPalette'),
  t('同一幅画可以有几种解读？同一句诗又能画成什么样？我设计了两种交互方式，让观者通过对话比较不同观点，让读者通过调整构图表达自己的理解。','I designed two ways for people to explore interpretations. Viewers can question AI agents who disagree about a painting. Readers can change the composition of an illustration to express their reading of a poem.')],
 [t('项目负责人','Project lead'),t('古画虚拟修复 · Ink Restorer 与 InkRenew','Virtual painting conservation · Ink Restorer and InkRenew'),
  t('我先把传统修复工序做成初学者能亲手操作的工具，随后研究如何在补绘时保留原作的笔墨风格。InkRenew 利用 10 位画家的 273 幅作品训练风格模型。34 人对照实验中，AI 辅助组对工具效率的评分更高。','I first translated traditional conservation techniques into interactive steps. I then studied how to retain a painter’s brushwork when filling gaps. InkRenew uses style models trained on 273 works by ten painters. In a study of 34 beginners, the AI group gave higher efficiency ratings.')],
 [t('第一学生作者','First student author'),t('在生成过程中修改图像 · RealtimeGen','Editing images as they emerge · RealtimeGen'),
  t('商业美术师可以在图像生成途中用 Photoshop 修改中间结果，再让模型沿着修改后的画面继续生成。在 20 人对照研究中，创作者对 RealtimeGen 的易用性评分高于 Stable Diffusion。','Commercial artists can edit an intermediate image in Photoshop, then resume generation from their edits. In a study with 20 creators, RealtimeGen earned higher usability ratings than Stable Diffusion.')],
 [t('第一作者 · 准备投稿','First author · In preparation'),'ModelPainter: Specifying and Reviewing Changes to AI-Generated 3D Objects in Virtual Reality',
  t('用户想给玩具熊加上翅膀，画面里的花却也移动了。我研究创作者如何在虚拟现实中标记要改动的部位，并从不同视角检查模型是否改变了其他细节。','When one creator added wings to a bear, a flower moved too. I study how creators mark the part of a 3D object they want to revise and use different viewpoints to check what else changed.') + ' <span lang="en" class="prep-authors">Ying Zhang, Jiesi Zhang, Zejian Li, et al.</span>'],
 [t('合作研究','Collaborations'),t('借助图像讲故事 · NarrAid 与 COSMIC 1001','Telling stories through images · NarrAid and COSMIC 1001'),
  t('NarrAid 把零散词语变成情境图，帮助失语症人士和照护者一起确认故事细节。在 COSMIC 1001 互动装置中，观众可以从航天史料出发，创作一则来自未来的新闻。','NarrAid turns fragments of speech into scenes so people with aphasia and their caregivers can check story details together. In the COSMIC 1001 installation, visitors draw on spaceflight archives to create news stories from an imagined future.')]
 ],[
 ['2026.01 – 2029.12',t('融入多源领域知识的古画虚拟修复关键技术','Integrating domain knowledge from multiple sources into virtual restoration of ancient paintings'),t('国家自然科学基金面上项目 · 62576306 · 项目参与人','NSFC General Program · 62576306 · Project member')],
 ['2024 – 2026',t('基于混合孪生的智能驾驶动态功能与性能虚拟验证工具链开发','Hybrid twins for virtual validation of intelligent driving functions and performance'),t('浙江省“尖兵”“领雁”研发攻关计划 · 2024C01250 (SD2) · 项目参与人','Zhejiang Provincial R&D Program · 2024C01250 (SD2) · Project member')],
 ['2022 – 2025',t('基于人机联合认知的智能化产品概念创新设计理论与方法','Human–machine cognition for innovative product concept design'),t('国家重点研发计划 · 2022YFB3303300 · 项目参与人','National Key R&D Program of China · 2022YFB3303300 · Project member')]
 ],[
 ['2024.09 – 2025.01',t('教学助理','Teaching assistant'),t('浙江大学','Zhejiang University')],
 ['2023.09',t('《人机混合增强人工智能》','Human–Machine Hybrid Augmented Intelligence'),t('参与编写人机协同创意设计与创意平台相关章节。西安电子科技大学出版社。','Contributed sections on human–AI creative design and creative platforms. Xidian University Press.')],
 ['2023.08',t('《博弈论：亚运竞技主题数字艺术展》','Game Theory — A Digital Art Exhibition on the Asian Games'),t('参与撰写“人工智能简史”部分。浙江大学出版社。','Contributed to “A Brief History of Artificial Intelligence.” Zhejiang University Press.')],
 ['2020.09 – 2022.12',t('基础课程助教','Teaching assistant in design foundations'),t('东华大学，《材料与工艺》《色彩设计》等课程。','Donghua University. Courses included Materials and Processes and Color Design.')]
 ]];
 $('#history').innerHTML=rows(data[currentExp]);
}
function honors(){
 $('#honors').innerHTML=`<div class="section-head">${heading('荣誉与展览','Honors & Exhibitions')}</div>`+rows([
  ['2026.12 – 2027.02',ext(t('https://www.mct.gov.cn/whzx/whyw/202612/t20261218_967976.htm','https://en.caa.edu.cn/info/6651/16189.htm'),t('第五届中国设计大展及公共艺术专题展','The 5th China Design Exhibition and Public Art Thematic Exhibition')),t('参展作品《墨境新生》 · 文化和旅游部主办 · 杭州','Exhibited work, <em>Mo Jing Xin Sheng</em> (墨境新生). Organized by the Ministry of Culture and Tourism in Hangzhou.')],
  ['2026.09',ext('https://www.asia-design-week.com/avada.html',t('亚洲设计周 · 亚洲新锐艺术与设计大奖（AVADA）','Asia Design Week · Asian Vanguard Art & Design Award (AVADA)')),t('学生组优秀奖','Excellence Award, Student Category')+' · <em>COSMIC 1001: Receiving Future News of Space Exploration</em><br>Lingyu Peng, Yu Liang, Chang Ge, <strong>Ying Zhang</strong>, Yutong Chen'],
  ['2019 – 2025',ext('https://www.di-award.org/zh/about.html',t('中国设计智造大奖（DIA）','Design Intelligence Award (DIA)'))+t('、上海市优秀青年设计师',' · Outstanding Young Designer of Shanghai'),t('国家奖学金、上海市优秀毕业生、优秀学业奖学金（专业前 1%）','National Scholarship, Outstanding Graduate of Shanghai and Academic Excellence Scholarship (top 1%).')]
 ]);
}
function contact(){
 $('#contact').innerHTML=`<div class="wrap">
 <div class="end-main"><div>${heading('联系我','Contact')}<p>${t("欢迎交流人机交互、艺术与智能设计领域的研究和教学合作。","I welcome conversations about research and teaching in HCI, art and AI-assisted design.")}</p>
 ${emails.map(address=>`<div class="email"><a href="mailto:${address}">${address}</a><button class="copy" data-email="${address}" aria-label="${t('复制邮箱','Copy email')} ${address}" title="${t('复制邮箱','Copy email')}">${icon('copy')}</button></div>`).join('')}</div>
 <div class="filelinks">${scholarLink()}${cv(false,"btn","中文简历 · PDF")}${cv(true,"btn","English CV · PDF")}</div></div>
 <div class="fine"><span>© 2026 Ying Zhang</span><a href="#home">${t('回到顶部','Back to top')}</a></div>
 </div>`;
}
function visual(p){
 if(p.id==='inkrestorer')return `<div class="compare" style="--x:50%">
 <img src="/assets/lotus-after.jpg" alt="${tr(p.alt)}">
 <img src="/assets/lotus-before.jpg" class="before" alt="${t('两处破损的荷花古画','Lotus with two damaged regions')}">
 <div class="divider"><i></i></div>
 <span class="cap">${t("修复前","Before")}</span><span class="cap right">${t("修复后","After")}</span>
 <input id="slider" type="range" value="50" min="0" max="100" aria-label="${t("调整修复前的显示比例","Amount of original visible")}"></div>
 <p class="hint">${t('拖动分隔线，对比修复前后的荷花。','Drag the divider to compare the two paintings.')}</p>
 <small>${t('图片出自 Ink Restorer 论文图 6。','Images from Ink Restorer, Fig. 6.')}</small>`;
 if(p.id==='poempalette')return `<img id="poem" class="visual" src="/assets/orioles.jpg" alt="${tr(p.alt)}">
 ${tabs("verse",lines.map((line,i)=>[i,line[0]]),0)}
 <p class="hint" id="verse-translation" aria-live="polite">${en?lines[0][1]:"杜甫《绝句》"}</p><small>${t("图像出自 PoemPalette 论文图 5。","Du Fu, A Quatrain · Images from PoemPalette, Fig. 5.")}</small>`;
 return `<img class="visual" src="/assets/monet.jpg" alt="${tr(p.alt)}">
 ${tabs('role',roles.map((r,i)=>[i,r[+en]]),0)}
 <p id="prompt" aria-live="polite">${roles[0][2+Number(en)]}</p>
 <small>${t('以上为鉴赏示例，并非原实验材料。','Illustrative prompts for this page, separate from the study materials.')}<br>${ext("https://commons.wikimedia.org/wiki/File:Claude_Monet,_The_Japanese_Footbridge,_1899,_NGA_74796.jpg",t("莫奈《日本桥》，1899 年，华盛顿国家美术馆。","Claude Monet, The Japanese Footbridge, 1899. National Gallery of Art, Washington."))}</small>`;
}
function project(id){
 const p=research.find(it=>it.id===id);
 if(!p)return;
 const d=$('#details');
 d.innerHTML=`<div class="sheet"><div class="detail-head"><button id="close" aria-label="${t("关闭","Close")}" autofocus>${icon('close')}</button>
 <div class="kicker">${p.venue} · ${t("第一作者 · 项目负责人","First author · Project lead")}${p.accepted?t(" · 已录用"," · Accepted"):''}</div><h2 id="detail-title">${p.name}</h2></div>
 <div class="detail-grid"><figure>${visual(p)}</figure>
 <div class="text"><h3>${tr(p.question)}</h3><p>${tr(p.study)}</p><p>${tr(p.result)}</p>
 <div class="citation"><strong>${p.title}</strong><p>${authors(p)}</p></div>
 <div class="resource">${p.doi?ext('https://doi.org/'+p.doi,icon("book")+t('查看论文','Read paper'),'btn primary'):''}${p.school?ext(p.school,t('浙大报道','ZJU news'),'btn'):''}${p.id==='prismart'?`<a class="btn" href="mailto:${email}?subject=PrismART">${icon('mail')}${t('邮件交流','Discuss PrismART')}</a>`:''}</div>
 ${p.doi?`<details><summary>${t("查看系统界面","View system interface")}</summary><a href="/assets/${p.id==='poempalette'?'poem':'ink'}-interface.jpg" target="_blank" rel="noopener"><img alt="${p.name} ${t('系统界面','interface')}" src="/assets/${p.id==='poempalette'?'poem':'ink'}-interface.jpg"></a></details>`:''}
 </div></div></div>`;
 d.showModal(); d.scrollTop=0;
 document.body.classList.add('locked');
}


function notifyText(msg){
 const el=$('.notice');el.textContent=msg;el.classList.add('shown');
 clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>el.classList.remove("shown"),2300);
}
async function copy(value,msg){
 try{
  await navigator.clipboard.writeText(value);
 }catch{
  const area=document.createElement("textarea");
  area.value=value; area.style='position:fixed;left:-9999px;top:0';
  const previous=document.activeElement;
  document.body.append(area);area.select();
  let ok=false;
  try{ok=document.execCommand('copy')}catch{}
  area.remove();previous?.focus({preventScroll:true});
  if(!ok){window.prompt(t("请复制下列内容","Copy this text"),value);return}
 }
 notifyText(msg);
}
function render(){
 document.documentElement.lang=t("zh-CN","en");
 
 $("#skip").textContent=t("跳至研究内容","Skip to research");

 nav();home();projects();papers();experience();honors();contact();updateActive();
}
function markTab(btn){
 for(const b of btn.parentElement.children)b.setAttribute("aria-pressed",String(b===btn));
}
document.addEventListener("click",e=>{
 const a=e.target.closest("button,a");
 if($('#nav').classList.contains('open')&&a?.id!=='menu')toggleMenu(false);
 if(!a){if(e.target===$('#details'))$('#details').close();return}
 const data=a.dataset;
 if(a.id==='menu')toggleMenu(a.getAttribute("aria-expanded")!=='true');
 if(a.id==='lang'){
  if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  e.preventDefault();
  const active=activeSection();
  const anchor=['research-experience','grants','teaching'].indexOf(location.hash.slice(1))>=0;
  const section=(anchor&&active==='publications'||active==='experience')?
   ['experience','research-experience','grants','teaching'][currentExp]:active;
  location.assign((en?'/':'/en/')+(section==='home'?'':'#'+section));
  return;
 }
 if(a.classList.contains('more-link')){filter='all';expand=true;papers()}
 if(a.hasAttribute("data-edu")){currentExp=0;experience()}
 if(data.project)project(data.project);
 if(a.id==='close')$('#details').close();
 if(data.role){markTab(a);$('#prompt').textContent=roles[+data.role][2+Number(en)]}
 if(data.verse){
  markTab(a);const line=lines[+data.verse];
  $('#poem').src='/assets/'+line[2]+'.jpg';$('#poem').alt=line[+en];
  $('#verse-translation').textContent=en?line[1]:'杜甫《绝句》';
 }
 if(data.filter){filter=data.filter;expand=false;markTab(a);listPapers()}
 if(data.exp){
  currentExp=+data.exp;markTab(a);listExperience();
  history.replaceState(null,'',['#experience','#research-experience','#grants','#teaching'][currentExp]);
 }
 if(a.id==='expand'){
  expand=!expand;listPapers();
  if(!expand)$('#publications').scrollIntoView();
  (expand?$('.paper:nth-child(6) .paper-link'):$('#expand'))?.focus({preventScroll:true});
 }
 if(a.dataset.email)copy(a.dataset.email,t('邮箱地址已复制','Email address copied'));
 if(data.index){
  const p=publications[+data.index];
  copy(`${p.by} (${p.year}). ${p.title}. ${venue(p)}${p.type==='journal'?'':` (${p.venue})`}.${p.accepted?' Accepted.':''}${p.doi?' https://doi.org/'+p.doi:p.url?' '+p.url:''}`,t("引文已复制","Citation copied"));
 }
});
document.addEventListener('input',e=>{
 if(e.target.id==='slider')e.target.parentElement.style.setProperty('--x',e.target.value+'%');
});
$('#details').addEventListener('close',()=>document.body.classList.remove('locked'));
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&$('#nav').classList.contains('open')){toggleMenu(false);$('#menu').focus()}
});
let frame=false;
function onScroll(){
 if(!frame){frame=true;requestAnimationFrame(()=>{updateActive();frame=false})}
}
window.addEventListener('scroll',onScroll,{passive:true});
window.addEventListener('resize',()=>{if(innerWidth>890&&$('#nav').classList.contains('open'))toggleMenu(false);onScroll()});
render();
if(currentExp>0)requestAnimationFrame(()=>$('#experience').scrollIntoView({behavior:'instant'}));
else if(menu.some(([id])=>location.hash==='#'+id))requestAnimationFrame(()=>$(location.hash).scrollIntoView({behavior:'instant'}));

