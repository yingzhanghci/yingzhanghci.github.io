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
 ['home','首页','Home'],['research','研究','Research'],['publications','论文','Publications'],['experience','学术经历','Experience'],['honors','荣誉与展览','Honors'],['contact','联系','Contact']
];
function nav(){
 $('#topbar').innerHTML=`<div class="wrap bar">
 <a class="brand" href="#home"><img src="/assets/mark.svg" alt="Ying Zhang" width="40" height="24"><span>Ying Zhang</span></a>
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
 const chapter=chapters.map(c=>c[0]).filter(k=>$('#'+k)?.getBoundingClientRect().top<=154).pop()||'education';
 $$('.contents a').forEach(a=>a.hash==='#'+chapter?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));
 $$('#nav a').forEach(a=>{if(a.hash===hash){a.setAttribute("aria-current","location")}else{a.removeAttribute('aria-current')}});
}

function home(){
 $('.intro-text').innerHTML=`
 <div class="eyebrow">Human–Computer Interaction</div><h1>${t('张颖 <span lang="en">Ying Zhang</span>','Ying Zhang <span lang="zh-CN">张颖</span>')}</h1>
 <div class="intro-copy"><p>${t('我在<a href="#experience" data-edu>浙江大学</a>攻读人工智能博士学位，目前在<a href="#experience" data-edu>牛津大学</a><span class="unit">实验心理学系</span>访学，合作导师是 Charles&nbsp;Spence 教授。','I’m a PhD student in Artificial Intelligence at <a href="#experience" data-edu>Zhejiang University</a>. I’m currently visiting the Department of Experimental Psychology at the <a href="#experience" data-edu>University of Oxford</a>, where I work with Professor Charles&nbsp;Spence.')}</p>
 <p>${t('我的研究聚焦<strong>人机交互（HCI）</strong>与<strong>人智协同创作</strong>。我关注人们如何在使用 AI 时保留自己的判断。为此，我设计了让人们比较画作解读、为诗句构图和体验古画修复的交互工具。','I study <strong>human–computer interaction (HCI)</strong> and <strong>human–AI creativity</strong>. I design tools that let people question AI interpretations of art, compose images from poetry and practice restoring paintings while making their own creative decisions.')}</p></div>
 <div class="actions">
 <div class="mail-links">${emails.map(address=>`<a class="btn" href="mailto:${address}">${icon('mail')}${address}</a>`).join('')}</div>
 ${scholarLink()}
 ${cv(en,'btn',t('下载简历','Download CV'))}<a class="action-detail" href="#experience">${t('学术经历','Experience')} ↓</a>
 </div>`;
}
function projects(){
 $('#research').innerHTML=`<div class="section-head">${heading('代表性研究','Selected Research')}
 <a class="more-link" href="#publications">${t('全部论文','All publications')}</a></div>
 <div class="works">${research.map((p,i)=>`<button class="work" data-project="${p.id}" aria-haspopup="dialog">
 <span class="art"><img src="/assets/${i===1?'egrets':p.image}.jpg" alt="${i===1?t('一行白鹭上青天','Egrets in flight against the blue sky'):tr(p.alt)}"></span>
 <span class="work-title"><span>${p.name}</span><span class="venue">${p.venue}</span></span>
 <span class="topic">${tr(p.topic)}</span><span class="brief">${tr(p.brief)}</span><span class="resultline">${tr([["54 人组间实验","54 participants"],["6 位专家访谈 · 60 人对照实验","6 expert interviews · 60 readers"],["306 份问卷 · 60 名初学者","306 survey responses · 60 beginners"]][i])}　↗</span></button>`).join('')}</div>`;
}


function papers(){
 $('#publications').innerHTML=`<div class="section-head">${heading("论文与作品","Publications")}${tabs('filter',[['all',t('全部','All')],['first',t('第一作者','First author')],['co',t('合作成果','Co-authored')]],filter)}</div><p id="author-counts" role="status" hidden></p><div id="paper-list"></div><div id="more"></div>`;
 listPapers();
}
function venue(p){
 return p.publication||({chi:'ACM Conference on Human Factors in Computing Systems',ea:'CHI Extended Abstracts',art:'ACM Multimedia · Interactive Art Track'})[p.type];
}
function paperRank(p){
 const label=(url,name,detail='')=>'<div class="pub-rank">'+ext(url,name,'rank-link')+(detail?'<span>'+detail+'</span>':'')+'</div>';
 if(p.type==='chi')return label('https://www.ccf.org.cn/Academic_Evaluation/HCIAndPC/','CCF-A');
 if(p.venue==='HSSC')return label('https://www.iit.comillas.edu/publicacion/info_revista/en/902/Humanities_and_Social_Sciences_Communications','JCR Q1','SSCI · '+t('跨学科社会科学','Social Sciences, Interdisciplinary')+' · 2024 JIF');
 if(p.venue==='IJHCI')return label('https://topj.lib.whu.edu.cn/show.asp?cat=sci&amp;id=4268','JCR Q1','SCIE · '+t('计算机科学（控制论）','Computer Science, Cybernetics')+' · 2024 JIF');
 return '';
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
   ${paperRank(p)}<p class="authors">${authors(p)}${p.student?` <span class="student">${t('第一学生作者（署名第二）','First student author (listed second)')}</span>`:''}</p>
   <p class="source">${venue(p)}</p></div>
   <div class="pub-tools">${url?ext(url,p.doi?'DOI':t('预印本','Preprint'),'pill'):`<button class="pill" data-project="${p.id}">${t('详情','Details')}</button>`}
   <button class="copy" data-index="${publications.indexOf(p)}" title="${label}" aria-label="${label} · ${p.title}">${icon("copy")}</button></div></article>`
 }).join('');
 $('#more').innerHTML=filter!=='all'||all.length<=5?'':`<button id="expand" aria-expanded="${expand}" aria-controls="paper-list">${icon(expand?'minus':'plus')}${expand?t('收起','Show fewer'):t(`查看全部 ${all.length} 项成果`,`Show all ${all.length} works`)}</button>`;
}

function rows(data){
 return `<div class="rows">${data.map(([date,subject,info])=>`<article class="row"><div class="date">${date}</div><div><h3>${subject}</h3><p>${info}</p></div></article>`).join('')}</div>`;
}
const chapters=[
 ['education','教育与访学','Education'],
 ['research-experience','研究项目','Research projects'],
 ['grants','科研基金','Research grants'],
 ['teaching','教学与著作','Teaching & books'],
 ['ip','专利与著作权','Intellectual property'],
 ['service','学生工作','Student leadership']
];
function experience(){
 const chapter=(i,body)=>{const [id,zh,name]=chapters[i];return `<section id="${id}" class="chapter"><div class="chapter-head"><h3>${t(zh,name)}</h3>${en?'':'<span>'+name+'</span>'}</div>${body}</section>`};
 const item=(when,title,detail,tag='')=>`<article class="entry"><div class="when">${when}</div><div class="record"><h4>${title}</h4>${detail?'<p>'+detail+'</p>':''}${tag?'<div class="caption">'+tag+'</div>':''}</div></article>`;
 const group=(dates,role,name,children)=>`<article class="series"><div class="period">${dates}<span>${role}</span></div><h4>${name}</h4><div class="cases">${children}</div></article>`;
 const work=(name,label,summary,idx=-1)=>`<div class="case"><div class="case-name">${idx<0?'<b>'+name+'</b>':'<button aria-haspopup="dialog" data-project="'+research[idx].id+'">'+name+' <span aria-hidden="true">↗</span></button>'}<span>${label}</span></div><p>${summary}</p></div>`;
 const lead=t('项目负责人','Project lead');
 const first=t('第一作者','First author');
 const edu=
 item('2026.10 – 2027.10',t('牛津大学','University of Oxford'),t('实验心理学系访问博士生，与 Charles Spence 教授合作开展食品感知研究。','Visiting PhD student in the Department of Experimental Psychology. I work with Professor Charles Spence on food perception.'),t('预计于 2027 年 10 月 5 日结束访学','Expected end of visit · 5 October 2027'))+
 item('2024.09 – 2028.03',t('浙江大学','Zhejiang University'),t('人工智能专业博士研究生，预计 2028 年 3 月毕业。','PhD in Artificial Intelligence, expected March 2028.'),t('专业排名 1 / 22','Program rank 1 / 22'))+
 item('2023.09 – 2024.09',t('浙江大学','Zhejiang University'),t('工业工程专业硕士阶段，2024 年 9 月转入博士阶段。','Graduate study in Industrial Engineering. I transferred to the PhD program in September 2024.'),t('专业排名 1 / 40　·　均分 93.125 / 100','Program rank 1 / 40 · Average 93.125 / 100'))+
 item('2019.09 – 2023.06',t('东华大学','Donghua University'),t('艺术与科技专业本科。','Undergraduate study in Art and Technology.'),t('专业排名 1 / 31　·　GPA 4.16 / 5.0','Program rank 1 / 31 · GPA 4.16 / 5.0'));
 const projects=
 group('2023.03 – 2025.09',lead,t('艺术鉴赏与诗画创作','Interpreting paintings and poems'),
 work('PrismART','CHI 2027 · '+t('已录用','Accepted')+' · '+first,t('我设计了六个可对话的 AI 角色。观看同一幅画时，观者可以让画家和历史学家分别指出画面中的依据。我们将 54 名艺术爱好者分为两组，多角色组的自评认知投入度高于单角色组（5.99 对 5.30，p = .003）。','I designed six AI roles that viewers can question about a painting. In a study of 54 art enthusiasts, viewers who talked to multiple roles reported higher cognitive engagement than those who talked to one (5.99 vs. 5.30, p = .003).'),0)+
 work('PoemPalette','CHI 2026 · '+first,t('访谈 6 位专家后，我把诗中的意象和关系做成可编辑的场景图。60 名读者分别尝试为中国古诗或日本俳句配画。两种诗歌的读者都认为，与另两种工具相比，PoemPalette 更能帮助他们探索不同的构图思路。','After interviewing six experts, I represented poetic imagery and relationships in an editable scene graph. In a study of 60 readers illustrating Chinese poetry or Japanese haiku, both groups rated PoemPalette above two alternatives for exploring creative ideas.'),1))+
 group('2023.03 – 2025.09',lead,t('让创作者介入生成过程','Giving artists control during generation'),
 work('RealtimeGen','IJHCI 2025 · '+t('第一学生作者，署名第二','First student author, listed second'),t('我设计了能在图像生成途中接入 Photoshop 的工具。商业美术师可以先改构图或色彩，再让模型沿着修改继续生成。20 人对照实验中，创作者对系统易用性的评分高于 Stable Diffusion。','I designed a tool that lets commercial artists pause image generation, edit a composition in Photoshop and resume from that edit. In a controlled study with 20 participants, artists rated it easier to use than Stable Diffusion.'))+
 work('ModelPainter',t('准备投稿','In preparation')+' · '+first,t('为玩具熊添一对翅膀时，旁边的花为什么也移动了？我根据 10 位艺术爱好者的反馈设计了 VR 标注工具，并结合访谈和创作中间稿，分析视角切换如何影响人们发现局部修改引起的意外变化。','When an artist adds wings to a bear, why does a nearby flower move too? Feedback from ten art enthusiasts informed my VR annotation tool. I used interviews and intermediate models to study how changes in viewpoint can hide unintended edits.')))+
 group('2022.06 – 2025.09',lead,t('中国古画虚拟修复','Virtual conservation of Chinese paintings'),
 work('Ink Restorer','CHI 2025 · '+first,t('我分析了 306 份问卷，访谈了 4 位修复专家，把洗、揭、补、全四道工序转化为可操作的数字工具。60 名初学者参与对照实验，3 位专家评价修复作品。结果显示，保留传统工序有助于初学者理解修复技艺。','I analyzed 306 survey responses and interviewed four conservators to translate cleaning, lifting, patching and retouching into digital tools. Sixty beginners tested three versions and three experts evaluated the works. Following the original steps helped beginners understand the craft.'),2)+
 work('InkRenew','HSSC 2026 · '+first,t('我整理了 10 位画家的 273 幅作品，用 LoRA 微调 SDXL，让补绘区域更贴近原作的笔墨风格。34 人对照实验中，AI 辅助组对工具效率的评分更高（5.86 对 4.02），作品的整体色彩也更一致。','I assembled 273 works by ten painters and used LoRA to fine-tune SDXL for stylistically consistent inpainting. In a study with 34 participants, the AI-assisted group rated efficiency higher (5.86 vs. 4.02) and produced more consistent color across restored works.')))+
 group('2023 – 2026',t('合作研究','Collaborator'),t('视觉叙事与数字艺术','Visual storytelling and digital art'),
 work('3DInkGen','CHI 2026',t('初学者从水墨画中选取元素，通过草图生成三维形体，再为它们添加笔墨质感。16 人对照实验中，参与者认为系统比 InkBrush 插件更易学、更易用。','Beginners turn elements of ink paintings into 3D forms through sketching, then add ink textures. In a 16-person study, users rated the system easier to learn and use than the InkBrush plugin.'))+
 work('NarrAid','CHI EA 2026',t('系统把零散词语转化为叙事情境图。6 组失语症人士与照护者参与初步研究，借助画面共同核对故事细节。','NarrAid turns fragments of speech into illustrated scenes. Six pairs of people with aphasia and their caregivers tried using the images to check story details together.'))+
 work('COSMIC 1001','ACM MM 2026 · Interactive Art',t('观众查阅航天史料，选择年份和目标星体，再借助生成式 AI 写一则未来新闻。不同观众的报道汇入同一个展区。','Visitors choose a year and destination from spaceflight archives and use generative AI to imagine a news story from the future. Their reports form a shared exhibition.'))+
 work('Magical Brush','CHI 2023',t('团队把 17 种意象转化为符号画笔。60 人实验显示，初学者对自己完成的现代中国画更满意。','Our team created brushes from 17 visual motifs. A study of 60 participants found that beginners were more satisfied with their finished paintings.'))+
 work('3Storyflow',t('准备投稿 · 合作作者','In preparation · Co-author'),t('研究如何用 AI 辅助构思用户故事，并将故事转化为用户体验设计中的分镜。','We explore how AI can help designers develop user stories for UX storyboards.')));
 const grants=[
 ['2026.01 – 2029.12',t('融入多源领域知识的古画虚拟修复关键技术','Integrating domain knowledge from multiple sources into virtual restoration of ancient paintings'),t('国家自然科学基金面上项目 · 62576306 · 项目参与人','NSFC General Program · 62576306 · Project member')],
 ['2024 – 2026',t('基于混合孪生的智能驾驶动态功能与性能虚拟验证工具链开发','Hybrid twins for virtual validation of intelligent driving functions and performance'),t('浙江省“尖兵”“领雁”研发攻关计划 · 2024C01250 (SD2) · 项目参与人','Zhejiang Provincial R&D Program · 2024C01250 (SD2) · Project member')],
 ['2022 – 2025',t('基于人机联合认知的智能化产品概念创新设计理论与方法','Human–machine cognition for innovative product concept design'),t('国家重点研发计划 · 2022YFB3303300 · 项目参与人','National Key R&D Program of China · 2022YFB3303300 · Project member')]
].map(([date,name,org])=>item(date,name,org)).join('');
 const teaching=
 item('2024.09 – 2025.01',t('浙江大学 ·《智能设计》课程助教','Zhejiang University · Teaching Assistant for Intelligent Design'),'')+
 item(t('拟授课程','Teaching interests'),t('人机交互设计与用户研究','HCI design and user research'),t('以古画修复为案例，讨论如何把专家访谈转化为原型，再通过对照实验检验初学者学到了什么。','Using Ink Restorer, I would show how to turn expert interviews into a prototype and design a controlled study of what beginners learn.'))+
 item(t('拟授课程','Teaching interests'),t('生成式人工智能与创意设计','Generative AI and creative design'),t('以同一句诗的不同构图为起点，比较文字提示、场景图编辑与手动调整如何影响创作选择。','I would use different compositions for the same poem to compare how prompts, scene graphs and manual edits shape creative choices.'))+
 item('2023.09',t('《人机混合增强人工智能》','Human–Machine Hybrid Augmented Intelligence'),t('参与编写人机协同创意设计与创意平台相关章节。西安电子科技大学出版社。','I contributed sections on human–AI creative design and creative platforms. Xidian University Press.'),'ISBN 978-7-5606-6942-7')+
 item('2023.08',t('《博弈论：亚运竞技主题数字艺术展》','Game Theory — A Digital Art Exhibition on the Asian Games'),t('参与撰写“人工智能简史”部分。浙江大学出版社。','I contributed to “A Brief History of Artificial Intelligence.” Zhejiang University Press.'),'ISBN 978-7-308-24174-8');
 const ip=
 item(t('发明专利申请','Patent applications'),t('参与申请 3 项','Co-applicant on three inventions'),t('基于人工智能的中国古画修复方法、人工智能在诗画一律诗歌创意教学中的应用、后疫情时代的共享汽车设计。','AI-assisted conservation of Chinese paintings, AI in creative poetry education through painting, and post-pandemic car sharing design.'))+
 item(t('实用新型专利','Utility model'),t('多功能双子椅','Multifunctional twin chair'),t('第一发明人','First inventor')+' · 202220579022.8')+
 item(t('外观设计专利','Design patent'),t('玩具场景（车展）','Toy scene (car show)'),t('第一设计人','First designer')+' · 202230144849.1')+
 item(t('著作权','Copyright'),t('会展管理服务系统、《人物谱》《人物 IP 形象》','Exhibition management software and character illustrations'),t('软件著作权 1 项、作品著作权 2 项，均为第一作者。','First author on one software registration and two works of visual art.'));
 const service=item('2024 – 2025',t('博士班班长','PhD class representative'),'')+item('2023 – 2024',t('班级组织委员','Class activities coordinator'),'')+item('2019 – 2023',t('学生会主席','Student union president'),'');
 $('#experience').innerHTML=`<div class="experience-grid"><aside>${heading('学术经历','Experience')}<div class="contents" aria-label="${t('经历目录','Experience index')}">${chapters.map(([id,z,e])=>`<a href="#${id}">${t(z,e)}</a>`).join('')}</div></aside><div id="history">${[edu,projects,grants,teaching,ip,service].map((b,i)=>chapter(i,b)).join('')}</div></div>`;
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
  const section=active==='experience'?($('.contents a[aria-current]')?.hash.slice(1)||active):active;
  location.assign((en?'/':'/en/')+(section==='home'?'':'#'+section));
  return;
 }
 if(a.classList.contains('more-link')){filter='all';expand=true;papers()}
 if(data.project)project(data.project);
 if(a.id==='close')$('#details').close();
 if(data.role){markTab(a);$('#prompt').textContent=roles[+data.role][2+Number(en)]}
 if(data.verse){
  markTab(a);const line=lines[+data.verse];
  $('#poem').src='/assets/'+line[2]+'.jpg';$('#poem').alt=line[+en];
  $('#verse-translation').textContent=en?line[1]:'杜甫《绝句》';
 }
 if(data.filter){filter=data.filter;expand=false;markTab(a);listPapers()}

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
if([...menu,...chapters].some(([id])=>location.hash==='#'+id))requestAnimationFrame(()=>$(location.hash).scrollIntoView({behavior:'instant'}));
