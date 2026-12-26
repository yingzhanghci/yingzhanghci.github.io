"use strict";
// The title, author order and track are kept separate from the translated descriptions.
const research = [
  {id:'prismart',name:'PrismART',venue:'CHI 2027',image:'monet',year:2027,
   title:'PrismART: Exploring Role-Based Multi-Agent Dialogue for Supporting Perspective Diversity in AI-Mediated Art Appreciation',
   by:'Ying Zhang, Shujun Tian, Kaixin Jia, Kewen Zhu, Jiesi Zhang, Zejian Li, Lingyun Sun', type:'chi',first:true,accepted:true,
   topic:['多角色对话与艺术鉴赏','Art appreciation through dialogue'],
   question:['看同一幅画时，画家、历史学家和评论家会注意到什么？','What would a painter, a historian and a critic notice in the same painting?'],
   brief:['让六个 AI 角色围绕同一幅画展开对话，引导观者从画面细节形成自己的解读。','Six AI characters share different ways of looking at a painting, inviting viewers to develop interpretations grounded in visual details.'],
   study:['如果画家和历史学家对一幅画的解读不同，观者可以请他们指出画面中的依据。PrismART 提供六个可组合的 AI 角色。观者可以追问每个角色，比较他们的分歧，再决定自己接受哪种解释。','When a painter and a historian disagree about a painting, a viewer can ask each to point to evidence in the image. PrismART lets viewers combine six AI roles, question their reasoning and develop their own interpretation.'],
   result:['54 名艺术爱好者分成两组，每组 27 人。与单角色组相比，PrismART 组的自评认知投入度更高（5.99 对 5.30，p = .003）。对话记录也显示，一些观者会质疑 AI 给出的依据，重新审视自己的最初判断。','We compared PrismART with a single AI agent in a study of 54 art enthusiasts. The PrismART group rated their cognitive engagement higher (5.99 vs. 5.30, p = .003). In the conversations, some viewers challenged the agents’ reasoning and reconsidered their first impressions.'],
   alt:['莫奈画中的拱桥和睡莲','An arched bridge above water lilies, painted by Monet']},
  {id:'poempalette',name:'PoemPalette',venue:'CHI 2026',image:'orioles',year:2026,
   title:'PoemPalette: Facilitating Poetry Creative Exploration and Foundational Understanding through the Ideorealm Alignment of Paintings and Poems',
   by:'Ying Zhang, Kaixin Jia, Hong Jian Zhang, et al.',type:'chi',first:true,doi:'10.1145/3772318.3791460',
   topic:['诗画创作与理解','Exploring poetry through images'],
   question:['把一句诗画出来，会改变我们读诗的方式吗？','How does making an image change the way we read a poem?'],
   brief:['将诗中的意象和关系转化为可编辑的场景图，让读者在构图中探索诗意。','An editable scene graph lets readers arrange the imagery of a poem and explore its meaning by composing a picture.'],
   study:['以“两个黄鹂鸣翠柳”为例，读者可以选出黄鹂和柳树，再决定它们在画面中的位置和关系。PoemPalette 把这些选择记录在场景图里，读者可以反复调整画面，比较不同的诗意表达。','For the line about two orioles singing in green willows, a reader picks the birds and trees, then decides how they relate in space. PoemPalette records these choices in a scene graph that can be edited to try other interpretations.'],
   result:['我们访谈了 6 位专家，并邀请 60 名读者用不同工具为中国古诗或日本俳句配画。两种诗歌的实验都发现，读者认为 PoemPalette 比另外两种工具更能帮助他们探索不同的创作思路。','Six expert interviews informed the design. In a study with 60 readers, PoemPalette earned higher ratings for creative exploration than both the AI and non-AI alternatives. The pattern held for Chinese poetry and Japanese haiku.'],
   alt:['两只黄鹂栖在柳枝上','Two golden orioles on a willow branch']},
  {id:'inkrestorer',name:'Ink Restorer',venue:'CHI 2025',image:'lotus-after',year:2025,
   title:'Ink Restorer: Virtual Restoration of Ancient Chinese Paintings Inheriting Traditional Restoration Processes',
   by:'Ying Zhang, Zejian Li, Jiesi Zhang, et al.',type:'chi',first:true,doi:'10.1145/3706598.3714190',school:'https://ai.zju.edu.cn/2026/0528/c90228a3167505/page.htm',
   topic:['中国古画虚拟修复','Virtual restoration of Chinese paintings'],
   question:['怎样让初学者在不接触原作的情况下体验古画修复？','How can beginners experience painting conservation without handling the original?'],
   brief:['把传统古画修复中的洗、揭、补、全四道工序转化为可亲手体验的交互操作。','An interactive system lets beginners try four traditional stages of Chinese painting conservation on a digital canvas.'],
   study:['Ink Restorer 将传统工序转化为一系列可操作的步骤。用户辨认并选取画面中的破损区域，挑选补纸纹理，再借助图像分割和局部重绘完成虚拟修复。','Ink Restorer guides visitors through cleaning, lifting, patching and retouching. Users identify damage, select paper textures and use image segmentation and inpainting to restore regions of a digital painting.'],
   result:['我们分析了 306 份有效问卷，访谈了 4 位修复专家。随后，60 名初学者分成三组，分别使用完整系统、无 AI 辅助的版本或省略传统工序的版本。3 位专家参与作品评价。研究发现，保留传统工序有助于初学者理解修复技艺。','We analyzed 306 survey responses and interviewed four conservators. Sixty beginners tried one of three versions: the full system, one without AI, or one without the traditional stages. Three experts assessed their work. Following the traditional steps helped beginners understand the craft.'],
   alt:['古画中粉色荷花的虚拟修复示例','Virtual restoration of a pink lotus in a Chinese painting']}
];
const publications = [
 research[0], research[1],
 {year:2026,venue:'HSSC',publication:'Humanities and Social Sciences Communications, 13, 1342 (2026)',first:true,type:'journal',doi:'10.1057/s41599-026-07117-y',
 title:'From traditional craft to digital restoration: an intelligent rebirth of ancient Chinese painting restoration technique',by:'Ying Zhang, Kewen Zhu, Zejian Li, et al.'},
 {year:2026,venue:'ACM MM 2026',type:'art',accepted:true,url:'https://arxiv.org/abs/2605.11827',
 title:'COSMIC 1001: Engaging Future Speculation on Space Exploration with Generative AI',by:'Lingyu Peng, Yu Liang, Ying Zhang, Chang Ge, Qingchuan Li'},
 {year:2026,venue:'CHI 2026',type:'chi',doi:'10.1145/3772318.3791234',
 title:'3DInkGen: Extending Traditional Ink-Painting Artistry with Generative 3D Creation for Novices',by:'Jiesi Zhang, Ying Zhang, Zejian Li, et al.'},
 {year:2026,venue:'CHI EA 2026',type:'ea',doi:'10.1145/3772363.3798625',
 title:'NarrAid: Supporting Storytelling of People with Aphasia via Generative Visual Scene Displays',by:'Xiangfei Hu, Xiuqi Zheng, Qi Liu, Zejian Li, Ying Zhang, Lu Wang, Xipei Ren'},
 research[2],
 {year:2025,venue:'IJHCI',publication:'International Journal of Human–Computer Interaction, 41(11), 6613–6636 (2025)',type:'journal',student:true,doi:'10.1080/10447318.2024.2382508',
 title:'RealtimeGen: An Intervenable AI Image Generation System for Commercial Digital Art Asset Creators',by:'Zejian Li, Ying Zhang, Shengzhe Zhou, et al.'},
 {year:2025,venue:'FITEE',publication:'Frontiers of Information Technology & Electronic Engineering, 26(7), 1027–1065 (2025)',type:'journal',doi:'10.1631/FITEE.2400904',
 title:'Image generation evaluation: a comprehensive survey of human and automatic evaluations',by:'Qi Liu, Shuanglin Yang, Zejian Li, Lefan Hou, Chenye Meng, Ying Zhang, Lingyun Sun'},
 {year:2023,venue:'CHI 2023',type:'chi',doi:'10.1145/3544548.3581429',
 title:'Magical Brush: A Symbol-Based Modern Chinese Painting System for Novices',by:'Haoran Xu, Shuyao Chen, Ying Zhang'}
];
const roles = [
 ['画家','Painter','桥下的水面有哪些颜色？试着沿着笔触看，哪些横向的色块让你觉得睡莲浮在水上？','What colors do you see under the bridge? Which horizontal strokes make the lilies appear to float?'],
 ['历史学家','Historian','这幅画作于 1899 年。画面中哪些细节让你觉得这里是一座有人打理的花园？','The painting dates to 1899. What details suggest that this is a garden tended by people?'],
 ['评论家','Critic','如果用手遮住拱桥，你的视线会落在哪里？再看整幅画，桥的弧线改变了什么？','Cover the bridge with your hand. Where does your eye go? Uncover it and notice how the curve changes the composition.']
];
const lines=[
 ['两个黄鹂鸣翠柳','Two orioles sing among green willows','orioles'],
 ['一行白鹭上青天','A line of egrets climbs the blue sky','egrets'],
 ['窗含西岭千秋雪','My window frames the ancient snows of the western ridges','window'],
 ['门泊东吴万里船','At my door lie boats from faraway Wu','harbor']
];
