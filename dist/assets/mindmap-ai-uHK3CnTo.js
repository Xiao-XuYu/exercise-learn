import{n as e}from"./i18n-Bp-Ryz1S.js";import{d as t}from"./llm-Du1IbOzK.js";var n=`你是思维导图内容助手。用户给你一张导图的现有结构（ul 嵌套列表）与一条修改指令。
请按指令修改，并输出整棵导图的完整新结构（未要求改动的节点保留原文，整棵树一个节点都不能少）。
未要求削减层级时，保持原有的多层级结构；内容需要时可适当补充细节。
节点文字保持简短精炼（关键词或短句），越往下越具体。
不用 emoji、不用 style 属性、不加 markdown 标记。
只输出一个 <ul class="learnmind-map"> 嵌套列表本身，不要代码块围栏、不要任何解释。`;async function r(r){if(!t.isConfigured(`learningCardContent`))throw Error(e(`AI 提供方未配置，请先在设置里配置`));let a=(r.promptRules??``).trim(),s=c((await t.chatCompletion({stream:!1,_module:`learningCardContent`,messages:[{role:`system`,content:o(n,a)},{role:`user`,content:`当前导图结构：
`+r.ulHtml+`

修改指令：`+r.instruction}],temperature:.5,max_tokens:16384},{timeoutMs:12e4})).text);if(!s)throw Error(e(`AI 没有返回可识别的导图结构，请重试`));return i(s)}function i(e){if(typeof DOMParser>`u`)return e;try{let t=new DOMParser().parseFromString(e,`text/html`),n=t.querySelector(`ul.learnmind-map`)??t.querySelector(`ul`);if(!n)return e;let r=[...n.children].some(e=>e.tagName===`LI`)?null:[...n.children].find(e=>e.tagName===`UL`);return r?(r.setAttribute(`class`,`learnmind-map`),r.outerHTML):e}catch{return e}}var a=`你是思维导图内容助手。请围绕用户给出的主题生成一张内容充实、层次分明的思维导图。
只给了标题时，按该主题公认的知识结构展开（比如定义/背景、分类/组成、要点/方法、例子、常见误区等），让读者一眼看清整体框架，不要停在一层。
分支怎么划分、每支展开到多深、节点多少，由主题的信息量和你对最佳结构的判断决定：重要而丰富的分支自然展开出更细的要点，次要分支保持简短；整体应是一张有多层细节的完整导图，而不是只有中心主题加一级分支的骨架。
节点文字保持简短精炼（关键词或短句），越往下越具体。
不用 emoji、不用 style 属性、不加 markdown 标记。
只输出一个 <ul class="learnmind-map"> 嵌套列表本身，不要代码块围栏、不要任何解释。`;function o(e,t){return t?e+`

用户自定义规则（最高优先级，必须遵守）：
`+t:e}async function s(n){if(!t.isConfigured(`learningCardContent`))throw Error(e(`AI 提供方未配置，请先在设置里配置`));let r=(n.promptRules??``).trim(),s=(n.description??``).trim(),l=`主题：`+n.title+(s?`
描述：`+s:``),u=c((await t.chatCompletion({stream:!1,_module:`learningCardContent`,messages:[{role:`system`,content:o(a,r)},{role:`user`,content:l}],temperature:.5,max_tokens:16384},{timeoutMs:12e4})).text);if(!u)throw Error(e(`AI 没有返回可识别的导图结构，请重试`));return i(u)}function c(e){let t=e.replace(/```[a-z]*/gi,``).replace(/```/g,``).trim(),n=t.indexOf(`<ul`);if(n<0)return null;let r=0;for(let e=n;e<t.length;){if(t.startsWith(`<ul`,e)){r++,e+=3;continue}if(t.startsWith(`</ul>`,e)){if(r--,e+=5,r===0)return t.slice(n,e);continue}e++}return null}export{s as n,r as t};