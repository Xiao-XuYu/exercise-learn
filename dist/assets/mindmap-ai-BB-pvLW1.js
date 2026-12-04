import{n as e}from"./i18n-zEGCaTl9.js";import{l as t}from"./minimax-GQYLdEM4.js";var n=`你是思维导图内容助手。用户给你一张导图的现有结构（ul 嵌套列表）与一条修改指令。
请按指令修改，并输出整棵导图的完整新结构（未要求改动的节点保留原文，整棵树一个节点都不能少）。
规则：中心主题 ≤15 字；分支节点 ≤12 字；层级 ≤4 层；一级分支 3-6 个；
不用 emoji、不用 style 属性、不加 markdown 标记。
只输出一个 <ul class="learnmind-map"> 嵌套列表本身，不要代码块围栏、不要任何解释。`;async function r(r){if(!t.isConfigured(`learningCardContent`))throw Error(e(`AI 提供方未配置，请先在设置里配置`));let i=o((await t.chatCompletion({stream:!1,_module:`learningCardContent`,messages:[{role:`system`,content:n},{role:`user`,content:`当前导图结构：
`+r.ulHtml+`

修改指令：`+r.instruction}],temperature:.5,max_tokens:16384},{timeoutMs:12e4})).text);if(!i)throw Error(e(`AI 没有返回可识别的导图结构，请重试`));return i}var i=`你是思维导图内容助手。请围绕用户给出的主题生成一张导图。
规则：中心主题 ≤15 字；分支节点 ≤12 字；层级 ≤4 层；一级分支 3-6 个；
不用 emoji、不用 style 属性、不加 markdown 标记。
只输出一个 <ul class="learnmind-map"> 嵌套列表本身，不要代码块围栏、不要任何解释。`;async function a(n){if(!t.isConfigured(`learningCardContent`))throw Error(e(`AI 提供方未配置，请先在设置里配置`));let r=o((await t.chatCompletion({stream:!1,_module:`learningCardContent`,messages:[{role:`system`,content:i},{role:`user`,content:`主题：`+n.title}],temperature:.5,max_tokens:16384},{timeoutMs:12e4})).text);if(!r)throw Error(e(`AI 没有返回可识别的导图结构，请重试`));return r}function o(e){let t=e.replace(/```[a-z]*/gi,``).replace(/```/g,``).trim(),n=t.indexOf(`<ul`);if(n<0)return null;let r=0;for(let e=n;e<t.length;){if(t.startsWith(`<ul`,e)){r++,e+=3;continue}if(t.startsWith(`</ul>`,e)){if(r--,e+=5,r===0)return t.slice(n,e);continue}e++}return null}export{a as n,o as r,r as t};