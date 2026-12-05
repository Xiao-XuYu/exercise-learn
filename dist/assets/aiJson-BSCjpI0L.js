import"./i18n-OVPrmm12.js";var e={markdown:{chipLabel:`Markdown`,fullLabel:`Markdown`,icon:`📝`,bg:`#e2e8f0`,color:`#0f172a`,desc:`纯文本笔记（手写或 AI 改写）`},ppt:{chipLabel:`PPT`,fullLabel:`简易 PPT`,icon:`🎞️`,bg:`#fef3c7`,color:`#92400e`,desc:`简易 PPT，键盘切换`},reveal:{chipLabel:`讲解`,fullLabel:`讲解`,icon:`📜`,bg:`#dbeafe`,color:`#1e40af`,desc:`滚动逐步揭露讲解`},pretty:{chipLabel:`视觉`,fullLabel:`主题页`,icon:`🎨`,bg:`#fce7f3`,color:`#9d174d`,desc:`主题化视觉冲击`},eli5:{chipLabel:`ELI5`,fullLabel:`ELI5`,icon:`🧒`,bg:`#dcfce7`,color:`#166534`,desc:`讲给 5 岁小孩`},eli_ms:{chipLabel:`中学生`,fullLabel:`ELI 中学生`,icon:`🎓`,bg:`#fed7aa`,color:`#9a3412`,desc:`讲给中学生`},eli_eng:{chipLabel:`工程师`,fullLabel:`ELI 工程师`,icon:`🧑‍💻`,bg:`#e0e7ff`,color:`#3730a3`,desc:`讲给工程师`},granny:{chipLabel:`老太太`,fullLabel:`老太太讲解`,icon:`👵`,bg:`#ddd6fe`,color:`#4c1d95`,desc:`像跟家里老人唠家常一样讲明白，不用术语，讲完还会暖心鼓励`},adhd:{chipLabel:`ADHD`,fullLabel:`ADHD 专注`,icon:`🧠`,bg:`#fef9c3`,color:`#854d0e`,desc:`一次只看一小块、先回想再翻面、进度看得见 —— 走神时也能学进去`},parable:{chipLabel:`寓言`,fullLabel:`寓言揭幕`,icon:`📕`,bg:`#fae8ff`,color:`#86198f`,desc:`寓言揭幕`},feynman:{chipLabel:`费曼`,fullLabel:`费曼讲解`,icon:`🧑‍🏫`,bg:`#cffafe`,color:`#155e75`,desc:`教给完全不懂的人`},archify:{chipLabel:`Archify`,fullLabel:`Archify 图解`,icon:`📊`,bg:`#ccfbf1`,color:`#134e4a`,desc:`把素材结构画成一张可交互图解：架构图 / 流程图 / 时序图 / 树形图等`},diagram:{chipLabel:`图解`,fullLabel:`交互图解`,icon:`🕸️`,bg:`#ede9fe`,color:`#5b21b6`,desc:`把素材提炼成结构化知识图解：知识树可折叠分支，关系图可拖拽漫游，点节点看讲解`},mindmap:{chipLabel:`导图`,fullLabel:`思维导图`,icon:`🌳`,bg:`#dcfce7`,color:`#166534`,desc:`把素材提炼成层级大纲，渲染成交互思维导图：根主题在左、逐层展开，可折叠 / 缩放`},socratic:{chipLabel:`苏格拉底`,fullLabel:`苏格拉底对话`,icon:`🏛️`,bg:`#ffe4e6`,color:`#9f1239`,desc:`AI 用连续提问引导你自己说出结论：不给答案、卡住给方向提示，要点进度全程可见`},fast:{chipLabel:`FAST`,fullLabel:`FAST 速学`,icon:`⚡`,bg:`#ffedd5`,color:`#9a3412`,desc:`按被纠正的速度学：单一技能 + 诚实裁判 + 先试再学 + 白纸回忆 + 当天实战 + 间隔复习 + 统计纠正次数`},virtualos:{chipLabel:`虚拟系统`,fullLabel:`虚拟系统`,icon:`📱`,bg:`#e0f2fe`,color:`#075985`,desc:`无卡片集的迷你操作系统：内置文件系统（相对根目录路径）+ 终端 + 浏览器，手机/桌面双模式，状态随卡片云同步`},agentHtml:{chipLabel:`Agent网页`,fullLabel:`Agent HTML 网页`,icon:`🖥️`,bg:`#e0f2fe`,color:`#0c4a6e`,desc:`用 agent-html 设计系统生成信息型专业网页：Zinc 中性令牌、深浅色切换、内联 SVG 图表`},htmlify:{chipLabel:`HTMLify`,fullLabel:`HTMLify 文档/演示`,icon:`📐`,bg:`#ffe8d6`,color:`#9a3412`,desc:`用 htmlify(Hardcopy) 工程图纸设计语言生成文档或可翻页演示文稿：暖纸底/墨线/衬线标题/国际橙/状态印章，可打印`},chalkboard:{chipLabel:`黑板`,fullLabel:`黑板板书`,icon:`🟫`,bg:`#d6d3d1`,color:`#292524`,desc:`粉笔板书课堂：深色黑板底 + 粉笔字/公式/图框/箭头，点「写下一步」逐步显现`},ohMyAgent:{chipLabel:`OhMyAgent`,fullLabel:`OhMyAgent 互动教学`,icon:`🤖`,bg:`#f3e8ff`,color:`#6b21a8`,desc:`代码变更 / 技术概念 → 新手友好互动教学页：背景铺垫、玩具数据图表、分步代码讲解、五题测验`},custom:{chipLabel:`自定义`,fullLabel:`自定义网页`,icon:`🛠️`,bg:`#f1f5f9`,color:`#334155`,desc:`按提示词生成任意风格的网页（托业单词讲解页等）`},answer:{chipLabel:`回答`,fullLabel:`回答`,icon:`💡`,bg:`#ecfdf5`,color:`#065f46`,desc:`AI 写 Markdown 草稿，渲染成一页 HTML 讲解`},video:{chipLabel:`视频`,fullLabel:`讲解视频`,icon:`🎬`,bg:`#dbeafe`,color:`#1e3a8a`,desc:`AI 生成的视频（讲解视频 / 文生视频，成片在本地视频服务）`}},t=e;function n(e){let t=e;if(typeof t==`string`)try{t=JSON.parse(t)}catch{t=null}let n=new Set(i),r=new Set,a=[];if(Array.isArray(t))for(let e of t){let t=e;n.has(t)&&!r.has(t)&&(r.add(t),a.push(t))}for(let e of i)r.has(e)||a.push(e);return a}var r=[`markdown`,`ppt`,`reveal`,`pretty`,`eli5`,`eli_ms`,`eli_eng`,`granny`,`adhd`,`archify`,`diagram`,`mindmap`,`socratic`,`fast`,`agentHtml`,`htmlify`,`chalkboard`,`ohMyAgent`,`parable`,`feynman`,`custom`,`answer`],i=[`markdown`,...r.filter(e=>e!==`markdown`),`video`],a=[`ppt`,`reveal`,`pretty`,`eli5`,`eli_ms`,`eli_eng`,`parable`,`feynman`],o=new Set([`pretty`,`reveal`,`parable`]),s=new Set([`pretty`,`reveal`,`parable`]),c=`(function(){
  var MAXC = 1200;
  var timer = null;
  function post(msg){ try { parent.postMessage(msg, '*'); } catch(_){} }
  function el(node){
    if (!node) return null;
    return node.nodeType === 1 ? node : (node.parentElement || null);
  }
  function rootOf(range){
    try {
      var e = el(range.commonAncestorContainer);
      return (e && (
        e.closest('p,li,dt,dd,blockquote,td,th,h1,h2,h3,h4,h5,h6,pre,figcaption,summary,label') ||
        e.closest('[data-cl-context],.md-preview,article,main,section,[role="article"]')
      )) || document.body;
    } catch(_) { return document.body; }
  }
  function contextOf(range){
    try {
      var root = rootOf(range);
      var fullRange = document.createRange();
      fullRange.selectNodeContents(root);
      var full = fullRange.toString();
      var a = document.createRange();
      a.setStart(root, 0);
      a.setEnd(range.startContainer, range.startOffset);
      var start = a.toString().length;
      var b = document.createRange();
      b.setStart(root, 0);
      b.setEnd(range.endContainer, range.endOffset);
      var end = b.toString().length;
      return {
        before: full.slice(Math.max(0, start - MAXC), Math.max(0, start)),
        after: full.slice(Math.min(full.length, end), Math.min(full.length, end + MAXC))
      };
    } catch(_) { return { before: '', after: '' }; }
  }
  function rectObj(r){
    return { left: r.left, top: r.top, right: r.right, bottom: r.bottom, width: r.width, height: r.height };
  }
  function report(){
    try {
      var sel = window.getSelection();
      if (!sel || sel.isCollapsed || !sel.rangeCount) { post({ type: 'cl-sel-clear' }); return; }
      var text = String(sel.toString() || '').trim();
      if (!text || !/[A-Za-z]/.test(text)) { post({ type: 'cl-sel-clear' }); return; }
      var range = sel.getRangeAt(0);
      var ctx = contextOf(range);
      var rects = range.getClientRects();
      var first = rects.length ? rects[0] : range.getBoundingClientRect();
      var last = rects.length ? rects[rects.length - 1] : first;
      post({
        type: 'cl-sel',
        text: text,
        before: ctx.before,
        after: ctx.after,
        rect: rectObj(first),
        lastRect: rectObj(last)
      });
    } catch(_) {}
  }
  function later(){ clearTimeout(timer); timer = setTimeout(report, 0); }
  document.addEventListener('mouseup', later, true);
  document.addEventListener('touchend', later, true);
  document.addEventListener('keyup', function(ev){ if (ev.shiftKey || ev.key === 'Shift') later(); }, true);
  document.addEventListener('scroll', function(){ post({ type: 'cl-sel-clear' }); }, true);
  // 在 iframe 里按下鼠标 / 手指 = 点了父页面翻译面板的外部 → 让父页面收起面板
  document.addEventListener('pointerdown', function(){ post({ type: 'cl-sel-outside' }); }, true);
  var clearTimer = null;
  document.addEventListener('selectionchange', function(){
    clearTimeout(clearTimer);
    clearTimer = setTimeout(function(){
      try {
        var sel = window.getSelection();
        if (!sel || sel.isCollapsed) post({ type: 'cl-sel-clear' });
      } catch(_) {}
    }, 120);
  });
})();`,l=`(function(){
  document.addEventListener('click', function(ev){
    try {
      var a = ev.target && ev.target.closest ? ev.target.closest('a') : null;
      if (!a) return;
      var href = (a.getAttribute('href') || '').trim();
      if (!href) return;
      var lower = href.toLowerCase();
      if (/^(https?:|javascript:|mailto:|tel:|data:|about:)/.test(lower)) return;
      var target = (a.target || '').trim().toLowerCase();
      if (target && target !== '_self') return;
      if (ev.defaultPrevented) return;
      ev.preventDefault();
      if (lower.charAt(0) !== '#') return;
      try {
        var el = document.getElementById(href.slice(1));
        if (el && typeof el.scrollIntoView === 'function') {
          try { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
          catch(_) { el.scrollIntoView(); }
        }
      } catch(_) {}
    } catch(_) {}
  }, true);
})();`;function u(e){if(!e)return null;let t=e.replace(/﻿/g,``).replace(/[\u200B-\u200D\u2060\uFEFF]/g,``).replace(/[\u0000-\u0008\u000B-\u001F\u007F]/g,``),n=t.replace(/<think>[\s\S]*?<\/think>/gi,``),r=n.indexOf(`<think>`),i;if(r===-1)i=n;else{let e=n.slice(r),t=e.indexOf(`{`);i=t===-1?n.slice(0,r):n.slice(0,r)+e.slice(t)}if(i.trim().length<20&&/<think>/.test(t))return null;let a=[],o=i.match(/```(?:json|JSON|js|javascript|ts|typescript)?\s*([\s\S]*?)```/);o&&o[1]&&a.push(o[1].trim()),a.push(i.trim()),a.push(t.trim());{let e=i.indexOf(`{`),t=i.lastIndexOf(`}`);e!==-1&&t!==-1&&t>e&&a.push(i.slice(e,t+1))}{let e=i.indexOf(`{`);if(e!==-1){let t=[],n=!1,r=!1,o=!1;for(let a=e;a<i.length;a++){let e=i[a];if(r){r=!1;continue}if(n){e===`\\`?r=!0:e===`"`&&(n=!1);continue}if(e===`"`){n=!0;continue}if(e===`{`)t.push(`}`);else if(e===`[`)t.push(`]`);else if((e===`}`||e===`]`)&&(t.pop(),t.length===0)){o=!0;break}}if(!o&&t.length>0){let n=``;for(let e=t.length-1;e>=0;e--)n+=t[e];a.push(i.slice(e)+n)}}}{let e=i.indexOf(`[`),t=i.lastIndexOf(`]`);e!==-1&&t!==-1&&t>e&&a.push(i.slice(e,t+1))}for(let e of a){let t=d(e);if(t!==null)return t}return null}function d(e){try{return JSON.parse(e)}catch{return null}}export{r as a,i as c,n as d,e as i,o as l,l as n,t as o,c as r,a as s,u as t,s as u};