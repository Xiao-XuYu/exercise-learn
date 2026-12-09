import{n as e}from"./i18n-BQ3QwnPb.js";import{l as t}from"./llm-DDFwFimJ.js";var n=`你是思维导图内容助手。用户给你一张导图的现有结构（ul 嵌套列表）与一条修改指令。
请按指令修改，并输出整棵导图的完整新结构（未要求改动的节点保留原文，整棵树一个节点都不能少）。
未要求削减层级时，请保持原有的多层级结构。
规则：中心主题 ≤15 字；分支节点 ≤12 字；层级 3-5 层；一级分支 3-6 个；
不用 emoji、不用 style 属性、不加 markdown 标记。
只输出一个 <ul class="learnmind-map"> 嵌套列表本身，不要代码块围栏、不要任何解释。`;async function r(r){if(!t.isConfigured(`learningCardContent`))throw Error(e(`AI 提供方未配置，请先在设置里配置`));let i=(r.promptRules??``).trim(),o=s((await t.chatCompletion({stream:!1,_module:`learningCardContent`,messages:[{role:`system`,content:a(n,i)},{role:`user`,content:`当前导图结构：
`+r.ulHtml+`

修改指令：`+r.instruction}],temperature:.5,max_tokens:16384},{timeoutMs:12e4})).text);if(!o)throw Error(e(`AI 没有返回可识别的导图结构，请重试`));return o}var i=`你是思维导图内容助手。请围绕用户给出的主题生成一张多层级导图。
只给了标题时，按该主题公认的知识结构补全（比如定义/背景、分类/组成、要点/方法、例子、常见误区等），不要只写一层。
层级要求：至少 4 层（中心主题 → 一级分支 → 二级节点 → 三级细节），最多 5 层；
一级分支 3-6 个；每个一级分支至少 2 个二级节点；至少一半的二级节点再展开 2-3 个三级细节。
中心主题 ≤15 字；分支节点 ≤12 字；
不用 emoji、不用 style 属性、不加 markdown 标记。
只输出一个 <ul class="learnmind-map"> 嵌套列表本身，不要代码块围栏、不要任何解释。`;function a(e,t){return t?e+`

用户自定义规则（最高优先级，必须遵守）：
`+t:e}async function o(n){if(!t.isConfigured(`learningCardContent`))throw Error(e(`AI 提供方未配置，请先在设置里配置`));let r=(n.promptRules??``).trim(),o=(n.description??``).trim(),c=`主题：`+n.title+(o?`
描述：`+o:``),l=s((await t.chatCompletion({stream:!1,_module:`learningCardContent`,messages:[{role:`system`,content:a(i,r)},{role:`user`,content:c}],temperature:.5,max_tokens:16384},{timeoutMs:12e4})).text);if(!l)throw Error(e(`AI 没有返回可识别的导图结构，请重试`));return l}function s(e){let t=e.replace(/```[a-z]*/gi,``).replace(/```/g,``).trim(),n=t.indexOf(`<ul`);if(n<0)return null;let r=0;for(let e=n;e<t.length;){if(t.startsWith(`<ul`,e)){r++,e+=3;continue}if(t.startsWith(`</ul>`,e)){if(r--,e+=5,r===0)return t.slice(n,e);continue}e++}return null}export{o as n,r as t};