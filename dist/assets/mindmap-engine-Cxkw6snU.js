function e(e){if(!e)return e;let t=/<\/body>/i;return t.test(e)?e.replace(t,`<!--learnmind-engine:1-->

<style>
  .learnmind-root{position:fixed;inset:0;overflow:hidden;background:#fafaf9;
    font-family:'PingFang SC','Hiragino Sans GB','Microsoft YaHei',system-ui,sans-serif;}
  .learnmind-svg{position:absolute;inset:0;width:100%;height:100%;touch-action:none;}
  .learnmind-svg.dragging{cursor:grabbing;}
  .learnmind-svg:not(.dragging){cursor:grab;}
  .learnmind-toolbar{position:fixed;top:12px;right:12px;z-index:10;display:flex;gap:6px;
    background:#fff;border:1px solid #e7e5e4;border-radius:10px;padding:4px;
    box-shadow:0 1px 6px rgba(0,0,0,.08);}
  .learnmind-toolbar button{min-width:32px;height:32px;padding:0 8px;border:0;border-radius:7px;
    background:transparent;color:#44403c;font-size:16px;cursor:pointer;}
  .learnmind-toolbar button:hover{background:#f5f5f4;}
  .learnmind-toolbar button:active{background:#e7e5e4;}
  .lmn-node{cursor:pointer;}
  .lmn-node rect{stroke-width:1.4;}
  .lmn-node text{font-size:14px;fill:#292524;}
  /* AI 没按约定输出时的静态列表兜底 */
  .learnmind-dump{display:block!important;padding:20px 24px;font-size:16px;line-height:1.8;color:#3f3f46;}
  .learnmind-dump ul{margin:8px 0;}
  /* 编辑模式（✎）：弹层 / 遮罩 / 选中态 / toast */
  .lmn-pop{position:fixed;z-index:60;display:flex;flex-wrap:wrap;gap:2px;max-width:min(300px,94vw);
    background:#fff;border:1px solid #d6d3d1;border-radius:10px;padding:4px;
    box-shadow:0 6px 20px rgba(0,0,0,.16);}
  .lmn-pop button{min-width:44px;height:36px;padding:0 10px;border:0;border-radius:7px;
    background:transparent;color:#44403c;font-size:13px;cursor:pointer;}
  .lmn-pop button:hover{background:#f5f5f4;}
  .lmn-pop button:active{background:#e7e5e4;}
  .lmn-mask{position:fixed;inset:0;background:rgba(28,25,23,.35);z-index:80;
    display:flex;align-items:center;justify-content:center;padding:16px;}
  .lmn-modal{width:min(92vw,420px);background:#fff;border-radius:14px;padding:16px;
    box-shadow:0 10px 30px rgba(0,0,0,.22);}
  .lmn-mtitle{font-size:15px;font-weight:700;color:#292524;margin-bottom:10px;}
  .lmn-modal textarea{width:100%;box-sizing:border-box;min-height:76px;padding:9px 10px;
    border:1px solid #d6d3d1;border-radius:9px;font-size:14px;font-family:inherit;
    color:#292524;resize:vertical;background:#fff;}
  .lmn-modal textarea:focus{outline:none;border-color:#16a34a;}
  .lmn-mrow{display:flex;justify-content:flex-end;gap:8px;margin-top:12px;}
  .lmn-mrow button{min-width:72px;height:36px;padding:0 14px;border:0;border-radius:9px;
    font-size:14px;cursor:pointer;background:#e7e5e4;color:#44403c;}
  .lmn-mrow button:hover{background:#d6d3d1;}
  .lmn-ok{background:#16a34a!important;color:#fff!important;}
  .lmn-ok:hover{background:#15803d!important;}
  .lmn-danger{background:#dc2626!important;color:#fff!important;}
  .lmn-danger:hover{background:#b91c1c!important;}
  .lmn-pop button:disabled,.lmn-mrow button:disabled{opacity:.55;cursor:default;}
  .lmn-sel{stroke:rgba(15,23,42,.75)!important;stroke-width:3!important;stroke-dasharray:6 3;}
  .lmn-toast{position:fixed;left:50%;bottom:48px;transform:translateX(-50%);z-index:120;
    background:rgba(28,25,23,.92);color:#fafaf9;font-size:13px;border-radius:10px;
    padding:8px 14px;max-width:86vw;box-shadow:0 4px 14px rgba(0,0,0,.25);}
</style>
<script>
(function(){
  "use strict";
  function ns(tag){ return document.createElementNS('http://www.w3.org/2000/svg', tag); }

  var rootEl = document.querySelector('ul.learnmind-map');
  if (!rootEl) {
    // 兜底：AI 没产出约定画布时，把 body 下首个列表按静态样式展示
    var any = document.querySelector('body ul, body ol');
    if (any) any.className = 'learnmind-dump';
    return;
  }

  /* ---------- 1. 解析嵌套列表 → 节点树 ---------- */
  var uid = 0;
  function parseUl(ul, depth) {
    var out = [];
    for (var i = 0; i < ul.children.length; i++) {
      var li = ul.children[i];
      if (li.tagName !== 'LI') continue;
      var sub = null;
      for (var j = 0; j < li.children.length; j++) {
        if (li.children[j].tagName === 'UL') { sub = li.children[j]; break; }
      }
      var text = '';
      for (var j = 0; j < li.childNodes.length; j++) {
        var c = li.childNodes[j];
        if (c.nodeType === 3) text += c.nodeValue;
        else if (c.nodeType === 1 && c.tagName !== 'UL') text += c.textContent;
      }
      text = text.replace(/\\s+/g, ' ').trim();
      var node = { id: ++uid, t: text, d: depth, c: [], hidden: false, collapsed: false };
      if (sub && depth < 4) {
        node.c = parseUl(sub, depth + 1);
        for (var kk = 0; kk < node.c.length; kk++) node.c[kk]._p = node;
      }
      if (node.t) out.push(node);
      else if (node.c.length) { node.t = '…'; out.push(node); }
    }
    return out;
  }
  var roots = parseUl(rootEl, 0);
  if (!roots.length) { rootEl.className = 'learnmind-dump'; return; }
  var root = roots[0];
  for (var i = 1; i < roots.length; i++) { roots[i].d = 1; roots[i]._p = root; root.c.push(roots[i]); }

  /* ---------- 2. DOM 准备 ---------- */
  var wrap = document.createElement('div');
  wrap.className = 'learnmind-root';
  var svg = ns('svg');
  svg.setAttribute('class', 'learnmind-svg');
  var grp = ns('g');
  svg.appendChild(grp);
  wrap.appendChild(svg);
  if (rootEl.parentNode) rootEl.parentNode.replaceChild(wrap, rootEl);

  var tb = document.createElement('div');
  tb.className = 'learnmind-toolbar';
  [['+', '放大', 1.25], ['−', '缩小', 0.8], ['↻', '适应屏幕', 'fit']].forEach(function(b) {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = b[0];
    btn.setAttribute('aria-label', b[1]);
    btn.addEventListener('click', function() {
      if (b[2] === 'fit') fitToScreen();
      else zoomAtCenter(b[2]);
    });
    tb.appendChild(btn);
  });
  wrap.appendChild(tb);

  /* ---------- 3. 尺寸估算 + 树布局（逻辑图：根在左，逐层右展） ---------- */
  var NODE_W = 178, LEVEL_GAP = 64, SIB_GAP = 14, PAD = 9, LINE_H = 20;
  var FONT_14 = 14, FONT_12 = 12;
  var COLORS = ['#16a34a', '#0ea5e9', '#8b5cf6', '#f59e0b', '#ec4899', '#0891b2'];
  function strW(s) {
    var w = 0;
    for (var i = 0; i < s.length; i++) {
      var cc = s.charCodeAt(i);
      w += (cc > 0x2e7f || cc === 0x3000) ? 1 : 0.6;
    }
    return w;
  }
  function wrapLines(s, cap) {
    var lines = [], cur = '';
    for (var i = 0; i < s.length; i++) {
      var ch = s.charAt(i);
      if (strW(cur + ch) > cap) { lines.push(cur); cur = ch; }
      else cur += ch;
    }
    lines.push(cur);
    return lines;
  }
  function fontSizeOf(n) { return n.t.length > 24 ? FONT_12 : FONT_14; }
  function measure(n) {
    if (n._m) return;
    var fs = fontSizeOf(n);
    var cap = Math.max(4, Math.floor((NODE_W - PAD * 2 - 20) / fs));
    n._lines = n.t ? wrapLines(n.t, cap) : [''];
    var longest = 0;
    for (var i = 0; i < n._lines.length; i++) {
      var w = strW(n._lines[i]);
      if (w > longest) longest = w;
    }
    var bw = n._lines.length > 1
      ? NODE_W
      : Math.max(46, Math.ceil(PAD * 2 + longest * fs) + 4);
    n._w = Math.min(bw, NODE_W);
    n._h = n._lines.length * LINE_H + 10;
    n._m = true;
  }
  function nodeColor(n) { return COLORS[n.d % COLORS.length]; }
  function visibleChildren(n) {
    var out = [];
    for (var i = 0; i < n.c.length; i++) if (!n.c[i].hidden) out.push(n.c[i]);
    return out;
  }
  // 后序：算高度与 x（子 y 未知也可算高度）；前序 assignY 再分配 y，避免 NaN
  function calcH(n, x) {
    n._x = x;
    measure(n);
    var subH = 0, count = 0;
    for (var i = 0; i < n.c.length; i++) {
      var kd = n.c[i];
      if (kd.hidden) continue;
      subH += calcH(kd, x + LEVEL_GAP + NODE_W) + SIB_GAP;
      count++;
    }
    if (count) subH -= SIB_GAP;
    n._subH = subH;
    n._h = Math.max(n._lines.length * LINE_H + 10, subH);
    return n._h;
  }
  function assignY(n) {
    var kids = visibleChildren(n);
    var acc = n._subH ? n._y + Math.max(0, (n._h - n._subH) / 2) : n._y;
    for (var i = 0; i < kids.length; i++) {
      kids[i]._y = acc;
      acc += kids[i]._h + SIB_GAP;
      assignY(kids[i]);
    }
  }
  function relayout() { calcH(root, root._x); assignY(root); }
  function walk(n, fn) {
    if (n.hidden) return;
    fn(n);
    for (var i = 0; i < n.c.length; i++) walk(n.c[i], fn);
  }

  /* ---------- 4. 绘制（节点 + 贝塞尔连线，一次成型） ---------- */
  function hexA(hex, a) {
    var r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
    return 'rgba(' + r + ',' + g + ',' + b + ',' + a + ')';
  }
  var lastDown = { x: 0, y: 0 };
  function movedByDrag(ev) {
    return Math.abs(ev.clientX - lastDown.x) > 6 || Math.abs(ev.clientY - lastDown.y) > 6;
  }
  function drawNode(n, isRoot) {
    var g = ns('g');
    g.setAttribute('class', 'lmn-node' + (n.c.length ? ' has-kids' : ''));
    var c = nodeColor(n);
    var rect = ns('rect');
    rect.setAttribute('width', n._w); rect.setAttribute('height', n._h);
    rect.setAttribute('rx', 9);
    rect.setAttribute('fill', isRoot ? c : hexA(c, 0.13));
    if (!isRoot) rect.setAttribute('stroke', c);
    if (n === selNode) rect.setAttribute('class', 'lmn-sel');
    g.appendChild(rect);
    var fs = fontSizeOf(n);
    var total = n._lines.length * LINE_H;
    var baseOff = fs === FONT_12 ? 10 : 14;
    for (var i = 0; i < n._lines.length; i++) {
      var tNode = ns('text');
      tNode.setAttribute('x', PAD);
      tNode.setAttribute('y', n._h / 2 - total / 2 + i * LINE_H + baseOff);
      tNode.setAttribute('font-size', fs);
      tNode.setAttribute('fill', isRoot ? '#ffffff' : '#292524');
      tNode.appendChild(document.createTextNode(n._lines[i]));
      g.appendChild(tNode);
    }
    if (n.c.length && !isRoot) {
      var dot = ns('rect');
      dot.setAttribute('class', 'lmn-fold');
      dot.setAttribute('width', 14); dot.setAttribute('height', 14); dot.setAttribute('rx', 4);
      dot.setAttribute('x', n._w - 19); dot.setAttribute('y', 5);
      dot.setAttribute('fill', hexA(c, 0.35));
      g.appendChild(dot);
      var pm = ns('text');
      pm.setAttribute('x', n._w - 12); pm.setAttribute('y', 16.5);
      pm.setAttribute('font-size', 12); pm.setAttribute('text-anchor', 'middle');
      pm.setAttribute('fill', '#ffffff');
      pm.textContent = n.collapsed ? '+' : '−';
      g.appendChild(pm);
      dot.addEventListener('click', function(ev) {
        if (movedByDrag(ev)) return;
        ev.stopPropagation();
        toggleSub(n);
      });
      pm.addEventListener('click', function(ev) {
        if (movedByDrag(ev)) return;
        ev.stopPropagation();
        toggleSub(n);
      });
    }
    var me = n;
    g.addEventListener('click', function(ev) {
      if (movedByDrag(ev)) return;
      ev.stopPropagation();
      if (editMode) selectNode(me);
      else if (me.c.length) toggleSub(me);
    });
    g.addEventListener('dblclick', function(ev) {
      if (movedByDrag(ev)) return;
      ev.stopPropagation();
      if (!editMode) enterEditMode();
      openNodeText(me);
    });
    return g;
  }
  function drawEdgesFrom(n) {
    var px = n._x + n._w, py = n._y + n._h / 2;
    for (var i = 0; i < n.c.length; i++) {
      var kd = n.c[i];
      if (kd.hidden) continue;
      var p = ns('path');
      var nxx = kd._x, nyy = kd._y + kd._h / 2;
      p.setAttribute('d', 'M ' + px + ' ' + py + ' C ' + (px + 26) + ' ' + py + ', ' + (nxx - 26) + ' ' + nyy + ', ' + nxx + ' ' + nyy);
      p.setAttribute('fill', 'none');
      p.setAttribute('stroke', hexA(nodeColor(kd), 0.55));
      p.setAttribute('stroke-width', 1.6);
      p.setAttribute('class', 'lmn-edge');
      grp.appendChild(p);
    }
  }
  function drawSub(n, isRoot) {
    var g = drawNode(n, isRoot);
    g.setAttribute('transform', 'translate(' + n._x + ',' + n._y + ')');
    if (n.hidden) g.setAttribute('visibility', 'hidden');
    grp.appendChild(g);
    drawEdgesFrom(n);
    for (var i = 0; i < n.c.length; i++) drawSub(n.c[i], false);
  }
  function drawAll() { grp.innerHTML = ''; drawSub(root, true); }
  function toggleSub(n) {
    n.collapsed = !n.collapsed;
    applyHidden(root, false);
    relayout();
    drawAll();
  }
  // hidden = 祖先链上有 collapsed 节点；自身收起只折叠子树，节点保持可见可再点开
  function applyHidden(m, ancHid) {
    m.hidden = ancHid;
    for (var i = 0; i < m.c.length; i++) applyHidden(m.c[i], ancHid || m.collapsed);
  }

  /* ---------- 5. 缩放 / 平移 / 双指捏合 ---------- */
  var SV = { kk: 1, tx: 0, ty: 0 };
  function applyTransform() {
    grp.setAttribute('transform', 'translate(' + SV.tx + ',' + SV.ty + ') scale(' + SV.kk + ')');
  }
  function fitToScreen() {
    var W = svg.clientWidth || window.innerWidth, H = svg.clientHeight || window.innerHeight;
    var bw = 20, bh = 20;
    walk(root, function(n) {
      bw = Math.max(bw, n._x + n._w);
      bh = Math.max(bh, n._y + n._h);
    });
    SV.kk = Math.min(W / bw, H / bh) * 0.96;
    SV.tx = (W - bw * SV.kk) / 2;
    SV.ty = (H - bh * SV.kk) / 2;
    applyTransform();
  }
  function zoomAt(f, cx, cy) {
    var k2 = Math.max(0.12, Math.min(4, SV.kk * f));
    var rf = k2 / SV.kk;
    SV.tx = cx - (cx - SV.tx) * rf;
    SV.ty = cy - (cy - SV.ty) * rf;
    SV.kk = k2;
    applyTransform();
  }
  function zoomAtCenter(f) {
    zoomAt(f, (svg.clientWidth || window.innerWidth) / 2, (svg.clientHeight || window.innerHeight) / 2);
  }
  svg.addEventListener('wheel', function(ev) {
    ev.preventDefault();
    var r = svg.getBoundingClientRect();
    zoomAt(Math.exp(-ev.deltaY * 0.0016), ev.clientX - r.left, ev.clientY - r.top);
  }, { passive: false });

  var dragId = null, sx0 = 0, sy0 = 0, stx = 0, sty = 0;
  svg.addEventListener('pointerdown', function(ev) {
    dragId = ev.pointerId;
    sx0 = ev.clientX; sy0 = ev.clientY;
    lastDown.x = ev.clientX; lastDown.y = ev.clientY;
    stx = SV.tx; sty = SV.ty;
    svg.classList.add('dragging');
    try { svg.setPointerCapture(ev.pointerId); } catch (e) { /* 某些浏览器不支持捕获 */ }
    ev.preventDefault();
  });
  svg.addEventListener('pointermove', function(ev) {
    if (ev.pointerId !== dragId) return;
    SV.tx = stx + (ev.clientX - sx0); SV.ty = sty + (ev.clientY - sy0);
    applyTransform();
  });
  function endDrag(ev) {
    if (ev.pointerId === dragId) { dragId = null; svg.classList.remove('dragging'); }
  }
  svg.addEventListener('pointerup', endDrag);
  svg.addEventListener('pointercancel', endDrag);

  var pinch = null;
  svg.addEventListener('touchstart', function(ev) {
    if (ev.touches.length === 2) { pinch = dist2(ev.touches); }
  }, { passive: false });
  svg.addEventListener('touchmove', function(ev) {
    if (!pinch || ev.touches.length < 2) return;
    ev.preventDefault();
    zoomAtCenter(dist2(ev.touches) / pinch);
  }, { passive: false });
  svg.addEventListener('touchend', function(ev) {
    if (ev.touches.length < 2) pinch = null;
  }, { passive: false });
  function dist2(t) {
    return Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
  }

  /* ---------- 5.5 编辑模式（✎ 编辑 / ✔ 保存 / ✨ AI 修改；宿主经 postMessage 桥接） ---------- */
  var editMode = !!(document.body && document.body.getAttribute('data-lmn-edit') === '1');
  var selNode = null, pop = null, modal = null, aiBusy = false;

  function sendToHost(msg) {
    msg.lmn = 1;
    try { (window.parent || window).postMessage(msg, '*'); } catch (e) { /* 预览等无宿主场景忽略 */ }
  }
  function escHtml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function showToastMsg(m) {
    var old = document.querySelector('.lmn-toast');
    if (old) old.remove();
    var d = document.createElement('div');
    d.className = 'lmn-toast';
    d.textContent = m;
    document.body.appendChild(d);
    setTimeout(function() { if (d.parentNode) d.parentNode.removeChild(d); }, 2600);
  }
  function serializeUl() {
    var sb = ['<ul class="learnmind-map">'];
    (function ser(n) {
      sb.push('<li>' + escHtml(n.t));
      if (n.c.length) {
        sb.push('<ul>');
        for (var i = 0; i < n.c.length; i++) ser(n.c[i]);
        sb.push('</ul>');
      }
      sb.push('</li>');
    })(root);
    sb.push('</ul>');
    return sb.join('');
  }
  function applyUlText(s) {
    try {
      var tmp = document.createElement('div');
      tmp.innerHTML = s;
      var u = tmp.querySelector('ul.learnmind-map') || tmp.querySelector('ul');
      if (!u || !u.querySelector('li')) return false;
      if (u.className !== 'learnmind-map') u.setAttribute('class', 'learnmind-map');
      uid = 0;
      var nr = parseUl(u, 0);
      if (!nr.length) return false;
      root = nr[0];
      for (var i = 1; i < nr.length; i++) { nr[i].d = 1; nr[i]._p = root; root.c.push(nr[i]); }
      root._x = 20; root._y = 20;
      applyHidden(root, false);
      relayout();
      selNode = null; hidePop();
      drawAll();
      fitToScreen();
      return true;
    } catch (e) { return false; }
  }
  function enterEditMode() {
    if (editMode) return;
    editMode = true;
    updateEditBtns();
    showToastMsg('编辑模式：单击选中节点，双击改字');
  }
  function selectNode(n) {
    selNode = (selNode === n) ? null : n;
    drawAll();
    if (selNode) { buildPop(); refreshPop(); } else hidePop();
  }
  function hidePop() { if (pop) { pop.remove(); pop = null; } }
  function hideModal() { if (modal) { modal.remove(); modal = null; } }
  function buildPop() {
    hidePop();
    pop = document.createElement('div');
    pop.className = 'lmn-pop';
    [['改名', 'rename'], ['＋子', 'kid'], ['＋兄弟', 'sib'], ['↑', 'up'], ['↓', 'down'], ['升级', 'promo'], ['降级', 'demo'], ['删除', 'del']].forEach(function(it) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = it[0];
      b.setAttribute('aria-label', it[1]);
      b.addEventListener('click', function() { popAction(it[1]); });
      pop.appendChild(b);
    });
    document.body.appendChild(pop);
  }
  function refreshPop() {
    if (!selNode || !pop) return;
    var r = document.querySelector('.lmn-sel');
    var g = r ? r.parentNode : null;
    if (!g) return;
    var rr = g.getBoundingClientRect();
    var w = Math.min(300, window.innerWidth - 16);
    var left = Math.max(8, Math.min(rr.left + rr.width / 2 - w / 2, window.innerWidth - w - 8));
    var top = rr.top - 54;
    if (top < 8) top = rr.bottom + 12;
    pop.style.maxWidth = w + 'px';
    pop.style.left = Math.round(left) + 'px';
    pop.style.top = Math.round(top) + 'px';
  }
  function afterTreeChange() {
    applyHidden(root, false);
    relayout();
    drawAll();
    if (selNode) refreshPop(); else hidePop();
  }
  function reDepth(n, d) {
    n.d = d;
    for (var i = 0; i < n.c.length; i++) reDepth(n.c[i], d + 1);
  }
  function popAction(act) {
    var n = selNode;
    if (!n) return;
    var p = n._p;
    if (act === 'rename') { openNodeText(n); return; }
    if (act === 'kid') {
      if (n.d >= 3) { showToastMsg('最多 4 层，不能继续加子节点'); return; }
      var kid = { id: ++uid, t: '新节点', d: n.d + 1, c: [], hidden: false, collapsed: false, _p: n };
      n.c.push(kid);
      afterTreeChange();
      selNode = kid;
      drawAll();
      refreshPop();
      openNodeText(kid);
      return;
    }
    if (act === 'sib') {
      if (!p) { showToastMsg('中心主题没有同级节点'); return; }
      var sib = { id: ++uid, t: '新节点', d: n.d, c: [], hidden: false, collapsed: false, _p: p };
      p.c.splice(p.c.indexOf(n) + 1, 0, sib);
      afterTreeChange();
      selNode = sib;
      drawAll();
      refreshPop();
      openNodeText(sib);
      return;
    }
    if (act === 'up' || act === 'down') {
      if (!p) { showToastMsg('已是第一个节点'); return; }
      var a = p.c.indexOf(n), b = a + (act === 'up' ? -1 : 1);
      if (b < 0 || b >= p.c.length) { showToastMsg(act === 'up' ? '已在最前' : '已在最后'); return; }
      p.c[a] = p.c[b]; p.c[b] = n;
      afterTreeChange();
      return;
    }
    if (act === 'promo') {
      if (!p || !p._p) { showToastMsg('已是最外层'); return; }
      var gp = p._p;
      p.c.splice(p.c.indexOf(n), 1);
      gp.c.splice(gp.c.indexOf(p) + 1, 0, n);
      n._p = gp;
      reDepth(n, gp.d + 1);
      afterTreeChange();
      return;
    }
    if (act === 'demo') {
      if (!p) { showToastMsg('中心主题不能降级'); return; }
      var i3 = p.c.indexOf(n);
      if (i3 === 0) { showToastMsg('没有可挂靠的上一节点'); return; }
      var prev = p.c[i3 - 1];
      if (prev.d >= 3) { showToastMsg('最多 4 层，不能降级'); return; }
      p.c.splice(i3, 1);
      prev.c.push(n);
      n._p = prev;
      reDepth(n, prev.d + 1);
      afterTreeChange();
      return;
    }
    if (act === 'del') {
      if (!p) { showToastMsg('不能删除中心主题'); return; }
      var label = n.t.slice(0, 12) + (n.t.length > 12 ? '…' : '');
      openConfirm('删除“' + label + '”及全部子节点？', function() {
        p.c.splice(p.c.indexOf(n), 1);
        selNode = null;
        afterTreeChange();
        hidePop();
      });
      return;
    }
  }
  function openNodeText(n) {
    var mask = document.createElement('div');
    mask.className = 'lmn-mask';
    var m = document.createElement('div');
    m.className = 'lmn-modal';
    m.innerHTML = '<div class="lmn-mtitle">编辑节点文字</div><textarea rows="3" placeholder="节点文字"></textarea><div class="lmn-mrow"><button type="button" class="lmn-cancel">取消</button><button type="button" class="lmn-ok">确定</button></div>';
    var ta = m.querySelector('textarea');
    ta.value = n.t;
    var ok = function() {
      var v = ta.value.replace(/s+/g, ' ').trim();
      hideModal();
      if (!v) { showToastMsg('节点文字不能为空'); return; }
      n.t = v.slice(0, 40);
      n._m = false;
      relayout();
      drawAll();
      if (selNode) refreshPop();
    };
    m.querySelector('.lmn-cancel').addEventListener('click', hideModal);
    m.querySelector('.lmn-ok').addEventListener('click', ok);
    ta.addEventListener('keydown', function(ev) {
      if (ev.key === 'Enter' && !ev.shiftKey) { ev.preventDefault(); ok(); }
      else if (ev.key === 'Escape') { ev.preventDefault(); hideModal(); }
    });
    mask.appendChild(m);
    document.body.appendChild(mask);
    modal = mask;
    setTimeout(function() { ta.focus(); ta.select(); }, 40);
  }
  function openConfirm(text, onYes) {
    var mask = document.createElement('div');
    mask.className = 'lmn-mask';
    var m = document.createElement('div');
    m.className = 'lmn-modal';
    m.innerHTML = '<div class="lmn-mtitle"></div><div class="lmn-mrow"><button type="button" class="lmn-cancel">取消</button><button type="button" class="lmn-danger">删除</button></div>';
    m.querySelector('.lmn-mtitle').textContent = text;
    m.querySelector('.lmn-cancel').addEventListener('click', hideModal);
    m.querySelector('.lmn-danger').addEventListener('click', function() { hideModal(); onYes(); });
    mask.appendChild(m);
    document.body.appendChild(mask);
    modal = mask;
  }
  function openAiPanel() {
    if (aiBusy) return;
    var mask = document.createElement('div');
    mask.className = 'lmn-mask';
    var m = document.createElement('div');
    m.className = 'lmn-modal';
    m.innerHTML = '<div class="lmn-mtitle">AI 辅助修改</div><textarea rows="4" placeholder="例如：给「学习方法」分支补充 3 条做法；把「复习」改为从属于「计划」。"></textarea><div class="lmn-mrow"><button type="button" class="lmn-cancel">取消</button><button type="button" class="lmn-ok">让 AI 修改</button></div>';
    var ta = m.querySelector('textarea');
    var btn = m.querySelector('.lmn-ok');
    var submit = function() {
      var ins = ta.value.trim();
      if (!ins) { showToastMsg('请输入修改指令'); return; }
      aiBusy = true;
      btn.disabled = true;
      btn.textContent = '修改中…';
      hideModal();
      showToastMsg('AI 修改中，稍候…');
      sendToHost({ type: 'ai-request', instruction: ins.slice(0, 200), ul: serializeUl() });
    };
    m.querySelector('.lmn-cancel').addEventListener('click', hideModal);
    btn.addEventListener('click', submit);
    ta.addEventListener('keydown', function(ev) {
      if (ev.key === 'Enter' && !ev.shiftKey) { ev.preventDefault(); submit(); }
      else if (ev.key === 'Escape') { ev.preventDefault(); hideModal(); }
    });
    mask.appendChild(m);
    document.body.appendChild(mask);
    modal = mask;
    setTimeout(function() { ta.focus(); }, 40);
  }
  window.addEventListener('message', function(ev) {
    var d = ev.data;
    if (!d || typeof d !== 'object' || d.lmn !== 1) return;
    if (d.type === 'ai-result') {
      aiBusy = false;
      hideModal();
      if (d.ok && typeof d.ul === 'string') {
        if (applyUlText(d.ul)) showToastMsg('AI 修改已应用到画布，点「✔ 保存」生效');
        else showToastMsg('AI 结果无法解析，请重试');
      } else {
        showToastMsg(d.error || 'AI 修改失败，请重试');
      }
    }
  });
  function updateEditBtns() {
    saveBtn.style.display = editMode ? '' : 'none';
    aiBtn.style.display = editMode ? '' : 'none';
  }
  function toolbarBtn(icon, label, onClick) {
    var b = document.createElement('button');
    b.type = 'button';
    b.textContent = icon;
    b.setAttribute('aria-label', label);
    b.addEventListener('click', onClick);
    return b;
  }
  var editBtn = toolbarBtn('✎', '编辑导图', enterEditMode);
  tb.appendChild(editBtn);
  var saveBtn = toolbarBtn('✔', '保存并退出编辑', function() {
    sendToHost({ type: 'save', ul: serializeUl() });
    showToastMsg('已发送保存，正在刷新视图…');
  });
  tb.appendChild(saveBtn);
  var aiBtn = toolbarBtn('✨', 'AI 辅助修改', openAiPanel);
  tb.appendChild(aiBtn);
  updateEditBtns();
  if (editMode) {
    setTimeout(function() { selectNode(root); }, 60);
  }

  /* ---------- 6. 启动 ---------- */
  root._x = 20; root._y = 20;
  relayout();
  drawAll();
  fitToScreen();
})();
<\/script>
</body>`):e+`
<!--learnmind-engine:1-->

<style>
  .learnmind-root{position:fixed;inset:0;overflow:hidden;background:#fafaf9;
    font-family:'PingFang SC','Hiragino Sans GB','Microsoft YaHei',system-ui,sans-serif;}
  .learnmind-svg{position:absolute;inset:0;width:100%;height:100%;touch-action:none;}
  .learnmind-svg.dragging{cursor:grabbing;}
  .learnmind-svg:not(.dragging){cursor:grab;}
  .learnmind-toolbar{position:fixed;top:12px;right:12px;z-index:10;display:flex;gap:6px;
    background:#fff;border:1px solid #e7e5e4;border-radius:10px;padding:4px;
    box-shadow:0 1px 6px rgba(0,0,0,.08);}
  .learnmind-toolbar button{min-width:32px;height:32px;padding:0 8px;border:0;border-radius:7px;
    background:transparent;color:#44403c;font-size:16px;cursor:pointer;}
  .learnmind-toolbar button:hover{background:#f5f5f4;}
  .learnmind-toolbar button:active{background:#e7e5e4;}
  .lmn-node{cursor:pointer;}
  .lmn-node rect{stroke-width:1.4;}
  .lmn-node text{font-size:14px;fill:#292524;}
  /* AI 没按约定输出时的静态列表兜底 */
  .learnmind-dump{display:block!important;padding:20px 24px;font-size:16px;line-height:1.8;color:#3f3f46;}
  .learnmind-dump ul{margin:8px 0;}
  /* 编辑模式（✎）：弹层 / 遮罩 / 选中态 / toast */
  .lmn-pop{position:fixed;z-index:60;display:flex;flex-wrap:wrap;gap:2px;max-width:min(300px,94vw);
    background:#fff;border:1px solid #d6d3d1;border-radius:10px;padding:4px;
    box-shadow:0 6px 20px rgba(0,0,0,.16);}
  .lmn-pop button{min-width:44px;height:36px;padding:0 10px;border:0;border-radius:7px;
    background:transparent;color:#44403c;font-size:13px;cursor:pointer;}
  .lmn-pop button:hover{background:#f5f5f4;}
  .lmn-pop button:active{background:#e7e5e4;}
  .lmn-mask{position:fixed;inset:0;background:rgba(28,25,23,.35);z-index:80;
    display:flex;align-items:center;justify-content:center;padding:16px;}
  .lmn-modal{width:min(92vw,420px);background:#fff;border-radius:14px;padding:16px;
    box-shadow:0 10px 30px rgba(0,0,0,.22);}
  .lmn-mtitle{font-size:15px;font-weight:700;color:#292524;margin-bottom:10px;}
  .lmn-modal textarea{width:100%;box-sizing:border-box;min-height:76px;padding:9px 10px;
    border:1px solid #d6d3d1;border-radius:9px;font-size:14px;font-family:inherit;
    color:#292524;resize:vertical;background:#fff;}
  .lmn-modal textarea:focus{outline:none;border-color:#16a34a;}
  .lmn-mrow{display:flex;justify-content:flex-end;gap:8px;margin-top:12px;}
  .lmn-mrow button{min-width:72px;height:36px;padding:0 14px;border:0;border-radius:9px;
    font-size:14px;cursor:pointer;background:#e7e5e4;color:#44403c;}
  .lmn-mrow button:hover{background:#d6d3d1;}
  .lmn-ok{background:#16a34a!important;color:#fff!important;}
  .lmn-ok:hover{background:#15803d!important;}
  .lmn-danger{background:#dc2626!important;color:#fff!important;}
  .lmn-danger:hover{background:#b91c1c!important;}
  .lmn-pop button:disabled,.lmn-mrow button:disabled{opacity:.55;cursor:default;}
  .lmn-sel{stroke:rgba(15,23,42,.75)!important;stroke-width:3!important;stroke-dasharray:6 3;}
  .lmn-toast{position:fixed;left:50%;bottom:48px;transform:translateX(-50%);z-index:120;
    background:rgba(28,25,23,.92);color:#fafaf9;font-size:13px;border-radius:10px;
    padding:8px 14px;max-width:86vw;box-shadow:0 4px 14px rgba(0,0,0,.25);}
</style>
<script>
(function(){
  "use strict";
  function ns(tag){ return document.createElementNS('http://www.w3.org/2000/svg', tag); }

  var rootEl = document.querySelector('ul.learnmind-map');
  if (!rootEl) {
    // 兜底：AI 没产出约定画布时，把 body 下首个列表按静态样式展示
    var any = document.querySelector('body ul, body ol');
    if (any) any.className = 'learnmind-dump';
    return;
  }

  /* ---------- 1. 解析嵌套列表 → 节点树 ---------- */
  var uid = 0;
  function parseUl(ul, depth) {
    var out = [];
    for (var i = 0; i < ul.children.length; i++) {
      var li = ul.children[i];
      if (li.tagName !== 'LI') continue;
      var sub = null;
      for (var j = 0; j < li.children.length; j++) {
        if (li.children[j].tagName === 'UL') { sub = li.children[j]; break; }
      }
      var text = '';
      for (var j = 0; j < li.childNodes.length; j++) {
        var c = li.childNodes[j];
        if (c.nodeType === 3) text += c.nodeValue;
        else if (c.nodeType === 1 && c.tagName !== 'UL') text += c.textContent;
      }
      text = text.replace(/\\s+/g, ' ').trim();
      var node = { id: ++uid, t: text, d: depth, c: [], hidden: false, collapsed: false };
      if (sub && depth < 4) {
        node.c = parseUl(sub, depth + 1);
        for (var kk = 0; kk < node.c.length; kk++) node.c[kk]._p = node;
      }
      if (node.t) out.push(node);
      else if (node.c.length) { node.t = '…'; out.push(node); }
    }
    return out;
  }
  var roots = parseUl(rootEl, 0);
  if (!roots.length) { rootEl.className = 'learnmind-dump'; return; }
  var root = roots[0];
  for (var i = 1; i < roots.length; i++) { roots[i].d = 1; roots[i]._p = root; root.c.push(roots[i]); }

  /* ---------- 2. DOM 准备 ---------- */
  var wrap = document.createElement('div');
  wrap.className = 'learnmind-root';
  var svg = ns('svg');
  svg.setAttribute('class', 'learnmind-svg');
  var grp = ns('g');
  svg.appendChild(grp);
  wrap.appendChild(svg);
  if (rootEl.parentNode) rootEl.parentNode.replaceChild(wrap, rootEl);

  var tb = document.createElement('div');
  tb.className = 'learnmind-toolbar';
  [['+', '放大', 1.25], ['−', '缩小', 0.8], ['↻', '适应屏幕', 'fit']].forEach(function(b) {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = b[0];
    btn.setAttribute('aria-label', b[1]);
    btn.addEventListener('click', function() {
      if (b[2] === 'fit') fitToScreen();
      else zoomAtCenter(b[2]);
    });
    tb.appendChild(btn);
  });
  wrap.appendChild(tb);

  /* ---------- 3. 尺寸估算 + 树布局（逻辑图：根在左，逐层右展） ---------- */
  var NODE_W = 178, LEVEL_GAP = 64, SIB_GAP = 14, PAD = 9, LINE_H = 20;
  var FONT_14 = 14, FONT_12 = 12;
  var COLORS = ['#16a34a', '#0ea5e9', '#8b5cf6', '#f59e0b', '#ec4899', '#0891b2'];
  function strW(s) {
    var w = 0;
    for (var i = 0; i < s.length; i++) {
      var cc = s.charCodeAt(i);
      w += (cc > 0x2e7f || cc === 0x3000) ? 1 : 0.6;
    }
    return w;
  }
  function wrapLines(s, cap) {
    var lines = [], cur = '';
    for (var i = 0; i < s.length; i++) {
      var ch = s.charAt(i);
      if (strW(cur + ch) > cap) { lines.push(cur); cur = ch; }
      else cur += ch;
    }
    lines.push(cur);
    return lines;
  }
  function fontSizeOf(n) { return n.t.length > 24 ? FONT_12 : FONT_14; }
  function measure(n) {
    if (n._m) return;
    var fs = fontSizeOf(n);
    var cap = Math.max(4, Math.floor((NODE_W - PAD * 2 - 20) / fs));
    n._lines = n.t ? wrapLines(n.t, cap) : [''];
    var longest = 0;
    for (var i = 0; i < n._lines.length; i++) {
      var w = strW(n._lines[i]);
      if (w > longest) longest = w;
    }
    var bw = n._lines.length > 1
      ? NODE_W
      : Math.max(46, Math.ceil(PAD * 2 + longest * fs) + 4);
    n._w = Math.min(bw, NODE_W);
    n._h = n._lines.length * LINE_H + 10;
    n._m = true;
  }
  function nodeColor(n) { return COLORS[n.d % COLORS.length]; }
  function visibleChildren(n) {
    var out = [];
    for (var i = 0; i < n.c.length; i++) if (!n.c[i].hidden) out.push(n.c[i]);
    return out;
  }
  // 后序：算高度与 x（子 y 未知也可算高度）；前序 assignY 再分配 y，避免 NaN
  function calcH(n, x) {
    n._x = x;
    measure(n);
    var subH = 0, count = 0;
    for (var i = 0; i < n.c.length; i++) {
      var kd = n.c[i];
      if (kd.hidden) continue;
      subH += calcH(kd, x + LEVEL_GAP + NODE_W) + SIB_GAP;
      count++;
    }
    if (count) subH -= SIB_GAP;
    n._subH = subH;
    n._h = Math.max(n._lines.length * LINE_H + 10, subH);
    return n._h;
  }
  function assignY(n) {
    var kids = visibleChildren(n);
    var acc = n._subH ? n._y + Math.max(0, (n._h - n._subH) / 2) : n._y;
    for (var i = 0; i < kids.length; i++) {
      kids[i]._y = acc;
      acc += kids[i]._h + SIB_GAP;
      assignY(kids[i]);
    }
  }
  function relayout() { calcH(root, root._x); assignY(root); }
  function walk(n, fn) {
    if (n.hidden) return;
    fn(n);
    for (var i = 0; i < n.c.length; i++) walk(n.c[i], fn);
  }

  /* ---------- 4. 绘制（节点 + 贝塞尔连线，一次成型） ---------- */
  function hexA(hex, a) {
    var r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
    return 'rgba(' + r + ',' + g + ',' + b + ',' + a + ')';
  }
  var lastDown = { x: 0, y: 0 };
  function movedByDrag(ev) {
    return Math.abs(ev.clientX - lastDown.x) > 6 || Math.abs(ev.clientY - lastDown.y) > 6;
  }
  function drawNode(n, isRoot) {
    var g = ns('g');
    g.setAttribute('class', 'lmn-node' + (n.c.length ? ' has-kids' : ''));
    var c = nodeColor(n);
    var rect = ns('rect');
    rect.setAttribute('width', n._w); rect.setAttribute('height', n._h);
    rect.setAttribute('rx', 9);
    rect.setAttribute('fill', isRoot ? c : hexA(c, 0.13));
    if (!isRoot) rect.setAttribute('stroke', c);
    if (n === selNode) rect.setAttribute('class', 'lmn-sel');
    g.appendChild(rect);
    var fs = fontSizeOf(n);
    var total = n._lines.length * LINE_H;
    var baseOff = fs === FONT_12 ? 10 : 14;
    for (var i = 0; i < n._lines.length; i++) {
      var tNode = ns('text');
      tNode.setAttribute('x', PAD);
      tNode.setAttribute('y', n._h / 2 - total / 2 + i * LINE_H + baseOff);
      tNode.setAttribute('font-size', fs);
      tNode.setAttribute('fill', isRoot ? '#ffffff' : '#292524');
      tNode.appendChild(document.createTextNode(n._lines[i]));
      g.appendChild(tNode);
    }
    if (n.c.length && !isRoot) {
      var dot = ns('rect');
      dot.setAttribute('class', 'lmn-fold');
      dot.setAttribute('width', 14); dot.setAttribute('height', 14); dot.setAttribute('rx', 4);
      dot.setAttribute('x', n._w - 19); dot.setAttribute('y', 5);
      dot.setAttribute('fill', hexA(c, 0.35));
      g.appendChild(dot);
      var pm = ns('text');
      pm.setAttribute('x', n._w - 12); pm.setAttribute('y', 16.5);
      pm.setAttribute('font-size', 12); pm.setAttribute('text-anchor', 'middle');
      pm.setAttribute('fill', '#ffffff');
      pm.textContent = n.collapsed ? '+' : '−';
      g.appendChild(pm);
      dot.addEventListener('click', function(ev) {
        if (movedByDrag(ev)) return;
        ev.stopPropagation();
        toggleSub(n);
      });
      pm.addEventListener('click', function(ev) {
        if (movedByDrag(ev)) return;
        ev.stopPropagation();
        toggleSub(n);
      });
    }
    var me = n;
    g.addEventListener('click', function(ev) {
      if (movedByDrag(ev)) return;
      ev.stopPropagation();
      if (editMode) selectNode(me);
      else if (me.c.length) toggleSub(me);
    });
    g.addEventListener('dblclick', function(ev) {
      if (movedByDrag(ev)) return;
      ev.stopPropagation();
      if (!editMode) enterEditMode();
      openNodeText(me);
    });
    return g;
  }
  function drawEdgesFrom(n) {
    var px = n._x + n._w, py = n._y + n._h / 2;
    for (var i = 0; i < n.c.length; i++) {
      var kd = n.c[i];
      if (kd.hidden) continue;
      var p = ns('path');
      var nxx = kd._x, nyy = kd._y + kd._h / 2;
      p.setAttribute('d', 'M ' + px + ' ' + py + ' C ' + (px + 26) + ' ' + py + ', ' + (nxx - 26) + ' ' + nyy + ', ' + nxx + ' ' + nyy);
      p.setAttribute('fill', 'none');
      p.setAttribute('stroke', hexA(nodeColor(kd), 0.55));
      p.setAttribute('stroke-width', 1.6);
      p.setAttribute('class', 'lmn-edge');
      grp.appendChild(p);
    }
  }
  function drawSub(n, isRoot) {
    var g = drawNode(n, isRoot);
    g.setAttribute('transform', 'translate(' + n._x + ',' + n._y + ')');
    if (n.hidden) g.setAttribute('visibility', 'hidden');
    grp.appendChild(g);
    drawEdgesFrom(n);
    for (var i = 0; i < n.c.length; i++) drawSub(n.c[i], false);
  }
  function drawAll() { grp.innerHTML = ''; drawSub(root, true); }
  function toggleSub(n) {
    n.collapsed = !n.collapsed;
    applyHidden(root, false);
    relayout();
    drawAll();
  }
  // hidden = 祖先链上有 collapsed 节点；自身收起只折叠子树，节点保持可见可再点开
  function applyHidden(m, ancHid) {
    m.hidden = ancHid;
    for (var i = 0; i < m.c.length; i++) applyHidden(m.c[i], ancHid || m.collapsed);
  }

  /* ---------- 5. 缩放 / 平移 / 双指捏合 ---------- */
  var SV = { kk: 1, tx: 0, ty: 0 };
  function applyTransform() {
    grp.setAttribute('transform', 'translate(' + SV.tx + ',' + SV.ty + ') scale(' + SV.kk + ')');
  }
  function fitToScreen() {
    var W = svg.clientWidth || window.innerWidth, H = svg.clientHeight || window.innerHeight;
    var bw = 20, bh = 20;
    walk(root, function(n) {
      bw = Math.max(bw, n._x + n._w);
      bh = Math.max(bh, n._y + n._h);
    });
    SV.kk = Math.min(W / bw, H / bh) * 0.96;
    SV.tx = (W - bw * SV.kk) / 2;
    SV.ty = (H - bh * SV.kk) / 2;
    applyTransform();
  }
  function zoomAt(f, cx, cy) {
    var k2 = Math.max(0.12, Math.min(4, SV.kk * f));
    var rf = k2 / SV.kk;
    SV.tx = cx - (cx - SV.tx) * rf;
    SV.ty = cy - (cy - SV.ty) * rf;
    SV.kk = k2;
    applyTransform();
  }
  function zoomAtCenter(f) {
    zoomAt(f, (svg.clientWidth || window.innerWidth) / 2, (svg.clientHeight || window.innerHeight) / 2);
  }
  svg.addEventListener('wheel', function(ev) {
    ev.preventDefault();
    var r = svg.getBoundingClientRect();
    zoomAt(Math.exp(-ev.deltaY * 0.0016), ev.clientX - r.left, ev.clientY - r.top);
  }, { passive: false });

  var dragId = null, sx0 = 0, sy0 = 0, stx = 0, sty = 0;
  svg.addEventListener('pointerdown', function(ev) {
    dragId = ev.pointerId;
    sx0 = ev.clientX; sy0 = ev.clientY;
    lastDown.x = ev.clientX; lastDown.y = ev.clientY;
    stx = SV.tx; sty = SV.ty;
    svg.classList.add('dragging');
    try { svg.setPointerCapture(ev.pointerId); } catch (e) { /* 某些浏览器不支持捕获 */ }
    ev.preventDefault();
  });
  svg.addEventListener('pointermove', function(ev) {
    if (ev.pointerId !== dragId) return;
    SV.tx = stx + (ev.clientX - sx0); SV.ty = sty + (ev.clientY - sy0);
    applyTransform();
  });
  function endDrag(ev) {
    if (ev.pointerId === dragId) { dragId = null; svg.classList.remove('dragging'); }
  }
  svg.addEventListener('pointerup', endDrag);
  svg.addEventListener('pointercancel', endDrag);

  var pinch = null;
  svg.addEventListener('touchstart', function(ev) {
    if (ev.touches.length === 2) { pinch = dist2(ev.touches); }
  }, { passive: false });
  svg.addEventListener('touchmove', function(ev) {
    if (!pinch || ev.touches.length < 2) return;
    ev.preventDefault();
    zoomAtCenter(dist2(ev.touches) / pinch);
  }, { passive: false });
  svg.addEventListener('touchend', function(ev) {
    if (ev.touches.length < 2) pinch = null;
  }, { passive: false });
  function dist2(t) {
    return Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
  }

  /* ---------- 5.5 编辑模式（✎ 编辑 / ✔ 保存 / ✨ AI 修改；宿主经 postMessage 桥接） ---------- */
  var editMode = !!(document.body && document.body.getAttribute('data-lmn-edit') === '1');
  var selNode = null, pop = null, modal = null, aiBusy = false;

  function sendToHost(msg) {
    msg.lmn = 1;
    try { (window.parent || window).postMessage(msg, '*'); } catch (e) { /* 预览等无宿主场景忽略 */ }
  }
  function escHtml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function showToastMsg(m) {
    var old = document.querySelector('.lmn-toast');
    if (old) old.remove();
    var d = document.createElement('div');
    d.className = 'lmn-toast';
    d.textContent = m;
    document.body.appendChild(d);
    setTimeout(function() { if (d.parentNode) d.parentNode.removeChild(d); }, 2600);
  }
  function serializeUl() {
    var sb = ['<ul class="learnmind-map">'];
    (function ser(n) {
      sb.push('<li>' + escHtml(n.t));
      if (n.c.length) {
        sb.push('<ul>');
        for (var i = 0; i < n.c.length; i++) ser(n.c[i]);
        sb.push('</ul>');
      }
      sb.push('</li>');
    })(root);
    sb.push('</ul>');
    return sb.join('');
  }
  function applyUlText(s) {
    try {
      var tmp = document.createElement('div');
      tmp.innerHTML = s;
      var u = tmp.querySelector('ul.learnmind-map') || tmp.querySelector('ul');
      if (!u || !u.querySelector('li')) return false;
      if (u.className !== 'learnmind-map') u.setAttribute('class', 'learnmind-map');
      uid = 0;
      var nr = parseUl(u, 0);
      if (!nr.length) return false;
      root = nr[0];
      for (var i = 1; i < nr.length; i++) { nr[i].d = 1; nr[i]._p = root; root.c.push(nr[i]); }
      root._x = 20; root._y = 20;
      applyHidden(root, false);
      relayout();
      selNode = null; hidePop();
      drawAll();
      fitToScreen();
      return true;
    } catch (e) { return false; }
  }
  function enterEditMode() {
    if (editMode) return;
    editMode = true;
    updateEditBtns();
    showToastMsg('编辑模式：单击选中节点，双击改字');
  }
  function selectNode(n) {
    selNode = (selNode === n) ? null : n;
    drawAll();
    if (selNode) { buildPop(); refreshPop(); } else hidePop();
  }
  function hidePop() { if (pop) { pop.remove(); pop = null; } }
  function hideModal() { if (modal) { modal.remove(); modal = null; } }
  function buildPop() {
    hidePop();
    pop = document.createElement('div');
    pop.className = 'lmn-pop';
    [['改名', 'rename'], ['＋子', 'kid'], ['＋兄弟', 'sib'], ['↑', 'up'], ['↓', 'down'], ['升级', 'promo'], ['降级', 'demo'], ['删除', 'del']].forEach(function(it) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = it[0];
      b.setAttribute('aria-label', it[1]);
      b.addEventListener('click', function() { popAction(it[1]); });
      pop.appendChild(b);
    });
    document.body.appendChild(pop);
  }
  function refreshPop() {
    if (!selNode || !pop) return;
    var r = document.querySelector('.lmn-sel');
    var g = r ? r.parentNode : null;
    if (!g) return;
    var rr = g.getBoundingClientRect();
    var w = Math.min(300, window.innerWidth - 16);
    var left = Math.max(8, Math.min(rr.left + rr.width / 2 - w / 2, window.innerWidth - w - 8));
    var top = rr.top - 54;
    if (top < 8) top = rr.bottom + 12;
    pop.style.maxWidth = w + 'px';
    pop.style.left = Math.round(left) + 'px';
    pop.style.top = Math.round(top) + 'px';
  }
  function afterTreeChange() {
    applyHidden(root, false);
    relayout();
    drawAll();
    if (selNode) refreshPop(); else hidePop();
  }
  function reDepth(n, d) {
    n.d = d;
    for (var i = 0; i < n.c.length; i++) reDepth(n.c[i], d + 1);
  }
  function popAction(act) {
    var n = selNode;
    if (!n) return;
    var p = n._p;
    if (act === 'rename') { openNodeText(n); return; }
    if (act === 'kid') {
      if (n.d >= 3) { showToastMsg('最多 4 层，不能继续加子节点'); return; }
      var kid = { id: ++uid, t: '新节点', d: n.d + 1, c: [], hidden: false, collapsed: false, _p: n };
      n.c.push(kid);
      afterTreeChange();
      selNode = kid;
      drawAll();
      refreshPop();
      openNodeText(kid);
      return;
    }
    if (act === 'sib') {
      if (!p) { showToastMsg('中心主题没有同级节点'); return; }
      var sib = { id: ++uid, t: '新节点', d: n.d, c: [], hidden: false, collapsed: false, _p: p };
      p.c.splice(p.c.indexOf(n) + 1, 0, sib);
      afterTreeChange();
      selNode = sib;
      drawAll();
      refreshPop();
      openNodeText(sib);
      return;
    }
    if (act === 'up' || act === 'down') {
      if (!p) { showToastMsg('已是第一个节点'); return; }
      var a = p.c.indexOf(n), b = a + (act === 'up' ? -1 : 1);
      if (b < 0 || b >= p.c.length) { showToastMsg(act === 'up' ? '已在最前' : '已在最后'); return; }
      p.c[a] = p.c[b]; p.c[b] = n;
      afterTreeChange();
      return;
    }
    if (act === 'promo') {
      if (!p || !p._p) { showToastMsg('已是最外层'); return; }
      var gp = p._p;
      p.c.splice(p.c.indexOf(n), 1);
      gp.c.splice(gp.c.indexOf(p) + 1, 0, n);
      n._p = gp;
      reDepth(n, gp.d + 1);
      afterTreeChange();
      return;
    }
    if (act === 'demo') {
      if (!p) { showToastMsg('中心主题不能降级'); return; }
      var i3 = p.c.indexOf(n);
      if (i3 === 0) { showToastMsg('没有可挂靠的上一节点'); return; }
      var prev = p.c[i3 - 1];
      if (prev.d >= 3) { showToastMsg('最多 4 层，不能降级'); return; }
      p.c.splice(i3, 1);
      prev.c.push(n);
      n._p = prev;
      reDepth(n, prev.d + 1);
      afterTreeChange();
      return;
    }
    if (act === 'del') {
      if (!p) { showToastMsg('不能删除中心主题'); return; }
      var label = n.t.slice(0, 12) + (n.t.length > 12 ? '…' : '');
      openConfirm('删除“' + label + '”及全部子节点？', function() {
        p.c.splice(p.c.indexOf(n), 1);
        selNode = null;
        afterTreeChange();
        hidePop();
      });
      return;
    }
  }
  function openNodeText(n) {
    var mask = document.createElement('div');
    mask.className = 'lmn-mask';
    var m = document.createElement('div');
    m.className = 'lmn-modal';
    m.innerHTML = '<div class="lmn-mtitle">编辑节点文字</div><textarea rows="3" placeholder="节点文字"></textarea><div class="lmn-mrow"><button type="button" class="lmn-cancel">取消</button><button type="button" class="lmn-ok">确定</button></div>';
    var ta = m.querySelector('textarea');
    ta.value = n.t;
    var ok = function() {
      var v = ta.value.replace(/s+/g, ' ').trim();
      hideModal();
      if (!v) { showToastMsg('节点文字不能为空'); return; }
      n.t = v.slice(0, 40);
      n._m = false;
      relayout();
      drawAll();
      if (selNode) refreshPop();
    };
    m.querySelector('.lmn-cancel').addEventListener('click', hideModal);
    m.querySelector('.lmn-ok').addEventListener('click', ok);
    ta.addEventListener('keydown', function(ev) {
      if (ev.key === 'Enter' && !ev.shiftKey) { ev.preventDefault(); ok(); }
      else if (ev.key === 'Escape') { ev.preventDefault(); hideModal(); }
    });
    mask.appendChild(m);
    document.body.appendChild(mask);
    modal = mask;
    setTimeout(function() { ta.focus(); ta.select(); }, 40);
  }
  function openConfirm(text, onYes) {
    var mask = document.createElement('div');
    mask.className = 'lmn-mask';
    var m = document.createElement('div');
    m.className = 'lmn-modal';
    m.innerHTML = '<div class="lmn-mtitle"></div><div class="lmn-mrow"><button type="button" class="lmn-cancel">取消</button><button type="button" class="lmn-danger">删除</button></div>';
    m.querySelector('.lmn-mtitle').textContent = text;
    m.querySelector('.lmn-cancel').addEventListener('click', hideModal);
    m.querySelector('.lmn-danger').addEventListener('click', function() { hideModal(); onYes(); });
    mask.appendChild(m);
    document.body.appendChild(mask);
    modal = mask;
  }
  function openAiPanel() {
    if (aiBusy) return;
    var mask = document.createElement('div');
    mask.className = 'lmn-mask';
    var m = document.createElement('div');
    m.className = 'lmn-modal';
    m.innerHTML = '<div class="lmn-mtitle">AI 辅助修改</div><textarea rows="4" placeholder="例如：给「学习方法」分支补充 3 条做法；把「复习」改为从属于「计划」。"></textarea><div class="lmn-mrow"><button type="button" class="lmn-cancel">取消</button><button type="button" class="lmn-ok">让 AI 修改</button></div>';
    var ta = m.querySelector('textarea');
    var btn = m.querySelector('.lmn-ok');
    var submit = function() {
      var ins = ta.value.trim();
      if (!ins) { showToastMsg('请输入修改指令'); return; }
      aiBusy = true;
      btn.disabled = true;
      btn.textContent = '修改中…';
      hideModal();
      showToastMsg('AI 修改中，稍候…');
      sendToHost({ type: 'ai-request', instruction: ins.slice(0, 200), ul: serializeUl() });
    };
    m.querySelector('.lmn-cancel').addEventListener('click', hideModal);
    btn.addEventListener('click', submit);
    ta.addEventListener('keydown', function(ev) {
      if (ev.key === 'Enter' && !ev.shiftKey) { ev.preventDefault(); submit(); }
      else if (ev.key === 'Escape') { ev.preventDefault(); hideModal(); }
    });
    mask.appendChild(m);
    document.body.appendChild(mask);
    modal = mask;
    setTimeout(function() { ta.focus(); }, 40);
  }
  window.addEventListener('message', function(ev) {
    var d = ev.data;
    if (!d || typeof d !== 'object' || d.lmn !== 1) return;
    if (d.type === 'ai-result') {
      aiBusy = false;
      hideModal();
      if (d.ok && typeof d.ul === 'string') {
        if (applyUlText(d.ul)) showToastMsg('AI 修改已应用到画布，点「✔ 保存」生效');
        else showToastMsg('AI 结果无法解析，请重试');
      } else {
        showToastMsg(d.error || 'AI 修改失败，请重试');
      }
    }
  });
  function updateEditBtns() {
    saveBtn.style.display = editMode ? '' : 'none';
    aiBtn.style.display = editMode ? '' : 'none';
  }
  function toolbarBtn(icon, label, onClick) {
    var b = document.createElement('button');
    b.type = 'button';
    b.textContent = icon;
    b.setAttribute('aria-label', label);
    b.addEventListener('click', onClick);
    return b;
  }
  var editBtn = toolbarBtn('✎', '编辑导图', enterEditMode);
  tb.appendChild(editBtn);
  var saveBtn = toolbarBtn('✔', '保存并退出编辑', function() {
    sendToHost({ type: 'save', ul: serializeUl() });
    showToastMsg('已发送保存，正在刷新视图…');
  });
  tb.appendChild(saveBtn);
  var aiBtn = toolbarBtn('✨', 'AI 辅助修改', openAiPanel);
  tb.appendChild(aiBtn);
  updateEditBtns();
  if (editMode) {
    setTimeout(function() { selectNode(root); }, 60);
  }

  /* ---------- 6. 启动 ---------- */
  root._x = 20; root._y = 20;
  relayout();
  drawAll();
  fitToScreen();
})();
<\/script>`}function t(t,n){return e(`<!doctype html>
<html>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
</head>
<body`+(n?.edit?` data-lmn-edit="1"`:``)+`>
`+t+`
</body>
</html>`)}export{e as n,t};