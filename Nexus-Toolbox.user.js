// ==UserScript==
// @name         Nexus Toolbox(For EU)
// @namespace    goodwe.nexus.toolbox
// @version      1.1.6
// @description  Nexus EU 常用增强工具：库存可用量、预留单、挪库存、新增预留单、OA 下载、发票明细、发票查询、导航页定制；各项功能可在 ⚙ 面板独立开关。
// @author       Ryan
// @icon         data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NCA2NCIgd2lkdGg9IjY0IiBoZWlnaHQ9IjY0Ij48cmVjdCB3aWR0aD0iNjQiIGhlaWdodD0iNjQiIHJ4PSIxNCIgZmlsbD0iIzQwOWVmZiIvPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDgsOCkgc2NhbGUoMikiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmZmZmZiIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxjaXJjbGUgY3g9IjEyIiBjeT0iMTIiIHI9IjMiLz48cGF0aCBkPSJNMTkuNCAxNWExLjY1IDEuNjUgMCAwIDAgLjMzIDEuODJsLjA2LjA2YTIgMiAwIDAgMSAwIDIuODMgMiAyIDAgMCAxLTIuODMgMGwtLjA2LS4wNmExLjY1IDEuNjUgMCAwIDAtMS44Mi0uMzMgMS42NSAxLjY1IDAgMCAwLTEgMS41MVYyMWEyIDIgMCAwIDEtMiAyIDIgMiAwIDAgMS0yLTJ2LS4wOUExLjY1IDEuNjUgMCAwIDAgOSAxOS40YTEuNjUgMS42NSAwIDAgMC0xLjgyLjMzbC0uMDYuMDZhMiAyIDAgMCAxLTIuODMgMCAyIDIgMCAwIDEgMC0yLjgzbC4wNi0uMDZhMS42NSAxLjY1IDAgMCAwIC4zMy0xLjgyIDEuNjUgMS42NSAwIDAgMC0xLjUxLTFIM2EyIDIgMCAwIDEtMi0yIDIgMiAwIDAgMSAyLTJoLjA5QTEuNjUgMS42NSAwIDAgMCA0LjYgOWExLjY1IDEuNjUgMCAwIDAtLjMzLTEuODJsLS4wNi0uMDZhMiAyIDAgMCAxIDAtMi44MyAyIDIgMCAwIDEgMi44MyAwbC4wNi4wNmExLjY1IDEuNjUgMCAwIDAgMS44Mi4zM0g5YTEuNjUgMS42NSAwIDAgMCAxLTEuNTFWM2EyIDIgMCAwIDEgMi0yIDIgMiAwIDAgMSAyIDJ2LjA5YTEuNjUgMS42NSAwIDAgMCAxIDEuNTEgMS42NSAxLjY1IDAgMCAwIDEuODItLjMzbC4wNi0uMDZhMiAyIDAgMCAxIDIuODMgMCAyIDIgMCAwIDEgMCAyLjgzbC0uMDYuMDZhMS42NSAxLjY1IDAgMCAwLS4zMyAxLjgyVjlhMS42NSAxLjY1IDAgMCAwIDEuNTEgMUgyMWEyIDIgMCAwIDEgMiAyIDIgMiAwIDAgMS0yIDJoLS4wOWExLjY1IDEuNjUgMCAwIDAtMS41MSAxeiIvPjwvZz48L3N2Zz4=
// @match        https://crm.goodwe.com:2001/*
// @run-at       document-end
// @grant        GM_xmlhttpRequest
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_deleteValue
// @grant        unsafeWindow
// @connect      oa.goodwe.com
// @connect      its.goodwe.com
// @connect      open.feishu.cn
// @updateURL    https://cdn.jsdelivr.net/gh/1274706509/Nexus-Toolbox@main/Nexus-Toolbox.meta.js
// @downloadURL  https://cdn.jsdelivr.net/gh/1274706509/Nexus-Toolbox@main/Nexus-Toolbox.user.js
// ==/UserScript==

(function () {
  'use strict';

  const PAGE_WIN = (() => {
    try { return (typeof unsafeWindow !== 'undefined' && unsafeWindow) ? unsafeWindow : window; }
    catch (e) { return window; }
  })();

  const SETTINGS_KEY = 'goodwe_nexus_toolbox_settings';
  const LEGACY_KEY   = 'goodwe_gw_settings';   // 旧「Nexus tool」的设置键，用于一次性迁移

  const DEFAULTS = {
    enabled: true,                 // 总开关：关掉后脚本完全不介入页面（⚠ 齿轮仍保留，否则没法再打开）
    'stock.autoOrg': true,         // 库存可用量：自动选择库存组织
    'stock.autoFilter': true,      // 库存可用量：自动筛选可用量
    'stock.sortOptimize': true,    // 库存可用量：排序优化（按预计入库时间整体排序）
    'stock.summary': true,         // 库存可用量：物料库存汇总（在库/在途/在制）
    'stock.geOnly': true,          // 库存可用量汇总：只统计仓库名称含 GE 的仓库
    'stock.wideWarehouse': true,   // 库存可用量：放宽「仓库名称」列
    'res.hideZeroQty': true,       // 预留明细：隐藏预留数量为0的行
    'res.weekTooltip': true,       // 预留单详情：预计入库时间悬停显示 ISO 周数
    'res.statusFilter': true,      // 预留明细：库存状态客户端筛选
    'move.crossMove': true,        // 预留明细：「挪用公共库存」按钮
    'move.warehouseBypass': true,  // 跨库挪单：未选仓库免校验 + 去掉必填红星
    'create.addRowBeta': true,     // 新增预留单：「添加行Beta」（用 page 接口跨仓库加明细行）
    'copy.upgrade': true,          // 预留单/实单备货：「复制」升级为 复制主表/复制全部
    'res.invoice': true,           // 预留单详情：「发票明细」标签页
    'res.oaLink': true,            // 预留单详情：OA 中找到订单时，点击单号旁的 OA 图标在新标签页打开 OA 订单
    'invoice.query': true,         // CRM 左侧菜单：「发票查询」（飞书文档搜索与下载）
    'nav.hidden': '[]',            // 导航页定制：隐藏的导航项 key 列表（JSON 数组）
    'nav.order': '[]',             // 导航页定制：导航项顺序 key 列表（JSON 数组）
    'oa.download': true,           // 预留单详情：OA 下载（PI/BPO），仅在 OA 搜索到该订单时显示
    'oa.username': '',             // OA 登录账号（与设置一起存本地，脚本更新后仍保留）
    'oa.password': '',             // OA 登录密码（与设置一起存本地，脚本更新后仍保留）
    'update.autoCheck': true,      // 启动时自动检查更新（每 24h 最多一次）
    'update.lastCheckAt': 0,       // 上次检查更新时间戳
    'update.latestVersion': '',    // 上次查到的远端版本（用来点 ⚙ 红点 / 跨页面提示）
    orgName: 'GoodWe Europe GmbH',
    betaOrgCode: '',                // 添加行Beta 上次选的库存组织 code；空 = 未选择（不按名称/旧 code 猜默认）
    defaultMaterial: 'NBG8000-07-00P',
    pageSize: '50',
  };

  function loadSettings() {
    const out = Object.assign({}, DEFAULTS);
    try {
      const raw = PAGE_WIN.localStorage.getItem(LEGACY_KEY);
      if (raw) {
        const old = JSON.parse(raw) || {};
        if (old.autoFilter !== undefined) out['stock.autoFilter'] = !!old.autoFilter;
        if (old.globalSort !== undefined) out['stock.sortOptimize'] = !!old.globalSort;
        if (old.showZeroQty !== undefined) out['res.hideZeroQty'] = !old.showZeroQty;
        ['orgName', 'defaultMaterial', 'pageSize'].forEach((k) => {
          if (old[k] !== undefined) out[k] = old[k];
        });
      }
    } catch (e) { /* 忽略 */ }
    try {
      const raw = PAGE_WIN.localStorage.getItem(SETTINGS_KEY);
      if (raw) {
        const cur = JSON.parse(raw) || {};
        Object.keys(DEFAULTS).forEach((k) => { if (cur[k] !== undefined) out[k] = cur[k]; });
      }
    } catch (e) { /* 忽略 */ }
    return out;
  }

  const S = loadSettings();

  function saveSettings() {
    try { PAGE_WIN.localStorage.setItem(SETTINGS_KEY, JSON.stringify(S)); } catch (e) { /* 忽略 */ }
  }

  const featureOn = (k) => !!S.enabled && !!S[k];

  const API_BASE  = 'https://crm.goodwe.com:2001/admin-api';
  const TENANT_ID = '1';
  const MAX_OFFER = '9999999';    // 可用量筛选上界（与抓包一致）
  const STOCK_FILTER_MIN = '1';       // 自动筛选可用量固定下界，不再由用户配置
  const STOCK_FILTER_MAX = '999999';  // 自动筛选可用量固定上界

  const ORG_DICT_TYPE = 'crm_sales_organization';
  let orgOptionsLoading = null;

  function toOrgOption(item) {
    if (!item || item.value == null || String(item.value) === '') return null;
    return { code: String(item.value), name: String(item.label == null ? '' : item.label) };
  }

  async function fetchOrgOptions() {
    if (orgOptionsLoading) return orgOptionsLoading;
    orgOptionsLoading = api('GET', API_BASE + '/system/dict-data/simple-list').then((j) => {
      const list = (j && j.data || [])
        .filter((d) => d && d.dictType === ORG_DICT_TYPE)
        .map(toOrgOption)
        .filter(Boolean);
      if (!list.length) throw new Error('库存组织字典（' + ORG_DICT_TYPE + '）为空');
      return list;
    }).finally(() => { orgOptionsLoading = null; });
    return orgOptionsLoading;
  }

  function orgNameOf(code, options) {
    const key = String(code == null ? '' : code);
    const hit = (options || []).find((o) => o.code === key);
    return hit ? hit.name : '';
  }

  const sleep = (win, ms) => new Promise((resolve) => win.setTimeout(resolve, ms));

  function waitFor(win, getter, timeout = 15000) {
    const end = Date.now() + timeout;
    return (async () => {
      while (Date.now() < end) {
        const value = getter();
        if (value) return value;
        await sleep(win, 60);
      }
      throw new Error('等待页面控件超时');
    })();
  }

  function visible(el) { return !!el && el.getClientRects().length > 0; }

  function click(win, el) {
    el.dispatchEvent(new win.MouseEvent('click', { bubbles: true, cancelable: true, view: win }));
  }

  function setInputValue(win, input, value) {
    const setter = Object.getOwnPropertyDescriptor(win.HTMLInputElement.prototype, 'value').set;
    setter.call(input, value);
    input.dispatchEvent(new win.Event('input', { bubbles: true }));
    input.dispatchEvent(new win.Event('change', { bubbles: true }));
  }

  function escHtml(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
    }[c]));
  }

  function pad2(n) { return String(n).padStart(2, '0'); }
  function todayStr() { const d = new Date(); return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`; }
  function newReservationNo() { return 'TS' + Date.now(); }

  function fmtDate(v) {
    if (v == null || v === '') return null;
    if (typeof v === 'number') { const d = new Date(v); return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`; }
    return String(v);
  }
  function strOrNull(v) { return (typeof v === 'string' && v.trim() !== '') ? v : null; }

  function decodeStored(key) {
    try {
      const value = JSON.parse(PAGE_WIN.localStorage.getItem(key));
      if (!value) return '';
      const raw = value.v;
      if (typeof raw !== 'string') return raw == null ? '' : String(raw);
      try { return JSON.parse(raw); } catch (e) { return raw; }
    } catch (e) { return ''; }
  }

  function getAccessToken() {
    if (PAGE_WIN.localStorage.getItem('ACCESS_TOKEN')) return decodeStored('ACCESS_TOKEN');
    try {
      const raw = PAGE_WIN.localStorage.getItem('ACCESS_TOKEN') || '';
      if (!raw) return '';
      const obj = JSON.parse(raw);
      if (obj && obj.v !== undefined) { const t = JSON.parse(obj.v); return typeof t === 'string' ? t : String(t); }
      return raw.replace(/^"|"$/g, '');
    } catch (e) { return ''; }
  }

  async function api(method, path, body, retried) {
    const headers = {
      Authorization: 'Bearer ' + getAccessToken(),
      'tenant-id': TENANT_ID,
      'Content-Type': 'application/json',
    };
    const opts = { method: method, headers: headers, credentials: 'include' };
    if (body !== undefined) opts.body = JSON.stringify(body);
    const res = await PAGE_WIN.fetch(path, opts);
    let j; const text = await res.text();
    try { j = JSON.parse(text); } catch (e) { j = { raw: text, code: -1 }; }
    if (res.status >= 400) throw new Error('HTTP ' + res.status + ': ' + text.slice(0, 300));
    if (j && j.code !== 0) {
      if (j.code === 401 && !retried && method === 'GET') {
        await new Promise((resolve) => setTimeout(resolve, 500));
        return api(method, path, body, true);
      }
      throw new Error('接口返回code=' + j.code + ' msg=' + (j.msg || '') + ' ' + JSON.stringify(j).slice(0, 200));
    }
    return j;
  }

  const TARGET_RE      = /stock-availability/;          // 库存可用量页
  const RESERVATION_RE = /crm\/reservation\/detail\//;  // 预留单详情页
  const CREATE_RE      = /crm\/reservation\/(create|edit)\b/;  // 新增/编辑预留单页（含「添加行」）

  const HIDE_CSS = [
    '.el-select-dropdown, .el-popper, .el-overlay, .el-dialog {',
    '  visibility: hidden !important;',
    '  pointer-events: none !important;',
    '}',
  ].join('\n');

  function silentCss(includeDialog) {
    return includeDialog ? HIDE_CSS : HIDE_CSS.replace(/,\s*\.el-dialog\s*\{/, ' {');
  }

  function hidePopups(doc) {
    const head = doc.head || doc.documentElement;
    const style = head.querySelector('#gw-silent-style');
    if (style) return;
    const el = doc.createElement('style');
    el.id = 'gw-silent-style';
    el.textContent = silentCss(!PAGE_WIN.__gwBypassActive);
    head.appendChild(el);
  }

  function restorePopups(doc) {
    const style = doc.querySelector('#gw-silent-style');
    if (style) style.remove();
  }

  function setBypassActive(on) {
    PAGE_WIN.__gwBypassActive = !!on;
    const style = document.getElementById('gw-silent-style');
    if (style) style.textContent = silentCss(!on);
  }
  setBypassActive(false);

  function installGlobalArrivalSort(win, doc) {
    if (win.__gwGlobalArrivalSort) return win.__gwGlobalArrivalSort;
    const state = {
      baseUrl: null,
      rows: [],
      direction: 'asc',
      active: false,
      loading: null,
      hooked: false,
      epoch: 0,   // 每次加载递增，用于丢弃被更新搜索取代的过期结果
    };
    win.__gwGlobalArrivalSort = state;

    const rank = (type) => {
      if (type === '在库') return 0;
      if (type === '在途') return 1;
      if (type === '专项-在途') return 1;
      if (type === '在制') return 3;
      if (type === '实单') return 4;
      if (type === '专项') return 5;
      return 6;
    };

    const dateValue = (row) => row.expectStockTime == null ? null : Number(row.expectStockTime);

    function compare(a, b) {
      const ra = rank(a.type); const rb = rank(b.type);
      if (ra !== rb) return ra - rb;
      if (ra !== 1) return 0;
      const da = dateValue(a); const db = dateValue(b);
      if (da == null && db == null) return 0;
      if (da == null) return state.direction === 'asc' ? 1 : -1;
      if (db == null) return state.direction === 'asc' ? -1 : 1;
      return (da - db) * (state.direction === 'asc' ? 1 : -1);
    }

    let tableDataRef = { el: null, inst: null };

    function findReactiveTableData(tableEl) {
      // 只缓存组件实例，不缓存 props.data 数组本身：Vue 更新时可能换成新数组，旧引用会失效。
      let inst = tableDataRef.el === tableEl ? tableDataRef.inst : null;
      if (!inst || inst.isUnmounted) {
        inst = null;
        const appEl = doc.querySelector('#app');
        const app = appEl && appEl.__vue_app__;
        const root = app && app._container && app._container._vnode;
        if (!root) return null;
        const stack = [root];
        const seen = new WeakSet();
        let visited = 0;
        while (stack.length && visited < 400000) {
          const vn = stack.pop(); visited++;
          if (!vn || typeof vn !== 'object' || seen.has(vn)) continue;
          seen.add(vn);
          const comp = vn.component;
          if (comp) {
            const nm = (comp.type && (comp.type.__name || comp.type.name)) || '';
            if (nm === 'ElTable' && comp.vnode && comp.vnode.el === tableEl) { inst = comp; break; }
            if (comp.subTree) stack.push(comp.subTree);
          }
          const ch = vn.children;
          if (Array.isArray(ch)) { for (let i = 0; i < ch.length; i++) stack.push(ch[i]); }
          else if (ch && typeof ch === 'object' && typeof ch.default === 'function') {
            try { const r = ch.default(); if (Array.isArray(r)) for (let j = 0; j < r.length; j++) stack.push(r[j]); } catch (e) { /* 忽略 */ }
          }
          if (vn.dynamicChildren) { for (let k = 0; k < vn.dynamicChildren.length; k++) stack.push(vn.dynamicChildren[k]); }
          if (vn.suspense && vn.suspense.activeBranch) stack.push(vn.suspense.activeBranch);
        }
        tableDataRef = { el: tableEl, inst: inst };
      }
      const data = inst && inst.props && inst.props.data;
      return Array.isArray(data) ? data : null;
    }

    function render() {
      if (!TARGET_RE.test(win.location.href)) return;
      if (!featureOn('stock.sortOptimize')) return;
      if (!state.active || !state.rows.length) return;
      const table = [...doc.querySelectorAll('.el-table')]
        .find((item) => [...item.querySelectorAll('th')]
          .some((th) => th.textContent.trim().startsWith('预计入库时间')));
      if (!table) return;
      const pageInput = [...doc.querySelectorAll('input')]
        .find((item) => item.type === 'number' && item.getAttribute('aria-label') === '页');
      const page = Math.max(1, Number(pageInput?.value || 1));
      const sizeText = [...doc.querySelectorAll('*')]
        .find((item) => /^\d+条\/页$/.test(item.textContent.trim()));
      const size = Number(sizeText?.textContent.match(/\d+/)?.[0] || 10);
      const pageRows = state.rows.slice((page - 1) * size, page * size);
      if (!pageRows.length) return;
      const data = findReactiveTableData(table);
      if (!Array.isArray(data) || data.length !== pageRows.length) return;   // 表格还没渲染出这一页，等下一次 DOM 更新
      const byId = new Map();
      data.forEach((row) => { if (row && row.id != null) byId.set(String(row.id), row); });
      let same = true;
      for (let i = 0; i < pageRows.length; i++) {
        const wantId = String(pageRows[i].id);
        if (!byId.has(wantId)) return;   // 仍是别的分页/旧数据，不抢改
        if (String(data[i] && data[i].id) !== wantId) same = false;
      }
      if (same) return;
      // 以前是直接覆盖 .cell 的 textContent：会把「主键ID」的 <a> 链接冲掉（所以有的蓝有的不蓝），
      // 而且点击事件仍绑定在原行上。现在改为重排表格真正使用的响应式 data，由 Vue 重新渲染，
      // 链接颜色、tooltip 与行内操作都会对应到排序后正确的行。
      const ordered = pageRows.map((row) => byId.get(String(row.id)));
      data.splice(0, data.length, ...ordered);
    }

    async function loadAll() {
      if (!state.baseUrl) return;
      const loadToken = ++state.epoch; // 本次加载令牌；更新的搜索会用新令牌，从而丢弃本次结果
      state.loading = (async () => {
        try {
          const base = new URL(state.baseUrl, win.location.origin);
          base.searchParams.delete('pageNo'); base.searchParams.delete('pageSize');
          base.searchParams.delete('sortingFields[0].field');
          base.searchParams.delete('sortingFields[0].order');
          const token = decodeStored('ACCESS_TOKEN');
          const tenant = decodeStored('tenantId') || '1';
          const request = async (page) => {
            const url = new URL(base);
            url.searchParams.set('pageNo', String(page));
            url.searchParams.set('pageSize', '100');
            const response = await win.fetch(url, {
              headers: { Authorization: `Bearer ${token}`, 'tenant-id': tenant },
            });
            const json = await response.json();
            if (json.code !== 0) throw new Error(json.msg || '库存数据请求失败');
            return json.data;
          };
          const first = await request(1);
          if (state.epoch !== loadToken) return; // 已被更新的搜索取代，丢弃过期结果
          if (!first.total || !first.list?.length) { state.rows = []; return; }
          const pages = Math.ceil(first.total / first.list.length);
          const rest = await Promise.all(Array.from({ length: Math.max(0, pages - 1) }, (_, i) => request(i + 2)));
          if (state.epoch !== loadToken) return; // 已被更新的搜索取代，丢弃过期结果
          state.rows = [first, ...rest].flatMap((item) => item.list).sort(compare);
          render();
        } finally {
          if (state.epoch === loadToken) state.loading = null;
        }
      })().catch((error) => {
        if (state.epoch === loadToken) state.loading = null;
        console.warn('[Nexus 排序优化]', error);
      });
      return state.loading;
    }

    const originalOpen = win.XMLHttpRequest.prototype.open;
    const queryKey = (url) => {
      try {
        const parsed = new URL(url, win.location.origin);
        parsed.searchParams.delete('pageNo');
        parsed.searchParams.delete('pageSize');
        parsed.searchParams.delete('sortingFields[0].field');
        parsed.searchParams.delete('sortingFields[0].order');
        return `${parsed.pathname}?${parsed.searchParams.toString()}`;
      } catch (e) { return String(url); }
    };
    const hasFilters = (url) => {
      try {
        const p = new URL(url, win.location.origin);
        return ['orgCode', 'materialNo', 'columnFilters', 'warehouseName', 'batchNo']
          .some((key) => p.searchParams.has(key));
      } catch (e) { return true; }
    };
    win.XMLHttpRequest.prototype.open = function (...args) {
      const url = String(args[1] || '');
      if (url.includes('/admin-api/crm/stock-availability/page')) {
        const nextQueryKey = queryKey(url);
        const changed = state.baseUrl && state.queryKey !== nextQueryKey;
        state.baseUrl = url;
        state.queryKey = nextQueryKey;
        if (changed) {
          state.active = false;
          state.rows = [];
          if (hasFilters(url) && !(win.__gwFilterState && win.__gwFilterState.running)) {
            state.activate();
          }
        }
      }
      return originalOpen.apply(this, args);
    };

    const observer = new win.MutationObserver(() => render());
    observer.observe(doc.body, { childList: true, subtree: true });
    state.hooked = true;
    state.activate = () => { state.active = true; return loadAll(); };

    const bind = () => {
      if (!featureOn('stock.sortOptimize')) return;
      if (!TARGET_RE.test(win.location.href)) return;
      const header = [...doc.querySelectorAll('th')]
        .find((th) => th.textContent.trim().startsWith('预计入库时间'));
      const target = header?.querySelector('.column-filter-sort');
      if (!target || target.dataset.gwBound) return;
      target.dataset.gwBound = '1';
      target.addEventListener('click', async (event) => {
        event.preventDefault(); event.stopImmediatePropagation();
        if (!featureOn('stock.sortOptimize')) return;
        if (state.active) state.direction = state.direction === 'asc' ? 'desc' : 'asc';
        state.active = true;
        await loadAll();
        state.rows.sort(compare); render();
      }, true);
    };
    new win.MutationObserver(bind).observe(doc.body, { childList: true, subtree: true });
    bind();
    state.bind = bind;
    state.render = render;
    return state;
  }

  function initializeMaterialNo(win, doc) {
    const input = [...doc.querySelectorAll('input')]
      .find((item) => item.placeholder === '请输入物料编码');
    if (input && !input.value.trim()) setInputValue(win, input, S.defaultMaterial);
  }

  async function selectOrganization(win, doc) {
    if (!S.orgName) throw new Error('未配置库存组织，请先在 ⚙ 面板选择');
    const formItem = await waitFor(win, () => [...doc.querySelectorAll('.el-form-item')]
      .find((item) => item.textContent.includes('库存组织编码')));
    const select = formItem.querySelector('.el-select');
    if (!select) throw new Error('找不到库存组织编码下拉框');

    const selectedText = select.querySelector('.el-select__selected-item');
    if (selectedText?.textContent.trim() === S.orgName) return;

    click(win, select.querySelector('.el-select__wrapper') || select);
    const option = await waitFor(win, () => [...doc.querySelectorAll('.el-select-dropdown__item')]
      .find((item) => visible(item) && item.textContent.trim() === S.orgName));
    click(win, option);
    await waitFor(win, () => select.textContent.includes(S.orgName));
  }

  async function filterAvailability(win, doc) {
    const header = await waitFor(win, () => [...doc.querySelectorAll('th')]
      .find((th) => th.textContent.trim().startsWith('可用量')));
    const filterIcon = header.querySelector('.column-filter-sort__filter-icon');
    if (!filterIcon) throw new Error('找不到可用量筛选按钮');
    click(win, filterIcon);

    const minInput = await waitFor(win, () => [...doc.querySelectorAll('input[placeholder="最小值"]')].find(visible));
    const maxInput = await waitFor(win, () => [...doc.querySelectorAll('input[placeholder="最大值"]')].find(visible));
    setInputValue(win, minInput, STOCK_FILTER_MIN);
    setInputValue(win, maxInput, STOCK_FILTER_MAX);

    const popup = minInput.closest('.el-popper') || minInput.parentElement?.parentElement;
    const confirm = [...(popup || doc).querySelectorAll('button')]
      .find((button) => button.textContent.trim() === '确认' && visible(button));
    if (!confirm) throw new Error('找不到可用量筛选确认按钮');
    click(win, confirm);
  }

  async function runAutomation(win, doc, state) {
    if (win.__gwFilterState !== state) return;
    state.running = true;
    hidePopups(doc);
    try {
      if (featureOn('stock.autoFilter')) initializeMaterialNo(win, doc);
      if (featureOn('stock.autoOrg')) {
        await selectOrganization(win, doc);
        if (win.__gwFilterState !== state) return;
      }
      if (featureOn('stock.autoFilter')) {
        await filterAvailability(win, doc);
        if (win.__gwFilterState !== state) return;
      }
      if (featureOn('stock.sortOptimize')) installGlobalArrivalSort(win, doc);
      const search = [...doc.querySelectorAll('button')]
        .find((button) => button.textContent.trim() === '搜索' && visible(button));
      if (search) click(win, search);
      await sleep(win, 400); // 搜索请求发出后再恢复浮层
      if (win.__gwFilterState !== state) return;
      if (featureOn('stock.sortOptimize') && win.__gwGlobalArrivalSort) {
        await win.__gwGlobalArrivalSort.activate();
      }
      restorePopups(doc);
      state.running = false;
      state.done = true;
    } catch (error) {
      if (win.__gwFilterState !== state) return;
      state.running = false;
      state.done = false;
      restorePopups(doc);
      console.warn('[Nexus 自动筛选]', error);
    }
  }

  const SUMMARY_ID = 'gnx-stock-summary';
  const SUMMARY_TYPES = ['在库', '在途', '在制'];

  function summaryState(win) {
    if (!win.__gnxStockSummary) {
      win.__gnxStockSummary = {
        installed: false,
        seq: 0,
        data: null,        // 最近一次「搜索」的结果：{ materialNo, orgName, orgCode, ge, all }
        lastReq: null,     // 页面自身搜索请求里的 { materialNo, orgCode }（组织字典取不到时兜底）
        orgOptions: null,  // 组织字典缓存（name → code）
      };
    }
    return win.__gnxStockSummary;
  }

  function fmtQty(n) {
    const v = Number(n || 0);
    return new Intl.NumberFormat('zh-CN', { maximumFractionDigits: 2 }).format(v);
  }

  function readStockForm(doc) {
    const input = [...doc.querySelectorAll('input')]
      .find((item) => item.placeholder === '请输入物料编码');
    const materialNo = input ? String(input.value || '').trim() : '';
    const formItem = [...doc.querySelectorAll('.el-form-item')]
      .find((item) => item.textContent.includes('库存组织编码'));
    const select = formItem ? formItem.querySelector('.el-select') : null;
    let orgName = '';
    if (select) {
      const texts = [...select.querySelectorAll('.el-select__selected-item')]
        .filter((item) => !item.classList.contains('is-transparent'))
        .map((item) => item.textContent.trim())
        .filter((text) => text && !/^请选择/.test(text));
      orgName = texts.length ? texts[texts.length - 1] : '';
    }
    return { input: input, materialNo: materialNo, orgName: orgName };
  }

  async function resolveSummaryOrg(state, orgName, materialNo) {
    if (!state.orgOptions) {
      try { state.orgOptions = await fetchOrgOptions(); } catch (e) { state.orgOptions = null; }
    }
    const options = state.orgOptions || [];
    const last = state.lastReq && state.lastReq.materialNo === materialNo ? state.lastReq : null;
    if (!orgName) return last ? last.orgCode : '';
    const hits = options.filter((o) => o.name === orgName);
    if (hits.length === 1) return hits[0].code;
    if (hits.length > 1) {
      if (last && hits.some((o) => o.code === last.orgCode)) return last.orgCode;
      return hits[0].code;
    }
    if (last && orgNameOf(last.orgCode, options) === orgName) return last.orgCode;
    return '';
  }

  function buildSummaryUrl(orgCode, materialNo, pageNo) {
    const parts = [
      'pageNo=' + pageNo,
      'pageSize=200',
      'orgCode=' + encodeURIComponent(orgCode),
      'materialNo=' + encodeURIComponent(materialNo),
      'columnFilters%5B0%5D.column=type',
    ];
    SUMMARY_TYPES.forEach((type, index) => {
      parts.push('columnFilters%5B0%5D.values%5B' + index + '%5D=' + encodeURIComponent(type));
    });
    parts.push('columnFilters%5B0%5D.mode=IN');
    return API_BASE + '/crm/stock-availability/page?' + parts.join('&');
  }

  async function fetchSummaryRows(orgCode, materialNo, seq, state) {
    const rows = [];
    let total = Infinity;
    for (let pageNo = 1; pageNo <= 50; pageNo++) {
      const res = await api('GET', buildSummaryUrl(orgCode, materialNo, pageNo));
      if (seq !== state.seq) return null;   // 已被更新的一次统计取代
      const data = (res && res.data) || {};
      const list = data.list || data.records || [];
      rows.push(...list);
      total = Number(data.total == null ? rows.length : data.total);
      if (!list.length || rows.length >= total) break;
    }
    return rows;
  }

  function summarizeStockRows(rows) {
    const ge = { '在库': 0, '在制': 0, '在途': 0 };
    const all = { '在库': 0, '在制': 0, '在途': 0 };
    (rows || []).forEach((row) => {
      const type = String((row && row.type) || '').trim();
      if (!Object.prototype.hasOwnProperty.call(all, type)) return;
      const value = Number(row && row.availability);
      if (!isFinite(value) || value <= 0) return;   // 只统计可用量>0（与自动筛选口径一致）
      all[type] += value;
      if (String((row && row.warehouseName) || '').toUpperCase().includes('GE')) ge[type] += value;
    });
    return { ge: ge, all: all };
  }

  function findStockTable(doc) {
    return [...doc.querySelectorAll('.el-table')].find((table) => {
      const heads = [...table.querySelectorAll('thead th')]
        .map((th) => th.textContent.replace(/\s+/g, ' ').trim());
      return heads.includes('可用量') && heads.includes('物料编码');
    }) || null;
  }

  function ensureSummaryBar(win, doc) {
    const existing = doc.getElementById(SUMMARY_ID);
    if (existing && existing.isConnected) return existing;

    const bar = doc.createElement('div');
    bar.id = SUMMARY_ID;
    bar.style.cssText = 'display:flex;align-items:baseline;flex:none;gap:16px;margin-left:18px;'
      + 'font-size:14px;font-family:inherit;line-height:1.5;color:#606266;white-space:nowrap;';
    bar.innerHTML = '<span style="color:#389e0d;font-weight:700;">汇总</span>'
      + SUMMARY_TYPES.map((type) => '<span style="display:inline-flex;align-items:baseline;gap:6px;white-space:nowrap;">'
        + type + ' <b data-val="' + type + '" style="color:#389e0d;font-size:14px;font-weight:600;'
        + 'font-variant-numeric:tabular-nums;">—</b></span>').join('');

    const form = doc.querySelector('form.stock-availability-search');
    if (form) {
      const exportBtn = [...form.querySelectorAll('button')]
        .find((btn) => (btn.innerText || '').trim() === '导出');
      const content = exportBtn && exportBtn.closest('.el-form-item__content');
      if (content) {
        content.appendChild(bar);
        return bar;
      }
      if (form.parentElement) {
        form.parentElement.appendChild(bar);
        return bar;
      }
    }
    const table = findStockTable(doc);
    if (!table || !table.parentNode) return null;
    table.parentNode.insertBefore(bar, table);
    return bar;
  }

  function removeSummaryBar(doc) {
    const bar = doc.getElementById(SUMMARY_ID);
    if (bar) bar.remove();
  }

  function renderSummaryValues(win, doc, state) {
    if (!state.data) return;
    const bar = ensureSummaryBar(win, doc);
    if (!bar) return;
    const sums = S['stock.geOnly'] ? state.data.ge : state.data.all;
    SUMMARY_TYPES.forEach((type) => {
      const el = bar.querySelector('[data-val="' + type + '"]');
      const text = fmtQty(sums[type]);
      if (el && el.textContent !== text) el.textContent = text;
    });
  }

  function invalidateSummary(win, doc) {
    const state = summaryState(win);
    state.seq++;
    state.data = null;
    removeSummaryBar(doc);
  }

  async function runSummarySearch(win, doc) {
    if (!TARGET_RE.test(win.location.href) || !featureOn('stock.summary')) return;
    const state = summaryState(win);
    const form = readStockForm(doc);
    const materialNo = form.materialNo;
    if (!materialNo) return;

    const seq = ++state.seq;
    const orgCode = await resolveSummaryOrg(state, form.orgName, materialNo);
    if (seq !== state.seq || !orgCode) return;
    try {
      const rows = await fetchSummaryRows(orgCode, materialNo, seq, state);
      if (seq !== state.seq || !rows) return;
      const nowForm = readStockForm(doc);
      if (nowForm.materialNo !== materialNo || nowForm.orgName !== form.orgName) return;
      const totals = summarizeStockRows(rows);
      state.data = {
        materialNo: materialNo,
        orgName: form.orgName,
        orgCode: orgCode,
        ge: totals.ge,
        all: totals.all,
      };
      renderSummaryValues(win, doc, state);
    } catch (error) {
      console.warn('[Nexus 库存汇总]', error);
    }
  }

  function installSummaryTrigger(win, doc, state) {
    if (state.installed) return;
    state.installed = true;

    const originalOpen = win.XMLHttpRequest.prototype.open;
    win.XMLHttpRequest.prototype.open = function (...args) {
      try {
        const url = String(args[1] || '');
        if (url.includes('/admin-api/crm/stock-availability/page')) {
          const parsed = new URL(url, win.location.origin);
          const materialNo = parsed.searchParams.get('materialNo') || '';
          if (materialNo) {
            state.lastReq = {
              materialNo: materialNo,
              orgCode: parsed.searchParams.get('orgCode') || '',
            };
          }
        }
      } catch (e) { /* 忽略非法 URL */ }
      return originalOpen.apply(this, args);
    };

    const isSearchButton = (el) => {
      const btn = el && el.closest ? el.closest('button') : null;
      if (!btn || (btn.innerText || '').trim() !== '搜索' || !visible(btn)) return false;
      const form = btn.closest('form');
      return !!form && !!form.querySelector('input[placeholder="请输入物料编码"]');
    };

    doc.addEventListener('click', (event) => {
      if (!event.isTrusted) return;
      if (isSearchButton(event.target)) {
        invalidateSummary(win, doc);
        win.setTimeout(() => { runSummarySearch(win, doc).catch(() => {}); }, 0);
        return;
      }
      if (event.target && event.target.closest && event.target.closest('#' + SUMMARY_ID)) return;
      const btn = event.target && event.target.closest ? event.target.closest('button') : null;
      if (btn && (btn.innerText || '').trim() === '重置') invalidateSummary(win, doc);
    }, true);

    doc.addEventListener('input', (event) => {
      const target = event.target;
      if (target && target.matches && target.matches('input[placeholder="请输入物料编码"]')) {
        invalidateSummary(win, doc);
      }
    }, true);

    doc.addEventListener('change', (event) => {
      const target = event.target;
      const item = target && target.closest ? target.closest('.el-form-item') : null;
      if (item && (item.innerText || '').includes('库存组织编码')) invalidateSummary(win, doc);
    }, true);
  }

  function applyStockSummary(win, doc) {
    if (!TARGET_RE.test(win.location.href) || !featureOn('stock.summary')) {
      removeSummaryBar(doc);
      return;
    }
    const state = summaryState(win);
    installSummaryTrigger(win, doc, state);
    if (!state.data) { removeSummaryBar(doc); return; }
    const form = readStockForm(doc);
    if (form.materialNo !== state.data.materialNo || form.orgName !== state.data.orgName) {
      invalidateSummary(win, doc);
      return;
    }
    renderSummaryValues(win, doc, state);
  }

  const WAREHOUSE_COL_WIDTH = 280;

  function findStockTableComponent(win, doc) {
    const cached = win.__gnxStockTableComp;
    if (cached) {
      const el = cached.vnode && cached.vnode.el;
      if (el && el.isConnected && [...el.querySelectorAll('thead th')]
        .some((th) => th.textContent.replace(/\s+/g, ' ').trim() === '仓库名称')) {
        return cached;
      }
      win.__gnxStockTableComp = null;
    }
    if (win.__gnxStockTableScanAt && Date.now() - win.__gnxStockTableScanAt < 1000) return null;
    win.__gnxStockTableScanAt = Date.now();

    const appEl = doc.querySelector('#app');
    const app = appEl && appEl.__vue_app__;
    const root = app && app._container && app._container._vnode;
    if (!root) return null;
    const stack = [root];
    let visited = 0;
    while (stack.length && visited < 400000) {
      const vn = stack.pop(); visited++;
      if (!vn) continue;
      const comp = vn.component;
      if (comp) {
        const name = (comp.type && (comp.type.__name || comp.type.name)) || '';
        if (name === 'ElTable' && comp.store && comp.setupState) {
          const el = comp.vnode && comp.vnode.el;
          if (el && el.querySelector && [...el.querySelectorAll('thead th')]
            .some((th) => th.textContent.replace(/\s+/g, ' ').trim() === '仓库名称')) {
            win.__gnxStockTableComp = comp;
            return comp;
          }
        }
        if (comp.subTree) stack.push(comp.subTree);
      }
      const children = vn.children;
      if (Array.isArray(children)) {
        for (let i = 0; i < children.length; i++) stack.push(children[i]);
      } else if (children && typeof children === 'object' && typeof children.default === 'function') {
        try {
          const r = children.default();
          if (Array.isArray(r)) for (let j = 0; j < r.length; j++) stack.push(r[j]);
        } catch (e) { /* 忽略 */ }
      }
      if (vn.dynamicChildren) {
        for (let k = 0; k < vn.dynamicChildren.length; k++) stack.push(vn.dynamicChildren[k]);
      }
      if (vn.suspense && vn.suspense.activeBranch) stack.push(vn.suspense.activeBranch);
    }
    return null;
  }

  function stockTableWarehouseColumn(comp) {
    const states = comp && comp.store && comp.store.states;
    const columns = states && states.columns && (states.columns.value || states.columns);
    if (!columns) return null;
    return columns.find((col) => col.label === '仓库名称' || col.property === 'warehouseName') || null;
  }

  function relayoutStockTable(comp) {
    try { comp.store.updateColumns(); } catch (e) { /* 忽略 */ }
    try { comp.setupState.doLayout(); } catch (e) { /* 忽略 */ }
  }

  function restoreWideWarehouseColumn(win) {
    const comp = win.__gnxStockTableComp;
    if (!comp) return;
    const col = stockTableWarehouseColumn(comp);
    const orig = comp.__gnxWarehouseWidth;
    if (col && orig != null && Number(col.width) !== orig) {
      col.width = orig;
      relayoutStockTable(comp);
    }
  }

  function applyWideWarehouseColumn(win, doc) {
    if (!TARGET_RE.test(win.location.href) || !featureOn('stock.wideWarehouse')) {
      restoreWideWarehouseColumn(win);
      return;
    }
    const comp = findStockTableComponent(win, doc);
    if (!comp) return;
    const col = stockTableWarehouseColumn(comp);
    if (!col) return;
    if (comp.__gnxWarehouseWidth == null) comp.__gnxWarehouseWidth = Number(col.width) || 0;
    const orig = comp.__gnxWarehouseWidth;
    const target = Math.max(WAREHOUSE_COL_WIDTH, orig);
    const width = Number(col.width) || 0;
    if (width !== orig && width !== target) return;
    if (width === target && Number(col.realWidth) === target) return;
    col.width = target;
    relayoutStockTable(comp);
  }

  const WEEK_TEXT = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];

  function getWeekInfo(dateStr) {
    const [year, month, day] = dateStr.split('-').map(Number);
    const date = new Date(Date.UTC(year, month - 1, day));
    let isoWeekday = date.getUTCDay();
    if (isoWeekday === 0) isoWeekday = 7;
    const thursday = new Date(date);
    thursday.setUTCDate(date.getUTCDate() + 4 - isoWeekday);
    const isoYear = thursday.getUTCFullYear();
    const firstThursday = new Date(Date.UTC(isoYear, 0, 4));
    let firstIsoWeekday = firstThursday.getUTCDay();
    if (firstIsoWeekday === 0) firstIsoWeekday = 7;
    firstThursday.setUTCDate(firstThursday.getUTCDate() + 4 - firstIsoWeekday);
    const weekNum = Math.floor((thursday - firstThursday) / 604800000) + 1;
    return `${isoYear}年第${weekNum}周 ${WEEK_TEXT[date.getUTCDay()]}`;
  }

  function applyWeekTooltip(win, doc) {
    if (!RESERVATION_RE.test(win.location.href)) return;

    if (!featureOn('res.weekTooltip')) {
      doc.querySelectorAll('td[data-gnx-week]').forEach((td) => {
        td.removeAttribute('title');
        td.removeAttribute('data-gnx-week');
      });
      return;
    }

    doc.querySelectorAll('.el-table').forEach((table) => {
      const bodyTable = table.querySelector('.el-table__body');
      if (!bodyTable || !columnMap(table).has('预计入库时间')) return;
      bodyTable.querySelectorAll('tbody tr').forEach((tr) => {
        const td = cellOf(table, tr, '预计入库时间');
        const cellDiv = td?.querySelector('div.cell');
        if (!cellDiv) return;
        const raw = cellDiv.textContent.trim();
        const m = raw.match(/^(\d{4}-\d{2}-\d{2})/);
        if (!m) return;
        td.title = getWeekInfo(m[1]);
        td.setAttribute('data-gnx-week', '1');
      });
    });
  }

  function setupWeekTooltips(win, doc) {
    if (win.__gwWeekTooltipsReady) return;
    if (!RESERVATION_RE.test(win.location.href)) return;
    win.__gwWeekTooltipsReady = true;
    const scan = () => applyWeekTooltip(win, doc);
    win.__gwWeekTooltipScan = scan;
    scan();
    let timer = null;
    new win.MutationObserver(() => {
      if (timer) win.clearTimeout(timer);
      timer = win.setTimeout(() => { timer = null; scan(); }, 200);
    }).observe(doc.body, { childList: true, subtree: true });
  }

  function findReservationTable(doc) {
    return [...doc.querySelectorAll('.el-table')].find((t) => {
      const ths = [...t.querySelectorAll('thead th')].map((th) => th.textContent.trim());
      return ths.includes('国际仓库') && ths.includes('库存状态');
    });
  }

  const COLUMN_MAP_CACHE = new WeakMap();   // .el-table 根元素 → { sig, map }

  function tableRoot(el) {
    return (el && el.closest && el.closest('.el-table')) || el;
  }

  function columnMap(el) {
    const root = tableRoot(el);
    if (!root) return new Map();
    const header = root.querySelector('.el-table__header') || root;
    let ths = [...header.querySelectorAll('thead th')];
    if (!ths.length) ths = [...header.querySelectorAll('th')];   // 兜底：无 thead 的表格
    const sig = ths.map((th) => th.textContent.replace(/\s+/g, ' ').trim()).join('\u0001');
    const hit = COLUMN_MAP_CACHE.get(root);
    if (hit && hit.sig === sig) return hit.map;   // 表头没变就复用；拖拽/显隐后 sig 变化自动重算
    const map = new Map();
    ths.forEach((th, index) => {
      const text = th.textContent.replace(/\s+/g, ' ').trim();
      if (!text || map.has(text)) return;
      map.set(text, {
        index: index,
        cls: [...th.classList].find((c) => /^el-table_\d+_column_\d+$/.test(c)) || '',
        hidden: th.getClientRects().length === 0,
      });
    });
    COLUMN_MAP_CACHE.set(root, { sig: sig, map: map });
    return map;
  }

  function colIndex(table, text) {
    const col = columnMap(table).get(text);
    return col ? col.index : -1;
  }

  function cellClass(table, text) {
    const col = columnMap(table).get(text);
    return col ? col.cls : '';
  }

  function cellOf(table, tr, text) {
    const col = columnMap(table).get(text);
    if (!col) return null;
    if (col.cls) {
      const byCls = tr.querySelector('.' + col.cls);
      if (byCls) return byCls;
    }
    return tr.children[col.index] || null;
  }

  function cellText(table, tr, text) {
    const td = cellOf(table, tr, text);
    return td ? td.innerText.replace(/\s+/g, ' ').trim() : '';
  }

  function applyRowVisibility(win, table) {
    const statusCls = cellClass(table, '库存状态');
    const qtyCls = cellClass(table, '预留数量');
    const allowed = featureOn('res.statusFilter') ? win.__gwStatusAllowed : null; // null=全部；否则 Set=仅显示的库存状态
    const hideZero = !!S.enabled && !!S['res.hideZeroQty'];
    table.querySelectorAll('tbody tr').forEach((tr) => {
      const status = statusCls ? (tr.querySelector('.' + statusCls)?.textContent.trim() || '') : null;
      const qty = qtyCls ? Number(tr.querySelector('.' + qtyCls)?.textContent.trim()) : NaN;
      let show = true;
      if (allowed) show = allowed.has(status);
      if (show && hideZero && qty === 0) show = false;
      const val = show ? '' : 'none';
      if (tr.style.display !== val) tr.style.display = val;
    });
  }

  function cleanupStatusFilter(doc) {
    if (typeof PAGE_WIN.__gwStatusAllowed !== 'undefined') PAGE_WIN.__gwStatusAllowed = null;
    const panel = doc.getElementById('gw-status-panel');
    if (panel) panel.remove();
    doc.querySelectorAll('.gw-status-trigger').forEach((trigger) => {
      const cfs = trigger.closest('.column-filter-sort');
      const th = trigger.closest('th');
      trigger.remove();
      if (cfs) cfs.remove();
      const cell = th && (th.querySelector('.cell') || th);
      if (cell && !cell.textContent.trim()) cell.textContent = '库存状态';
    });
  }

  function ensureStatusFilter(win, doc, table) {
    if (!featureOn('res.statusFilter')) { cleanupStatusFilter(doc); return; }
    const idx = colIndex(table, '库存状态');
    if (idx < 0) return;
    const th = [...table.querySelectorAll('thead th')][idx];
    if (th.querySelector('.gw-status-trigger')) return;
    const cell = th.querySelector('.cell') || th;
    let cfs = th.querySelector('.column-filter-sort');
    if (!cfs) {
      cfs = doc.createElement('div');
      cfs.className = 'column-filter-sort';
      cfs.setAttribute('filterable', 'true');
      cfs.setAttribute('filtermode', 'suggest');
      const label = doc.createElement('span');
      label.className = 'column-filter-sort__label';
      label.textContent = '库存状态';
      cfs.appendChild(label);
      cell.textContent = ''; // 清空原有文本，避免列名被图标污染
      cell.appendChild(cfs);
    }
    const icon = doc.createElement('i');
    icon.className = 'el-icon column-filter-sort__filter-icon el-tooltip__trigger el-tooltip__trigger gw-status-trigger';
    icon.style.cssText = 'font-size:14px;cursor:pointer;';
    icon.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024"><path fill="currentColor" d="M384 523.392V928a32 32 0 0 0 46.336 28.608l192-96A32 32 0 0 0 640 832V523.392l280.768-343.104a32 32 0 1 0-49.536-40.576l-288 352A32 32 0 0 0 576 512v300.224l-128 64V512a32 32 0 0 0-7.232-20.288L195.52 192H704a32 32 0 1 0 0-64H128a32 32 0 0 0-24.768 52.288z"/></svg>';
    icon.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); toggleStatusPanel(win, doc, table, icon); });
    cfs.appendChild(icon);
  }

  function toggleStatusPanel(win, doc, table, btn) {
    const existing = doc.getElementById('gw-status-panel');
    if (existing) { existing.remove(); return; }
    const statusCls = cellClass(table, '库存状态');
    const values = [];
    table.querySelectorAll('tbody tr').forEach((tr) => {
      const v = statusCls ? (tr.querySelector('.' + statusCls)?.textContent.trim() || '') : '';
      if (v && !values.includes(v)) values.push(v);
    });
    const allowed = win.__gwStatusAllowed;
    const panel = doc.createElement('div');
    panel.id = 'gw-status-panel';
    panel.style.cssText = 'position:fixed;z-index:999997;background:#fff;border:1px solid #dcdfe6;border-radius:8px;box-shadow:0 5px 24px rgba(0,0,0,.16);padding:10px 12px;min-width:150px;font:13px/1.7 system-ui,sans-serif;color:#333;';
    const r = btn.getBoundingClientRect();
    panel.style.left = Math.min(r.right + 4, win.innerWidth - 190) + 'px';
    panel.style.top = (r.bottom + 6) + 'px';
    const title = doc.createElement('div');
    title.textContent = '库存状态';
    title.style.cssText = 'font-weight:700;margin-bottom:6px;color:#111827;';
    panel.appendChild(title);
    const cbs = [];
    const recompute = () => {
      const sel = new Set();
      let anyUnchecked = false;
      cbs.forEach((cb, i) => { if (cb.checked) sel.add(values[i]); else anyUnchecked = true; });
      win.__gwStatusAllowed = anyUnchecked ? sel : null;
      applyRowVisibility(win, table);
    };
    values.forEach((v) => {
      const label = doc.createElement('label');
      label.style.cssText = 'display:flex;align-items:center;gap:6px;padding:3px 0;cursor:pointer;';
      const cb = doc.createElement('input');
      cb.type = 'checkbox'; cb.checked = !allowed || allowed.has(v);
      cb.addEventListener('change', recompute);
      cbs.push(cb);
      const span = doc.createElement('span'); span.textContent = v;
      label.appendChild(cb); label.appendChild(span);
      panel.appendChild(label);
    });
    const hint = doc.createElement('div');
    hint.textContent = '勾选需要显示的库存状态';
    hint.style.cssText = 'margin-top:6px;font-size:12px;color:#9ca3af;';
    panel.appendChild(hint);
    const done = () => { panel.remove(); win.__gwStatusPanelOpen = false; doc.removeEventListener('click', onDoc, true); };
    const onDoc = (e) => { if (!panel.contains(e.target) && e.target !== btn) done(); };
    win.__gwStatusPanelOpen = true;
    doc.body.appendChild(panel);
    setTimeout(() => doc.addEventListener('click', onDoc, true), 0);
  }

  function belongsToTablePane(pag, table) {
    const pane = table.closest('.el-tab-pane');
    if (pane) return !!pane.contains(pag);
    let node = table.parentElement;
    for (let i = 0; i < 6 && node; i++) {
      const pags = [...node.querySelectorAll('.el-pagination')].filter((p) => !p.closest('.el-table'));
      if (pags.length === 1) return pags[0] === pag;
      node = node.parentElement;
    }
    return true;
  }

  function pickPaginatorsIn(node, table) {
    const pane = table.closest('.el-tab-pane');
    return [...node.querySelectorAll('.el-pagination')]
      .filter((p) => !p.closest('.el-table'))
      .filter((p) => !pane || p.closest('.el-tab-pane') === pane);
  }

  function findTablePagination(table) {
    let node = table;
    let fallback = null;
    for (let i = 0; i < 8 && node; i++) {
      node = node.parentElement;
      if (!node) break;
      const pags = pickPaginatorsIn(node, table);
      if (pags.length === 1) return pags[0];
      if (pags.length > 1) return fallback;
      if (!fallback && pags.length) fallback = pags[0];
    }
    return fallback;
  }

  async function setDefaultPageSize(win, doc, want, table) {
    try {
      const target = String(want) + '条/页';
      if (!win.__gwPageSizeDone) win.__gwPageSizeDone = new Set();
      if (!table) return;
      const pag = findTablePagination(table);
      if (!pag || win.__gwPageSizeDone.has(pag)) return;
      if (!belongsToTablePane(pag, table)) return; // 兜底：绝不动预留明细以外的分页
      win.__gwPageSizeDone.add(pag); // 本分页已尝试（避免循环重复触发）
      hidePopups(doc);
      const sizeSel = pag.querySelector('.el-pagination__sizes .el-select');
      const wrap = sizeSel?.querySelector('.el-select__wrapper');
      if (wrap) {
        const cur = sizeSel.querySelector('.el-select__placeholder')?.textContent.trim() || '';
        if (cur !== target) {
          click(win, wrap); // 打开条数下拉（已被隐藏）
          await sleep(win, 260);
          const opt = [...doc.querySelectorAll('.el-select-dropdown__item')]
            .find((o) => visible(o) && o.textContent.trim() === target);
          if (opt) {
            click(win, opt);
            await sleep(win, 260);
          } else {
            win.__gwPageSizeDone.delete(pag);
            doc.body.click();
          }
        }
      }
      restorePopups(doc);
    } catch (error) {
      restorePopups(doc);
    }
  }

  function applyReservationFeatures(win, doc) {
    const table = findReservationTable(doc);
    if (table) {
      ensureStatusFilter(win, doc, table);
      applyRowVisibility(win, table);
      if (S.enabled && S.pageSize) setDefaultPageSize(win, doc, S.pageSize, table);
    }
    applyWeekTooltip(win, doc);
    applyMoveButtonPlacement();
  }

  function setupReservation(win, doc) {
    if (win.__gwReservationReady) return;
    if (!findReservationTable(doc)) return;
    win.__gwReservationReady = true;
    win.__gwReservationApply = () => applyReservationFeatures(win, doc);
    let timer = null;
    const debouncedApply = () => {
      if (timer) win.clearTimeout(timer);
      timer = win.setTimeout(() => { timer = null; applyReservationFeatures(win, doc); }, 150);
    };
    win.__gwReservationDebounced = debouncedApply;
    debouncedApply(); // 首次也等稳定后再刷新
    new win.MutationObserver(debouncedApply).observe(doc.body, { childList: true, subtree: true });
  }

  function isDetailTabActive() {
    if (document.querySelector('.el-tabs.detail-tabs.gnx-invoice-mode')) return false;
    const tab = Array.from(document.querySelectorAll('.el-tabs__item')).filter(function (t) {
      return (t.innerText || '').trim() === '预留明细';
    })[0];
    return !!tab && tab.className.toString().indexOf('is-active') >= 0;
  }

  function hasDeferReleaseButton() {
    return Array.from(document.querySelectorAll('button')).some(function (b) {
      return (b.innerText || '').trim() === '延期释放';
    });
  }

  function resyncReservation() {
    const doc = document;
    if (S.enabled && featureOn('res.statusFilter') && featureOn('res.weekTooltip')) return;
    if (!S.enabled || !featureOn('res.statusFilter')) cleanupStatusFilter(doc);
    if (!S.enabled || !featureOn('res.weekTooltip')) applyWeekTooltip(PAGE_WIN, doc);
    const table = findReservationTable(doc);
    if (table) applyRowVisibility(PAGE_WIN, table);
  }

  function getQtyInput() { return document.getElementById('gnx-apply-qty'); }
  function setQtyInput(v) { const el = getQtyInput(); if (el) el.value = (v == null ? '' : String(v)); }
  function getQtyValue() {
    const el = getQtyInput();
    if (!el || el.value === '') return null;
    const n = parseInt(el.value, 10);
    return isNaN(n) ? null : n;
  }

  function getSrcOrderId() {
    const m = PAGE_WIN.location.pathname.match(/\/crm\/reservation\/detail\/(\d+)/);
    return m ? m[1] : null;
  }

  const RESERVATION_TYPE_OK = 1;     // 1=预留单（crm_reservation_type 字典）

  async function getSrcOrder() {
    const srcId = getSrcOrderId();
    if (!srcId) throw new Error('无法从地址栏解析源订单 id');
    const order = (await api('GET', API_BASE + '/crm/order/get?id=' + encodeURIComponent(srcId))).data;
    if (!order) throw new Error('未获取到源预留单信息');
    return order;
  }

  let _resTypeLabels = null;
  async function reservationTypeText(type) {
    if (type == null || type === '') return '未知';
    if (!_resTypeLabels) {
      _resTypeLabels = {};
      try {
        const list = (await api('GET', API_BASE + '/system/dict-data/simple-list')).data || [];
        list.forEach((it) => {
          if (it && it.dictType === 'crm_reservation_type') _resTypeLabels[String(it.value)] = it.label;
        });
      } catch (e) { /* 字典拿不到就用编号 */ }
    }
    const label = _resTypeLabels[String(type)];
    return label ? label + '(' + type + ')' : String(type);
  }

  async function getProductInfo(materialNo) {
    const url = API_BASE + '/crm/product-v2/fuzzy-page?keyword=' + encodeURIComponent(materialNo) + '&pageNo=1&pageSize=20&countryCode=DE';
    const j = await api('GET', url);
    const list = (j && j.data && (j.data.list || j.data.records)) || [];
    const p = list[0] || {};
    return {
      productName: p.productDesc || p.productName || '',
      model: p.productModel || '',
      warranty: p.warranty != null ? p.warranty : 10,
      standardWarranty: p.standardWarranty != null ? p.standardWarranty : 10,
      spareWarranty: p.spareWarranty != null ? p.spareWarranty : 0,
    };
  }

  const DETAIL_TABLE_HEADER = '国际仓库';

  function findDetailBody() {
    const roots = Array.from(document.querySelectorAll('.el-table'));
    const pick = (pred) => {
      for (const root of roots) {
        if (!pred(columnMap(root))) continue;
        const tbody = root.querySelector('tbody');
        if (!tbody || !tbody.querySelector('tr')) continue;
        return { table: tbody.closest('table') || root, header: root, tbody: tbody };
      }
      return null;
    };
    return pick((map) => map.has(DETAIL_TABLE_HEADER))
      || pick((map) => map.has('预留单明细号') && map.has('预留数量'));
  }

  function isRowChecked(tr) {
    const selectionTd = tr.querySelector('td.el-table-column--selection')
      || Array.from(tr.children).find((td) => td.querySelector('.el-checkbox, input[type=checkbox]'));
    if (!selectionTd) return false;
    const cb = selectionTd.querySelector('input[type=checkbox], .el-checkbox__input');
    if (!cb) return false;
    if (cb.type === 'checkbox') return cb.checked;
    return cb.className && cb.className.toString().indexOf('is-checked') >= 0;
  }

  const MODAL_ICONS = {
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
    success: '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/>',
    warn: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    error: '<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/>',
  };
  const MODAL_TITLES = { info: '提示', success: '成功', warn: '注意', error: '操作失败' };
  const MODAL_COLORS = { info: '#409eff', success: '#67c23a', warn: '#e6a23c', error: '#f56c6c' };

  function ensureDialogStyle(doc) {
    if (doc.getElementById('gnx-dialog-style')) return;
    const style = doc.createElement('style');
    style.id = 'gnx-dialog-style';
    style.textContent = [
      '#gnx-dialog-host * { box-sizing: border-box; }',
      '#gnx-dialog-host {',
      '  position: fixed; inset: 0; z-index: 2147483000;',
      '  display: flex; align-items: center; justify-content: center;',
      '  visibility: visible !important; pointer-events: auto !important;',
      '  background: rgba(0, 0, 0, .45);',
      '  font: 14px/1.6 system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, "Microsoft YaHei", sans-serif;',
      '  color: var(--el-text-color-primary, #303133);',
      '}',
      '#gnx-dialog-host .gnx-dlg {',
      '  width: 420px; max-width: 92vw; background: #fff; border-radius: 12px; overflow: hidden;',
      '  box-shadow: 0 12px 40px rgba(0, 0, 0, .22);',
      '  animation: gnx-dlg-in .16s ease-out;',
      '}',
      '@keyframes gnx-dlg-in { from { opacity: 0; transform: translateY(-8px) scale(.98); } to { opacity: 1; transform: none; } }',
      '#gnx-dialog-host .gnx-dlg__head {',
      '  display: flex; align-items: center; justify-content: space-between; gap: 10px;',
      '  padding: 15px 18px; border-bottom: 1px solid var(--el-border-color-lighter, #ebeef5);',
      '}',
      '#gnx-dialog-host .gnx-dlg__title { font-size: 15px; font-weight: 700; color: var(--el-text-color-primary, #303133); }',
      '#gnx-dialog-host .gnx-dlg__x {',
      '  border: 0; background: none; padding: 0 2px; cursor: pointer;',
      '  font-size: 19px; line-height: 1; color: var(--el-text-color-placeholder, #a8abb2);',
      '}',
      '#gnx-dialog-host .gnx-dlg__x:hover { color: var(--el-text-color-regular, #606266); }',
      '#gnx-dialog-host .gnx-dlg__body { display: flex; gap: 12px; padding: 20px 18px; }',
      '#gnx-dialog-host .gnx-dlg__icon { flex: none; width: 22px; height: 22px; margin-top: 1px; }',
      '#gnx-dialog-host .gnx-dlg__text { flex: 1; white-space: pre-wrap; word-break: break-word; color: var(--el-text-color-regular, #606266); }',
      '#gnx-dialog-host .gnx-dlg__foot {',
      '  display: flex; justify-content: flex-end; gap: 8px; padding: 0 18px 18px;',
      '}',
      '#gnx-dialog-host button.gnx-dlg__btn {',
      '  height: 32px; padding: 0 18px; border-radius: 6px; font-size: 13px; cursor: pointer;',
      '  border: 1px solid var(--el-border-color, #dcdfe6); background: #fff;',
      '  color: var(--el-text-color-regular, #606266);',
      '}',
      '#gnx-dialog-host button.gnx-dlg__btn:hover { color: var(--el-color-primary, #409eff); border-color: var(--el-color-primary-light-5, #a0cfff); background: var(--el-color-primary-light-9, #ecf5ff); }',
      '#gnx-dialog-host button.gnx-dlg__btn--primary {',
      '  border-color: var(--el-color-primary, #409eff); background: var(--el-color-primary, #409eff); color: #fff; font-weight: 600;',
      '}',
      '#gnx-dialog-host button.gnx-dlg__btn--primary:hover { opacity: .88; color: #fff; }',
    ].join('\n');
    (doc.head || doc.documentElement).appendChild(style);
  }

  function showDialog(opts) {
    const o = (typeof opts === 'string') ? { message: opts } : (opts || {});
    const type = MODAL_TITLES[o.type] ? o.type : 'info';
    const color = MODAL_COLORS[type];
    const doc = document;
    ensureDialogStyle(doc);

    return new Promise(function (resolve) {
      let done = false;
      const host = doc.createElement('div');
      host.id = 'gnx-dialog-host';

      const box = doc.createElement('div');
      box.className = 'gnx-dlg';
      box.setAttribute('role', 'dialog');
      box.setAttribute('aria-modal', 'true');

      const head = doc.createElement('div');
      head.className = 'gnx-dlg__head';
      const title = doc.createElement('div');
      title.className = 'gnx-dlg__title';
      title.textContent = o.title || MODAL_TITLES[type];
      const close = doc.createElement('button');
      close.type = 'button';
      close.className = 'gnx-dlg__x';
      close.setAttribute('aria-label', '关闭');
      close.textContent = '×';
      head.appendChild(title); head.appendChild(close);

      const body = doc.createElement('div');
      body.className = 'gnx-dlg__body';
      const icon = doc.createElement('div');
      icon.className = 'gnx-dlg__icon';
      icon.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="' + color
        + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + MODAL_ICONS[type] + '</svg>';
      const text = doc.createElement('div');
      text.className = 'gnx-dlg__text';
      text.textContent = o.message == null ? '' : String(o.message);
      body.appendChild(icon); body.appendChild(text);

      const foot = doc.createElement('div');
      foot.className = 'gnx-dlg__foot';

      function finish(result) {
        if (done) return;
        done = true;
        doc.removeEventListener('keydown', onKey, true);
        host.remove();
        resolve(result);
      }

      const cancel = doc.createElement('button');
      cancel.type = 'button';
      cancel.className = 'gnx-dlg__btn';
      cancel.textContent = o.cancelText || '取消';
      cancel.addEventListener('click', function () { finish(false); });

      const ok = doc.createElement('button');
      ok.type = 'button';
      ok.className = 'gnx-dlg__btn gnx-dlg__btn--primary';
      ok.textContent = o.confirmText || '确定';
      ok.addEventListener('click', function () { finish(true); });

      host.addEventListener('mousedown', function (e) { if (e.target === host) finish(false); });
      close.addEventListener('click', function () { finish(false); });

      function onKey(e) {
        if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); finish(false); }
        else if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); finish(true); }
      }

      if (o.cancelText) foot.appendChild(cancel);
      foot.appendChild(ok);
      box.appendChild(head); box.appendChild(body); box.appendChild(foot);
      host.appendChild(box);
      (doc.body || doc.documentElement).appendChild(host);

      host.tabIndex = -1;
      try { host.focus({ preventScroll: true }); } catch (e) { /* 忽略 */ }
      doc.addEventListener('keydown', onKey, true);
    });
  }

  function showAlert(message, type, title) {
    return showDialog({ message: message, type: type, title: title });
  }

  function readRow(tr, table) {
    const t = table || tr.closest('table');
    if (!t) throw new Error('无法定位“预留明细”表格。');
    const materialNo = cellText(t, tr, '物料编码');
    if (!materialNo) throw new Error('「物料编码」列为空或已被隐藏，请先显示该列后再操作。');
    const qtyText = cellText(t, tr, '预留数量');
    if (qtyText === '') throw new Error('「预留数量」列为空或已被隐藏，请先显示该列后再操作。');
    const reserveQty = parseInt(qtyText, 10);
    if (isNaN(reserveQty)) {
      throw new Error('「预留数量」列读取失败（当前值：' + qtyText.slice(0, 20) + '），请检查该列是否被隐藏或调整了顺序。');
    }
    return {
      materialNo: materialNo,
      model: cellText(t, tr, '物料型号'),
      reserveQty: reserveQty,
      warehouseName: cellText(t, tr, '国际仓库'),
      batchNo: cellText(t, tr, '批次号'),
      deliveryStatus: cellText(t, tr, '发货状态'),
    };
  }

  function getSelectedItemId(tr, table) {
    const t = table || tr.closest('.el-table') || tr.closest('table');
    if (!t || !columnMap(t).has('预留单明细号')) {
      throw new Error('未找到“预留单明细号”列（可能已被隐藏），请先显示该列后再操作。');
    }
    const v = cellText(t, tr, '预留单明细号');
    if (!v) throw new Error('“预留单明细号”列为空，无法取得明细行id。');
    return v;
  }

  async function openStockModal(materialNo, productName, initialQty, orgCode) {
    const orderOrgCode = String(orgCode == null ? '' : orgCode).trim();
    if (!orderOrgCode) throw new Error('缺少当前订单的销售组织（salesOrganization），无法查询库存');
    const orgOptions = await fetchOrgOptions();
    const orderOrgInDict = orgOptions.some((o) => o.code === orderOrgCode);
    const orgOptionHtml = (orderOrgInDict ? '' : '<option value="' + escHtml(orderOrgCode) + '">' + escHtml(orderOrgCode) + '</option>')
      + orgOptions.map((o) => '<option value="' + escHtml(o.code) + '">' + escHtml(o.name) + '</option>').join('');
    let currentOrgCode = orderOrgCode;
    return new Promise(function (resolve) {
      const overlay = document.createElement('div');
      overlay.style.cssText = 'position:fixed;inset:0;z-index:999999;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;';
      const box = document.createElement('div');
      box.style.cssText = 'background:#fff;border-radius:6px;width:94%;max-width:1280px;height:84vh;display:flex;flex-direction:column;box-shadow:0 6px 24px rgba(0,0,0,.3);';
      box.innerHTML =
        '<style>.gnx-stock-row:hover{background:#f5f7fa;}</style>' +
        '<div style="display:flex;align-items:center;justify-content:space-between;padding:12px 16px;border-bottom:1px solid #eee;">' +
          '<div style="display:flex;align-items:center;gap:10px;min-width:0;">' +
            '<strong>库存可用量</strong>' +
            '<span data-org-label style="font-size:12px;color:#909399;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;"></span>' +
          '</div>' +
          '<button data-close style="border:none;background:none;font-size:22px;cursor:pointer;color:#666;">&times;</button>' +
        '</div>' +
        '<div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;padding:12px 16px;background:#fafafa;border-bottom:1px solid #eee;font-size:13px;">' +
          '<label>库存组织&nbsp;<select data-org style="height:30px;max-width:280px;padding:0 6px;border:1px solid #dcdfe6;border-radius:4px;">'
            + orgOptionHtml + '</select></label>' +
          '<label>库存类型&nbsp;<select data-type style="height:30px;padding:0 6px;border:1px solid #dcdfe6;border-radius:4px;">' +
            '<option value="">全部</option><option value="在库">在库</option><option value="在途">在途</option>' +
          '</select></label>' +
          '<label>批次号&nbsp;<input data-batch placeholder="请输入批次号" style="width:150px;height:30px;padding:0 8px;border:1px solid #dcdfe6;border-radius:4px;"></label>' +
          '<button data-query style="height:30px;padding:0 14px;border:none;border-radius:4px;background:#409eff;color:#fff;cursor:pointer;">查询</button>' +
          '<button data-reset style="height:30px;padding:0 14px;border:1px solid #dcdfe6;border-radius:4px;background:#fff;color:#606266;cursor:pointer;">重置</button>' +
        '</div>' +
        '<div style="flex:1;overflow:auto;">' +
          '<table style="width:100%;border-collapse:collapse;font-size:13px;">' +
            '<thead><tr style="background:#f0f2f5;text-align:left;position:sticky;top:0;">' +
              '<th style="padding:8px 10px;width:36px;"></th>' +
              '<th style="padding:8px 10px;">物料编码</th><th style="padding:8px 10px;">物料名称</th><th style="padding:8px 10px;">型号</th>' +
              '<th style="padding:8px 10px;">仓库名称</th><th style="padding:8px 10px;">库存组织</th><th style="padding:8px 10px;">类型</th>' +
              '<th style="padding:8px 10px;">数量</th><th style="padding:8px 10px;">可用量</th><th style="padding:8px 10px;">批次号</th>' +
              '<th style="padding:8px 10px;">预计入库时间</th><th style="padding:8px 10px;">调拨单号</th><th style="padding:8px 10px;">调拨出单号</th>' +
            '</tr></thead>' +
            '<tbody><tr><td colspan="13" style="padding:24px;text-align:center;color:#999;">加载中…</td></tr></tbody>' +
          '</table>' +
        '</div>' +
        '<div style="display:flex;align-items:center;padding:10px 16px;border-top:1px solid #eee;">' +
          '<label style="display:inline-flex;align-items:center;gap:6px;font-size:13px;color:#606266;">申请数量' +
            '<input id="gnx-apply-qty" type="number" min="0" step="1" value="' + (initialQty != null ? initialQty : '') + '" style="width:84px;height:30px;padding:0 8px;border:1px solid #dcdfe6;border-radius:4px;font-size:13px;">' +
          '</label>' +
          '<span style="flex:1;"></span>' +
          '<button data-cancel style="height:32px;padding:0 16px;margin-right:8px;border:1px solid #dcdfe6;border-radius:4px;background:#fff;cursor:pointer;">取消</button>' +
          '<button data-ok style="height:32px;padding:0 16px;border:none;border-radius:4px;background:#409eff;color:#fff;cursor:pointer;">确定</button>' +
        '</div>';
      overlay.appendChild(box);
      document.body.appendChild(overlay);

      let selected = null;
      const orgSel = box.querySelector('[data-org]');
      const orgLabelEl = box.querySelector('[data-org-label]');
      orgSel.value = orderOrgCode;
      function updateOrgLabel() {
        const label = orgNameOf(currentOrgCode, orgOptions) || currentOrgCode;
        const suffix = currentOrgCode === orderOrgCode ? '' : ' · 非订单组织';
        orgLabelEl.textContent = '库存组织：' + label + '（' + currentOrgCode + '）' + suffix;
        orgLabelEl.style.color = currentOrgCode === orderOrgCode ? '#909399' : '#e6a23c';
        orgLabelEl.title = '订单销售组织：' + (orgNameOf(orderOrgCode, orgOptions) || orderOrgCode) + '（' + orderOrgCode + '）';
      }
      updateOrgLabel();
      box.querySelector('[data-close]').addEventListener('click', function () { overlay.remove(); resolve({ canceled: true }); });
      box.querySelector('[data-cancel]').addEventListener('click', function () { overlay.remove(); resolve({ canceled: true }); });

      function buildQuery() {
        const parts = ['pageNo=1', 'pageSize=10', 'orgCode=' + encodeURIComponent(currentOrgCode), 'materialNo=' + encodeURIComponent(materialNo)];
        const type = box.querySelector('[data-type]').value;
        const batch = box.querySelector('[data-batch]').value.trim();
        parts.push('columnFilters%5B0%5D.column=availability&columnFilters%5B0%5D.values%5B0%5D=1&columnFilters%5B0%5D.values%5B1%5D=' + MAX_OFFER + '&columnFilters%5B0%5D.mode=BETWEEN');
        if (type) parts.push('columnFilters%5B1%5D.column=type&columnFilters%5B1%5D.values%5B0%5D=' + encodeURIComponent(type));
        if (batch) parts.push('columnFilters%5B2%5D.column=batchNo&columnFilters%5B2%5D.values%5B0%5D=' + encodeURIComponent(batch));
        return API_BASE + '/crm/stock-availability/page?' + parts.join('&');
      }

      function load() {
        const tb = box.querySelector('tbody');
        tb.innerHTML = '<tr><td colspan="13" style="padding:24px;text-align:center;color:#999;">查询中…</td></tr>';
        api('GET', buildQuery()).then(function (j) {
          const list = (j && j.data && (j.data.list || j.data.records)) || [];
          tb.innerHTML = '';
          if (!list.length) { tb.innerHTML = '<tr><td colspan="13" style="padding:24px;text-align:center;color:#999;">无可用库存</td></tr>'; return; }
          list.forEach(function (rec) {
            const tr = document.createElement('tr');
            tr.className = 'gnx-stock-row';
            tr.style.cssText = 'cursor:default;border-bottom:1px solid #f0f0f0;';
            tr.innerHTML =
              '<td style="padding:8px 10px;text-align:center;"><span style="display:inline-block;width:14px;height:14px;border:1px solid #999;border-radius:50%;cursor:pointer;"></span></td>' +
              '<td style="padding:8px 10px;">' + escHtml(rec.materialNo) + '</td>' +
              '<td style="padding:8px 10px;">' + escHtml(productName || '') + '</td>' +
              '<td style="padding:8px 10px;">' + escHtml(rec.productModel || '') + '</td>' +
              '<td style="padding:8px 10px;">' + escHtml(rec.warehouseName || '') + '</td>' +
              '<td style="padding:8px 10px;">' + escHtml(orgNameOf(rec.orgCode, orgOptions) || rec.orgCode || '') + '</td>' +
              '<td style="padding:8px 10px;">' + escHtml(rec.type || '') + '</td>' +
              '<td style="padding:8px 10px;">' + escHtml(rec.stockNum != null ? rec.stockNum : '') + '</td>' +
              '<td style="padding:8px 10px;color:#67c23a;">' + escHtml(rec.availability != null ? rec.availability : '') + '</td>' +
              '<td style="padding:8px 10px;">' + escHtml(rec.batchNo || '') + '</td>' +
              '<td style="padding:8px 10px;">' + escHtml(fmtDate(rec.expectStockTime) || '') + '</td>' +
              '<td style="padding:8px 10px;">' + escHtml(rec.transferApplyNo || '') + '</td>' +
              '<td style="padding:8px 10px;">' + escHtml(rec.transferOrderApplyNo || '') + '</td>';
            tr.addEventListener('click', function () {
              box.querySelectorAll('tbody tr').forEach(function (r) { const rb = r.querySelector('span'); if (rb) { rb.style.background = ''; rb.style.borderColor = '#999'; } });
              const rb = tr.querySelector('span'); if (rb) { rb.style.background = '#409eff'; rb.style.borderColor = '#409eff'; }
              selected = rec;
              const base = (initialQty != null && !isNaN(initialQty)) ? Number(initialQty) : null;
              const avail = (rec && rec.availability != null) ? Number(rec.availability) : null;
              if (avail != null) {
                const target = (base != null) ? Math.min(avail, base) : avail;
                setQtyInput(target);
              }
            });
            tb.appendChild(tr);
          });
        }).catch(function (err) {
          tb.innerHTML = '<tr><td colspan="13" style="padding:24px;text-align:center;color:#c00;">查询失败：' + escHtml(String(err && err.message ? err.message : err)) + '</td></tr>';
        });
      }

      box.querySelector('[data-org]').addEventListener('change', function () {
        currentOrgCode = String(orgSel.value || orderOrgCode).trim();
        selected = null;
        updateOrgLabel();
        load();
      });
      box.querySelector('[data-query]').addEventListener('click', load);
      box.querySelector('[data-reset]').addEventListener('click', function () {
        box.querySelector('[data-batch]').value = '';
        box.querySelector('[data-type]').value = '';
        load();
      });
      box.querySelector('[data-ok]').addEventListener('click', async function () {
        if (!selected) { await showAlert('请先选择一行库存。', 'warn'); return; }
        const q = getQtyValue();
        if (q == null) { await showAlert('请输入申请数量。', 'warn'); return; }
        const avail = (selected.availability != null) ? Number(selected.availability) : q;
        if (q > avail) { await showAlert('可用库存不足：申请数量 ' + q + ' > 可用量 ' + avail + '，无法提交。', 'warn'); return; }
        const reserve = (initialQty != null && !isNaN(initialQty)) ? Number(initialQty) : q;
        if (q > reserve) { await showAlert('申请数量不能超过预留数量(预留数量 ' + reserve + ')，无法提交。', 'warn'); return; }
        overlay.remove();
        resolve({ rec: selected, qty: q });
      });

      load();
    });
  }

  async function orderItems(orderId) {
    const j = await api('GET', API_BASE + '/crm/order/item/page?pageNo=1&pageSize=200&id=' + encodeURIComponent(orderId));
    return (j && j.data && (j.data.list || j.data.records)) || [];
  }

  async function doCrossWarehouseMove(orderBId, targetItemId, qty) {
    if (!targetItemId) throw new Error('缺少源订单明细行id（targetItemId）');
    const newItems = await orderItems(orderBId);
    const sourceItemId = (newItems[0] || {}).id;
    if (!sourceItemId) throw new Error('未获取到新订单明细行id（sourceItemId）');
    const mv = await api('PUT', API_BASE + '/crm/order/move-item-v2', {
      sourceItemId: sourceItemId,
      targetItemId: targetItemId,
      moveQuantity: qty,
    });
    return mv.data;
  }

  async function doWithdrawTempOrder(orderId) {
    const w = await api('PUT', API_BASE + '/crm/order/withdraw?id=' + encodeURIComponent(orderId));
    return w.data;
  }

  async function doDeleteTempOrder(orderId) {
    const d = await api('DELETE', API_BASE + '/crm/order/delete?id=' + encodeURIComponent(orderId));
    return d.data;
  }

  async function createAndSubmit(stock, row, product, applyQty, targetItemId, src) {
    if (!src) throw new Error('缺少源预留单信息，已停止建单');
    const salesOrganization = String(stock.orgCode == null ? '' : stock.orgCode).trim();
    if (!salesOrganization) throw new Error('选中库存行缺少库存组织，已停止建单');
    if (!product) throw new Error('缺少产品信息，已停止建单');

    if (applyQty == null || isNaN(applyQty)) applyQty = row.reserveQty || 1;
    const avail = (stock.availability != null) ? Number(stock.availability) : Number(applyQty);
    if (Number(applyQty) > avail) throw new Error('可用库存不足：申请数量 ' + applyQty + ' > 可用量 ' + avail + '，提交失败');
    const reserve = (row.reserveQty != null) ? Number(row.reserveQty) : Number(applyQty);
    if (Number(applyQty) > reserve) throw new Error('申请数量不能超过预留数量(预留数量 ' + reserve + ')，提交失败');
    applyQty = Number(applyQty);

    const body = {
      reservationNo: newReservationNo(),              // ★ 预留单号=时间戳
      orderType: 1,
      reservationType: 1,
      customerNo: src.customerNo,
      customerName: src.customerName,
      warehouseNo: stock.wareCode,                    // ★ 仓库=选中库存行
      warehouseId: stock.warehouseId,
      warehouseName: stock.warehouseName,
      destinationCountry: src.destinationCountry,
      deliveryAddress: '',
      receiverName: '',
      receiverPhone: '',
      vatNo: src.vatNo,
      tradeTerms: '',
      currency: '',
      prioritySpecialStock: true,
      customerContractNo: '',
      paymentAgreementNo: src.paymentAgreementNo,
      shippingPlace: '海外仓',
      salesOrganization,
      orderNoticeUrl: '',
      orderOrg: 1,
      remark: '',
      items: [{
        productCode: stock.materialNo,                 // ★ 明细=选中库存行
        productName: product.productName,
        model: product.model || stock.productModel,
        stockAvailabileId: stock.id,
        lineId: stock.lineId,
        warehouseId: stock.warehouseId,
        warehouseName: stock.warehouseName,
        ownerCode: stock.ownerCode,
        ownerName: stock.ownerName,
        expectedStockTime: fmtDate(stock.expectStockTime),
        type: stock.type,
        quantity: stock.stockNum,
        availableQuantity: stock.availability,
        applyQuantity: applyQty,                     // ★ 申请数量=输入框值(已校验<=可用量)
        demandDeliveryDate: todayStr(),               // ★ 需求发货日期=今天
        price: 0,                                     // ★ 价格=0
        warranty: product.warranty,
        spareWarranty: product.spareWarranty,
        standardWarranty: product.standardWarranty,
        batchNo: strOrNull(stock.batchNo),
        transferOrderNo: strOrNull(stock.transferApplyNo),
        transferOutNo: strOrNull(stock.transferOrderApplyNo),
      }],
    };

    const created = await api('POST', API_BASE + '/crm/order/create', body);
    if (!created.data) throw new Error('创建订单失败（未返回订单id）：' + JSON.stringify(created).slice(0, 200));
    const newId = String(created.data);
    const sub = await api('PUT', API_BASE + '/crm/order/submit?id=' + encodeURIComponent(newId));
    const move = await doCrossWarehouseMove(newId, targetItemId, applyQty);
    const wdr = await doWithdrawTempOrder(newId);
    const del = await doDeleteTempOrder(newId);
    return { newId: newId, submit: sub.data, move: move, withdraw: wdr.data, delete: del.data };
  }

  function refreshPageData() {
    try {
      const root = document.querySelector('#v-tags-view') || document;
      const svg = root.querySelector('svg[data-icon="ep:refresh-right"]');
      const tool = svg && (svg.closest('.v-tags-view__tool') || svg.closest('span') || svg.parentElement);
      if (tool && typeof tool.click === 'function') { tool.click(); return true; }
    } catch (e) { /* 落到备选 */ }

    try {
      const appEl = document.querySelector('#app');
      const app = appEl && appEl.__vue_app__;
      const gp = app && app.config && app.config.globalProperties;
      const router = gp && gp.$router;
      const cur = router && router.currentRoute && router.currentRoute.value;
      if (router && cur && typeof cur.fullPath === 'string' && cur.fullPath.indexOf('/redirect') !== 0) {
        try {
          const pinia = gp.$pinia;
          const tagsView = (pinia && pinia._s && typeof pinia._s.get === 'function') ? pinia._s.get('tagsView') : null;
          if (tagsView && typeof tagsView.delCachedView === 'function') {
            tagsView.delCachedView({ name: cur.name, fullPath: cur.fullPath });
          }
        } catch (e) { /* 清缓存失败也继续试 /redirect */ }
        router.replace('/redirect' + cur.fullPath);
        return true;
      }
    } catch (e) { /* 走兜底 */ }

    PAGE_WIN.location.reload();
    return false;
  }

  function findDetailTab() {
    return Array.from(document.querySelectorAll('.el-tabs__item')).filter(function (t) {
      return (t.innerText || '').trim() === '预留明细';
    })[0] || null;
  }
  function ensureDetailTab(tries) {
    const tab = findDetailTab();
    if (tab && tab.className.toString().indexOf('is-active') >= 0) return;   // 已就位，收工
    if (tab) tab.click();
    if (tries > 0) setTimeout(function () { ensureDetailTab(tries - 1); }, 250);
  }
  function restoreDetailTab() {
    const oldTab = findDetailTab() || document.querySelector('.el-tabs__item');
    let waited = 0;
    (function waitRemount() {
      waited += 100;
      if (oldTab && oldTab.isConnected && waited < 3000) { setTimeout(waitRemount, 100); return; }
      ensureDetailTab(24);
    })();
  }

  let _busy = false;
  async function moveStockMain() {
    if (!featureOn('move.crossMove')) { await showAlert('「挪用公共库存」功能已在 Nexus 工具箱中关闭。', 'warn'); return; }
    if (_busy) { await showAlert('正在处理中，请稍候…'); return; }
    _busy = true;
    try {
      let src = null;
      try {
        src = await getSrcOrder();
      } catch (e) {
        await showAlert('操作失败：' + (e && e.message ? e.message : String(e)), 'error');
        return;
      }
      if (String(src.reservationType) !== String(RESERVATION_TYPE_OK)) {
        await showAlert('操作失败：不支持该类型的订单（预留类型：' + await reservationTypeText(src.reservationType) + '）', 'error');
        return;
      }
      if (!src.salesOrganization) {
        await showAlert('操作失败：当前订单缺少销售组织（salesOrganization），无法查询库存。', 'error');
        return;
      }

      const body = findDetailBody();
      if (!body) { await showAlert('未找到“预留明细”表格，请先切换到“预留明细”标签页再试。', 'warn'); return; }
      const rows = Array.from(body.tbody.querySelectorAll('tr'));
      const checked = rows.filter(function (tr) { try { return isRowChecked(tr); } catch (e) { return false; } });
      if (checked.length === 0) { await showAlert('请先在“预留明细”中勾选一行，再点击库存搜索。', 'warn'); return; }
      if (checked.length > 1) { await showAlert('只能勾选一行明细，请取消多选后再点击。', 'warn'); return; }

      const row = readRow(checked[0], body.table);
      if (!row.materialNo) { await showAlert('无法读取该行的物料编码。', 'warn'); return; }
      if (row.deliveryStatus === '已发货') { await showAlert('该明细行已发货，不可挪用公共库存。', 'warn'); return; }
      const targetItemId = getSelectedItemId(checked[0], body.table);   // ★ 选中行的“预留单明细号”，找不到会抛错

      const product = await getProductInfo(row.materialNo);
      const stock = await openStockModal(row.materialNo, product.productName, row.reserveQty, src.salesOrganization);   // ★ 初始申请数量=该行预留数量；默认组织=当前订单 salesOrganization，可在弹窗切换
      if (!stock || stock.canceled) return;
      const res = await createAndSubmit(stock.rec, row, product, stock.qty, targetItemId, src);   // ★ qty 为输入框(自动/手动)最终值
      await showAlert('挪库成功', 'success');
      console.log('[Nexus 挪用公共库存] 完成', { row: row, stock: stock, result: res });
      if (refreshPageData()) restoreDetailTab();
    } catch (err) {
      const msg = err && err.message ? err.message : String(err);
      await showAlert('操作失败：' + msg, 'error');
      console.error('[Nexus 挪用公共库存] 出错', err);
    } finally {
      _busy = false;
    }
  }

  function injectMoveButton() {
    let wrap = document.getElementById('gnx-controls');
    if (!wrap) {
      const oldBtn = document.getElementById('gnx-stock-order-btn');
      if (oldBtn && oldBtn.parentElement && oldBtn.parentElement.id !== 'gnx-controls') oldBtn.remove();

      wrap = document.createElement('span');
      wrap.id = 'gnx-controls';
      wrap.style.cssText = 'display:inline-flex;align-items:center;gap:6px;margin-right:8px;';

      const btn = document.createElement('button');
      btn.id = 'gnx-stock-order-btn';
      btn.type = 'button';
      btn.className = 'el-button el-button--primary el-button--small';
      btn.innerHTML = '<span>挪用公共库存</span>';
      btn.addEventListener('click', function () { if (!btn.disabled) moveStockMain(); });
      wrap.appendChild(btn);
    }
    return wrap;
  }

  function countCheckedDetailRows() {
    const body = findDetailBody();
    if (!body) return 0;
    return Array.from(body.tbody.querySelectorAll('tr')).filter(function (tr) {
      try { return isRowChecked(tr); } catch (e) { return false; }
    }).length;
  }

  function applyMoveButtonPlacement() {
    if (!featureOn('move.crossMove') || !RESERVATION_RE.test(PAGE_WIN.location.href)) {
      const wrap = document.getElementById('gnx-controls');
      if (wrap) wrap.remove();
      return false;
    }
    if (!hasDeferReleaseButton() || !isDetailTabActive()) {
      const stale = document.getElementById('gnx-controls');
      if (stale) stale.remove();
      return false;
    }
    const body = findDetailBody();
    const checkedRows = body ? Array.from(body.tbody.querySelectorAll('tr')).filter(function (tr) {
      try { return isRowChecked(tr); } catch (e) { return false; }
    }) : [];
    if (checkedRows.length !== 1) {
      const stale = document.getElementById('gnx-controls');
      if (stale) stale.remove();
      return false;
    }
    const wrap = injectMoveButton();
    const ys = Array.from(document.querySelectorAll('button')).filter(function (b) { return (b.innerText || '').trim() === '延期释放'; })[0];
    const container = ys && ys.parentElement;
    if (!container) return false;
    wrap.style.position = ''; wrap.style.top = ''; wrap.style.right = ''; wrap.style.zIndex = '';
    if (wrap.parentElement !== container) container.appendChild(wrap);
    if (wrap !== ys.previousElementSibling) container.insertBefore(wrap, ys);

    const moveBtn = wrap.querySelector('#gnx-stock-order-btn');
    if (moveBtn) {
      // 发货状态按表头文字定位，列被拖动/调整后仍然准确；已发货行与原生按钮一样置灰禁用。
      const shipped = cellText(body.table, checkedRows[0], '发货状态').trim() === '已发货';
      moveBtn.disabled = shipped;
      moveBtn.classList.toggle('is-disabled', shipped);
      if (shipped) {
        moveBtn.setAttribute('aria-disabled', 'true');
        moveBtn.title = '该明细行已发货，不可挪用公共库存';
      } else {
        moveBtn.removeAttribute('aria-disabled');
        moveBtn.title = '';
      }
    }
    return true;
  }

  function setupMoveButton() {
    if (PAGE_WIN.__gnxMoveBtnReady) return;
    PAGE_WIN.__gnxMoveBtnReady = true;
    applyMoveButtonPlacement();
    new MutationObserver(function () { applyMoveButtonPlacement(); })
      .observe(document.body, { childList: true, subtree: true });
    document.addEventListener('change', function (event) {
      const target = event.target;
      if (target && target.closest && target.closest('.el-table')) applyMoveButtonPlacement();
    }, true);
    document.addEventListener('click', function (event) {
      const target = event.target;
      if (target && target.closest && target.closest('.el-table__body .el-checkbox')) {
        setTimeout(applyMoveButtonPlacement, 0);
      }
    }, true);
    setInterval(applyMoveButtonPlacement, 1000);
  }

  const DUMMY_ID   = '__GNX_ANY__';
  const DUMMY_NAME = '不限仓库';
  const SEARCH_API = '/admin-api/crm/order/item/page';        // 跨库挪单的目标行搜索
  const MOVE_API   = '/admin-api/crm/order/move-item-v2';     // 跨库挪单提交
  const FALLBACK_MS = 30000;                                   // 兜底复位

  let bypassActive = false;          // 是否处于“本次按钮点击触发的放行窗口”
  let bypassFallbackTimer = null;
  let cachedPage = null;

  function findPageInst() {
    const appEl = document.querySelector('#app');
    const app = appEl && appEl.__vue_app__;
    const root = app && app._container && app._container._vnode;
    if (!root) return null;
    const stack = [root];
    let visited = 0;
    while (stack.length && visited < 400000) {
      const vn = stack.pop(); visited++;
      if (!vn) continue;
      const comp = vn.component;
      if (comp) {
        const nm = (comp.type && (comp.type.__name || comp.type.name)) || '';
        if (nm === 'ReservationDetailPage') return comp;
        if (comp.subTree) stack.push(comp.subTree);
      }
      const ch = vn.children;
      if (Array.isArray(ch)) { for (let i = 0; i < ch.length; i++) stack.push(ch[i]); }
      else if (ch && typeof ch === 'object' && typeof ch.default === 'function') {
        try { const r = ch.default(); if (Array.isArray(r)) for (let j = 0; j < r.length; j++) stack.push(r[j]); } catch (e) { /* 忽略 */ }
      }
      if (vn.dynamicChildren) { for (let k = 0; k < vn.dynamicChildren.length; k++) stack.push(vn.dynamicChildren[k]); }
      if (vn.suspense && vn.suspense.activeBranch) stack.push(vn.suspense.activeBranch);
    }
    return null;
  }
  function pageInst() {
    if (cachedPage && !cachedPage.isUnmounted) return cachedPage;
    cachedPage = findPageInst();
    return cachedPage;
  }

  function onSuccessFn() {
    const page = pageInst();
    if (!page) return null;
    const ref = page.refs && page.refs.crossWarehouseWarehouseDialogRef;
    const inst = ref && ref.$;
    const props = inst && inst.vnode && inst.vnode.props;
    const fn = props && props.onSuccess;
    if (typeof fn === 'function') return fn;
    cachedPage = null;
    return null;
  }
  function setWarehouse(id, name) {
    const fn = onSuccessFn();
    if (!fn) return false;
    fn({ id: id, name: name, warehouseArea: '' });
    return true;
  }

  function findKuakDialog() {
    let dlg = null;
    document.querySelectorAll('.el-dialog').forEach(function (d) {
      if (!dlg && d.offsetParent !== null && (d.innerText || '').indexOf('跨库挪单') >= 0) dlg = d;
    });
    return dlg;
  }
  function warehouseDisplay() {
    const dlg = findKuakDialog();
    if (!dlg) return null;
    let inp = null;
    dlg.querySelectorAll('input').forEach(function (i) {
      if (!inp && (i.placeholder || '').indexOf('仓库') >= 0) inp = i;
    });
    return inp ? inp.value.trim() : null;
  }

  function bypassReset() {
    bypassActive = false;
    setBypassActive(false);
    if (bypassFallbackTimer) { clearTimeout(bypassFallbackTimer); bypassFallbackTimer = null; }
    try { setWarehouse('', ''); } catch (e) { /* 忽略 */ }
  }
  function onRelevantDone() { if (bypassActive) bypassReset(); }

  (function installRequestHooks() {
    const prevOpen = PAGE_WIN.XMLHttpRequest.prototype.open;
    PAGE_WIN.XMLHttpRequest.prototype.open = function (method, url) {
      const on = featureOn('move.warehouseBypass');
      const u = String(url);
      if (on && bypassActive && u.indexOf(SEARCH_API) >= 0) {
        const stripped = u.replace(/([?&])warehouseId=[^&]*/g, '$1')
                          .replace(/[?&]{2,}/g, '&')
                          .replace(/[?&]$/, '');
        try { this.addEventListener('loadend', onRelevantDone, { once: true }); } catch (e) { /* 忽略 */ }
        return prevOpen.apply(this, [method, stripped].concat(Array.prototype.slice.call(arguments, 2)));
      }
      if (on && bypassActive && u.indexOf(MOVE_API) >= 0) {
        try { this.addEventListener('loadend', onRelevantDone, { once: true }); } catch (e) { /* 忽略 */ }
      }
      return prevOpen.apply(this, arguments);
    };

    const prevFetch = PAGE_WIN.fetch;
    PAGE_WIN.fetch = function (input, init) {
      const on = featureOn('move.warehouseBypass');
      const u = (typeof input === 'string') ? input : (input && input.url) || '';
      if (on && bypassActive && u.indexOf(SEARCH_API) >= 0) {
        const stripped = u.replace(/([?&])warehouseId=[^&]*/g, '$1')
                          .replace(/[?&]{2,}/g, '&')
                          .replace(/[?&]$/, '');
        return prevFetch.call(this, stripped, init)
          .then(function (res) { onRelevantDone(); return res; },
                function (err) { onRelevantDone(); throw err; });
      }
      return prevFetch.apply(this, arguments);
    };
  })();

  document.addEventListener('click', function (e) {
    if (!featureOn('move.warehouseBypass')) return;
    const btn = e.target && e.target.closest && e.target.closest('button');
    if (!btn) return;
    const label = (btn.innerText || '').trim();
    if (label !== '查询' && label !== '确定') return;

    const dlg = findKuakDialog();
    if (!dlg || !dlg.contains(btn)) return;     // 只认「跨库挪单」弹窗里的这两个按钮

    if (warehouseDisplay()) return;

    if (!setWarehouse(DUMMY_ID, DUMMY_NAME)) return;
    bypassActive = true;
    setBypassActive(true);   // 同时让静默层不再连「跨库挪单」弹窗一起隐藏
    if (bypassFallbackTimer) clearTimeout(bypassFallbackTimer);
    bypassFallbackTimer = setTimeout(bypassReset, FALLBACK_MS);
  }, true);

  function removeRequiredStar() {
    if (!featureOn('move.warehouseBypass')) return;
    const dlg = findKuakDialog();
    if (!dlg) return;
    dlg.querySelectorAll('span.text-red-500').forEach(function (s) {
      if ((s.innerText || '').trim() !== '*') return;
      const p = s.parentElement;
      if (p && p.classList && p.classList.contains('filter-label') && (p.innerText || '').indexOf('目标仓库') >= 0) {
        s.style.display = 'none';
      }
    });
  }
  let starTimer = null;
  new MutationObserver(function () {
    if (starTimer) return;
    starTimer = PAGE_WIN.setTimeout(function () { starTimer = null; removeRequiredStar(); }, 150);
  }).observe(document.body, { childList: true, subtree: true });
  removeRequiredStar();

  const COPY_DATA_KEY = { 1: 'RESERVATION_COPY_DATA', 3: 'ACTUAL_ORDER_COPY_DATA' };

  let _copyDetailCache = null;      // { id, data }
  let _copyDetailPending = null;    // { id, promise }：OA 与复制共用同一次 order/get

  async function loadOrderDetail() {
    const id = getSrcOrderId();
    if (!id) throw new Error('无法从地址栏解析订单 id');
    if (_copyDetailCache && _copyDetailCache.id === id) return _copyDetailCache.data;
    if (_copyDetailPending && _copyDetailPending.id === id) return _copyDetailPending.promise;
    const promise = api('GET', API_BASE + '/crm/order/get?id=' + encodeURIComponent(id)).then((j) => {
      const data = (j && j.data) || {};
      _copyDetailCache = { id: id, data: data };
      return data;
    }).finally(() => {
      if (_copyDetailPending && _copyDetailPending.promise === promise) _copyDetailPending = null;
    });
    _copyDetailPending = { id: id, promise: promise };
    return promise;
  }

  function mapOrderItemForCreate(it) {
    return {
      productCode: it.productCode || '',
      productName: it.productName || '',
      model: it.model || '',
      type: it.type || '',
      stockAvailabileId: it.stockAvailabileId != null ? it.stockAvailabileId : null,
      quantity: it.quantity != null ? it.quantity : null,
      availableQuantity: it.availableQuantity != null ? it.availableQuantity : null,
      applyQuantity: it.applyQuantity != null ? it.applyQuantity : 0,
      demandDeliveryDate: it.demandDeliveryDate || '',
      warranty: it.warranty,
      spareWarranty: it.spareWarranty,
      standardWarranty: it.standardWarranty,
      price: it.price,
      taxRate: it.taxRate,
      batchNo: it.batchNo,
      transferOrderNo: it.transferOrderNo,
      transferOutNo: it.transferOutNo,
      warehouseId: it.warehouseId,
      warehouseName: it.warehouseName,
      ownerCode: it.ownerCode,
      ownerName: it.ownerName,
      expectedStockTime: it.expectedStockTime,
      lineId: it.lineId,
      remark: it.remark,
      editing: true,
    };
  }

  function withCopyItems(key, items) {
    const proto = PAGE_WIN.Storage.prototype;
    const orig = proto.setItem;
    let done = false;
    const restore = () => { if (!done) { done = true; proto.setItem = orig; } };
    proto.setItem = function (k, v) {
      if (k === key && !done) {
        try {
          const obj = JSON.parse(v);
          obj.items = items;
          restore();
          return orig.call(this, k, JSON.stringify(obj));
        } catch (e) { /* 解析失败就按原样写 */ }
      }
      return orig.call(this, k, v);
    };
    setTimeout(restore, 5000);   // 兜底：5 秒内没拦到就自动撤掉
  }

  const COPY_ARROW_SVG = '<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="img" width="1em" height="1em"'
    + ' viewBox="0 0 1024 1024" data-icon="ep:arrow-down" class="iconify iconify--ep">'
    + '<path fill="currentColor" d="M831.872 340.864L512 652.672L192.128 340.864a30.59 30.59 0 0 0-42.752 0'
    + 'a29.12 29.12 0 0 0 0 41.6L489.664 714.24a32 32 0 0 0 44.672 0l340.288-331.712a29.12 29.12 0 0 0 0-41.728'
    + 'a30.59 30.59 0 0 0-42.752 0z"></path></svg>';

  let _copyBtn = null;      // 当前接管的原生「复制」按钮
  let _copyMenu = null;     // 复用 Element Plus 结构的菜单
  let _copyUnsupportedId = '';   // 已确认不支持「复制全部」的订单 id；避免反复装饰/撤销造成 DOM 抖动甚至死循环

  function findCopyButton(doc) {
    return [...doc.querySelectorAll('button')].find((b) => {
      if (b.getAttribute('aria-haspopup')) return false;          // 工厂单自带下拉，跳过
      if (b.closest('[data-gnx-copy-menu]')) return false;
      return (b.innerText || '').trim() === '复制';
    }) || null;
  }

  function decorateCopyButton(btn) {
    if (btn.querySelector('.gnx-copy-arrow')) return;
    const icon = document.createElement('i');
    icon.className = 'el-icon v-icon el-icon--right gnx-copy-arrow';
    icon.style.fontSize = '16px';
    const inner = document.createElement('span');
    inner.className = 'el-icon--right';
    inner.style.fontSize = '16px';
    inner.style.height = '1em';
    inner.innerHTML = COPY_ARROW_SVG;
    icon.appendChild(inner);
    const host = [...btn.children].find((c) => c.tagName === 'SPAN') || btn;
    host.appendChild(icon);
  }

  function closeCopyMenu() {
    if (_copyMenu) _copyMenu.style.display = 'none';
  }

  function ensureCopyMenu(doc) {
    if (_copyMenu && _copyMenu.isConnected) return _copyMenu;
    const pop = doc.createElement('div');
    pop.className = 'el-popper is-pure is-light el-tooltip el-dropdown__popper';
    pop.setAttribute('data-gnx-copy-menu', '1');
    pop.setAttribute('data-popper-placement', 'bottom');
    pop.setAttribute('tabindex', '-1');
    pop.setAttribute('role', 'tooltip');
    pop.style.cssText = 'position:fixed;display:none;z-index:99999;';
    pop.innerHTML = '<div class="el-scrollbar"><div class="el-scrollbar__wrap el-scrollbar__wrap--hidden-default">'
      + '<div class="el-scrollbar__view el-dropdown__list">'
      + '<ul class="el-dropdown-menu el-dropdown-menu--default" tabindex="-1" role="menu">'
      + '<li data-el-collection-item="" aria-disabled="false" class="el-dropdown-menu__item" tabindex="-1" role="menuitem" data-cmd="all">复制全部</li>'
      + '<li data-el-collection-item="" aria-disabled="false" class="el-dropdown-menu__item" tabindex="-1" role="menuitem" data-cmd="main">复制主表</li>'
      + '</ul></div></div></div>'
      + '<span class="el-popper__arrow" data-popper-arrow=""></span>';
    pop.addEventListener('click', (e) => {
      const li = e.target.closest && e.target.closest('[data-cmd]');
      if (!li) return;
      e.stopPropagation();
      closeCopyMenu();
      const btn = _copyBtn;
      if (!btn) return;
      if (li.dataset.cmd === 'main') { nativeCopy(btn); return; }
      copyAllWithItems(btn);
    });
    doc.body.appendChild(pop);
    _copyMenu = pop;
    return pop;
  }

  function nativeCopy(btn) {
    btn.dataset.gnxBypass = '1';
    try { btn.click(); } finally { delete btn.dataset.gnxBypass; }
  }

  async function copyAllWithItems(btn) {
    try {
      const detail = await loadOrderDetail();
      const type = Number(detail.reservationType) || 1;
      if (!COPY_DATA_KEY[type]) {
        await showDialog({ message: '当前单据类型不支持「复制全部」。', type: 'warn' });
        return;
      }
      const items = (detail.items || []).map(mapOrderItemForCreate);
      if (!items.length) {
        await showDialog({ message: '该订单没有明细行，已按「复制主表」处理。', type: 'warn' });
        nativeCopy(btn);
        return;
      }
      withCopyItems(COPY_DATA_KEY[type], items);
      nativeCopy(btn);
    } catch (err) {
      await showDialog({ message: '复制全部失败：' + (err && err.message ? err.message : String(err)), type: 'error' });
    }
  }

  function openCopyMenu(doc, btn) {
    const menu = ensureCopyMenu(doc);
    menu.style.display = 'block';
    const r = btn.getBoundingClientRect();
    menu.style.left = (r.left + 6) + 'px';     // 与工厂单下拉的偏移一致
    menu.style.top = (r.bottom + 12) + 'px';
    const arrow = menu.querySelector('.el-popper__arrow');
    if (arrow) arrow.style.left = Math.max(6, menu.offsetWidth / 2 - 6) + 'px';
  }

  function installCopyCapture(win, doc) {
    if (win.__gnxCopyCapture) return;
    win.__gnxCopyCapture = true;
    doc.addEventListener('click', (e) => {
      if (!featureOn('copy.upgrade')) return;
      const btn = _copyBtn;
      if (!btn) return;
      const menu = _copyMenu;
      const open = menu && menu.style.display === 'block';
      if (open && menu.contains(e.target)) return;              // 菜单项自己处理
      if (open && !btn.contains(e.target)) { closeCopyMenu(); return; }
      if (!btn.contains(e.target)) return;
      if (btn.dataset.gnxBypass === '1') return;                // 放行原生逻辑
      e.preventDefault();
      e.stopPropagation();
      if (open) closeCopyMenu(); else openCopyMenu(doc, btn);
    }, true);
    doc.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeCopyMenu(); }, true);
    win.addEventListener('scroll', () => closeCopyMenu(), true);
    win.addEventListener('resize', () => closeCopyMenu());
  }

  function teardownCopyUpgrade(doc) {
    closeCopyMenu();
    const arrow = doc.querySelector('.gnx-copy-arrow');
    if (arrow) arrow.remove();
    if (_copyBtn) { _copyBtn.dataset.gnxCopyReady = ''; _copyBtn = null; }
  }

  function applyCopyUpgrade(win, doc) {
    if (!RESERVATION_RE.test(win.location.href)) return;

    if (!featureOn('copy.upgrade')) {
      teardownCopyUpgrade(doc);
      return;
    }

    const btn = findCopyButton(doc);
    if (!btn) return;
    if (_copyBtn === btn && btn.dataset.gnxCopyReady === '1') return;
    const orderId = getSrcOrderId();
    if (!orderId || _copyUnsupportedId === orderId) return;
    const cachedDetail = (_copyDetailCache && _copyDetailCache.id === orderId) ? _copyDetailCache.data : null;
    if (cachedDetail && !COPY_DATA_KEY[Number(cachedDetail.reservationType) || 1]) {
      _copyUnsupportedId = orderId;
      return;
    }

    // 先完成按钮升级，不再等待 order/get；订单详情同时后台预取，点开菜单时通常已就绪。
    _copyBtn = btn;
    btn.dataset.gnxCopyReady = '1';
    decorateCopyButton(btn);
    installCopyCapture(win, doc);

    loadOrderDetail().then((detail) => {
      if (_copyBtn !== btn || getSrcOrderId() !== orderId) return;
      const type = Number(detail.reservationType) || 1;
      if (COPY_DATA_KEY[type]) return;   // 只处理预留单(1)/实单备货(3)
      _copyUnsupportedId = orderId;      // 关键：标记后不再重试，否则 MutationObserver 会被装饰/撤销互相触发形成死循环
      closeCopyMenu();
      const arrow = btn.querySelector('.gnx-copy-arrow');
      if (arrow) arrow.remove();
      delete btn.dataset.gnxCopyReady;
      if (_copyBtn === btn) _copyBtn = null;
    }).catch(() => {});
  }

  function setupCopyUpgrade(win, doc) {
    if (win.__gnxCopyReady) return;
    if (!RESERVATION_RE.test(win.location.href)) return;
    win.__gnxCopyReady = true;
    loadOrderDetail().catch(() => {});   // 页面开始就预取详情，避免点开复制菜单时再等接口
    const run = () => {
      // 不再防抖/延迟：DOM 里一出现复制按钮就在同一轮微任务里升级完成，页面加载完即是最终形态。
      try { applyCopyUpgrade(win, doc); } catch (e) { /* 忽略 */ }
    };
    run();
    new win.MutationObserver(run).observe(doc.body, { childList: true, subtree: true });
  }

  const OA_BASE = 'https://oa.goodwe.com:8088';
  const OA_ITS_BASE = 'https://its.goodwe.com:9999';
  const OA_ITS_TOKEN = 'E891A1DD88F646AFA8889BB0A925BFBC';
  const OA_DOWNLOAD_BTN_ID = 'gnx-oa-download-btn';
  const OA_DOWNLOAD_MENU_ATTR = 'data-gnx-oa-menu';
  const OA_LOGIN_RETRY_GAP = 60 * 1000;
  const OA_DOWNLOAD_OPTIONS = [
    { cmd: 'pi-pdf', label: 'PI (PDF)', kind: 'PI', type: '1', ext: 'pdf' },
    { cmd: 'pi-doc', label: 'PI (DOC)', kind: 'PI', type: '0', ext: 'docx' },
    { cmd: 'bpo-pdf', label: 'BPO (PDF)', kind: 'BPO', type: '1', ext: 'pdf' },
    { cmd: 'bpo-doc', label: 'BPO (DOC)', kind: 'BPO', type: '0', ext: 'docx' },
  ];

  let oaLoginInFlight = null;
  let oaLoginFailure = null;       // { key, at, error }：失败后的短冷却，避免一次启动连打两次登录
  let oaLoginErrorAt = 0;
  let oaLoginErrorMsg = '';
  let oaDownloading = false;
  let _oaBtn = null;
  let _oaMenu = null;
  const oaCheck = {
    generation: 0,
    orderId: '',
    orderNo: '',
    credsKey: '',
    status: 'idle',                // idle | checking | ready | notfound | error
    requestId: '',
    at: 0,
    error: null,
    inFlight: null,
  };

  function oaHasCreds() {
    return String(S['oa.username'] || '').trim() !== '' && String(S['oa.password'] || '') !== '';
  }

  function oaCredsKey() {
    return String(S['oa.username'] || '').trim() + '\u0001' + String(S['oa.password'] || '');
  }

  function gmHttp(opts) {
    return new Promise(function (resolve, reject) {
      var fn = null;
      try { fn = (typeof GM_xmlhttpRequest === 'function') ? GM_xmlhttpRequest : null; } catch (e) { fn = null; }
      if (!fn) {
        reject(new Error('未授予 GM_xmlhttpRequest 权限，请重新安装脚本'));
        return;
      }
      var done = false;
      var finish = function (cb, value) {
        if (done) return;
        done = true;
        cb(value);
      };
      try {
        fn({
          method: opts.method || 'GET',
          url: opts.url,
          headers: opts.headers || {},
          data: opts.data,
          timeout: opts.timeout || 30000,
          responseType: opts.responseType || 'text',
          onload: function (res) { finish(resolve, res); },
          onerror: function (err) {
            finish(reject, new Error('网络请求失败' + (err && err.error ? '：' + err.error : '')));
          },
          ontimeout: function () { finish(reject, new Error('网络请求超时')); },
          onabort: function () { finish(reject, new Error('网络请求已取消')); },
        });
      } catch (e) {
        finish(reject, e instanceof Error ? e : new Error(String(e)));
      }
    });
  }

  function gmText(res) {
    if (res && typeof res.responseText === 'string') return res.responseText;
    if (res && typeof res.response === 'string') return res.response;
    return '';
  }

  function oaHeaders(extra) {
    return Object.assign({
      'Content-Type': 'application/x-www-form-urlencoded; charset=utf-8',
      'X-Requested-With': 'XMLHttpRequest',
      'Accept': '*/*',
      'Referer': OA_BASE + '/wui/index.html',
    }, extra || {});
  }

  function oaLoginFailureMessage(err) {
    var msg = (err && err.message) ? String(err.message) : String(err || '');
    if (err && err.oaNeedCreds) {
      return '尚未配置 OA 账号密码。\n请到右下角 ⚙ 设置界面 →「OA 下载」填写。';
    }
    var tip = '请到右下角 ⚙ 设置界面 →「OA 下载」检查 OA 账号密码或账号状态。';
    if (err && err.wrongPassword) tip = '请到右下角 ⚙ 设置界面 →「OA 下载」更新 OA 账号和密码。';
    return 'OA 登录失败：' + (msg || '未知原因') + '\n' + tip;
  }

  function notifyOaLoginFailure(err) {
    if (PAGE_WIN !== PAGE_WIN.top) return;
    var msg = oaLoginFailureMessage(err);
    var now = Date.now();
    if (oaLoginErrorMsg === msg && now - oaLoginErrorAt < 30000) return;
    oaLoginErrorMsg = msg;
    oaLoginErrorAt = now;
    showDialog({ type: 'warn', title: 'OA 登录失败', message: msg }).catch(function () {});
  }

  async function oaLoginRaw() {
    if (!oaHasCreds()) {
      var need = new Error('未配置 OA 账号密码');
      need.oaNeedCreds = true;
      throw need;
    }
    var payload = new URLSearchParams({
      islanguid: '7',
      loginid: String(S['oa.username'] || '').trim(),
      userpassword: String(S['oa.password'] || ''),
      dynamicPassword: '',
      tokenAuthKey: '',
      validatecode: '',
      validateCodeKey: '',
      logintype: '1',
      messages: '',
      isie: 'false',
      appid: '',
      service: '',
    }).toString();
    var res = await gmHttp({
      method: 'POST',
      url: OA_BASE + '/api/hrm/login/checkLogin',
      headers: oaHeaders(),
      data: payload,
      timeout: 20000,
    });
    var text = gmText(res);
    var j = null;
    try { j = JSON.parse(text); } catch (e) { j = null; }
    if (!j) {
      var bad = new Error('OA 登录接口返回异常（HTTP ' + res.status + '）');
      bad.oaLogin = true;
      throw bad;
    }
    var ok = String(j.loginstatus) === 'true' || String(j.msgcode) === '0';
    if (!ok) {
      var msg = String(j.msg || j.message || '登录失败').trim();
      var err = new Error(msg);
      err.oaLogin = true;
      err.wrongPassword = /用户名或密码|账号或密码|密码错误|密码不正确|密码不匹配|用户名不存在/.test(msg)
        || String(j.msgcode) === '16';
      throw err;
    }
    return j;
  }

  function oaLogin() {
    if (oaLoginInFlight) return oaLoginInFlight;
    var key = oaCredsKey();
    if (oaLoginFailure && oaLoginFailure.key === key && Date.now() - oaLoginFailure.at < OA_LOGIN_RETRY_GAP) {
      return Promise.reject(oaLoginFailure.error);
    }
    oaLoginInFlight = oaLoginRaw().then(function (j) {
      oaLoginInFlight = null;
      oaLoginFailure = null;
      return j;
    }, function (err) {
      oaLoginInFlight = null;
      oaLoginFailure = { key: key, at: Date.now(), error: err };
      notifyOaLoginFailure(err);
      throw err;
    });
    return oaLoginInFlight;
  }

  async function oaApi(method, path, params, retried) {
    var data;
    if (params != null) data = new URLSearchParams(params).toString();
    else if (method === 'POST') data = '';
    var res = await gmHttp({
      method: method,
      url: OA_BASE + path,
      headers: oaHeaders(),
      data: data,
      timeout: 30000,
    });
    var text = gmText(res);
    if (res.status >= 400) {
      throw new Error('OA HTTP ' + res.status + (text ? '：' + text.slice(0, 120) : ''));
    }
    var j = null;
    try { j = JSON.parse(text); } catch (e) { j = null; }
    var looksLogin = !j && /id=["']loginid["']|登录密码|login\/checkLogin|用户登录/i.test(text);
    var expired = looksLogin
      || (j && (String(j.errorCode) === '002'
        || (j.status === false && /登录.*(超时|过期)|未登录|重新登录/.test(String(j.msg || '')))));
    if (expired) {
      if (!retried) {
        await oaLogin();
        return oaApi(method, path, params, true);
      }
      var expiredErr = new Error('OA 登录信息已过期');
      expiredErr.oaExpired = true;
      throw expiredErr;
    }
    if (!j) throw new Error('OA 返回内容不是 JSON（HTTP ' + res.status + '）');
    return j;
  }

  function oaOrderSearchParams(orderNo) {
    return {
      viewcondition: '0',
      operBtnKey: 'batchSubmit',
      belongPathTree: 'true',
      fromwhere: 'queryIndex',
      menuIds: '1,15',
      menuPathIds: '1,15',
      requestname: '订单编号:' + orderNo + ',',
      workcode: '',
      typeid: '',
      workflowid: '',
      requestlevel: '',
      creatertype: '0',
      ownerdepartmentid: '',
      creatersubcompanyid: '',
      createdateselect: '0',
      createdatefrom: '',
      createdateto: '',
      recievedateselect: '0',
      recievedatefrom: '',
      recievedateto: '',
      wfstatu: '0',
      archivestyle: '0',
      isdeleted: '0',
      nodetype: '',
      unophrmid: '',
      docids: '',
      hrmcreaterid: '',
      crmids: '',
      proids: '',
    };
  }

  function oaEscapeRegExp(s) {
    return String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function oaOrderNameMatches(name, orderNo) {
    if (!name || !orderNo) return false;
    var re = new RegExp('(^|[^A-Za-z0-9-])' + oaEscapeRegExp(orderNo) + '(?![A-Za-z0-9-])');
    return re.test(String(name));
  }

  async function oaFindOrderInOa(orderNo) {
    var keyRes = await oaApi('POST', '/api/workflow/customQuery/getQueryResultKey', oaOrderSearchParams(orderNo));
    var sessionkey = keyRes && keyRes.sessionkey;
    if (!sessionkey) throw new Error('OA 搜索没有返回 sessionkey');
    var dataRes = await oaApi('POST', '/api/ec/dev/table/datas', {
      dataKey: sessionkey,
      current: '1',
      sortParams: '[]',
    });
    var rows = (dataRes && Array.isArray(dataRes.datas)) ? dataRes.datas : [];
    var candidates = rows.filter(function (row) {
      return row && row.requestid && oaOrderNameMatches(row.requestname, orderNo);
    });
    if (!candidates.length) return null;
    var chosen = candidates.find(function (row) {
      return /销售合同/.test(String(row.workflowidspan || ''));
    }) || candidates[0];
    return { requestId: String(chosen.requestid) };
  }

  let oaFormCache = { requestId: '', promise: null };

  function oaLoadFormInfo(requestId) {
    var rid = String(requestId || '');
    if (!rid) return Promise.reject(new Error('缺少 OA 流程 id'));
    if (oaFormCache.requestId === rid && oaFormCache.promise) return oaFormCache.promise;
    var promise = (async function () {
      var form = await oaApi('POST', '/api/workflow/reqform/loadForm?requestid=' + encodeURIComponent(rid), null);
      var main = (form && form.maindata) || {};
      return {
        requestId: rid,
        orderNo: String((main.field15418 && main.field15418.value) || '').trim(),
        chqy: String((main.field15420 && main.field15420.value) || '50'),
        fplx: String((main.field19045 && main.field19045.value) || ''),
      };
    })();
    oaFormCache = { requestId: rid, promise: promise };
    promise.catch(function () {
      if (oaFormCache.requestId === rid && oaFormCache.promise === promise) {
        oaFormCache = { requestId: '', promise: null };
      }
    });
    return promise;
  }

  function oaHeaderValue(headers, name) {
    if (!headers) return '';
    var re = new RegExp('^' + oaEscapeRegExp(name) + ':\\s*(.*)$', 'im');
    var m = re.exec(String(headers));
    return m ? m[1].trim() : '';
  }

  function oaFilenameFromHeaders(headers) {
    var cd = oaHeaderValue(headers, 'content-disposition');
    if (!cd) return '';
    var m = /filename\*\s*=\s*(?:UTF-8'')?([^;]+)/i.exec(cd);
    if (m) {
      var utf8 = m[1].trim().replace(/^["']|["']$/g, '');
      try { return decodeURIComponent(utf8); } catch (e) { return utf8; }
    }
    m = /filename\s*=\s*("([^"]+)"|([^;]+))/i.exec(cd);
    if (m) return String(m[2] || m[3] || '').trim();
    return '';
  }

  function oaSafeFilename(name) {
    return String(name || '').replace(/[\\/:*?"<>|\r\n]/g, '_').trim();
  }

  async function oaBlobText(blob) {
    try { if (blob && typeof blob.text === 'function') return await blob.text(); } catch (e) { /* 忽略 */ }
    try {
      return await new Promise(function (resolve) {
        try {
          var reader = new PAGE_WIN.FileReader();
          reader.onload = function () { resolve(String(reader.result || '')); };
          reader.onerror = function () { resolve(''); };
          reader.readAsText(blob);
        } catch (e) { resolve(''); }
      });
    } catch (e) { return ''; }
  }

  function oaSaveBlob(win, blob, filename) {
    var url = win.URL.createObjectURL(blob);
    var a = win.document.createElement('a');
    a.href = url;
    a.download = filename;
    a.style.display = 'none';
    (win.document.body || win.document.documentElement).appendChild(a);
    try { a.click(); } finally {
      try { a.remove(); } catch (e) { /* 忽略 */ }
      win.setTimeout(function () { try { win.URL.revokeObjectURL(url); } catch (e) { /* 忽略 */ } }, 30000);
    }
  }

  function oaRemoveDownloadButton(doc) {
    var d = doc || PAGE_WIN.document;
    var btn = d.getElementById(OA_DOWNLOAD_BTN_ID);
    if (btn) btn.remove();
    if (_oaBtn && !_oaBtn.isConnected) _oaBtn = null;
  }

  function closeOaDownloadMenu() {
    if (_oaMenu) _oaMenu.style.display = 'none';
    if (_oaBtn) _oaBtn.setAttribute('aria-expanded', 'false');
  }

  function ensureOaDownloadMenu(doc) {
    if (_oaMenu && _oaMenu.isConnected) return _oaMenu;
    var pop = doc.createElement('div');
    pop.className = 'el-popper is-pure is-light el-tooltip el-dropdown__popper';
    pop.setAttribute(OA_DOWNLOAD_MENU_ATTR, '1');
    pop.setAttribute('data-popper-placement', 'bottom');
    pop.setAttribute('tabindex', '-1');
    pop.setAttribute('role', 'tooltip');
    pop.style.cssText = 'position:fixed;display:none;z-index:99999;';
    pop.innerHTML = '<div class="el-scrollbar"><div class="el-scrollbar__wrap el-scrollbar__wrap--hidden-default">'
      + '<div class="el-scrollbar__view el-dropdown__list">'
      + '<ul class="el-dropdown-menu el-dropdown-menu--default" tabindex="-1" role="menu">'
      + OA_DOWNLOAD_OPTIONS.map(function (o) {
        return '<li data-el-collection-item="" aria-disabled="false" class="el-dropdown-menu__item" tabindex="-1" role="menuitem" data-oa-cmd="' + o.cmd + '">' + o.label + '</li>';
      }).join('')
      + '</ul></div></div></div>'
      + '<span class="el-popper__arrow" data-popper-arrow=""></span>';
    pop.addEventListener('click', function (e) {
      var li = e.target && e.target.closest ? e.target.closest('[data-oa-cmd]') : null;
      if (!li) return;
      e.stopPropagation();
      var cmd = li.getAttribute('data-oa-cmd');
      closeOaDownloadMenu();
      downloadOaFile(cmd, PAGE_WIN, PAGE_WIN.document).catch(function () {});
    });
    doc.body.appendChild(pop);
    _oaMenu = pop;
    return pop;
  }

  function openOaDownloadMenu(win, doc, btn) {
    if (!btn || !oaCheck.requestId) return;
    var menu = ensureOaDownloadMenu(doc);
    menu.style.display = 'block';
    var r = btn.getBoundingClientRect();
    var vw = win.innerWidth || doc.documentElement.clientWidth || 1024;
    var w = menu.offsetWidth || 120;
    menu.style.left = Math.max(8, Math.min(r.left, vw - w - 8)) + 'px';
    menu.style.top = (r.bottom + 12) + 'px';
    btn.setAttribute('aria-expanded', 'true');
  }

  function oaDownloadButtonHtml() {
    var downloadIcon = '<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="img" width="1em" height="1em"'
      + ' viewBox="0 0 1024 1024" data-icon="ep:download" class="iconify iconify--ep">'
      + '<path fill="currentColor" d="M160 832h704a32 32 0 1 1 0 64H160a32 32 0 1 1 0-64m384-253.696 236.288-236.288'
      + 'a32 32 0 1 1 45.248 45.248L508.248 704.64a32 32 0 0 1-45.248 0L145.664 387.264'
      + 'a32 32 0 0 1 45.248-45.248L427.2 578.304V128a32 32 0 0 1 64 0z"/></svg>';
    return '<span class=""><i class="el-icon v-icon mr-5px" style="font-size: 16px;">'
      + '<span class="mr-5px" style="font-size: 16px; height: 1em;">' + downloadIcon + '</span></i> 下载'
      + '<i class="el-icon v-icon el-icon--right gnx-oa-arrow" style="font-size: 16px;">'
      + '<span class="el-icon--right" style="font-size: 16px; height: 1em;">' + COPY_ARROW_SVG + '</span></i></span>';
  }

  function ensureOaDownloadButton(win, doc, copyBtn) {
    if (!oaCheck.requestId || !copyBtn) return;
    var btn = doc.getElementById(OA_DOWNLOAD_BTN_ID);
    if (!btn) {
      btn = doc.createElement('button');
      btn.id = OA_DOWNLOAD_BTN_ID;
      btn.type = 'button';
      btn.className = copyBtn.className || 'el-button el-button--success el-button--default';
      btn.setAttribute('aria-haspopup', 'menu');
      btn.setAttribute('aria-expanded', 'false');
      btn.title = '从 OA 下载 PI / BPO';
      btn.innerHTML = oaDownloadButtonHtml();
    }
    if (copyBtn.parentElement && (btn.parentElement !== copyBtn.parentElement || btn.previousElementSibling !== copyBtn)) {
      copyBtn.parentElement.insertBefore(btn, copyBtn.nextSibling);
    }
    _oaBtn = btn;
  }

  function resetOaCheckState() {
    oaCheck.generation++;
    oaCheck.orderId = '';
    oaCheck.orderNo = '';
    oaCheck.credsKey = '';
    oaCheck.status = 'idle';
    oaCheck.requestId = '';
    oaCheck.at = 0;
    oaCheck.error = null;
    oaCheck.inFlight = null;
  }

  // 查询并缓存当前预留单对应的 OA 流程 requestid。OA 下载按钮与「预留单号打开 OA」共用同一次查询。
  function oaEnsureOrderLookup(win, doc) {
    var orderId = getSrcOrderId();
    if (!orderId || !oaHasCreds()) return Promise.resolve(null);
    var credsKey = oaCredsKey();
    if (oaCheck.orderId !== orderId || oaCheck.credsKey !== credsKey) {
      oaCheck.generation++;
      oaCheck.orderId = orderId;
      oaCheck.credsKey = credsKey;
      oaCheck.orderNo = '';
      oaCheck.status = 'idle';
      oaCheck.requestId = '';
      oaCheck.at = 0;
      oaCheck.error = null;
      oaCheck.inFlight = null;
      closeOaDownloadMenu();
      oaRemoveDownloadButton(doc);
    }
    if (oaCheck.status === 'ready') return Promise.resolve(oaCheck.requestId);
    if (oaCheck.status === 'notfound') return Promise.resolve(null);
    if (oaCheck.status === 'error') return Promise.reject(oaCheck.error || new Error('OA 查询失败'));
    if (oaCheck.inFlight) return oaCheck.inFlight;

    oaCheck.status = 'checking';
    var gen = oaCheck.generation;
    var inFlight = (async function () {
      try {
        var detail = await loadOrderDetail();
        if (gen !== oaCheck.generation) return null;
        var orderNo = String((detail && detail.reservationNo) || '').trim();
        if (!orderNo) throw new Error('订单编号为空，无法搜索 OA');
        oaCheck.orderNo = orderNo;
        var found = await oaFindOrderInOa(orderNo);
        if (gen !== oaCheck.generation) return null;
        if (!found) {
          oaCheck.status = 'notfound';
          oaCheck.at = Date.now();
          return null;
        }
        oaCheck.status = 'ready';
        oaCheck.requestId = found.requestId;
        oaCheck.at = Date.now();
        oaLoadFormInfo(found.requestId).catch(function () {});
        return found.requestId;
      } catch (err) {
        if (gen !== oaCheck.generation) return null;
        oaCheck.status = 'error';
        oaCheck.error = err;
        oaCheck.at = Date.now();
        console.warn('[Nexus OA 查询] 查询 OA 订单失败：', err && err.message ? err.message : err);
        throw err;
      }
    })();
    oaCheck.inFlight = inFlight;
    var afterLookup = function () {
      if (oaCheck.inFlight === inFlight) oaCheck.inFlight = null;
      if (gen !== oaCheck.generation) return;
      win.setTimeout(function () {
        applyOaDownload(win, doc).catch(function () {});
        try { applyOaOrderLink(win, doc); } catch (e) { /* 忽略 */ }
      }, 0);
    };
    inFlight.then(afterLookup, afterLookup);
    return inFlight;
  }

  function oaSpawnDownloadStep(win, doc, copyBtn) {
    var pending = oaEnsureOrderLookup(win, doc);
    if (oaCheck.status === 'ready') {
      ensureOaDownloadButton(win, doc, copyBtn);
      return;
    }
    pending.catch(function () {});
  }

  async function applyOaDownload(win, doc) {
    if (!RESERVATION_RE.test(win.location.href)) {
      closeOaDownloadMenu();
      oaRemoveDownloadButton(doc);
      return;
    }
    if (!featureOn('oa.download') || !oaHasCreds()) {
      closeOaDownloadMenu();
      oaRemoveDownloadButton(doc);
      // 「预留单号跳转 OA」仍开启时保留查询结果供跳转复用；两个功能都不用才清空。
      if (!featureOn('res.oaLink') || !oaHasCreds()) resetOaCheckState();
      return;
    }
    var orderId = getSrcOrderId();
    if (!orderId) return;
    var copyBtn = findCopyButton(doc);
    oaSpawnDownloadStep(win, doc, copyBtn);
    if (!copyBtn) {
      oaRemoveDownloadButton(doc);
      return;
    }
  }

  function teardownOaDownload() {
    closeOaDownloadMenu();
    oaRemoveDownloadButton(PAGE_WIN.document);
    resetOaCheckState();
  }

  function installOaDownloadCapture(win, doc) {
    if (win.__gnxOaCapture) return;
    win.__gnxOaCapture = true;
    doc.addEventListener('click', function (e) {
      if (!featureOn('oa.download')) return;
      var btn = _oaBtn || doc.getElementById(OA_DOWNLOAD_BTN_ID);
      if (!btn) return;
      if (btn !== _oaBtn) _oaBtn = btn;
      var menu = _oaMenu;
      var open = menu && menu.style.display === 'block';
      if (open && menu.contains(e.target)) return;                 // 菜单项自己处理
      if (open && !btn.contains(e.target)) { closeOaDownloadMenu(); return; }
      if (!btn.contains(e.target)) return;
      e.preventDefault();
      e.stopPropagation();
      if (open) closeOaDownloadMenu();
      else openOaDownloadMenu(win, doc, btn);
    }, true);
    doc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeOaDownloadMenu();
    }, true);
    win.addEventListener('scroll', function () { closeOaDownloadMenu(); }, true);
    win.addEventListener('resize', function () { closeOaDownloadMenu(); });
  }

  async function downloadOaFile(cmd, win, doc) {
    var opt = null;
    for (var i = 0; i < OA_DOWNLOAD_OPTIONS.length; i++) {
      if (OA_DOWNLOAD_OPTIONS[i].cmd === cmd) { opt = OA_DOWNLOAD_OPTIONS[i]; break; }
    }
    if (!opt) return;
    if (oaDownloading) return;
    if (!oaCheck.requestId || !oaCheck.orderNo) {
      await showDialog({ type: 'warn', title: 'OA 下载', message: 'OA 订单信息已失效，请刷新页面后重试。' });
      return;
    }
    oaDownloading = true;
    var btn = _oaBtn;
    if (btn) { btn.disabled = true; btn.style.opacity = '.65'; }
    try {
      var params = new URLSearchParams();
      params.set('id', oaCheck.requestId);
      if (opt.kind === 'PI') {
        var formInfo = await oaLoadFormInfo(oaCheck.requestId);
        if (formInfo.orderNo && formInfo.orderNo !== oaCheck.orderNo) {
          throw new Error('OA 订单编号不一致（' + formInfo.orderNo + '），已停止下载');
        }
        params.set('chqy', formInfo.chqy || '50');
        params.set('ddbh', oaCheck.orderNo);
        params.set('fplx', formInfo.fplx || '');
        params.set('tag', '');
        params.set('type', opt.type);
      } else {
        params.set('type', opt.type);
      }
      var api = opt.kind === 'PI' ? 'downloadPi' : 'downloadBpo';
      var url = OA_ITS_BASE + '/api/gdw/other/saleOrder/' + api + '?' + params.toString();
      var res = await gmHttp({
        method: 'GET',
        url: url,
        headers: { token: OA_ITS_TOKEN },
        responseType: 'blob',
        timeout: 60000,
      });
      if (res.status !== 200) {
        var detail = '';
        try { detail = await oaBlobText(res.response); } catch (e) { /* 忽略 */ }
        throw new Error('HTTP ' + res.status + (detail ? '：' + detail.slice(0, 200) : ''));
      }
      var blob = (res.response instanceof Blob) ? res.response : new Blob([res.response], { type: 'application/octet-stream' });
      if (!blob || !blob.size) throw new Error('OA 返回了空文件');
      var contentType = oaHeaderValue(res.responseHeaders, 'content-type') || blob.type || '';
      if (contentType && !/octet-stream|pdf|officedocument|msword|zip/i.test(contentType)) {
        var errText = await oaBlobText(blob);
        throw new Error(errText ? ('OA 返回：' + errText.slice(0, 200)) : ('OA 返回内容不是文件（' + contentType + '）'));
      }
      var fallbackName = opt.kind + '-' + oaSafeFilename(oaCheck.orderNo) + '.' + opt.ext;
      var filename = oaSafeFilename(oaFilenameFromHeaders(res.responseHeaders) || fallbackName) || fallbackName;
      oaSaveBlob(win, blob, filename);
    } catch (err) {
      await showDialog({
        type: 'error',
        title: 'OA 下载失败',
        message: '下载 ' + opt.label + ' 失败：' + ((err && err.message) ? err.message : String(err)),
      });
    } finally {
      oaDownloading = false;
      if (btn && btn.isConnected) {
        btn.disabled = false;
        btn.style.opacity = '';
      }
    }
  }

  function setupOaDownload(win, doc) {
    if (!RESERVATION_RE.test(win.location.href)) return;
    installOaDownloadCapture(win, doc);
    installOaOrderLinkCapture(win, doc);
    if (win.__gnxOaDownloadReady) return;
    win.__gnxOaDownloadReady = true;
    var timer = null;
    var run = function () {
      if (timer) return;                       // 节流而不是防抖：页面持续变化时不把插入无限往后推
      timer = win.setTimeout(function () {
        timer = null;
        applyOaDownload(win, doc).catch(function () {});
        try { applyOaOrderLink(win, doc); } catch (e) { /* 忽略 */ }
      }, 60);
    };
    applyOaDownload(win, doc).catch(function () {});
    try { applyOaOrderLink(win, doc); } catch (e) { /* 忽略 */ }
    new win.MutationObserver(run).observe(doc.body, { childList: true, subtree: true });
  }

  const RESERVATION_HEADER_STYLE_ID = 'gnx-reservation-header-style';

  function ensureReservationHeaderStyle(doc) {
    if (doc.getElementById(RESERVATION_HEADER_STYLE_ID)) return;
    const style = doc.createElement('style');
    style.id = RESERVATION_HEADER_STYLE_ID;
    style.textContent = [
      // 客户名称 / 目的国 / 发货仓库：原生只有 link-value 样式、没有点击行为，保留蓝色文本观感但去掉手型与下划线。
      '.order-header-card .order-info-field .field-value.link-value,',
      '.order-header-card .order-info-field .field-value.link-value:hover {',
      '  color: rgb(64, 158, 255) !important;',
      '  cursor: auto !important;',
      '  text-decoration: none !important;',
      '}',
      // 预留单号：蓝色文本但本身不可点击；悬停光标与客户名称一致（auto 文本光标），只有 OA 徽标可点击。
      '.order-header-card .order-no-value.gnx-oa-number { color: rgb(64, 158, 255) !important; cursor: auto !important; align-items: center; gap: 8px; text-decoration: none !important; }',
      '.order-header-card .order-no-value.gnx-oa-number:hover { text-decoration: none !important; }',
      '.order-header-card .gnx-oa-badge {',
      '  position: relative; top: 1px; display: inline-flex; align-items: center; justify-content: center; align-self: center; flex: none;',
      '  width: 16px; height: 16px; margin: 0; padding: 0; box-sizing: border-box;',
      '  border: 1px solid currentColor; border-radius: 3px; color: rgb(64, 158, 255);',
      '  background: rgba(64, 158, 255, .07); font: 700 9px/1 Arial, Helvetica, sans-serif;',
      '  letter-spacing: .2px; cursor: pointer; user-select: none;',
      '}',
      '.order-header-card .gnx-oa-badge:hover { background: rgba(64, 158, 255, .15); }',
      '.order-header-card .gnx-oa-badge:focus-visible { outline: 2px solid rgb(160, 207, 255); outline-offset: 2px; border-radius: 3px; }',
    ].join('\n');
    (doc.head || doc.documentElement).appendChild(style);
  }

  function applyOaOrderLink(win, doc) {
    if (!RESERVATION_RE.test(win.location.href) || !S.enabled) {
      const oldStyle = doc.getElementById(RESERVATION_HEADER_STYLE_ID);
      if (oldStyle) oldStyle.remove();
      doc.querySelectorAll('.order-header-card .order-no-value.gnx-oa-number').forEach(function (el) {
        el.classList.remove('gnx-oa-number');
        const b = el.querySelector('.gnx-oa-badge');
        if (b) b.remove();
      });
      return;
    }
    ensureReservationHeaderStyle(doc);
    const value = doc.querySelector('.order-header-card .order-no-value');
    if (!value) return;
    const enabled = featureOn('res.oaLink');
    const badge = value.querySelector('.gnx-oa-badge');
    if (!enabled) {
      value.classList.remove('gnx-oa-number');
      if (badge) badge.remove();
      return;
    }
    if (!value.classList.contains('gnx-oa-number')) value.classList.add('gnx-oa-number');
    // 蓝色单号本身永远不是链接：不设置 role / tabindex / title，点击也不会触发跳转。
    value.removeAttribute('role');
    value.removeAttribute('tabindex');
    value.removeAttribute('title');
    const ready = oaHasCreds() && oaCheck.status === 'ready' && !!oaCheck.requestId && oaCheck.orderId === getSrcOrderId();
    if (!ready) {
      if (badge) badge.remove();
    } else if (!badge) {
      const icon = doc.createElement('span');
      icon.className = 'gnx-oa-badge';
      icon.textContent = 'OA';
      icon.title = '打开 OA 订单';
      icon.setAttribute('role', 'button');
      icon.setAttribute('tabindex', '0');
      icon.setAttribute('aria-label', '在新标签页打开 OA 订单');
      value.appendChild(icon);
    }
    if (oaHasCreds()) oaEnsureOrderLookup(win, doc).catch(function () {});
  }

  function oaRequestUrl(requestId) {
    const stamp = Date.now();
    // 与 OA 列表原生点击 openSPA4Single('/main/workflow/req?requestid=…') 打开的地址保持一致。
    return OA_BASE + '/spa/workflow/static4form/index.html?_rdm=' + stamp
      + '#/main/workflow/req?requestid=' + encodeURIComponent(requestId)
      + '&preloadkey=' + stamp + '&timestamp=' + stamp;
  }

  async function openOaOrderInNewTab(win, doc) {
    if (!featureOn('res.oaLink')) return;
    if (!oaHasCreds()) {
      await showDialog({ type: 'warn', title: 'OA 订单', message: '尚未配置 OA 账号密码。\n请到右下角 ⚙ 设置 →「预留单」填写 OA 账号密码。' });
      return;
    }
    // 必须在点击事件内同步打开新标签页，之后再异步定位 OA 流程并跳转，避免被浏览器拦截。
    const tab = win.open('about:blank', '_blank');
    if (!tab) {
      await showDialog({ type: 'warn', title: '无法打开 OA 订单', message: '请允许此页面打开新标签页后重试。' });
      return;
    }
    try {
      tab.opener = null;
      tab.document.title = '正在打开 OA 订单';
      tab.document.body.textContent = '正在定位 OA 订单…';
    } catch (e) { /* 忽略 */ }
    try {
      const requestId = await oaEnsureOrderLookup(win, doc);
      if (!requestId) {
        if (tab && !tab.closed) tab.close();
        await showDialog({
          type: 'warn', title: 'OA 订单',
          message: '未在 OA 中找到该订单' + (oaCheck.orderNo ? '（' + oaCheck.orderNo + '）' : '') + '，无法打开。',
        });
        return;
      }
      if (tab.closed) return;
      tab.location.replace(oaRequestUrl(requestId));
    } catch (err) {
      if (tab && !tab.closed) tab.close();
      await showDialog({
        type: 'error', title: '无法打开 OA 订单',
        message: '进入 OA 订单失败：' + ((err && err.message) ? err.message : String(err)),
      });
    }
  }

  function installOaOrderLinkCapture(win, doc) {
    if (win.__gnxOaLinkCapture) return;
    win.__gnxOaLinkCapture = true;
    doc.addEventListener('click', function (e) {
      if (!featureOn('res.oaLink') || !RESERVATION_RE.test(win.location.href)) return;
      const icon = (e.target && e.target.closest) ? e.target.closest('.order-header-card .order-no-value.gnx-oa-number .gnx-oa-badge') : null;
      if (!icon) return;
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      openOaOrderInNewTab(win, doc).catch(function () {});
    }, true);
    doc.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      if (!featureOn('res.oaLink') || !RESERVATION_RE.test(win.location.href)) return;
      const icon = (e.target && e.target.closest) ? e.target.closest('.order-header-card .order-no-value.gnx-oa-number .gnx-oa-badge') : null;
      if (!icon) return;
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
      openOaOrderInNewTab(win, doc).catch(function () {});
    }, true);
  }

  const INVOICE_TAB_ID = 'gnx-invoice-tab';
  const INVOICE_PANE_ID = 'gnx-invoice-pane';
  const INVOICE_STYLE_ID = 'gnx-invoice-style';
  const OA_INVOICE_API = '/api/workflow/linkage/reqDataInputResult';
  const FEISHU_API = 'https://open.feishu.cn/open-apis';
  const FEISHU_APP_ID = 'cli_aaa8d21b68badbfd';
  const FEISHU_NOTE_ORDER_ID = '2134345963113385986';
  const FEISHU_NOTE_CIPHER_PREFIX = 'GNX1.';
  const FEISHU_NOTE_AAD = 'gnx-feishu-app-secret:v1';
  const FEISHU_NOTE_KEY_B64URL = 'C2N5ZNMF9p-08uRto4VeInKp4Urj6MAEUaBKBhqERhE';
  const FEISHU_TOKEN_CACHE_KEY = 'gnx_feishu_tenant_token';
  const FEISHU_TOKEN_REFRESH_MARGIN = 60;      // 提前 60 秒刷新，避免边界过期
  const FEISHU_TOKEN_INVALID_CODES = [99991661, 99991663, 99991664, 99991665, 99991668];
  let feishuToken = '';
  let feishuTokenExpires = 0;
  let feishuTokenPending = null;

  function isFeishuTokenInvalidCode(code) {
    return FEISHU_TOKEN_INVALID_CODES.indexOf(Number(code)) !== -1;
  }

  function readFeishuTokenCache() {
    try {
      if (typeof GM_getValue !== 'function') return null;
      const raw = GM_getValue(FEISHU_TOKEN_CACHE_KEY, '');
      if (!raw) return null;
      const cached = (typeof raw === 'string') ? JSON.parse(raw) : raw;
      if (!cached || cached.v !== 1 || cached.appId !== FEISHU_APP_ID) return null;
      const token = (typeof cached.token === 'string') ? cached.token : '';
      const expiresAt = Number(cached.expiresAt);
      if (!token || !Number.isFinite(expiresAt) || Date.now() >= expiresAt) return null;
      return { token: token, expiresAt: expiresAt };
    } catch (e) { return null; }
  }

  function writeFeishuTokenCache(token, expiresAt) {
    try {
      if (typeof GM_setValue !== 'function') return;
      GM_setValue(FEISHU_TOKEN_CACHE_KEY, JSON.stringify({
        v: 1, appId: FEISHU_APP_ID, token: token, expiresAt: expiresAt,
      }));
    } catch (e) { /* 持久化失败时仍使用内存缓存 */ }
  }

  function invalidateFeishuToken(token) {
    if (!token) return;
    if (feishuToken === token) { feishuToken = ''; feishuTokenExpires = 0; }
    try {
      if (typeof GM_getValue !== 'function' || typeof GM_deleteValue !== 'function') return;
      const raw = GM_getValue(FEISHU_TOKEN_CACHE_KEY, '');
      if (!raw) return;
      const cached = (typeof raw === 'string') ? JSON.parse(raw) : raw;
      // 其他标签页可能已写入新 token，只删除确实失败的那一个
      if (cached && cached.token === token) GM_deleteValue(FEISHU_TOKEN_CACHE_KEY);
    } catch (e) { /* 忽略损坏或并发变更的缓存 */ }
  }

  function feishuBase64UrlToBytes(value) {
    const normalized = String(value || '').replace(/-/g, '+').replace(/_/g, '/');
    const padded = normalized + '='.repeat((4 - normalized.length % 4) % 4);
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    return bytes;
  }

  function feishuReadNoteCredential(remark) {
    const text = String(remark == null ? '' : remark).trim();
    if (!text) throw new Error('飞书应用凭证读取失败：凭据订单备注为空');
    const compact = text.replace(/[\s\u200B-\u200D\uFEFF]+/g, '');
    const markerIndex = compact.indexOf(FEISHU_NOTE_CIPHER_PREFIX);
    if (markerIndex === -1) throw new Error('飞书应用凭证读取失败：订单备注中未找到 GNX1. 密文');
    const match = /^GNX1\.([A-Za-z0-9_-]+)/.exec(compact.slice(markerIndex));
    if (!match) throw new Error('飞书应用凭证读取失败：订单备注中的密文格式无效');
    return match[1];
  }

  async function feishuDecryptNoteSecret(payload) {
    const subtle = (PAGE_WIN.crypto && PAGE_WIN.crypto.subtle)
      ? PAGE_WIN.crypto.subtle
      : (typeof crypto !== 'undefined' && crypto.subtle ? crypto.subtle : null);
    if (!subtle) throw new Error('当前浏览器不支持 Web Crypto');
    const keyBytes = feishuBase64UrlToBytes(FEISHU_NOTE_KEY_B64URL);
    const combined = feishuBase64UrlToBytes(payload);
    if (keyBytes.byteLength !== 32 || combined.byteLength < 28) throw new Error('密文数据无效');
    const key = await subtle.importKey('raw', keyBytes, { name: 'AES-GCM' }, false, ['decrypt']);
    const plainBuffer = await subtle.decrypt({
      name: 'AES-GCM',
      iv: combined.slice(0, 12),
      additionalData: new TextEncoder().encode(FEISHU_NOTE_AAD),
    }, key, combined.slice(12));
    const secret = new TextDecoder().decode(plainBuffer).trim();
    if (!/^[A-Za-z0-9_-]{16,128}$/.test(secret)) throw new Error('解密结果格式无效');
    return secret;
  }

  async function loadFeishuAppSecret() {
    let j;
    try {
      j = await api('GET', API_BASE + '/crm/order/get?id=' + encodeURIComponent(FEISHU_NOTE_ORDER_ID));
    } catch (err) {
      const detail = (err && err.message) ? err.message : String(err || '');
      throw new Error('飞书应用凭证读取失败：无法访问凭据订单' + (detail ? '（' + detail + '）' : ''));
    }
    const payload = feishuReadNoteCredential(j && j.data ? j.data.remark : '');
    try {
      return await feishuDecryptNoteSecret(payload);
    } catch (err) {
      throw new Error('飞书应用凭证解密失败：' + ((err && err.message) ? err.message : String(err || '')));
    }
  }

  function feishuErrorFromResponse(prefix, res, data) {
    let err;
    if (data && data.code !== undefined) {
      err = new Error(prefix + '：' + (data.msg || data.code));
      err.feishuCode = Number(data.code);
    } else {
      err = new Error(prefix + '（HTTP ' + res.status + '）');
    }
    if (res.status === 401 || (data && isFeishuTokenInvalidCode(data.code))) err.feishuTokenInvalid = true;
    return err;
  }

  async function feishuResponseJson(res) {
    try {
      if (res && res.response && typeof res.response.text === 'function') {
        return JSON.parse(await res.response.text());
      }
      const text = gmText(res);
      return text ? JSON.parse(text) : null;
    } catch (e) { return null; }
  }

  async function feishuJson(path, body, token) {
    const res = await gmHttp({
      method: 'POST',
      url: FEISHU_API + path,
      headers: Object.assign({ 'Content-Type': 'application/json; charset=utf-8' },
        token ? { Authorization: 'Bearer ' + token } : {}),
      data: JSON.stringify(body),
    });
    let data = null;
    try { data = JSON.parse(gmText(res)); } catch (e) { data = null; }
    if (res.status < 200 || res.status >= 300) throw feishuErrorFromResponse('飞书请求失败', res, data);
    if (!data || data.code === undefined) throw new Error('飞书返回格式异常');
    if (data.code !== 0) throw feishuErrorFromResponse('飞书请求失败', res, data);
    return data;
  }

  async function getFeishuToken() {
    if (feishuToken && Date.now() < feishuTokenExpires) return feishuToken;
    const cached = readFeishuTokenCache();
    if (cached) {
      feishuToken = cached.token;
      feishuTokenExpires = cached.expiresAt;
      return feishuToken;
    }
    if (!feishuTokenPending) {
      feishuTokenPending = (async function () {
        const appSecret = await loadFeishuAppSecret();
        const data = await feishuJson('/auth/v3/tenant_access_token/internal', {
          app_id: FEISHU_APP_ID, app_secret: appSecret,
        });
        if (!data.tenant_access_token) throw new Error('飞书未返回应用凭证');
        feishuToken = data.tenant_access_token;
        const ttlSeconds = Math.max(0, Number(data.expire || 7200) - FEISHU_TOKEN_REFRESH_MARGIN);
        feishuTokenExpires = Date.now() + ttlSeconds * 1000;
        if (ttlSeconds > 0) writeFeishuTokenCache(feishuToken, feishuTokenExpires);
        return feishuToken;
      })().finally(function () { feishuTokenPending = null; });
    }
    return feishuTokenPending;
  }

  async function findFeishuInvoice(invoiceNo, token) {
    const matches = new Map();
    const escaped = invoiceNo.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const exact = new RegExp('(^|[^A-Za-z0-9])' + escaped + '($|[^A-Za-z0-9])', 'i');
    const count = 50;
    for (let offset = 0; offset < 1000; offset += count) {
      const data = await feishuJson('/suite/docs-api/search/object', {
        search_key: invoiceNo, count: count, offset: offset,
      }, token);
      const entities = (data.data && data.data.docs_entities) || [];
      for (const item of entities) {
        const title = String(item.title || '').replace(/<[^>]*>/g, '').trim();
        const fileToken = item.docs_token || item.file_token;
        if (fileToken && exact.test(title) && /\.pdf$/i.test(title)) {
          matches.set(fileToken, { token: fileToken, title: title });
        }
      }
      if (entities.length < count) break;
    }
    if (!matches.size) throw new Error('飞书中未找到对应的 PDF 发票');
    if (matches.size > 1) throw new Error('找到多份同号 PDF，请在飞书中确认文件');
    return matches.values().next().value;
  }

  async function downloadFeishuInvoice(invoiceNo, token) {
    const file = await findFeishuInvoice(invoiceNo, token);
    const res = await gmHttp({
      url: FEISHU_API + '/drive/v1/files/' + encodeURIComponent(file.token) + '/download',
      headers: { Authorization: 'Bearer ' + token },
      responseType: 'blob', timeout: 60000,
    });
    if (res.status < 200 || res.status >= 300) {
      throw feishuErrorFromResponse('飞书下载失败', res, await feishuResponseJson(res));
    }
    const blob = new Blob([res.response], { type: 'application/pdf' });
    if (await blob.slice(0, 5).text() !== '%PDF-') throw new Error('飞书返回的文件不是 PDF');
    return { blob: blob, filename: oaSafeFilename(file.title) || (invoiceNo + '.pdf') };
  }

  async function withFeishuTokenRetry(operation) {
    const token = await getFeishuToken();
    try {
      return await operation(token);
    } catch (err) {
      if (!err || !err.feishuTokenInvalid) throw err;
      // 缓存的 token 被服务端提前失效：清掉这一个 token，重新获取并重试一次
      invalidateFeishuToken(token);
      return operation(await getFeishuToken());
    }
  }

  async function fetchInvoicePdf(invoiceNo) {
    return withFeishuTokenRetry(function (token) {
      return downloadFeishuInvoice(invoiceNo, token);
    });
  }

  async function handleInvoiceAction(win, button) {
    const invoiceNo = button.getAttribute('data-invoice-no') || '';
    const action = button.getAttribute('data-gnx-invoice-action');
    if (!invoiceNo || button.disabled || (action !== 'view' && action !== 'download')) return;
    let tab = null;
    if (action === 'view') {
      // 在点击事件内打开标签，避免异步请求完成后被浏览器拦截。
      tab = win.open('about:blank', '_blank');
      if (!tab) {
        await showDialog({ type: 'warn', title: '无法查看发票', message: '请允许此页面打开新标签页后重试。' });
        return;
      }
      try {
        tab.opener = null;
        tab.document.title = '正在加载发票';
        tab.document.body.textContent = '正在加载发票 PDF…';
      } catch (e) { /* 忽略 */ }
    }
    button.disabled = true;
    try {
      const file = await fetchInvoicePdf(invoiceNo);
      if (action === 'view') {
        if (tab.closed) return;
        const url = win.URL.createObjectURL(file.blob);
        tab.location.replace(url);
        win.setTimeout(function () { win.URL.revokeObjectURL(url); }, 300000);
      } else {
        oaSaveBlob(win, file.blob, file.filename);
      }
    } catch (err) {
      if (tab && !tab.closed) tab.close();
      await showDialog({
        type: 'error', title: '发票操作失败',
        message: invoiceNo + '：' + ((err && err.message) ? err.message : String(err)),
      });
    } finally {
      button.disabled = false;
    }
  }
  const invoiceState = {
    active: false,
    orderId: '',
    orderNo: '',
    status: 'idle',               // idle | loading | ready | error
    rows: [],
    error: '',
    seq: 0,
  };

  function ensureInvoiceStyle(doc) {
    if (doc.getElementById(INVOICE_STYLE_ID)) return;
    const style = doc.createElement('style');
    style.id = INVOICE_STYLE_ID;
    style.textContent = [
      '.el-tabs.detail-tabs.gnx-invoice-mode > .el-tabs__header .el-tabs__active-bar { opacity: 0 !important; }',
      '.el-tabs.detail-tabs.gnx-invoice-mode > .el-tabs__header .el-tabs__item.is-active { color: rgb(48, 49, 51) !important; }',
      '.gnx-invoice-hide-actions { display: none !important; }',
      '.el-tabs.detail-tabs.gnx-invoice-mode > .el-tabs__content > .el-tab-pane { display: none !important; }',
      '.el-tabs.detail-tabs.gnx-invoice-mode > .el-tabs__content > #gnx-invoice-pane { display: block !important; }',
      '#gnx-invoice-tab { padding: 0 0 0 20px !important; cursor: pointer; user-select: none; }',
      '#gnx-invoice-tab:hover, #gnx-invoice-tab.gnx-invoice-tab-active { color: rgb(64, 158, 255) !important; }',
      '#gnx-invoice-tab .gnx-invoice-tab-text { position: relative; display: inline-flex; align-items: center; height: 40px; line-height: normal; }',
      '#gnx-invoice-tab.gnx-invoice-tab-active .gnx-invoice-tab-text::after { content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 2px; background: rgb(64, 158, 255); }',
      '#gnx-invoice-pane { padding-top: 10px; }',
      '.gnx-invoice-status { padding: 28px 12px; text-align: center; color: rgb(144, 147, 153); font-size: 14px; }',
      '.gnx-invoice-status--error { color: rgb(245, 108, 108); white-space: pre-wrap; }',
      // 自适应列数：空间够就多列，列宽自动均分并撑满内容区；最后一行不足时按首列左对齐、右侧留空。
      '.gnx-invoice-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(320px, 100%), 1fr)); justify-content: start; align-items: stretch; gap: 16px; padding: 2px 0 4px; }',
      '.gnx-invoice-card { box-sizing: border-box; width: 100%; max-width: none; min-width: 0; padding: 14px 16px 12px; background: rgb(255, 255, 255); border: 1px solid rgb(235, 238, 245); border-radius: 8px; box-shadow: 0 1px 4px rgba(0, 0, 0, .04); transition: border-color .15s, box-shadow .15s; }',
      '.gnx-invoice-card:hover { border-color: rgb(198, 226, 255); box-shadow: 0 4px 12px rgba(64, 158, 255, .12); }',
      '.gnx-invoice-card-label { color: rgb(144, 147, 153); font-size: 12px; line-height: 18px; }',
      '.gnx-invoice-card-no { margin-top: 2px; color: rgb(48, 49, 51); font-size: 15px; font-weight: 600; line-height: 22px; overflow-wrap: anywhere; }',
      '.gnx-invoice-card-field + .gnx-invoice-card-field { margin-top: 10px; }',
      '.gnx-invoice-card-amount { margin-top: 2px; color: rgb(48, 49, 51); font-size: 20px; font-weight: 600; line-height: 26px; font-variant-numeric: tabular-nums; }',
      '.gnx-invoice-actions { display: flex; align-items: center; justify-content: flex-end; gap: 8px; flex-wrap: wrap; margin-top: 12px; }',
      '.gnx-invoice-actions .el-button + .el-button { margin-left: 0; }',
      '.gnx-invoice-footer { margin-top: 14px; text-align: center; color: rgb(144, 147, 153); font-size: 13px; }',
      '@media (max-width: 330px) { .gnx-invoice-grid { grid-template-columns: minmax(0, 1fr); } }',
    ].join('\n');
    (doc.head || doc.documentElement).appendChild(style);
  }

  function invoiceAmountText(raw) {
    if (raw == null) return '-';
    const s = String(raw).trim();
    if (!s) return '-';
    const n = Number(s);
    return Number.isFinite(n)
      ? n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
      : s;
  }

  function invoicePaneHtml() {
    if (invoiceState.status === 'loading') {
      return '<div class="gnx-invoice-status" role="status">正在查询发票…</div>';
    }
    if (invoiceState.status === 'error') {
      return '<div class="gnx-invoice-status gnx-invoice-status--error" role="status">发票查询失败：'
        + escHtml(invoiceState.error || '未知错误') + '</div>';
    }
    if (invoiceState.status !== 'ready') {
      return '<div class="gnx-invoice-status" role="status">点击「发票明细」查询发票</div>';
    }
    if (!invoiceState.rows.length) {
      return '<div class="gnx-invoice-status" role="status">暂无发票</div>';
    }
    const cards = invoiceState.rows.map(function (row) {
      const no = escHtml(row.invoiceNo);
      return '<div class="gnx-invoice-card" data-invoice-no="' + no + '">'
        + '<div class="gnx-invoice-card-field"><div class="gnx-invoice-card-label">发票号</div><div class="gnx-invoice-card-no">' + no + '</div></div>'
        + '<div class="gnx-invoice-card-field"><div class="gnx-invoice-card-label">金额</div><div class="gnx-invoice-card-amount">' + escHtml(invoiceAmountText(row.amountRaw)) + '</div></div>'
        + '<div class="gnx-invoice-actions">'
        + '<button type="button" class="el-button el-button--primary el-button--small is-plain" data-gnx-invoice-action="view" data-invoice-no="' + no + '">查看</button>'
        + '<button type="button" class="el-button el-button--success el-button--small is-plain" data-gnx-invoice-action="download" data-invoice-no="' + no + '">下载</button>'
        + '</div>'
        + '</div>';
    }).join('');
    return '<div class="gnx-invoice-grid">' + cards + '</div>'
      + '<div class="gnx-invoice-footer">共 ' + invoiceState.rows.length + ' 张发票</div>';
  }

  function renderInvoicePane(doc) {
    const pane = doc.getElementById(INVOICE_PANE_ID);
    if (!pane) return;
    pane.innerHTML = invoicePaneHtml();
  }

  function createInvoiceTab(doc) {
    const tab = doc.createElement('div');
    tab.id = INVOICE_TAB_ID;
    tab.className = 'el-tabs__item is-top';
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', INVOICE_PANE_ID);
    tab.setAttribute('aria-selected', 'false');
    tab.tabIndex = -1;
    const span = doc.createElement('span');
    span.className = 'gnx-invoice-tab-text';
    span.textContent = '发票明细';
    tab.appendChild(span);
    return tab;
  }

  function createInvoicePane(doc) {
    const pane = doc.createElement('div');
    pane.id = INVOICE_PANE_ID;
    pane.className = 'el-tab-pane';
    pane.setAttribute('role', 'tabpanel');
    pane.setAttribute('aria-labelledby', INVOICE_TAB_ID);
    pane.setAttribute('aria-hidden', 'true');
    pane.style.display = 'none';
    pane.innerHTML = invoicePaneHtml();
    return pane;
  }

  function ensureInvoiceUi(doc) {
    const tabs = doc.querySelector('.el-tabs.detail-tabs');
    if (!tabs) return null;
    const nav = tabs.querySelector('.el-tabs__nav');
    const content = tabs.querySelector(':scope > .el-tabs__content');
    if (!nav || !content) return null;

    let tab = doc.getElementById(INVOICE_TAB_ID);
    if (!tab || tab.parentElement !== nav) {
      if (tab) tab.remove();
      tab = createInvoiceTab(doc);
      nav.appendChild(tab);
    }
    let pane = doc.getElementById(INVOICE_PANE_ID);
    if (!pane || pane.parentElement !== content) {
      if (pane) pane.remove();
      pane = createInvoicePane(doc);
      content.appendChild(pane);
      renderInvoicePane(doc);
    }
    return { tabs: tabs, nav: nav, content: content, tab: tab, pane: pane };
  }

  function applyInvoiceTabState(doc) {
    const tabs = doc.querySelector('.el-tabs.detail-tabs');
    if (!tabs) return;
    tabs.classList.toggle('gnx-invoice-mode', !!invoiceState.active);
    const tab = doc.getElementById(INVOICE_TAB_ID);
    if (tab) {
      tab.classList.toggle('gnx-invoice-tab-active', !!invoiceState.active);
      tab.setAttribute('aria-selected', invoiceState.active ? 'true' : 'false');
      tab.tabIndex = invoiceState.active ? 0 : -1;
    }
    const nativeTabs = tabs.querySelectorAll('.el-tabs__header .el-tabs__item:not(#' + INVOICE_TAB_ID + ')');
    nativeTabs.forEach(function (t) {
      t.setAttribute('aria-selected', invoiceState.active ? 'false' : (t.classList.contains('is-active') ? 'true' : 'false'));
    });
    const pane = doc.getElementById(INVOICE_PANE_ID);
    if (pane) pane.setAttribute('aria-hidden', invoiceState.active ? 'false' : 'true');
    syncInvoiceHiddenActions(doc, !!invoiceState.active);
  }

  function syncInvoiceHiddenActions(doc, active) {
    doc.querySelectorAll('.tab-extra-actions').forEach(function (el) {
      el.classList.toggle('gnx-invoice-hide-actions', active);
    });
  }

  function invoiceApiResultOk(j, fallback) {
    if (j && (j.status === false || j.status === 'false' || j.errorCode)) {
      throw new Error(String(j.msg || j.message || fallback));
    }
    return j;
  }

  async function getOaInvoiceNumbers(orderNo) {
    const j = await oaApi('POST', OA_INVOICE_API, {
      workflowid: '138',
      linkageid: '6842',
      triFieldid_6842: '10145',
      rowIndexStr_6842: '0',
      triTableMark_6842: 'detail_1',
      field10145_0: orderNo,
    });
    invoiceApiResultOk(j, 'OA 发票号查询失败');
    const value = j && j.assignInfo_6842 && j.assignInfo_6842.changeValue
      && j.assignInfo_6842.changeValue.field51595_0
      && j.assignInfo_6842.changeValue.field51595_0.value;
    const parts = String(value || '').split(',').map(function (s) { return s.trim(); }).filter(Boolean);
    return Array.from(new Set(parts));
  }

  async function getOaInvoiceAmount(invoiceNo) {
    const j = await oaApi('POST', OA_INVOICE_API, {
      workflowid: '138',
      linkageid: '6843',
      triFieldid_6843: '51595',
      rowIndexStr_6843: '0',
      triTableMark_6843: 'detail_1',
      field51595_0: invoiceNo,
    });
    invoiceApiResultOk(j, 'OA 发票金额查询失败');
    const value = j && j.assignInfo_6843 && j.assignInfo_6843.changeValue
      && j.assignInfo_6843.changeValue.field52955_0
      && j.assignInfo_6843.changeValue.field52955_0.value;
    return value == null ? '' : String(value).trim();
  }

  function resetInvoiceState() {
    invoiceState.seq++;
    invoiceState.active = false;
    invoiceState.orderId = '';
    invoiceState.orderNo = '';
    invoiceState.status = 'idle';
    invoiceState.rows = [];
    invoiceState.error = '';
  }

  async function loadInvoiceData(win, doc) {
    const orderId = getSrcOrderId();
    if (!orderId) return;
    const seq = ++invoiceState.seq;
    invoiceState.orderId = orderId;
    invoiceState.status = 'loading';
    invoiceState.rows = [];
    invoiceState.error = '';
    renderInvoicePane(doc);
    try {
      const detail = await loadOrderDetail();
      if (seq !== invoiceState.seq) return;
      const orderNo = String((detail && detail.reservationNo) || '').trim();
      if (!orderNo) throw new Error('订单编号为空');
      invoiceState.orderNo = orderNo;
      const invoiceNos = await getOaInvoiceNumbers(orderNo);
      if (seq !== invoiceState.seq) return;
      const rows = [];
      for (let i = 0; i < invoiceNos.length; i++) {
        const invoiceNo = invoiceNos[i];
        const amountRaw = await getOaInvoiceAmount(invoiceNo);
        if (seq !== invoiceState.seq) return;
        rows.push({ invoiceNo: invoiceNo, amountRaw: amountRaw });
      }
      if (seq !== invoiceState.seq) return;
      invoiceState.rows = rows;
      invoiceState.status = 'ready';
      invoiceState.error = '';
    } catch (err) {
      if (seq !== invoiceState.seq) return;
      invoiceState.status = 'error';
      invoiceState.rows = [];
      invoiceState.error = (err && err.message) ? err.message : String(err);
      console.warn('[Nexus 发票明细] 查询失败：', invoiceState.error);
    }
    renderInvoicePane(doc);
  }

  function activateInvoiceTab(win, doc) {
    if (!featureOn('res.invoice') || !RESERVATION_RE.test(win.location.href)) return;
    const orderId = getSrcOrderId();
    if (!orderId) return;
    if (invoiceState.orderId !== orderId) {
      resetInvoiceState();
      invoiceState.orderId = orderId;
    }
    ensureInvoiceStyle(doc);
    const ui = ensureInvoiceUi(doc);
    if (!ui) return;
    invoiceState.active = true;
    applyInvoiceTabState(doc);
    try { applyMoveButtonPlacement(); } catch (e) { /* 忽略 */ }
    if (invoiceState.status === 'idle' || invoiceState.status === 'error') {
      loadInvoiceData(win, doc).catch(function (err) {
        console.warn('[Nexus 发票明细] 加载异常：', err);
      });
    }
    try { ui.tab.focus({ preventScroll: true }); } catch (e) { /* 忽略 */ }
  }

  function installInvoiceDocHandlers(win, doc) {
    if (win.__gnxInvoiceCapture) return;
    win.__gnxInvoiceCapture = true;
    doc.addEventListener('click', function (e) {
      if (!featureOn('res.invoice') || !RESERVATION_RE.test(win.location.href)) return;
      const target = e.target;
      if (!target || !target.closest) return;
      const action = target.closest('[data-gnx-invoice-action]');
      if (action && action.closest('#' + INVOICE_PANE_ID)) {
        e.preventDefault();
        e.stopPropagation();
        handleInvoiceAction(win, action).catch(function (err) {
          console.warn('[Nexus 发票] 操作失败：', err);
        });
        return;
      }
      const tab = target.closest('.el-tabs.detail-tabs .el-tabs__item');
      if (!tab) return;
      if (tab.id === INVOICE_TAB_ID) {
        e.preventDefault();
        e.stopPropagation();
        activateInvoiceTab(win, doc);
        return;
      }
      if (invoiceState.active) {
        invoiceState.active = false;
        applyInvoiceTabState(doc);
        win.setTimeout(function () {
          try { applyMoveButtonPlacement(); } catch (err) { /* 忽略 */ }
        }, 80);
      }
    }, true);
    doc.addEventListener('keydown', function (e) {
      if (!featureOn('res.invoice') || !RESERVATION_RE.test(win.location.href)) return;
      if (e.target && e.target.id === INVOICE_TAB_ID && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        e.stopPropagation();
        activateInvoiceTab(win, doc);
      }
    }, true);
  }

  function applyInvoiceTab(win, doc) {
    if (!featureOn('res.invoice') || !RESERVATION_RE.test(win.location.href)) {
      if (invoiceState.active) invoiceState.active = false;
      syncInvoiceHiddenActions(doc, false);
      if (doc.getElementById(INVOICE_TAB_ID) || doc.getElementById(INVOICE_PANE_ID)) {
        teardownInvoiceTab(doc);
      }
      return;
    }
    const orderId = getSrcOrderId();
    if (!orderId) return;
    const tabs = doc.querySelector('.el-tabs.detail-tabs');
    if (!tabs) return;
    if (invoiceState.orderId !== orderId) {
      resetInvoiceState();
      invoiceState.orderId = orderId;
    }
    ensureInvoiceStyle(doc);
    ensureInvoiceUi(doc);
    applyInvoiceTabState(doc);
  }

  function teardownInvoiceTab(doc) {
    const d = doc || PAGE_WIN.document;
    const tabs = d.querySelector('.el-tabs.detail-tabs');
    if (tabs) tabs.classList.remove('gnx-invoice-mode');
    const tab = d.getElementById(INVOICE_TAB_ID);
    if (tab) tab.remove();
    const pane = d.getElementById(INVOICE_PANE_ID);
    if (pane) pane.remove();
    syncInvoiceHiddenActions(d, false);
    resetInvoiceState();
  }

  function setupInvoiceTab(win, doc) {
    if (!RESERVATION_RE.test(win.location.href)) return;
    if (!featureOn('res.invoice')) {
      teardownInvoiceTab(doc);
      return;
    }
    ensureInvoiceStyle(doc);
    installInvoiceDocHandlers(win, doc);
    if (!win.__gnxInvoiceReady) {
      win.__gnxInvoiceReady = true;
      let timer = null;
      const run = function () {
        if (timer) return;
        timer = win.setTimeout(function () {
          timer = null;
          applyInvoiceTab(win, doc);
        }, 80);
      };
      applyInvoiceTab(win, doc);
      new win.MutationObserver(run).observe(doc.body, { childList: true, subtree: true });
    } else {
      applyInvoiceTab(win, doc);
    }
  }

  // ── 发票查询：CRM 左侧菜单 + 飞书文档搜索 / 单文件下载 / 批量 ZIP 下载 ──

  const INVOICE_QUERY_MENU_ID = 'gnx-invoice-query-menu';
  const INVOICE_QUERY_HOST_ID = 'gnx-invoice-query-host';
  const INVOICE_QUERY_TAG_ID = 'gnx-invoice-query-tag';
  const INVOICE_QUERY_PAGE_SIZE = 50;
  const INVOICE_QUERY_AMOUNT_CONCURRENCY = 4;
  const INVOICE_QUERY_CSS = `
.gnx-fq-root{--gnx-fq-fill:calc(100vh - var(--top-tool-height, 50px) - var(--tags-view-height, 35px) - var(--app-footer-height, 50px) - var(--app-content-padding, 20px));position:relative;display:block;width:100%;min-height:var(--gnx-fq-fill);background:#f5f7fa;color:#1f2a3a;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;font-size:14px;line-height:1.5;text-align:left;}
.gnx-fq-root *,.gnx-fq-root *::before,.gnx-fq-root *::after{box-sizing:border-box;margin:0;padding:0;}
.gnx-fq-root button,.gnx-fq-root input{font-family:inherit;}
.gnx-fq-root .app{width:100%;max-width:none;min-height:var(--gnx-fq-fill);margin:0;padding:24px 24px 40px;background:#fff;border:1px solid #e8ecf1;border-radius:8px;box-shadow:0 1px 4px rgba(0,0,0,.04);}
.gnx-fq-root .app-header{margin-bottom:24px;}
.gnx-fq-root .app-header h1{font-size:24px;font-weight:600;}
.gnx-fq-root .search-section{margin-bottom:20px;}
.gnx-fq-root .search-bar{display:flex;gap:8px;}
.gnx-fq-root .search-bar input{flex:1;min-width:0;padding:10px 14px;border:1px solid #d0d7de;border-radius:6px;font-size:15px;outline:none;transition:border-color .2s;background:#fff;color:#1f2a3a;}
.gnx-fq-root .search-bar input:focus{border-color:#4f8cff;box-shadow:0 0 0 3px rgba(79,140,255,.15);}
.gnx-fq-root .search-bar button{padding:10px 24px;background:#4f8cff;color:#fff;border:none;border-radius:6px;font-size:15px;cursor:pointer;font-weight:500;transition:background .2s;}
.gnx-fq-root .search-bar button:hover{background:#3a74e0;}
.gnx-fq-root .search-bar button:disabled{background:#a0b8e0;cursor:not-allowed;}
.gnx-fq-root .toolbar{display:flex;align-items:center;gap:16px;padding:10px 14px;background:#fff;border:1px solid #e1e5eb;border-radius:6px;margin-bottom:12px;flex-wrap:wrap;}
.gnx-fq-root .toolbar .checkbox-label{display:flex;align-items:center;gap:6px;font-size:14px;cursor:pointer;user-select:none;}
.gnx-fq-root .toolbar .count-info{color:#6b7a8f;font-size:13px;margin-right:auto;}
.gnx-fq-root .btn-secondary{padding:7px 16px;background:#eef1f5;color:#1f2a3a;border:1px solid #d0d7de;border-radius:6px;font-size:13px;cursor:pointer;transition:background .2s;}
.gnx-fq-root .btn-secondary:hover{background:#dde3ea;}
.gnx-fq-root .btn-secondary:disabled{opacity:.5;cursor:not-allowed;}
.gnx-fq-root .results{min-height:200px;}
.gnx-fq-root .empty-state{display:flex;flex-direction:column;align-items:center;justify-content:center;padding:60px 20px;color:#bbb;gap:12px;text-align:center;}
.gnx-fq-root .empty-state p{font-size:15px;}
.gnx-fq-root .result-list{display:flex;flex-direction:column;gap:6px;}
.gnx-fq-root .result-item{display:flex;align-items:center;gap:12px;padding:10px 14px;background:#fff;border:1px solid #e1e5eb;border-radius:6px;transition:box-shadow .15s;}
.gnx-fq-root .result-item:hover{box-shadow:0 1px 4px rgba(0,0,0,.06);}
.gnx-fq-root .result-item .cb{width:18px;height:18px;cursor:pointer;flex-shrink:0;accent-color:#4f8cff;}
.gnx-fq-root .result-item .info{flex:1;min-width:0;}
.gnx-fq-root .result-item .title{font-size:14px;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.gnx-fq-root .result-item .amount{flex:none;min-width:112px;padding:0 4px;text-align:right;line-height:1.35;}
.gnx-fq-root .result-item .amount-label{font-size:12px;color:#8b9aaf;}
.gnx-fq-root .result-item .amount-value{font-size:16px;font-weight:600;color:#1f2a3a;font-variant-numeric:tabular-nums;white-space:nowrap;}
.gnx-fq-root .result-item .amount-value.is-loading{font-size:12px;font-weight:400;color:#8b9aaf;line-height:22px;}
.gnx-fq-root .result-item .amount-value.is-error{color:#c0c4cc;font-weight:400;}
.gnx-fq-root .result-item .download-btn{padding:5px 14px;background:#4f8cff;color:#fff;border:none;border-radius:4px;font-size:12px;cursor:pointer;flex-shrink:0;transition:background .2s;}
.gnx-fq-root .result-item .download-btn:hover{background:#3a74e0;}
.gnx-fq-root .result-item .download-btn:disabled{opacity:.6;cursor:not-allowed;}
.gnx-fq-root .result-item .row-actions{display:flex;align-items:center;gap:8px;flex:none;}
.gnx-fq-root .result-item .view-btn{padding:5px 14px;background:#fff;color:#4f8cff;border:1px solid #4f8cff;border-radius:4px;font-size:12px;cursor:pointer;flex-shrink:0;transition:background .2s,color .2s;}
.gnx-fq-root .result-item .view-btn:hover{background:#ecf5ff;}
.gnx-fq-root .result-item .view-btn:disabled{opacity:.6;cursor:not-allowed;}
.gnx-fq-root .loading{text-align:center;padding:40px 20px;color:#8b9aaf;}
.gnx-fq-root .spinner{display:inline-block;width:28px;height:28px;border:3px solid #e1e5eb;border-top-color:#4f8cff;border-radius:50%;animation:gnx-fq-spin .7s linear infinite;margin-bottom:8px;}
@keyframes gnx-fq-spin{to{transform:rotate(360deg);}}
.gnx-fq-root .error-box{padding:12px 16px;background:#fef2f2;border:1px solid #fecaca;border-radius:6px;color:#b91c1c;font-size:14px;margin-bottom:12px;overflow-wrap:anywhere;}
.gnx-fq-root .toast{position:fixed;bottom:24px;left:50%;transform:translateX(-50%);padding:10px 24px;border-radius:8px;font-size:14px;color:#fff;z-index:999;opacity:1;transition:opacity .3s;pointer-events:none;max-width:min(720px,90vw);overflow-wrap:anywhere;box-shadow:0 4px 16px rgba(0,0,0,.18);}
.gnx-fq-root .toast.success{background:#16a34a;}
.gnx-fq-root .toast.error{background:#dc2626;}
.gnx-fq-root .toast.hidden{opacity:0;}
`;
  const INVOICE_QUERY_HTML = `
<div class="gnx-fq-root">
  <div class="app">
    <header class="app-header">
      <h1>发票查询</h1>
    </header>
    <section class="search-section">
      <div class="search-bar">
        <input type="text" data-gnx-fq="search-input" placeholder="输入发票号、订单号或关键词搜索..." autocomplete="off" spellcheck="false">
        <button type="button" data-gnx-fq="search-btn">搜索</button>
      </div>
    </section>
    <section class="toolbar" data-gnx-fq="toolbar" style="display:none;">
      <label class="checkbox-label">
        <input type="checkbox" data-gnx-fq="select-all">
        全选
      </label>
      <span class="count-info" data-gnx-fq="count">共 0 条结果</span>
      <button type="button" class="btn-secondary" data-gnx-fq="batch-btn" disabled>下载</button>
    </section>
    <section class="results" data-gnx-fq="results">
      <div class="empty-state">
        <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#bbb" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
        <p>输入关键词，点击搜索</p>
      </div>
    </section>
  </div>
</div>`;

  const invoiceQueryState = {
    open: false,
    host: null,
    root: null,
    shadow: null,
    els: null,
    win: null,
    doc: null,
    section: null,
    hiddenNodes: new Map(),
    tag: null,
    openHref: '',
    amounts: new Map(),       // invoiceNo -> { status, raw, error }，复用 OA「发票明细」金额接口的结果缓存
    amountQueue: [],
    amountActive: 0,
    amountEpoch: 0,
    results: [],
    query: '',
    searched: false,
    loading: false,
    error: '',
    hasMore: false,
    total: 0,
    rawCount: 0,
    batchBusy: false,
    seq: 0,
    prevActiveTitles: [],
    prevActiveTagTitles: [],
  };

  function invoiceQueryErrorText(err) {
    return (err && err.message) ? String(err.message) : String(err || '未知错误');
  }

  function invoiceQueryPlainTitle(raw) {
    return String(raw == null ? '' : raw)
      .replace(/<[^>]*>/g, '')
      .replace(/&nbsp;/gi, ' ')
      .replace(/&lt;/gi, '<')
      .replace(/&gt;/gi, '>')
      .replace(/&quot;/gi, '"')
      .replace(/&#39;/g, "'")
      .replace(/&amp;/gi, '&')
      .trim();
  }

  function invoiceQueryInvoiceNoFromTitle(title) {
    const text = String(title || '').trim();
    const m = /(?:^|[^A-Za-z0-9])(GWE\d{10,}[A-Z]?)(?![A-Za-z0-9])/i.exec(text);
    return m ? m[1].toUpperCase() : '';
  }

  // 金额直接复用「发票明细」的 getOaInvoiceAmount / invoiceAmountText，仅在结果行内补充展示。
  function paintInvoiceQueryAmount(el, entry) {
    if (!entry || entry.status === 'queued' || entry.status === 'loading') {
      el.textContent = '查询中…';
      el.className = 'amount-value is-loading';
      el.title = '正在从 OA 发票明细获取金额';
    } else if (entry.status === 'ok') {
      el.textContent = invoiceAmountText(entry.raw);
      el.className = 'amount-value';
      el.title = '金额来自 OA 发票明细';
    } else {
      el.textContent = '-';
      el.className = 'amount-value is-error';
      el.title = '金额查询失败：' + (entry.error || '未知错误');
    }
  }

  function refreshInvoiceQueryAmountDom() {
    const s = invoiceQueryState;
    if (!s.els) return;
    s.els.results.querySelectorAll('[data-gnx-fq-amount]').forEach(function (el) {
      paintInvoiceQueryAmount(el, s.amounts.get(el.getAttribute('data-gnx-fq-amount')));
    });
  }

  function pumpInvoiceQueryAmounts() {
    const s = invoiceQueryState;
    while (s.amountActive < INVOICE_QUERY_AMOUNT_CONCURRENCY && s.amountQueue.length) {
      const invoiceNo = s.amountQueue.shift();
      const entry = s.amounts.get(invoiceNo);
      if (!entry || entry.status !== 'queued') continue;
      entry.status = 'loading';
      s.amountActive++;
      const epoch = s.amountEpoch;
      Promise.resolve().then(function () {
        return getOaInvoiceAmount(invoiceNo);
      }).then(function (raw) {
        if (epoch !== s.amountEpoch) return;
        s.amountActive = Math.max(0, s.amountActive - 1);
        if (s.amounts.get(invoiceNo) === entry) {
          entry.status = 'ok';
          entry.raw = raw == null ? '' : String(raw).trim();
          entry.error = '';
          refreshInvoiceQueryAmountDom();
        }
        pumpInvoiceQueryAmounts();
      }, function (err) {
        if (epoch !== s.amountEpoch) return;
        s.amountActive = Math.max(0, s.amountActive - 1);
        const msg = invoiceQueryErrorText(err);
        if (s.amounts.get(invoiceNo) === entry) {
          entry.status = 'error';
          entry.error = msg;
          refreshInvoiceQueryAmountDom();
        }
        if (err && (err.oaNeedCreds || err.oaLogin || err.wrongPassword || err.oaExpired)) {
          // OA 登录失败 / 会话失效：停止其余排队项，避免对几十条结果反复尝试登录
          s.amountQueue.forEach(function (no) {
            const queued = s.amounts.get(no);
            if (queued && queued.status === 'queued') {
              queued.status = 'error';
              queued.error = msg;
            }
          });
          s.amountQueue = [];
          refreshInvoiceQueryAmountDom();
        } else {
          console.warn('[Nexus 发票查询] OA 金额查询失败 ' + invoiceNo + '：', msg);
        }
        pumpInvoiceQueryAmounts();
      });
    }
  }

  function enqueueInvoiceQueryAmounts(items) {
    const s = invoiceQueryState;
    const wanted = new Set();
    (items || []).forEach(function (item) {
      if (item && item.invoiceNo) wanted.add(item.invoiceNo);
    });
    // 快速连续搜索时丢掉尚未开始的旧排队项；已开始/已完成的缓存保留
    if (s.amountQueue.length) {
      s.amountQueue = s.amountQueue.filter(function (no) { return wanted.has(no); });
      s.amounts.forEach(function (entry, no) {
        if (entry.status === 'queued' && !wanted.has(no)) s.amounts.delete(no);
      });
    }
    wanted.forEach(function (no) {
      if (s.amounts.has(no)) return;
      s.amounts.set(no, { status: 'queued', raw: '', error: '' });
      s.amountQueue.push(no);
    });
    pumpInvoiceQueryAmounts();
  }

  async function searchFeishuDocuments(keyword) {
    return withFeishuTokenRetry(async function (token) {
      const data = await feishuJson('/suite/docs-api/search/object', {
        search_key: keyword, count: INVOICE_QUERY_PAGE_SIZE, offset: 0,
      }, token);
      const payload = data.data || {};
      const entities = Array.isArray(payload.docs_entities) ? payload.docs_entities : [];
      const items = [];
      entities.forEach(function (entity) {
        if (!entity) return;
        const fileToken = String(entity.docs_token || entity.file_token || '');
        if (!fileToken) return;
        const docsType = String(entity.docs_type || '').toLowerCase();
        const title = invoiceQueryPlainTitle(entity.title);
        // 发票查询只保留 PDF 文件：排除云文档、表格、多维表格、幻灯片、思维笔记及非 PDF 附件
        if (docsType !== 'file' || !/\.pdf$/i.test(title)) return;
        items.push({
          token: fileToken,
          title: title,
          invoiceNo: invoiceQueryInvoiceNoFromTitle(title),
        });
      });
      return {
        items: items,
        hasMore: !!payload.has_more,
        total: Number(payload.total || items.length) || items.length,
        rawCount: entities.length,
      };
    });
  }

  async function feishuDownloadBlob(fileToken, token) {
    const res = await gmHttp({
      url: FEISHU_API + '/drive/v1/files/' + encodeURIComponent(fileToken) + '/download',
      headers: { Authorization: 'Bearer ' + token },
      responseType: 'blob', timeout: 120000,
    });
    if (res.status < 200 || res.status >= 300) {
      throw feishuErrorFromResponse('飞书下载失败', res, await feishuResponseJson(res));
    }
    const blob = new Blob([res.response], { type: (res.response && res.response.type) || 'application/octet-stream' });
    if (!blob.size) throw new Error('飞书返回了空文件');
    return blob;
  }

  const INVOICE_QUERY_CRC_TABLE = (function () {
    const table = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
      table[n] = c >>> 0;
    }
    return table;
  })();

  function invoiceQueryCrc32(bytes) {
    let crc = 0xFFFFFFFF;
    for (let i = 0; i < bytes.length; i++) {
      crc = INVOICE_QUERY_CRC_TABLE[(crc ^ bytes[i]) & 0xFF] ^ (crc >>> 8);
    }
    return (crc ^ 0xFFFFFFFF) >>> 0;
  }

  // 浏览器端生成不压缩（store）的 ZIP，避免依赖外部 CDN / 后端打包服务。
  function buildInvoiceQueryZip(entries) {
    const now = new Date();
    const dosTime = (now.getHours() << 11) | (now.getMinutes() << 5) | Math.floor(now.getSeconds() / 2);
    const dosDate = ((Math.max(1980, now.getFullYear()) - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate();
    const encoder = new TextEncoder();
    const chunks = [];
    const central = [];
    let offset = 0;
    entries.forEach(function (entry) {
      const nameBytes = encoder.encode(String(entry.name || 'file'));
      const data = (entry.data instanceof Uint8Array) ? entry.data : new Uint8Array(entry.data);
      const crc = invoiceQueryCrc32(data);
      const local = new Uint8Array(30 + nameBytes.length);
      const lv = new DataView(local.buffer);
      lv.setUint32(0, 0x04034b50, true);
      lv.setUint16(4, 20, true);
      lv.setUint16(6, 0x0800, true);
      lv.setUint16(8, 0, true);
      lv.setUint16(10, dosTime, true);
      lv.setUint16(12, dosDate, true);
      lv.setUint32(14, crc, true);
      lv.setUint32(18, data.length, true);
      lv.setUint32(22, data.length, true);
      lv.setUint16(26, nameBytes.length, true);
      lv.setUint16(28, 0, true);
      local.set(nameBytes, 30);
      chunks.push(local, data);

      const cd = new Uint8Array(46 + nameBytes.length);
      const cv = new DataView(cd.buffer);
      cv.setUint32(0, 0x02014b50, true);
      cv.setUint16(4, 20, true);
      cv.setUint16(6, 20, true);
      cv.setUint16(8, 0x0800, true);
      cv.setUint16(10, 0, true);
      cv.setUint16(12, dosTime, true);
      cv.setUint16(14, dosDate, true);
      cv.setUint32(16, crc, true);
      cv.setUint32(20, data.length, true);
      cv.setUint32(24, data.length, true);
      cv.setUint16(28, nameBytes.length, true);
      cv.setUint32(42, offset, true);
      cd.set(nameBytes, 46);
      central.push(cd);
      offset += local.length + data.length;
    });
    let centralSize = 0;
    central.forEach(function (c) { centralSize += c.length; });
    const end = new Uint8Array(22);
    const ev = new DataView(end.buffer);
    ev.setUint32(0, 0x06054b50, true);
    ev.setUint16(8, entries.length, true);
    ev.setUint16(10, entries.length, true);
    ev.setUint32(12, centralSize, true);
    ev.setUint32(16, offset, true);
    return new Blob(chunks.concat(central, [end]), { type: 'application/zip' });
  }

  function invoiceQueryZipName(title, used) {
    const base = oaSafeFilename(title) || 'file';
    if (!used.has(base.toLowerCase())) { used.add(base.toLowerCase()); return base; }
    const dot = base.lastIndexOf('.');
    const stem = dot > 0 ? base.slice(0, dot) : base;
    const ext = dot > 0 ? base.slice(dot) : '';
    for (let n = 2; n < 100000; n++) {
      const candidate = stem + ' (' + n + ')' + ext;
      if (!used.has(candidate.toLowerCase())) { used.add(candidate.toLowerCase()); return candidate; }
    }
    return base + '-' + Date.now();
  }

  function invoiceQueryToast(message, type) {
    const s = invoiceQueryState;
    if (!s.root || !s.root.isConnected) return;
    const old = s.root.querySelector('.toast');
    if (old) old.remove();
    const el = (s.doc || PAGE_WIN.document).createElement('div');
    el.className = 'toast ' + (type === 'error' ? 'error' : 'success');
    el.textContent = String(message || '');
    s.root.appendChild(el);
    const win = s.win || PAGE_WIN;
    win.setTimeout(function () { el.classList.add('hidden'); }, 3000);
    win.setTimeout(function () { if (el.parentNode) el.remove(); }, 3500);
  }

  function renderInvoiceQueryLoading() {
    const els = invoiceQueryState.els;
    if (!els) return;
    els.toolbar.style.display = 'none';
    els.results.innerHTML = '<div class="loading"><div class="spinner"></div><p>搜索中...</p></div>';
  }

  function updateInvoiceQuerySelection() {
    const s = invoiceQueryState;
    const els = s.els;
    if (!els) return;
    const cbs = els.results.querySelectorAll('.result-item .cb');
    let checked = 0;
    cbs.forEach(function (cb) { if (cb.checked) checked++; });
    els.selectAll.checked = cbs.length > 0 && checked === cbs.length;
    els.batchBtn.disabled = s.batchBusy || checked === 0;
  }

  function renderInvoiceQueryResults() {
    const s = invoiceQueryState;
    const els = s.els;
    if (!els) return;
    const results = s.results;
    els.toolbar.style.display = results.length > 0 ? 'flex' : 'none';
    els.selectAll.checked = false;
    let countText = '共 ' + results.length + ' 条结果';
    if (s.hasMore && results.length > 0) {
      countText += results.length >= INVOICE_QUERY_PAGE_SIZE
        ? '（仅显示前 ' + results.length + ' 条）'
        : '（已检查前 ' + s.rawCount + ' 条搜索结果）';
    }
    els.countInfo.textContent = countText;
    if (!results.length) {
      els.results.innerHTML = '<div class="empty-state"><p>未找到匹配的文档</p></div>';
      return;
    }
    let html = '<div class="result-list">';
    results.forEach(function (item, index) {
      const title = escHtml(item.title);
      const amount = item.invoiceNo
        ? '<div class="amount"><div class="amount-label">金额</div><div class="amount-value is-loading" data-gnx-fq-amount="' + escHtml(item.invoiceNo) + '">查询中…</div></div>'
        : '';
      const viewBtn = /\.pdf$/i.test(item.title)
        ? '<button type="button" class="view-btn" data-index="' + index + '">查看</button>'
        : '';
      html += '<div class="result-item" data-index="' + index + '">'
        + '<input type="checkbox" class="cb" data-index="' + index + '" aria-label="选择 ' + title + '">'
        + '<div class="info"><div class="title" title="' + title + '">' + title + '</div></div>'
        + amount
        + '<div class="row-actions">' + viewBtn
        + '<button type="button" class="download-btn" data-index="' + index + '">下载</button>'
        + '</div>'
        + '</div>';
    });
    html += '</div>';
    els.results.innerHTML = html;
    refreshInvoiceQueryAmountDom();
    updateInvoiceQuerySelection();
  }

  function renderInvoiceQueryError(message) {
    const els = invoiceQueryState.els;
    if (!els) return;
    els.toolbar.style.display = 'none';
    els.results.innerHTML = '<div class="error-box">搜索失败: ' + escHtml(message) + '</div>'
      + '<div class="empty-state"><p>请重试</p></div>';
  }

  function renderInvoiceQueryState() {
    const s = invoiceQueryState;
    const els = s.els;
    if (!els) return;
    els.input.value = s.query || '';
    els.searchBtn.disabled = !!s.loading;
    if (s.loading) { renderInvoiceQueryLoading(); return; }
    if (s.error) { renderInvoiceQueryError(s.error); return; }
    if (s.searched) { renderInvoiceQueryResults(); return; }
    els.toolbar.style.display = 'none';
    els.results.innerHTML = '<div class="empty-state">'
      + '<svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="#bbb" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>'
      + '<p>输入关键词，点击搜索</p></div>';
  }

  function selectedInvoiceQueryItems() {
    const s = invoiceQueryState;
    if (!s.els) return [];
    return Array.from(s.els.results.querySelectorAll('.result-item .cb:checked')).map(function (cb) {
      const index = Number(cb.getAttribute('data-index'));
      return { index: index, item: s.results[index] };
    }).filter(function (entry) { return !!entry.item; });
  }

  async function runInvoiceQuerySearch(win, doc) {
    const s = invoiceQueryState;
    if (s.loading || !s.els) return;
    const keyword = String(s.els.input.value || '').trim();
    if (!keyword) return;
    const seq = ++s.seq;
    s.query = keyword;
    s.loading = true;
    s.error = '';
    s.els.searchBtn.disabled = true;
    renderInvoiceQueryLoading();
    try {
      const data = await searchFeishuDocuments(keyword);
      if (seq !== s.seq) return;
      s.results = data.items || [];
      s.hasMore = !!data.hasMore;
      s.total = Number(data.total || s.results.length) || s.results.length;
      s.rawCount = Number(data.rawCount || s.results.length) || s.results.length;
      s.searched = true;
      s.error = '';
      s.loading = false;
      renderInvoiceQueryResults();
      enqueueInvoiceQueryAmounts(s.results);
    } catch (err) {
      if (seq !== s.seq) return;
      s.results = [];
      s.searched = true;
      s.loading = false;
      s.error = invoiceQueryErrorText(err);
      renderInvoiceQueryError(s.error);
      console.warn('[Nexus 发票查询] 搜索失败：', s.error);
    } finally {
      if (seq === s.seq && s.els) s.els.searchBtn.disabled = false;
    }
  }

  async function downloadInvoiceQuerySingle(win, index, btn) {
    const s = invoiceQueryState;
    const item = s.results[index];
    if (!item || s.batchBusy) return;
    if (btn) { btn.disabled = true; btn.textContent = '下载中...'; }
    try {
      const blob = await withFeishuTokenRetry(function (token) {
        return feishuDownloadBlob(item.token, token);
      });
      const filename = oaSafeFilename(item.title) || oaSafeFilename(item.token) || 'download';
      oaSaveBlob(win, blob, filename);
    } catch (err) {
      invoiceQueryToast('下载失败: ' + invoiceQueryErrorText(err), 'error');
    } finally {
      if (btn && btn.isConnected) { btn.disabled = false; btn.textContent = '下载'; }
    }
  }

  // 与「发票明细」的「查看」一致：在新标签页打开 PDF；先同步 window.open，避免异步完成后被浏览器拦截。
  async function viewInvoiceQueryPdf(win, index) {
    const item = invoiceQueryState.results[index];
    if (!item) return;
    if (!/\.pdf$/i.test(item.title)) {
      invoiceQueryToast('仅支持查看 PDF 文件', 'error');
      return;
    }
    const tab = win.open('about:blank', '_blank');
    if (!tab) {
      invoiceQueryToast('无法查看发票，请允许此页面打开新标签页后重试。', 'error');
      return;
    }
    try {
      tab.opener = null;
      tab.document.title = '正在加载发票';
      tab.document.body.textContent = '正在加载发票 PDF…';
    } catch (e) { /* 忽略 */ }
    try {
      const blob = await withFeishuTokenRetry(function (token) {
        return feishuDownloadBlob(item.token, token);
      });
      if (await blob.slice(0, 5).text() !== '%PDF-') throw new Error('飞书返回的文件不是 PDF');
      if (tab.closed) return;
      const url = win.URL.createObjectURL(new Blob([blob], { type: 'application/pdf' }));
      tab.location.replace(url);
      win.setTimeout(function () { try { win.URL.revokeObjectURL(url); } catch (e) { /* 忽略 */ } }, 300000);
    } catch (err) {
      try { if (!tab.closed) tab.close(); } catch (e) { /* 忽略 */ }
      const msg = invoiceQueryErrorText(err);
      invoiceQueryToast('查看失败: ' + msg, 'error');
      console.warn('[Nexus 发票查询] 查看失败：', msg);
    }
  }

  async function handleInvoiceQueryBatch(win, els) {
    const s = invoiceQueryState;
    if (s.batchBusy) return;
    const chosen = selectedInvoiceQueryItems();
    if (!chosen.length) return;
    if (chosen.length === 1) {
      const only = chosen[0];
      const btn = els.results.querySelector('.download-btn[data-index="' + only.index + '"]');
      await downloadInvoiceQuerySingle(win, only.index, btn);
      return;
    }
    const seq = s.seq;
    s.batchBusy = true;
    els.batchBtn.disabled = true;
    els.batchBtn.textContent = '打包中...';
    const entries = [];
    const failures = [];
    const usedNames = new Set();
    try {
      for (const pick of chosen) {
        const item = pick.item;
        try {
          const blob = await withFeishuTokenRetry(function (token) {
            return feishuDownloadBlob(item.token, token);
          });
          if (seq !== s.seq || !s.host || !s.host.isConnected) return;
          const bytes = new Uint8Array(await blob.arrayBuffer());
          entries.push({ name: invoiceQueryZipName(item.title, usedNames), data: bytes });
        } catch (err) {
          failures.push({ title: item.title, message: invoiceQueryErrorText(err) });
        }
      }
      if (seq !== s.seq || !s.host || !s.host.isConnected) return;
      if (!entries.length) {
        invoiceQueryToast('下载失败: ' + (failures[0] ? failures[0].message : '没有可下载的文件'), 'error');
        return;
      }
      oaSaveBlob(win, buildInvoiceQueryZip(entries), 'downloads.zip');
      if (failures.length) {
        invoiceQueryToast('已打包 ' + entries.length + ' 个，' + failures.length + ' 个失败：' + failures[0].message, 'error');
      } else {
        invoiceQueryToast('已打包下载 ' + entries.length + ' 个文件', 'success');
      }
    } catch (err) {
      if (seq === s.seq) invoiceQueryToast('下载失败: ' + invoiceQueryErrorText(err), 'error');
    } finally {
      if (seq === s.seq) {
        s.batchBusy = false;
        if (s.els && s.els.batchBtn) {
          s.els.batchBtn.textContent = '下载';
          updateInvoiceQuerySelection();
        }
      }
    }
  }

  function hideInvoiceQueryNativeContent(section) {
    const s = invoiceQueryState;
    Array.from(section.children).forEach(function (child) {
      if (child === s.host) return;
      if (!s.hiddenNodes.has(child)) s.hiddenNodes.set(child, child.getAttribute('style'));
      child.style.setProperty('display', 'none', 'important');
    });
  }

  function ensureInvoiceQueryHost(win, doc) {
    const s = invoiceQueryState;
    const section = doc.querySelector('.v-layout-content .el-scrollbar__view > section');
    if (!section) return;
    if (s.host && s.host.isConnected && s.doc === doc && s.els) {
      if (s.host.parentElement !== section) section.appendChild(s.host);
      s.section = section;
      hideInvoiceQueryNativeContent(section);
      return;
    }
    const old = doc.getElementById(INVOICE_QUERY_HOST_ID);
    if (old) old.remove();
    const host = doc.createElement('div');
    host.id = INVOICE_QUERY_HOST_ID;
    host.style.cssText = 'display:block;width:100%;';
    const shadow = host.attachShadow({ mode: 'open' });
    const style = doc.createElement('style');
    style.textContent = INVOICE_QUERY_CSS;
    const holder = doc.createElement('div');
    holder.innerHTML = INVOICE_QUERY_HTML;
    const root = holder.firstElementChild;
    shadow.appendChild(style);
    shadow.appendChild(root);
    section.appendChild(host);

    const pick = function (name) { return root.querySelector('[data-gnx-fq="' + name + '"]'); };
    const els = {
      root: root,
      input: pick('search-input'),
      searchBtn: pick('search-btn'),
      toolbar: pick('toolbar'),
      selectAll: pick('select-all'),
      countInfo: pick('count'),
      batchBtn: pick('batch-btn'),
      results: pick('results'),
    };
    s.host = host;
    s.root = root;
    s.shadow = shadow;
    s.els = els;
    s.win = win;
    s.doc = doc;
    s.section = section;
    hideInvoiceQueryNativeContent(section);

    if (!win.__gnxInvoiceQueryCapture) {
      win.__gnxInvoiceQueryCapture = true;
      doc.addEventListener('click', function (e) {
        if (!s.open || s.doc !== doc) return;
        const target = e.target;
        if (!target || !target.closest) return;
        const menuHit = target.closest('#v-menu .el-menu-item');
        if (menuHit && menuHit.id !== INVOICE_QUERY_MENU_ID) { closeInvoiceQuery(); return; }
        const tagHit = target.closest('#v-tags-view .v-tags-view__item');
        if (tagHit && tagHit.id !== INVOICE_QUERY_TAG_ID) closeInvoiceQuery();
      }, true);
      doc.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && s.open) {
          e.preventDefault();
          e.stopPropagation();
          closeInvoiceQuery();
        }
      }, true);
    }

    els.searchBtn.addEventListener('click', function () {
      runInvoiceQuerySearch(win, doc).catch(function (err) { console.warn('[Nexus 发票查询] 搜索异常：', err); });
    });
    els.input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        runInvoiceQuerySearch(win, doc).catch(function (err) { console.warn('[Nexus 发票查询] 搜索异常：', err); });
      }
    });
    els.selectAll.addEventListener('change', function () {
      const checked = els.selectAll.checked;
      els.results.querySelectorAll('.result-item .cb').forEach(function (cb) { cb.checked = checked; });
      updateInvoiceQuerySelection();
    });
    els.results.addEventListener('change', function (e) {
      if (e.target && e.target.classList && e.target.classList.contains('cb')) updateInvoiceQuerySelection();
    });
    els.results.addEventListener('click', function (e) {
      const viewBtn = (e.target && e.target.closest) ? e.target.closest('.view-btn') : null;
      if (viewBtn && els.results.contains(viewBtn)) {
        viewInvoiceQueryPdf(win, Number(viewBtn.getAttribute('data-index'))).catch(function (err) {
          console.warn('[Nexus 发票查询] 查看异常：', err);
        });
        return;
      }
      const btn = (e.target && e.target.closest) ? e.target.closest('.download-btn') : null;
      if (!btn || !els.results.contains(btn)) return;
      downloadInvoiceQuerySingle(win, Number(btn.getAttribute('data-index')), btn).catch(function (err) {
        console.warn('[Nexus 发票查询] 下载异常：', err);
      });
    });
    els.batchBtn.addEventListener('click', function () {
      handleInvoiceQueryBatch(win, els).catch(function (err) {
        console.warn('[Nexus 发票查询] 批量下载异常：', err);
      });
    });
    host.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopPropagation();
        closeInvoiceQuery();
      }
    });

    renderInvoiceQueryState();
    if (!s.loading) {
      try { els.input.focus({ preventScroll: true }); } catch (e) { /* 忽略 */ }
    }
  }

  function invoiceQueryMenuTitle(el) {
    const title = el && el.querySelector ? el.querySelector('.v-menu__title') : null;
    return String((title || el || {}).textContent || '').trim();
  }

  function invoiceQueryTagTitle(el) {
    const label = el && el.querySelector ? el.querySelector('.v-tags-view__item--label') : null;
    return String((label || el || {}).textContent || '').replace(/\s+/g, ' ').trim();
  }

  function ensureInvoiceQueryTag(win, doc) {
    const s = invoiceQueryState;
    let tag = doc.getElementById(INVOICE_QUERY_TAG_ID);
    if (tag && tag.isConnected && s.tag === tag) {
      tag.classList.add('is-active');
      return;
    }
    if (tag) tag.remove();
    const natives = Array.from(doc.querySelectorAll('#v-tags-view .v-tags-view__item'))
      .filter(function (el) { return el.id !== INVOICE_QUERY_TAG_ID; });
    const ref = natives.find(function (el) { return !el.classList.contains('v-tags-view__item--affix'); }) || natives[0];
    if (!ref || !ref.parentElement) return;
    tag = ref.cloneNode(true);
    tag.id = INVOICE_QUERY_TAG_ID;
    tag.classList.remove('is-active', 'v-tags-view__item--affix');
    tag.classList.add('is-active');
    const label = tag.querySelector('.v-tags-view__item--label');
    if (label) {
      const close = label.querySelector('.v-tags-view__item--close');
      while (label.firstChild) label.removeChild(label.firstChild);
      label.appendChild(doc.createTextNode('发票查询'));
      if (close) {
        label.appendChild(doc.createTextNode(' '));
        label.appendChild(close);
      }
    }
    tag.addEventListener('click', function (e) {
      if (e.target && e.target.closest && e.target.closest('.v-tags-view__item--close')) {
        e.preventDefault();
        e.stopImmediatePropagation();
        closeInvoiceQuery();
        return;
      }
      e.preventDefault();
      e.stopImmediatePropagation();
      try { openInvoiceQuery(win, doc); } catch (err) { console.warn('[Nexus 发票查询] 打开失败：', err); }
    }, true);
    tag.addEventListener('contextmenu', function (e) {
      e.preventDefault();
      e.stopImmediatePropagation();
    }, true);
    ref.parentElement.appendChild(tag);
    s.tag = tag;
  }

  function openInvoiceQuery(win, doc) {
    const s = invoiceQueryState;
    if (!S.enabled || !featureOn('invoice.query')) return;
    if (s.open && s.doc === doc) {
      const item = doc.getElementById(INVOICE_QUERY_MENU_ID);
      if (item) item.classList.add('is-active');
      ensureInvoiceQueryHost(win, doc);
      ensureInvoiceQueryTag(win, doc);
      if (!s.els) return;
      try { s.els.input.focus({ preventScroll: true }); } catch (e) { /* 忽略 */ }
      return;
    }
    if (!s.open) {
      s.seq++;
      const prev = Array.from(doc.querySelectorAll('#v-menu .el-menu-item.is-active'))
        .filter(function (el) { return el.id !== INVOICE_QUERY_MENU_ID; });
      s.prevActiveTitles = prev.map(invoiceQueryMenuTitle).filter(Boolean);
      prev.forEach(function (el) { el.classList.remove('is-active'); });
      const prevTags = Array.from(doc.querySelectorAll('#v-tags-view .v-tags-view__item.is-active'))
        .filter(function (el) { return el.id !== INVOICE_QUERY_TAG_ID; });
      s.prevActiveTagTitles = prevTags.map(invoiceQueryTagTitle).filter(Boolean);
      prevTags.forEach(function (el) { el.classList.remove('is-active'); });
    }
    s.open = true;
    s.openHref = String(win.location.href || '');
    const item = doc.getElementById(INVOICE_QUERY_MENU_ID);
    if (item) item.classList.add('is-active');
    ensureInvoiceQueryHost(win, doc);
    ensureInvoiceQueryTag(win, doc);
  }

  function closeInvoiceQuery() {
    const s = invoiceQueryState;
    const doc = s.doc;
    if (!s.open && !s.host) {
      s.prevActiveTitles = [];
      s.prevActiveTagTitles = [];
      return;
    }
    s.seq++;
    s.loading = false;
    s.batchBusy = false;
    if (s.host) {
      try { s.host.remove(); } catch (e) { /* 忽略 */ }
    }
    s.hiddenNodes.forEach(function (styleText, node) {
      if (!node || !node.isConnected) return;
      if (styleText === null) node.removeAttribute('style');
      else node.setAttribute('style', styleText);
    });
    s.hiddenNodes = new Map();
    s.section = null;
    s.host = null;
    s.root = null;
    s.shadow = null;
    s.els = null;
    s.open = false;
    if (doc) {
      const item = doc.getElementById(INVOICE_QUERY_MENU_ID);
      if (item) item.classList.remove('is-active');
      // Vue 可能已在打开期间重建菜单 / 标签节点，按标题找回原来的高亮项
      const candidates = Array.from(doc.querySelectorAll('#v-menu .el-menu-item'))
        .filter(function (el) { return el.id !== INVOICE_QUERY_MENU_ID; });
      s.prevActiveTitles.forEach(function (title) {
        const hit = candidates.find(function (el) { return invoiceQueryMenuTitle(el) === title; });
        if (hit) hit.classList.add('is-active');
      });
      const tag = doc.getElementById(INVOICE_QUERY_TAG_ID);
      if (tag) tag.remove();
      const nativeTags = Array.from(doc.querySelectorAll('#v-tags-view .v-tags-view__item'))
        .filter(function (el) { return el.id !== INVOICE_QUERY_TAG_ID; });
      s.prevActiveTagTitles.forEach(function (title) {
        const hit = nativeTags.find(function (el) { return invoiceQueryTagTitle(el) === title; });
        if (hit) hit.classList.add('is-active');
      });
    }
    s.prevActiveTitles = [];
    s.prevActiveTagTitles = [];
    s.tag = null;
    s.openHref = '';
    s.win = null;
    s.doc = null;
  }

  function findInvoiceQuerySubmenu(doc) {
    const menu = doc.getElementById('v-menu');
    if (!menu) return null;
    const rootList = menu.querySelector('.el-scrollbar__view > ul.el-menu');
    if (!rootList) return null;
    const tops = Array.from(rootList.children).filter(function (el) { return el.tagName === 'LI'; });
    // 不能再用固定下标：导航页定制允许把 Report / CRM 拖到任意位置，这里按标题找 CRM 子菜单。
    const submenus = tops.filter(function (el) { return el.classList.contains('el-sub-menu'); });
    const crm = submenus.find(function (el) { return navTitleOf(el) === 'CRM'; })
      || submenus.find(function (el) {
        return Array.from(el.querySelectorAll('li.el-menu-item')).some(function (li) { return navTitleOf(li) === '库存可用量'; });
      });
    if (!crm) return null;
    return Array.from(crm.children).find(function (el) {
      return el.tagName === 'UL' && el.classList.contains('el-menu');
    }) || null;
  }

  function createInvoiceQueryMenuItem(win, doc) {
    const ref = doc.querySelector('#v-menu li.el-menu-item');
    let item;
    if (ref) {
      item = ref.cloneNode(true);
    } else {
      item = doc.createElement('li');
      item.className = 'el-menu-item';
      item.setAttribute('role', 'menuitem');
      item.innerHTML = '<i class="el-icon v-icon" style="font-size:16px;"><span style="font-size:16px;height:1em;"></span></i><span class="v-menu__title"></span>';
    }
    item.id = INVOICE_QUERY_MENU_ID;
    item.classList.remove('is-active', 'is-disabled', 'is-focused', 'is-focus');
    item.removeAttribute('style');
    item.removeAttribute('aria-current');
    item.removeAttribute('aria-disabled');
    item.setAttribute('tabindex', '-1');
    const title = item.querySelector('.v-menu__title');
    if (title) title.textContent = '发票查询';
    const icon = item.querySelector('i.v-icon span');
    if (icon) {
      icon.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>';
    }
    item.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopImmediatePropagation();
      try { openInvoiceQuery(win, doc); } catch (err) { console.warn('[Nexus 发票查询] 打开失败：', err); }
    }, true);
    item.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        e.stopImmediatePropagation();
        try { openInvoiceQuery(win, doc); } catch (err) { console.warn('[Nexus 发票查询] 打开失败：', err); }
      }
    }, true);
    return item;
  }

  function setupInvoiceQuery(win, doc) {
    const s = invoiceQueryState;
    if (!featureOn('invoice.query')) {
      if (s.open || s.host || doc.getElementById(INVOICE_QUERY_MENU_ID)) teardownInvoiceQuery(doc);
      return;
    }
    if (s.open && s.doc === doc && s.openHref && String(win.location.href || '') !== s.openHref) {
      closeInvoiceQuery();
    }
    const submenu = findInvoiceQuerySubmenu(doc);
    if (!submenu) return;
    let item = doc.getElementById(INVOICE_QUERY_MENU_ID);
    if (!item || item.parentElement !== submenu) {
      if (item) item.remove();
      item = createInvoiceQueryMenuItem(win, doc);
      submenu.appendChild(item);
    }
    if (s.open) {
      item.classList.add('is-active');
      ensureInvoiceQueryHost(win, doc);
      ensureInvoiceQueryTag(win, doc);
    }
  }

  function teardownInvoiceQuery(doc) {
    const s = invoiceQueryState;
    const d = doc || s.doc || PAGE_WIN.document;
    closeInvoiceQuery();
    const item = d.getElementById(INVOICE_QUERY_MENU_ID);
    if (item) item.remove();
    const tag = d.getElementById(INVOICE_QUERY_TAG_ID);
    if (tag) tag.remove();
    s.results = [];
    s.query = '';
    s.searched = false;
    s.loading = false;
    s.error = '';
    s.hasMore = false;
    s.total = 0;
    s.rawCount = 0;
    s.batchBusy = false;
    s.seq++;
    s.amountEpoch++;
    s.amountQueue = [];
    s.amountActive = 0;
    s.amounts = new Map();
  }

  // ── 导航页定制：左侧导航的显示/隐藏与拖拽排序（自动包含脚本自建菜单项，如「发票查询」） ──
  const NAV_HIDDEN_CLASS = 'gnx-nav-hidden';
  const NAV_STYLE_ID = 'gnx-nav-style';
  const navCustomState = { natural: new Map(), menuEl: null };
  let navCustomTimer = null;

  function navTitleOf(li) {
    if (!li) return '';
    let titleEl = null;
    for (const child of Array.from(li.children || [])) {
      if (!child.classList) continue;
      if (child.classList.contains('v-menu__title')) { titleEl = child; break; }
      if (child.classList.contains('el-sub-menu__title')) { titleEl = child.querySelector('.v-menu__title') || child; break; }
    }
    if (!titleEl) titleEl = li.querySelector('.v-menu__title');
    return String((titleEl || li).textContent || '').replace(/\s+/g, ' ').trim();
  }

  function parseNavSettingArray(value) {
    try {
      const list = JSON.parse(value || '[]');
      return Array.isArray(list) ? list.filter((x) => typeof x === 'string') : [];
    } catch (e) { return []; }
  }

  function readNavPreferences() {
    return {
      hidden: new Set(parseNavSettingArray(S['nav.hidden'])),
      order: parseNavSettingArray(S['nav.order']),
    };
  }

  function ensureNavStyle(doc) {
    if (doc.getElementById(NAV_STYLE_ID)) return;
    const style = doc.createElement('style');
    style.id = NAV_STYLE_ID;
    style.textContent = '#v-menu li.' + NAV_HIDDEN_CLASS + ' { display: none !important; }';
    (doc.head || doc.documentElement).appendChild(style);
  }

  function scanNavGroups(doc) {
    const menu = doc.getElementById('v-menu');
    const rootList = menu && menu.querySelector('.el-scrollbar__view > ul.el-menu');
    if (!rootList) return null;
    const groups = [];
    const walk = function (listEl, parentKey, title) {
      const groupId = parentKey || '__root__';
      const items = [];
      const group = { id: groupId, title: title, items: items, listEl: listEl };
      groups.push(group);
      for (const li of Array.from(listEl.children)) {
        if (li.tagName !== 'LI') continue;
        if (!li.classList.contains('el-menu-item') && !li.classList.contains('el-sub-menu')) continue;
        const label = navTitleOf(li);
        if (!label) continue;
        const key = parentKey ? parentKey + '::' + label : label;
        const isSub = li.classList.contains('el-sub-menu');
        items.push({ key: key, label: label, li: li, group: groupId, isSub: isSub });
        if (isSub) {
          const subList = Array.from(li.children).find((c) => c.tagName === 'UL' && c.classList.contains('el-menu'));
          if (subList) walk(subList, key, label + ' 子菜单');
        }
      }
    };
    walk(rootList, '', '顶级导航');
    return { menu: menu, groups: groups };
  }

  function applyNavCustomize(win, doc) {
    const scan = scanNavGroups(doc);
    if (!scan) {
      navCustomState.natural.clear();
      navCustomState.menuEl = null;
      return;
    }
    if (navCustomState.menuEl !== scan.menu) {
      navCustomState.natural.clear();
      navCustomState.menuEl = scan.menu;
    }
    const enabled = !!S.enabled;
    if (enabled) ensureNavStyle(doc);
    else {
      const style = doc.getElementById(NAV_STYLE_ID);
      if (style) style.remove();
    }
    const prefs = readNavPreferences();
    scan.groups.forEach((group) => {
      let natural = navCustomState.natural.get(group.id);
      if (!natural) { natural = []; navCustomState.natural.set(group.id, natural); }
      group.items.forEach((item) => { if (natural.indexOf(item.key) < 0) natural.push(item.key); });
      const valid = group.items.map((item) => item.key);
      const naturalValid = natural.filter((key) => valid.indexOf(key) >= 0);
      let desired;
      if (!enabled) {
        desired = naturalValid;
      } else {
        const chosen = prefs.order.filter((key) => valid.indexOf(key) >= 0);
        desired = chosen.concat(naturalValid.filter((key) => chosen.indexOf(key) < 0));
      }
      const actual = group.items.map((item) => item.key);
      const same = desired.length === actual.length && desired.every((key, i) => key === actual[i]);
      if (!same) {
        const byKey = new Map();
        group.items.forEach((item) => byKey.set(item.key, item.li));
        desired.forEach((key) => {
          const li = byKey.get(key);
          if (li) group.listEl.appendChild(li);
        });
      }
      group.items.forEach((item) => {
        const hide = enabled && prefs.hidden.has(item.key);
        const li = item.li;
        if (hide) {
          if (!li.classList.contains(NAV_HIDDEN_CLASS)) li.classList.add(NAV_HIDDEN_CLASS);
          if (li.style.getPropertyValue('display') !== 'none' || li.style.getPropertyPriority('display') !== 'important') {
            li.style.setProperty('display', 'none', 'important');
          }
          li.dataset.gnxNavHidden = '1';
        } else if (li.dataset.gnxNavHidden === '1' || li.classList.contains(NAV_HIDDEN_CLASS)) {
          li.classList.remove(NAV_HIDDEN_CLASS);
          li.style.removeProperty('display');
          delete li.dataset.gnxNavHidden;
        }
      });
    });
  }

  function scheduleNavCustomize(win, doc) {
    if (navCustomTimer) return;
    navCustomTimer = win.setTimeout(function () {
      navCustomTimer = null;
      try { applyNavCustomize(win, doc); } catch (e) { /* 忽略 */ }
    }, 30);
  }

  const PANEL_ID = 'gnx-toolbox-panel';
  const GEAR_ID  = 'gnx-toolbox-gear';
  const SETTINGS_TABS = [
    { id: 'stock', label: '库存可用量' },
    { id: 'reservation', label: '预留单' },
    { id: 'nav', label: '导航页定制' },
    { id: 'other', label: '其他' },
    { id: 'update', label: '更新' },
  ];
  let settingsActiveTab = 'stock';

  function removeSettingsPanel() {
    const overlay = document.getElementById(PANEL_ID);
    if (overlay) overlay.remove();
    updateBoxRef = null;
  }

  function applyEverything(win, doc) {
    try { applyNavCustomize(win, doc); } catch (e) { /* 忽略 */ }
    try { applyOaOrderLink(win, doc); } catch (e) { /* 忽略 */ }
    if (!S.enabled) {
      try {
        const w = document.getElementById('gnx-controls'); if (w) w.remove();
        const p = document.getElementById('gw-status-panel'); if (p) p.remove();
        cleanupStatusFilter(document);
        applyWeekTooltip(PAGE_WIN, document);
        restorePopups(document);
      } catch (e) { /* 忽略 */ }
      try { teardownCopyUpgrade(document); } catch (e) { /* 忽略 */ }
      try { teardownOaDownload(); } catch (e) { /* 忽略 */ }
      try { teardownInvoiceTab(document); } catch (e) { /* 忽略 */ }
      try { teardownInvoiceQuery(document); } catch (e) { /* 忽略 */ }
      try { removeSummaryBar(doc); } catch (e) { /* 忽略 */ }
      try { restoreWideWarehouseColumn(win); } catch (e) { /* 忽略 */ }
      ensureGearButton(win, doc);
      return;
    }
    try { const st = win.__gwGlobalArrivalSort; if (st && typeof st.render === 'function') st.render(); } catch (e) { /* 忽略 */ }
    try { if (typeof win.__gwReservationApply === 'function') win.__gwReservationApply(); } catch (e) { /* 忽略 */ }
    try { resyncReservation(); } catch (e) { /* 忽略 */ }
    try { applyMoveButtonPlacement(); } catch (e) { /* 忽略 */ }
    try { applyCopyUpgrade(win, doc); } catch (e) { /* 忽略 */ }
    try { applyOaDownload(win, doc).catch(function () {}); } catch (e) { /* 忽略 */ }
    try { setupInvoiceTab(win, doc); } catch (e) { /* 忽略 */ }
    try { setupInvoiceQuery(win, doc); } catch (e) { /* 忽略 */ }
    try { applyStockSummary(win, doc); } catch (e) { /* 忽略 */ }
    try { applyWideWarehouseColumn(win, doc); } catch (e) { /* 忽略 */ }
    ensureGearButton(win, doc);
  }

  function openSettingsPanel(win, doc) {
    removeSettingsPanel();
    refreshGearBadge(doc);   // 别的 frame / 上次会话查到的结果先点亮红点
    const overlay = doc.createElement('div');
    overlay.id = PANEL_ID;
    overlay.style.cssText = 'position:fixed;inset:0;z-index:999999;background:rgba(15,23,42,.5);display:flex;align-items:center;justify-content:center;font:14px/1.6 system-ui,-apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;color:#1f2937;';
    const style = doc.createElement('style');
    style.textContent = [
      '#gnx-toolbox-panel .gnx-set-tabs{display:flex;align-items:flex-end;gap:6px;padding:14px 24px 0;border-bottom:1px solid #e5e7eb;background:#fff;flex:none;}',
      '#gnx-toolbox-panel .gnx-set-tab{appearance:none;-webkit-appearance:none;display:inline-flex;align-items:center;gap:7px;padding:10px 18px 9px;border:1px solid transparent;border-bottom:none;border-radius:11px 11px 0 0;background:#eef2f7;color:#64748b;font-size:13px;font-weight:600;line-height:1.4;cursor:pointer;position:relative;top:1px;transition:background .15s,color .15s;white-space:nowrap;}',
      '#gnx-toolbox-panel .gnx-set-tab svg{flex:none;opacity:.8;}',
      '#gnx-toolbox-panel .gnx-set-tab:hover{background:#e2e8f0;color:#334155;}',
      '#gnx-toolbox-panel .gnx-set-tab[aria-selected="true"]{background:#fff;color:#2563eb;border-color:#e5e7eb;box-shadow:0 -2px 8px rgba(37,99,235,.08);}',
      '#gnx-toolbox-panel .gnx-set-tab[aria-selected="true"] svg{opacity:1;}',
      '#gnx-toolbox-panel .gnx-set-tab:focus-visible{outline:2px solid #93c5fd;outline-offset:-2px;}',
      '#gnx-toolbox-panel #gnx-nav-custom-list{display:flex;flex-direction:column;}',
      '#gnx-toolbox-panel .gnx-nav-children{display:flex;flex-direction:column;margin:0 0 6px 14px;padding-left:14px;border-left:1px solid #dbe3ee;}',
      '#gnx-toolbox-panel .gnx-nav-item{display:flex;align-items:center;gap:10px;box-sizing:border-box;min-height:42px;padding:7px 12px;margin-bottom:6px;border:1px solid #e5e7eb;border-radius:10px;background:#fff;cursor:grab;user-select:none;transition:background .12s,border-color .12s,box-shadow .12s;}',
      '#gnx-toolbox-panel .gnx-nav-item:hover{background:#f8fafc;border-color:#cbd5e1;}',
      '#gnx-toolbox-panel .gnx-nav-item:active{cursor:grabbing;}',
      '#gnx-toolbox-panel .gnx-nav-children .gnx-nav-item{background:#fcfdff;}',
      '#gnx-toolbox-panel .gnx-nav-children .gnx-nav-item:last-child{margin-bottom:0;}',
      '#gnx-toolbox-panel .gnx-nav-item.is-parent .gnx-nav-name{font-weight:600;}',
      '#gnx-toolbox-panel .gnx-nav-item.gnx-nav-dragging{opacity:.4;}',
      '#gnx-toolbox-panel .gnx-nav-item.gnx-nav-drop-before{box-shadow:inset 0 3px 0 #409eff;}',
      '#gnx-toolbox-panel .gnx-nav-item.gnx-nav-drop-after{box-shadow:inset 0 -3px 0 #409eff;}',
      '#gnx-toolbox-panel .gnx-nav-handle{flex:none;color:#94a3b8;font-size:18px;line-height:1;letter-spacing:-3px;cursor:grab;}',
      '#gnx-toolbox-panel .gnx-nav-name{flex:1;min-width:0;font-size:14px;color:#374151;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}',
    ].join('\n');
    overlay.appendChild(style);
    const panel = doc.createElement('div');
    panel.style.cssText = 'width:720px;max-width:94vw;height:min(780px,92vh);display:flex;flex-direction:column;overflow:hidden;background:#fff;border-radius:16px;box-shadow:0 24px 80px rgba(15,23,42,.35);';

    const head = doc.createElement('div');
    head.style.cssText = 'display:flex;align-items:center;justify-content:space-between;padding:18px 24px 16px;border-bottom:1px solid #eef2f6;flex:none;';
    const titleWrap = doc.createElement('div');
    const title = doc.createElement('div');
    title.textContent = 'Nexus工具箱(For EU)';
    title.style.cssText = 'font-weight:700;font-size:18px;color:#111827;';
    const subtitle = doc.createElement('div');
    subtitle.textContent = '仅适用于 EU，其他区域暂未测试，请酌情使用';
    subtitle.style.cssText = 'font-size:12px;color:#9ca3af;margin-top:2px;';
    titleWrap.appendChild(title); titleWrap.appendChild(subtitle);
    const close = doc.createElement('button');
    close.textContent = '×';
    close.style.cssText = 'width:30px;height:30px;border:none;border-radius:8px;background:#f1f5f9;font-size:20px;line-height:1;cursor:pointer;color:#64748b;padding:0;';
    close.onclick = () => removeSettingsPanel();
    head.appendChild(titleWrap); head.appendChild(close);
    panel.appendChild(head);

    const masterHost = doc.createElement('div');
    masterHost.style.cssText = 'padding:14px 24px 0;flex:none;';
    panel.appendChild(masterHost);

    const tabbar = doc.createElement('div');
    tabbar.className = 'gnx-set-tabs';
    tabbar.setAttribute('role', 'tablist');
    tabbar.setAttribute('aria-label', '设置分类');
    panel.appendChild(tabbar);

    const body = doc.createElement('div');
    body.style.cssText = 'flex:1;min-height:0;overflow:auto;padding:8px 24px 20px;background:#fff;';
    panel.appendChild(body);

    const makeSwitch = (path) => {
      const wrap = doc.createElement('label');
      wrap.style.cssText = 'position:relative;display:inline-block;width:40px;height:22px;flex:none;';
      const cb = doc.createElement('input');
      cb.type = 'checkbox'; cb.checked = !!S[path];
      cb.style.cssText = 'position:absolute;opacity:0;width:100%;height:100%;margin:0;cursor:pointer;';
      const track = doc.createElement('span');
      track.style.cssText = 'position:absolute;inset:0;border-radius:22px;background:' + (S[path] ? '#409eff' : '#cbd5e1') + ';transition:background .15s;';
      const thumb = doc.createElement('span');
      thumb.style.cssText = 'position:absolute;top:2px;left:' + (S[path] ? '20px' : '2px') + ';width:18px;height:18px;border-radius:50%;background:#fff;transition:left .15s;box-shadow:0 1px 2px rgba(0,0,0,.3);';
      wrap.appendChild(cb); wrap.appendChild(track); wrap.appendChild(thumb);

      cb.addEventListener('change', () => {
        S[path] = cb.checked;
        saveSettings();
        track.style.background = cb.checked ? '#409eff' : '#cbd5e1';
        thumb.style.left = cb.checked ? '20px' : '2px';
        applyEverything(win, doc);
      });
      return wrap;
    };

    const showToggle = (labelText, path, hint) => {
      const row = doc.createElement('div');
      row.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:12px;padding:11px 0;border-bottom:1px solid #f3f4f6;';
      const left = doc.createElement('div');
      const label = doc.createElement('div');
      label.textContent = labelText;
      label.style.cssText = 'color:#374151;';
      left.appendChild(label);
      if (hint) {
        const h = doc.createElement('div');
        h.textContent = hint;
        h.style.cssText = 'font-size:12px;color:#9ca3af;margin-top:2px;';
        left.appendChild(h);
      }
      row.appendChild(left); row.appendChild(makeSwitch(path));
      return row;
    };

    const showCheckbox = (labelText, path, hint) => {
      const row = doc.createElement('label');
      row.style.cssText = 'display:flex;align-items:flex-start;gap:10px;padding:11px 0;border-bottom:1px solid #f3f4f6;cursor:pointer;';
      const cb = doc.createElement('input');
      cb.type = 'checkbox'; cb.checked = !!S[path];
      cb.style.cssText = 'flex:none;width:16px;height:16px;margin:2px 0 0;accent-color:#409eff;cursor:pointer;';
      const left = doc.createElement('div');
      const label = doc.createElement('div');
      label.textContent = labelText;
      label.style.cssText = 'color:#374151;';
      left.appendChild(label);
      if (hint) {
        const h = doc.createElement('div');
        h.textContent = hint;
        h.style.cssText = 'font-size:12px;color:#9ca3af;margin-top:2px;';
        left.appendChild(h);
      }
      row.appendChild(cb); row.appendChild(left);
      cb.addEventListener('change', () => {
        S[path] = cb.checked;
        saveSettings();
        applyEverything(win, doc);
      });
      return row;
    };

    const makeOaCredRow = () => {
      const wrap = doc.createElement('div');
      wrap.style.cssText = 'padding:11px 0 4px;border-bottom:1px solid #f3f4f6;';
      const makeField = (labelText, key, type, placeholder, autocomplete) => {
        const row = doc.createElement('div');
        row.style.cssText = 'display:flex;align-items:center;gap:10px;margin-bottom:8px;';
        const label = doc.createElement('span');
        label.textContent = labelText;
        label.style.cssText = 'flex:none;width:64px;color:#374151;';
        const input = doc.createElement('input');
        input.type = type;
        input.value = String(S[key] || '');
        input.placeholder = placeholder;
        input.autocomplete = autocomplete;
        input.style.cssText = 'flex:1;min-width:0;padding:6px 8px;border:1px solid #d1d5db;border-radius:8px;font-size:14px;';
        input.addEventListener('input', () => {
          S[key] = (key === 'oa.username') ? input.value.trim() : input.value;
          saveSettings();
        });
        row.appendChild(label); row.appendChild(input);
        return { row: row, input: input };
      };
      const user = makeField('OA 账号', 'oa.username', 'text', 'OA 登录账号', 'off');
      const pass = makeField('OA 密码', 'oa.password', 'password', 'OA 登录密码', 'new-password');
      wrap.appendChild(user.row);
      wrap.appendChild(pass.row);

      const showRow = doc.createElement('label');
      showRow.style.cssText = 'display:flex;align-items:center;gap:6px;margin:0 0 6px 74px;font-size:12px;color:#6b7280;cursor:pointer;user-select:none;';
      const showCb = doc.createElement('input');
      showCb.type = 'checkbox';
      showCb.style.cssText = 'margin:0;accent-color:#409eff;';
      const showText = doc.createElement('span');
      showText.textContent = '显示密码';
      showCb.addEventListener('change', () => {
        pass.input.type = showCb.checked ? 'text' : 'password';
      });
      showRow.appendChild(showCb); showRow.appendChild(showText);
      wrap.appendChild(showRow);

      const hint = doc.createElement('div');
      hint.textContent = '保存在本机浏览器；仅 OA 会话过期时重新登录。';
      hint.style.cssText = 'font-size:12px;color:#9ca3af;line-height:1.6;';
      wrap.appendChild(hint);
      return wrap;
    };

    const makeOrgRow = () => {
      const row = doc.createElement('div');
      row.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:10px;padding:11px 0;border-bottom:1px solid #f3f4f6;';
      const label = doc.createElement('span');
      label.textContent = '库存组织';
      label.style.cssText = 'color:#374151;';
      const sel = doc.createElement('select');
      sel.style.cssText = 'max-width:240px;padding:6px 8px;border:1px solid #d1d5db;border-radius:8px;font-size:14px;';
      sel.disabled = true;
      sel.innerHTML = '<option value="">加载中…</option>';
      sel.addEventListener('change', () => { S.orgName = sel.value; saveSettings(); });
      fetchOrgOptions().then((orgs) => {
        sel.innerHTML = '';
        orgs.forEach((o) => {
          const op = doc.createElement('option');
          op.value = o.name;
          op.textContent = o.name;
          sel.appendChild(op);
        });
        const names = orgs.map((o) => o.name);
        if (!names.includes(S.orgName)) {
          const ph = doc.createElement('option');
          ph.value = '';
          ph.textContent = '请重新选择库存组织';
          ph.disabled = true;
          ph.selected = true;
          sel.insertBefore(ph, sel.firstChild);
          sel.value = '';
        } else {
          sel.value = S.orgName;
        }
        sel.disabled = false;
      }).catch((err) => {
        sel.innerHTML = '<option value="">组织字典加载失败</option>';
        sel.disabled = true;
        console.warn('[Nexus 设置] 库存组织字典加载失败', err);
      });
      row.appendChild(label); row.appendChild(sel);
      return row;
    };

    const master = showToggle('启用 Nexus 工具箱', 'enabled', '关闭后停用全部功能');
    master.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 14px;border:1px solid #dbeafe;background:#f8fbff;border-radius:12px;margin:0;';
    masterHost.appendChild(master);

    const pages = {};
    const tabButtons = [];
    let renderNavSettings = null;
    const folderIcon = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>';
    const makePage = (id) => {
      const page = doc.createElement('div');
      page.setAttribute('role', 'tabpanel');
      page.setAttribute('data-gnx-settings-page', id);
      page.style.cssText = 'display:none;';
      body.appendChild(page);
      pages[id] = page;
      return page;
    };
    const showSettingsTab = (id) => {
      if (!pages[id]) id = 'stock';
      settingsActiveTab = id;
      Object.keys(pages).forEach((key) => { pages[key].style.display = key === id ? 'block' : 'none'; });
      tabButtons.forEach((btn) => {
        const on = btn.getAttribute('data-gnx-settings-tab') === id;
        btn.setAttribute('aria-selected', on ? 'true' : 'false');
        btn.tabIndex = on ? 0 : -1;
      });
      if (id === 'nav' && renderNavSettings) {
        try { renderNavSettings(); } catch (e) { console.warn('[Nexus 导航页定制] 渲染失败', e); }
      }
    };
    SETTINGS_TABS.forEach((tab) => {
      const btn = doc.createElement('button');
      btn.type = 'button';
      btn.className = 'gnx-set-tab';
      btn.setAttribute('role', 'tab');
      btn.setAttribute('data-gnx-settings-tab', tab.id);
      btn.setAttribute('aria-selected', 'false');
      const icon = doc.createElement('span');
      icon.style.cssText = 'display:inline-flex;align-items:center;';
      icon.innerHTML = folderIcon;
      btn.appendChild(icon);
      btn.appendChild(doc.createTextNode(tab.label));
      btn.addEventListener('click', () => showSettingsTab(tab.id));
      btn.addEventListener('keydown', (e) => {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        e.preventDefault();
        const cur = SETTINGS_TABS.findIndex((t) => t.id === settingsActiveTab);
        const delta = e.key === 'ArrowRight' ? 1 : -1;
        const next = SETTINGS_TABS[(cur + delta + SETTINGS_TABS.length) % SETTINGS_TABS.length];
        showSettingsTab(next.id);
        const target = tabButtons.find((b) => b.getAttribute('data-gnx-settings-tab') === next.id);
        if (target) target.focus();
      });
      tabButtons.push(btn);
      tabbar.appendChild(btn);
    });

    const stockPage = makePage('stock');
    stockPage.appendChild(showToggle('自动选择库存组织', 'stock.autoOrg', '自动选择下方库存组织'));
    stockPage.appendChild(makeOrgRow());
    stockPage.appendChild(showToggle('自动筛选可用量', 'stock.autoFilter', '开启后固定筛选可用量 1–999999'));
    stockPage.appendChild(showToggle('排序优化', 'stock.sortOptimize', '按预计入库时间排序'));
    stockPage.appendChild(showToggle('物料库存汇总', 'stock.summary', '在「导出」旁显示库存汇总'));
    stockPage.appendChild(showCheckbox('只展示GE仓库库存', 'stock.geOnly', '仅统计仓库名含 GE 的库存'));
    stockPage.appendChild(showToggle('放宽仓库名称列', 'stock.wideWarehouse', '「仓库名称」列加宽至 280px'));

    const reservationPage = makePage('reservation');
    reservationPage.appendChild(showToggle('隐藏预留数量为0的行', 'res.hideZeroQty', '隐藏数量为 0 的明细'));
    reservationPage.appendChild(showToggle('预计入库时间悬停显示 ISO 周数', 'res.weekTooltip', '悬停查看 ISO 周数'));
    reservationPage.appendChild(showToggle('库存状态客户端筛选', 'res.statusFilter', '按库存状态筛选明细'));
    reservationPage.appendChild(showToggle('复制按钮升级', 'copy.upgrade', '增加「复制全部」'));
    reservationPage.appendChild(showToggle('发票明细', 'res.invoice', '查询 OA 发票号与金额'));

    const sizeRow = doc.createElement('div');
    sizeRow.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:10px;padding:11px 0;border-bottom:1px solid #f3f4f6;';
    const sizeLabel = doc.createElement('span');
    sizeLabel.textContent = '预留明细默认每页条数';
    sizeLabel.style.cssText = 'color:#374151;';
    const sizeSel = doc.createElement('select');
    sizeSel.style.cssText = 'padding:6px 8px;border:1px solid #d1d5db;border-radius:8px;font-size:14px;';
    ['10', '20', '50', '100'].forEach((v) => {
      const op = doc.createElement('option'); op.value = v; op.textContent = v + ' 条/页';
      if (String(S.pageSize) === v) op.selected = true;
      sizeSel.appendChild(op);
    });
    sizeSel.addEventListener('change', () => {
      S.pageSize = sizeSel.value; saveSettings();
      PAGE_WIN.__gwPageSizeDone = new Set();
      try { if (typeof PAGE_WIN.__gwReservationApply === 'function') PAGE_WIN.__gwReservationApply(); } catch (e) { /* 忽略 */ }
    });
    sizeRow.appendChild(sizeLabel); sizeRow.appendChild(sizeSel);
    reservationPage.appendChild(sizeRow);
    reservationPage.appendChild(showToggle('PI / BPO 下载', 'oa.download', '显示 PI/BPO 下载入口'));
    reservationPage.appendChild(makeOaCredRow());
    reservationPage.appendChild(showToggle('预留单号跳转 OA 订单', 'res.oaLink', '预留单号显示为蓝色文本；OA 中能找到订单时显示 OA 图标，点击图标在新标签页打开 OA 订单（需配置上方 OA 账号密码）'));
    reservationPage.appendChild(showToggle('挪用公共库存', 'move.crossMove', '预留明细页新增按钮'));
    reservationPage.appendChild(showToggle('跨库挪单·未选仓库免校验', 'move.warehouseBypass', '未选仓库也可跨库挪单'));
    reservationPage.appendChild(showToggle('添加行Beta', 'create.addRowBeta', '跨仓库搜索并添加明细行'));

    const navPage = makePage('nav');
    const navListHost = doc.createElement('div');
    navListHost.id = 'gnx-nav-custom-list';
    navPage.appendChild(navListHost);
    let navDrag = null;
    const clearNavDropMarks = function () {
      navListHost.querySelectorAll('.gnx-nav-drop-before, .gnx-nav-drop-after').forEach(function (el) {
        el.classList.remove('gnx-nav-drop-before', 'gnx-nav-drop-after');
      });
    };
    const commitNavDrag = function (drag) {
      const scan = scanNavGroups(doc);
      if (!scan) return;
      const flat = [];
      let found = false;
      scan.groups.forEach(function (group) {
        const keys = group.items.map(function (item) { return item.key; });
        if (group.id === drag.groupId) {
          const from = keys.indexOf(drag.key);
          if (from >= 0) {
            keys.splice(from, 1);
            let to = keys.indexOf(drag.targetKey);
            if (to < 0) to = keys.length;
            if (drag.place === 'after') to += 1;
            keys.splice(to, 0, drag.key);
            found = true;
          }
        }
        keys.forEach(function (key) { flat.push(key); });
      });
      if (!found) return;
      S['nav.order'] = JSON.stringify(flat);
      saveSettings();
      applyNavCustomize(win, doc);
      renderNavSettings();
    };
    renderNavSettings = function () {
      const scan = scanNavGroups(doc);
      navListHost.innerHTML = '';
      if (!scan || !scan.groups.length) {
        const empty = doc.createElement('div');
        empty.textContent = '当前页面没有可定制的左侧导航。';
        empty.style.cssText = 'padding:26px 0;text-align:center;color:#9ca3af;font-size:13px;';
        navListHost.appendChild(empty);
        return;
      }
      const prefs = readNavPreferences();
      const groupById = new Map();
      scan.groups.forEach(function (group) { groupById.set(group.id, group); });
      const makeRow = function (item, group) {
          const row = doc.createElement('div');
          row.className = 'gnx-nav-item' + (item.isSub ? ' is-parent' : '');
          row.setAttribute('draggable', 'true');
          row.setAttribute('data-gnx-nav-key', item.key);
          row.setAttribute('data-gnx-nav-group', group.id);
          row.title = '按住拖动排序';
          const handle = doc.createElement('span');
          handle.className = 'gnx-nav-handle';
          handle.textContent = '⠿';
          handle.setAttribute('aria-hidden', 'true');
          const name = doc.createElement('span');
          name.className = 'gnx-nav-name';
          name.textContent = item.label;
          row.appendChild(handle);
          row.appendChild(name);

          const sw = doc.createElement('label');
          sw.className = 'gnx-nav-switch';
          sw.style.cssText = 'position:relative;display:inline-block;width:40px;height:22px;flex:none;cursor:pointer;';
          const cb = doc.createElement('input');
          cb.type = 'checkbox';
          cb.checked = !prefs.hidden.has(item.key);
          cb.setAttribute('aria-label', (cb.checked ? '隐藏导航：' : '显示导航：') + item.label);
          cb.style.cssText = 'position:absolute;opacity:0;width:100%;height:100%;margin:0;cursor:pointer;';
          const track = doc.createElement('span');
          track.style.cssText = 'position:absolute;inset:0;border-radius:22px;background:' + (cb.checked ? '#409eff' : '#cbd5e1') + ';transition:background .15s;pointer-events:none;';
          const thumb = doc.createElement('span');
          thumb.style.cssText = 'position:absolute;top:2px;left:' + (cb.checked ? '20px' : '2px') + ';width:18px;height:18px;border-radius:50%;background:#fff;transition:left .15s;box-shadow:0 1px 2px rgba(0,0,0,.3);pointer-events:none;';
          sw.appendChild(cb); sw.appendChild(track); sw.appendChild(thumb);
          cb.addEventListener('change', function () {
            const p = readNavPreferences();
            if (cb.checked) p.hidden.delete(item.key); else p.hidden.add(item.key);
            S['nav.hidden'] = JSON.stringify(Array.from(p.hidden));
            saveSettings();
            track.style.background = cb.checked ? '#409eff' : '#cbd5e1';
            thumb.style.left = cb.checked ? '20px' : '2px';
            cb.setAttribute('aria-label', (cb.checked ? '隐藏导航：' : '显示导航：') + item.label);
            applyNavCustomize(win, doc);
          });
          row.appendChild(sw);

          row.addEventListener('dragstart', function (e) {
            navDrag = { key: item.key, groupId: group.id, targetKey: '', place: '' };
            try { e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', item.key); } catch (err) { /* 忽略 */ }
            row.classList.add('gnx-nav-dragging');
          });
          row.addEventListener('dragend', function () {
            row.classList.remove('gnx-nav-dragging');
            clearNavDropMarks();
            navDrag = null;
          });
          row.addEventListener('dragover', function (e) {
            if (!navDrag || navDrag.groupId !== group.id) return;
            e.preventDefault();
            try { e.dataTransfer.dropEffect = 'move'; } catch (err) { /* 忽略 */ }
            if (navDrag.key === item.key) {
              clearNavDropMarks();
              navDrag.targetKey = '';
              navDrag.place = '';
              return;
            }
            const rect = row.getBoundingClientRect();
            const place = e.clientY < rect.top + rect.height / 2 ? 'before' : 'after';
            clearNavDropMarks();
            row.classList.add(place === 'before' ? 'gnx-nav-drop-before' : 'gnx-nav-drop-after');
            navDrag.targetKey = item.key;
            navDrag.place = place;
          });
          row.addEventListener('drop', function (e) {
            if (!navDrag || navDrag.groupId !== group.id) return;
            e.preventDefault();
            const drag = navDrag;
            clearNavDropMarks();
            row.classList.remove('gnx-nav-dragging');
            navDrag = null;
            if (!drag.targetKey || drag.key === drag.targetKey) return;
            commitNavDrag(drag);
          });
          return row;
      };
      const renderGroup = function (group, container) {
        group.items.forEach(function (item) {
          container.appendChild(makeRow(item, group));
          if (item.isSub) {
            const childGroup = groupById.get(item.key);
            if (childGroup && childGroup.items.length) {
              const children = doc.createElement('div');
              children.className = 'gnx-nav-children';
              renderGroup(childGroup, children);
              container.appendChild(children);
            }
          }
        });
      };
      const rootGroup = groupById.get('__root__');
      if (rootGroup) renderGroup(rootGroup, navListHost);
    };
    renderNavSettings();

    const otherPage = makePage('other');
    otherPage.appendChild(showToggle('发票查询', 'invoice.query', '在 CRM 左侧菜单显示飞书文档搜索与下载入口'));

    const updatePage = makePage('update');
    updatePage.appendChild(showToggle('启动时自动检查更新', 'update.autoCheck', '每 24 小时检查一次'));
    const updateBox = doc.createElement('div');
    updateBox.id = 'gnx-update-box';
    updatePage.appendChild(updateBox);
    updateBoxRef = { box: updateBox, win: win, doc: doc };
    renderUpdateBox(updateBox, win, doc);

    const foot = doc.createElement('div');
    foot.style.cssText = 'display:flex;justify-content:space-between;align-items:center;gap:12px;padding:14px 24px;border-top:1px solid #e5e7eb;background:#fafbfc;flex:none;';
    const resetBtn = doc.createElement('button');
    resetBtn.textContent = '恢复默认';
    resetBtn.style.cssText = 'padding:7px 14px;border:1px solid #d1d5db;background:#fff;border-radius:8px;cursor:pointer;color:#374151;';
    resetBtn.onclick = () => {
      Object.assign(S, DEFAULTS); saveSettings();
      applyEverything(win, doc);
      removeSettingsPanel(); openSettingsPanel(win, doc);
    };
    const saveBtn = doc.createElement('button');
    saveBtn.textContent = '保存并关闭';
    saveBtn.style.cssText = 'padding:8px 16px;border:none;background:#409eff;color:#fff;border-radius:8px;cursor:pointer;font-weight:600;';
    saveBtn.onclick = () => {
      saveSettings();
      applyEverything(win, doc);
      notifyPeers({ type: 'gnx-toolbox-settings-changed', settings: Object.assign({}, S) });
      removeSettingsPanel();
    };
    foot.appendChild(resetBtn); foot.appendChild(saveBtn);
    panel.appendChild(foot);
    showSettingsTab(settingsActiveTab);

    overlay.appendChild(panel);
    overlay.addEventListener('click', (e) => { if (e.target === overlay) removeSettingsPanel(); });
    (doc.body || doc.documentElement).appendChild(overlay);
  }

  function ensureGearButton(win, doc) {
    const existing = doc.getElementById(GEAR_ID);
    if (existing) { applyGearBadge(existing, doc); return; }
    const btn = doc.createElement('div');
    btn.id = GEAR_ID;
    btn.textContent = '⚙';
    btn.title = 'Nexus 工具箱(For EU) · 设置（可单独开关每个功能）';
    btn.style.cssText = 'position:fixed;right:16px;bottom:16px;z-index:999998;width:44px;height:44px;border-radius:50%;background:' + (S.enabled ? '#409eff' : '#9ca3af') + ';color:#fff;font-size:20px;line-height:44px;text-align:center;cursor:pointer;box-shadow:0 3px 12px rgba(0,0,0,.25);user-select:none;';
    btn.addEventListener('click', () => openSettingsPanel(win, doc));
    applyGearBadge(btn, doc);   // 上次检查发现过新版本：红点常驻
    (doc.body || doc.documentElement).appendChild(btn);
  }

  function notifyPeers(message) {
    const origin = String((PAGE_WIN.location && PAGE_WIN.location.origin) || '');
    try { PAGE_WIN.postMessage(message, origin && origin !== 'null' ? origin : '*'); } catch (e) { /* 忽略 */ }
  }
  PAGE_WIN.addEventListener('message', (event) => {
    const data = event.data;
    if (!data || typeof data !== 'object' || data.type !== 'gnx-toolbox-settings-changed') return;
    const origin = String(event.origin || '');
    if (origin && origin !== 'null' && PAGE_WIN.location.origin && origin !== PAGE_WIN.location.origin) return;
    if (data.settings) {
      Object.keys(DEFAULTS).forEach((k) => { if (data.settings[k] !== undefined) S[k] = data.settings[k]; });
    }
    try { runOnce(PAGE_WIN, document); } catch (e) { /* 忽略 */ }
    try { applyOaDownload(PAGE_WIN, document).catch(function () {}); } catch (e) { /* 忽略 */ }
    try { applyMoveButtonPlacement(); } catch (e) { /* 忽略 */ }
  });

  const UPDATE_REPO = '1274706509/Nexus-Toolbox';
  const UPDATE_BRANCH = 'main';
  const UPDATE_CDN = 'https://cdn.jsdelivr.net/gh/' + UPDATE_REPO + '@' + UPDATE_BRANCH + '/';
  const UPDATE_SCRIPT_URL = UPDATE_CDN + 'Nexus-Toolbox.user.js';
  const UPDATE_RAW_URL = 'https://raw.githubusercontent.com/' + UPDATE_REPO + '/' + UPDATE_BRANCH + '/Nexus-Toolbox.user.js';
  const UPDATE_PURGE_URL = 'https://purge.jsdelivr.net/gh/' + UPDATE_REPO + '@' + UPDATE_BRANCH + '/Nexus-Toolbox.user.js';
  const UPDATE_CHECK_INTERVAL = 24 * 60 * 60 * 1000;   // 自动检查最小间隔
  const UPDATE_TOAST_KEY = 'gnx_update_toast_version';  // 同一版本每次会话只提示一次

  const GM_INFO = (() => {
    try { return (typeof GM_info !== 'undefined') ? GM_info : null; } catch (e) { return null; }
  })();
  const LOCAL_VERSION = (GM_INFO && GM_INFO.script && GM_INFO.script.version) || '1.1.6';

  let updateRun = null;       // 进行中的检查（Promise），防重复点击
  let updateResult = null;    // 本 frame 最近一次检查结果
  let updateBoxRef = null;    // 当前打开面板里的更新区域 { box, win, doc }

  const storedLatestVersion = () => String(S['update.latestVersion'] || '').trim();

  function cmpVersion(a, b) {
    const pa = String(a == null ? '' : a).replace(/^v/i, '').split(/[.+-]/);
    const pb = String(b == null ? '' : b).replace(/^v/i, '').split(/[.+-]/);
    const n = Math.max(pa.length, pb.length);
    for (let i = 0; i < n; i++) {
      const x = parseInt(pa[i], 10); const y = parseInt(pb[i], 10);
      const nx = isNaN(x) ? 0 : x; const ny = isNaN(y) ? 0 : y;
      if (nx !== ny) return nx > ny ? 1 : -1;
    }
    return 0;
  }

  function parseScriptMeta(text) {
    const m = /\/\/\s*==UserScript==([\s\S]*?)\/\/\s*==\/UserScript==/.exec(String(text == null ? '' : text));
    if (!m) return null;
    const meta = {};
    m[1].split(/\r?\n/).forEach((line) => {
      const mm = /^\s*\/\/\s*@([A-Za-z0-9:_.-]+)\s+(.+?)\s*$/.exec(line);
      if (!mm) return;
      const key = mm[1].toLowerCase();
      if (meta[key] === undefined) meta[key] = mm[2];
    });
    return meta;
  }

  function addCacheBust(url) {
    const u = String(url || '');
    return u + (u.indexOf('?') >= 0 ? '&' : '?') + '_gnx=' + Date.now();
  }

  async function fetchText(url, timeoutMs) {
    let ctrl = null;
    let timer = null;
    try {
      if (typeof AbortController === 'function') {
        ctrl = new AbortController();
        timer = setTimeout(() => { try { ctrl.abort(); } catch (e) { /* 忽略 */ } }, timeoutMs || 12000);
      }
      const res = await PAGE_WIN.fetch(url, {
        method: 'GET',
        mode: 'cors',
        cache: 'no-store',
        credentials: 'omit',
        redirect: 'follow',
        signal: ctrl ? ctrl.signal : undefined,
      });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      return await res.text();
    } finally {
      if (timer) clearTimeout(timer);
    }
  }

  function updateSourceList() {
    const gmDownload = (GM_INFO && GM_INFO.script && GM_INFO.script.downloadURL) || '';
    const list = [
      { url: gmDownload || UPDATE_SCRIPT_URL, label: /jsdelivr/i.test(gmDownload || UPDATE_SCRIPT_URL) ? 'jsDelivr' : '自定义源' },
      { url: UPDATE_RAW_URL, label: 'GitHub raw' },
    ];
    const seen = {};
    return list.filter((item) => {
      if (!item.url || seen[item.url]) return false;
      seen[item.url] = 1;
      return true;
    });
  }

  function installUrlOf(res) {
    return (res && res.installUrl) || UPDATE_SCRIPT_URL;
  }

  function fmtCheckTime(ts) {
    const n = Number(ts || 0);
    if (!n) return '从未';
    const d = new Date(n);
    const now = new Date();
    const hm = pad2(d.getHours()) + ':' + pad2(d.getMinutes());
    const sameDay = d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth() && d.getDate() === now.getDate();
    return sameDay ? ('今天 ' + hm) : ((d.getMonth() + 1) + '月' + d.getDate() + '日 ' + hm);
  }

  async function performUpdateCheck(opts) {
    const manual = !!(opts && opts.manual);
    const out = {
      at: Date.now(), local: LOCAL_VERSION, remote: '', hasUpdate: false, ahead: false,
      source: '', error: '', installUrl: '', installOpenedAt: 0,
    };

    if (manual) {
      try { await fetchText(addCacheBust(UPDATE_PURGE_URL), 6000); } catch (e) { /* 被墙 / 限流：忽略 */ }
    }

    let lastErr = '';
    const sources = updateSourceList();
    for (let i = 0; i < sources.length; i++) {
      const src = sources[i];
      try {
        const text = await fetchText(addCacheBust(src.url), 12000);
        const meta = parseScriptMeta(text);
        if (!meta || !meta.version) throw new Error('远端内容不是油猴脚本');
        out.remote = String(meta.version).trim();
        out.source = src.label;
        out.installUrl = src.url;
        out.hasUpdate = cmpVersion(out.remote, LOCAL_VERSION) > 0;
        out.ahead = cmpVersion(LOCAL_VERSION, out.remote) > 0;
        lastErr = '';
        break;
      } catch (e) {
        lastErr = (e && e.message) ? e.message : String(e);
      }
    }
    if (!out.remote) out.error = lastErr || '无法获取远端版本';

    S['update.lastCheckAt'] = out.at;
    if (!out.error) S['update.latestVersion'] = out.remote;
    saveSettings();

    updateResult = out;
    refreshUpdateUi();
    if (!out.error) broadcastUpdate(out);
    return out;
  }

  function checkForUpdate(opts) {
    if (updateRun) return updateRun;
    const run = performUpdateCheck(opts).then((r) => {
      updateRun = null;
      refreshUpdateUi();   // 清掉「检查中…」（performUpdateCheck 里刷新时本 promise 还没落定）
      return r;
    }, (e) => {
      updateRun = null;
      updateResult = {
        at: Date.now(), local: LOCAL_VERSION, remote: '', hasUpdate: false, ahead: false,
        source: '', error: (e && e.message) ? e.message : String(e), installUrl: '', installOpenedAt: 0,
      };
      refreshUpdateUi();
      throw e;
    });
    updateRun = run;
    return run;
  }

  function broadcastUpdate(out) {
    const msg = { type: 'gnx-toolbox-update', version: out.remote, at: out.at };
    const targets = [];
    try { targets.push(PAGE_WIN.top); } catch (e) { /* 忽略 */ }
    try { targets.push(PAGE_WIN.parent); } catch (e) { /* 忽略 */ }
    targets.forEach((t) => { try { if (t && t !== PAGE_WIN) t.postMessage(msg, '*'); } catch (e) { /* 忽略 */ } });
  }

  PAGE_WIN.addEventListener('message', (event) => {
    const d = event.data;
    if (!d || typeof d !== 'object' || d.type !== 'gnx-toolbox-update' || !d.version) return;
    const origin = String(event.origin || '');
    if (origin && origin !== 'null' && PAGE_WIN.location.origin && origin !== PAGE_WIN.location.origin) return;
    S['update.latestVersion'] = String(d.version);
    if (d.at) S['update.lastCheckAt'] = Number(d.at);
    saveSettings();
    refreshUpdateUi();
  });

  function applyGearBadge(btn, doc) {
    if (!btn) return;
    const d = doc || document;
    const latest = storedLatestVersion();
    const has = !!latest && cmpVersion(latest, LOCAL_VERSION) > 0;
    let dot = btn.querySelector('.gnx-gear-dot');
    if (has && !dot) {
      dot = d.createElement('span');
      dot.className = 'gnx-gear-dot';
      dot.style.cssText = 'position:absolute;top:2px;right:2px;width:9px;height:9px;border-radius:50%;background:#f56c6c;border:2px solid #fff;box-sizing:content-box;pointer-events:none;';
      btn.appendChild(dot);
    } else if (!has && dot) {
      dot.remove();
    }
    btn.title = has
      ? ('Nexus 工具箱(For EU) · 发现新版本 v' + latest + '（点开可更新）')
      : 'Nexus 工具箱(For EU) · 设置（可单独开关每个功能）';
  }

  function refreshGearBadge(doc) {
    const d = doc || document;
    const btn = d.getElementById(GEAR_ID);
    if (btn) applyGearBadge(btn, d);
  }

  function showUpdateToast(version, win, doc) {
    const d = doc || document;
    if (!version || !d.body) return;
    try {
      if (PAGE_WIN.sessionStorage.getItem(UPDATE_TOAST_KEY) === version) return;   // 本次会话已提示过
      PAGE_WIN.sessionStorage.setItem(UPDATE_TOAST_KEY, version);
    } catch (e) { /* 隐私模式：顶多每次多提示一遍 */ }

    const old = d.getElementById('gnx-update-toast');
    if (old) old.remove();

    const host = d.createElement('div');
    host.id = 'gnx-update-toast';
    host.style.cssText = 'position:fixed;right:16px;bottom:72px;z-index:999997;width:286px;box-sizing:border-box;background:#fff;border-left:4px solid #409eff;border-radius:10px;box-shadow:0 8px 30px rgba(0,0,0,.18);padding:12px 14px;font:13px/1.6 system-ui,-apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;color:#1f2937;';

    const title = d.createElement('div');
    title.textContent = 'Nexus 工具箱 v' + version + ' 可用';
    title.style.cssText = 'font-weight:700;color:#111827;';
    const text = d.createElement('div');
    text.textContent = '点右下角 ⚙ 打开面板，可一键更新。';
    text.style.cssText = 'color:#6b7280;margin-top:2px;';

    const actions = d.createElement('div');
    actions.style.cssText = 'display:flex;justify-content:flex-end;gap:8px;margin-top:8px;';
    const later = d.createElement('button');
    later.type = 'button';
    later.textContent = '稍后';
    later.style.cssText = 'padding:5px 12px;border:1px solid #d1d5db;background:#fff;color:#374151;border-radius:6px;font-size:12px;cursor:pointer;';
    later.addEventListener('click', () => host.remove());
    const go = d.createElement('button');
    go.type = 'button';
    go.textContent = '去更新';
    go.style.cssText = 'padding:5px 12px;border:none;background:#409eff;color:#fff;border-radius:6px;font-size:12px;cursor:pointer;';
    go.addEventListener('click', () => {
      host.remove();
      openSettingsPanel(win || PAGE_WIN, d);
    });
    actions.appendChild(later); actions.appendChild(go);
    host.appendChild(title); host.appendChild(text); host.appendChild(actions);
    d.body.appendChild(host);
    setTimeout(() => { if (host.isConnected) host.remove(); }, 20000);
  }

  function effectiveUpdateResult() {
    if (updateResult) return updateResult;
    const stored = storedLatestVersion();
    if (!stored) return null;
    return {
      at: Number(S['update.lastCheckAt'] || 0), local: LOCAL_VERSION, remote: stored,
      hasUpdate: cmpVersion(stored, LOCAL_VERSION) > 0, ahead: cmpVersion(LOCAL_VERSION, stored) > 0,
      source: '', error: '', installUrl: UPDATE_SCRIPT_URL, installOpenedAt: 0, stored: true,
    };
  }

  function updateStatusLine(res, running) {
    if (running) return '正在检查远端版本…';
    if (!res) return '尚未检查' + (S['update.lastCheckAt'] ? '（上次：' + fmtCheckTime(S['update.lastCheckAt']) + '）' : '');
    if (res.error) return '检查失败 · ' + fmtCheckTime(res.at);
    if (res.hasUpdate) return '发现新版本 v' + res.remote + ' · ' + fmtCheckTime(res.at);
    if (res.ahead) return '已是最新（远端 v' + res.remote + ' 比本地旧）· ' + fmtCheckTime(res.at);
    return '已是最新版本 · ' + fmtCheckTime(res.at);
  }

  function reloadPage(win) {
    showDialog({
      type: 'warn',
      message: '刷新后当前页面未保存的内容会丢失。\n如果新版本已经装好，确定现在刷新？',
      confirmText: '刷新',
      cancelText: '取消',
    }).then((ok) => {
      if (!ok) return;
      try { (win.top || win).location.reload(); return; } catch (e) { /* 跨域 frame */ }
      try { win.location.reload(); } catch (e2) { /* 忽略 */ }
    });
  }

  function openInstaller(win, doc, res) {
    const url = installUrlOf(res);
    let opened = null;
    try { opened = win.open(url, '_blank'); } catch (e) { opened = null; }
    if (opened) { try { opened.opener = null; } catch (e) { /* 跨域忽略 */ } }
    if (res) res.installOpenedAt = Date.now();
    refreshUpdateUi();
    if (!opened) {
      showDialog({
        type: 'warn',
        message: '新窗口被浏览器拦下了。\n请复制下面的地址，粘贴到地址栏打开完成安装：\n' + url,
      });
    }
  }

  function buildUpdateCard(win, doc, res) {
    const card = doc.createElement('div');
    card.style.cssText = 'margin:12px 0 2px;padding:12px 14px;border:1px solid #bfdbfe;background:#f5faff;border-radius:10px;';

    const title = doc.createElement('div');
    title.textContent = '发现新版本 v' + res.remote + '（当前 v' + res.local + '）';
    title.style.cssText = 'font-weight:700;color:#1d4ed8;';
    card.appendChild(title);

    const meta = doc.createElement('div');
    meta.textContent = '检查于 ' + fmtCheckTime(res.at) + (res.stored ? '（本次会话尚未重新检查）' : '');
    meta.style.cssText = 'font-size:12px;color:#6b7280;margin-top:2px;';
    card.appendChild(meta);

    const actions = doc.createElement('div');
    actions.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;margin-top:10px;';

    const go = doc.createElement('button');
    go.type = 'button';
    go.textContent = '立即更新';
    go.style.cssText = 'padding:7px 14px;border:none;background:#409eff;color:#fff;border-radius:8px;font-size:13px;font-weight:600;cursor:pointer;';
    go.addEventListener('click', () => openInstaller(win, doc, res));
    actions.appendChild(go);
    card.appendChild(actions);

    const note = doc.createElement('div');
    note.style.cssText = 'display:flex;align-items:center;flex-wrap:wrap;gap:8px;margin-top:8px;font-size:12px;color:#6b7280;line-height:1.7;';
    const noteText = doc.createElement('span');
    noteText.style.cssText = 'flex:1 1 220px;';
    if (res.installOpenedAt) {
      noteText.textContent = '已在另一个标签页打开安装页：点「安装 / 更新」确认，装好后点右边按钮刷新本页即可生效。';
      const reload = doc.createElement('button');
      reload.type = 'button';
      reload.textContent = '刷新页面';
      reload.style.cssText = 'flex:none;padding:3px 10px;border:1px solid #409eff;background:#fff;color:#409eff;border-radius:6px;font-size:12px;cursor:pointer;';
      reload.addEventListener('click', () => reloadPage(win));
      note.appendChild(noteText); note.appendChild(reload);
    } else {
      noteText.textContent = '会打开 .user.js 地址，油猴直接弹出安装页；点「安装 / 更新」确认后，刷新本页生效。';
      note.appendChild(noteText);
    }
    card.appendChild(note);
    return card;
  }

  function buildUpdateError(doc, res) {
    const box = doc.createElement('div');
    box.style.cssText = 'margin:12px 0 2px;padding:10px 12px;border:1px solid #fecaca;background:#fff5f5;border-radius:10px;font-size:12px;color:#b91c1c;line-height:1.7;';
    box.textContent = '检查失败：' + (res.error || '未知错误') + '。可能是网络 / 代理 / CDN 不可达，可稍后重试。';
    return box;
  }

  function renderUpdateBox(box, win, doc) {
    if (!box || !box.parentNode) return;
    box.textContent = '';
    const running = !!updateRun;
    const res = effectiveUpdateResult();

    const row = doc.createElement('div');
    row.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:10px;padding:11px 0;border-bottom:1px solid #f3f4f6;';

    const left = doc.createElement('div');
    const ver = doc.createElement('div');
    ver.textContent = '当前版本 v' + LOCAL_VERSION;
    ver.style.cssText = 'color:#374151;';
    const sub = doc.createElement('div');
    sub.textContent = updateStatusLine(res, running);
    sub.style.cssText = 'font-size:12px;color:#9ca3af;margin-top:2px;';
    left.appendChild(ver); left.appendChild(sub);

    const btn = doc.createElement('button');
    btn.type = 'button';
    btn.textContent = running ? '检查中…' : '检查更新';
    btn.style.cssText = 'flex:none;padding:6px 14px;border:1px solid #409eff;background:#fff;color:#409eff;border-radius:8px;font-size:13px;cursor:pointer;'
      + (running ? 'opacity:.55;cursor:default;' : '');
    if (running) {
      btn.disabled = true;
    } else {
      btn.addEventListener('click', () => {
        checkForUpdate({ manual: true }).catch(() => {});
        renderUpdateBox(box, win, doc);   // 立刻切到「检查中…」
      });
    }
    row.appendChild(left); row.appendChild(btn);
    box.appendChild(row);

    if (res && res.hasUpdate) box.appendChild(buildUpdateCard(win, doc, res));
    else if (res && res.error) box.appendChild(buildUpdateError(doc, res));
  }

  function refreshUpdateUi() {
    const ctx = updateBoxRef;
    if (ctx && ctx.box && ctx.box.isConnected) renderUpdateBox(ctx.box, ctx.win, ctx.doc);
    refreshGearBadge(ctx ? ctx.doc : document);
  }

  function scheduleAutoUpdateCheck(win, doc) {
    if (!S.enabled || !S['update.autoCheck']) return;
    if (win.top !== win) return;
    const last = Number(S['update.lastCheckAt'] || 0);
    if (last && Date.now() - last < UPDATE_CHECK_INTERVAL) return;
    win.setTimeout(() => {
      checkForUpdate({ manual: false }).then((r) => {
        if (r && r.hasUpdate) showUpdateToast(r.remote, win, doc);
      }).catch(() => { /* 自动检查失败静默 */ });
    }, 4000);
  }

  const ADD_ROW_BETA_BTN_ID = 'gnx-add-row-beta-btn';
  const ADD_ROW_BETA_DLG_ID = 'gnx-add-row-beta-dialog';

  function findReservationEditPage() {
    const appEl = document.querySelector('#app');
    const app = appEl && appEl.__vue_app__;
    const root = app && app._container && app._container._vnode;
    if (!root) return null;
    const stack = [root];
    let visited = 0;
    while (stack.length && visited < 400000) {
      const vn = stack.pop(); visited++;
      if (!vn) continue;
      const comp = vn.component;
      if (comp) {
        const nm = (comp.type && (comp.type.__name || comp.type.name)) || '';
        if (nm === 'ReservationEditPage') return comp;
        if (comp.subTree) stack.push(comp.subTree);
      }
      const ch = vn.children;
      if (Array.isArray(ch)) { for (let i = 0; i < ch.length; i++) stack.push(ch[i]); }
      else if (ch && typeof ch === 'object' && typeof ch.default === 'function') {
        try { const r = ch.default(); if (Array.isArray(r)) for (let j = 0; j < r.length; j++) stack.push(r[j]); } catch (e) { /* 忽略 */ }
      }
      if (vn.dynamicChildren) { for (let k = 0; k < vn.dynamicChildren.length; k++) stack.push(vn.dynamicChildren[k]); }
      if (vn.suspense && vn.suspense.activeBranch) stack.push(vn.suspense.activeBranch);
    }
    return null;
  }

  function addRowSuccessFn() {
    const page = findReservationEditPage();
    if (!page) return null;
    const ref = page.refs && page.refs.stockAvailabilityAddDialogRef;
    const inst = ref && ref.$;
    const props = inst && inst.vnode && inst.vnode.props;
    const fn = props && props.onSuccess;
    return typeof fn === 'function' ? fn : null;
  }

  function mapStockRowToAddRow(rec, productName) {
    const s = (v) => (v == null ? '' : v);
    return {
      productCode: rec.materialNo,
      productName: s(productName),
      model: s(rec.productModel),
      stockAvailabileId: rec.id,
      stockAvailable: null,
      lineId: rec.lineId == null ? null : rec.lineId,
      warehouseId: rec.warehouseId,
      warehouseName: s(rec.warehouseName),
      ownerCode: rec.ownerCode == null ? null : rec.ownerCode,
      ownerName: s(rec.ownerName),
      expectedStockTime: fmtDate(rec.expectStockTime) || '',
      type: s(rec.type),
      quantity: rec.stockNum,
      availableQuantity: rec.availability,
      applyQuantity: 0,
      price: '',
      demandDeliveryDate: '',
      batchNo: s(rec.batchNo),
      transferOrderNo: s(rec.transferApplyNo),
      transferOutNo: s(rec.transferOrderApplyNo),
      deliveryDate: s(rec.deliveryDate),
      deliveryDateUpdate: s(rec.deliveryDateUpdate),
      editing: true,
    };
  }

  function buildAddRowBetaUrl(opt) {
    const p = ['pageNo=' + (opt.pageNo || 1), 'pageSize=' + (opt.pageSize || 10), 'orgCode=' + encodeURIComponent(opt.orgCode || '')];
    p.push('materialNo=' + encodeURIComponent(opt.materialNo || ''));
    if (opt.warehouseName) p.push('warehouseName=' + encodeURIComponent(opt.warehouseName));
    if (opt.batchNo) p.push('batchNo=' + encodeURIComponent(opt.batchNo));
    p.push('columnFilters%5B0%5D.column=availability&columnFilters%5B0%5D.values%5B0%5D=1'
      + '&columnFilters%5B0%5D.values%5B1%5D=999999&columnFilters%5B0%5D.mode=BETWEEN');
    if (opt.type) {
      p.push('type=' + encodeURIComponent(opt.type));
    } else {
      p.push('columnFilters%5B1%5D.column=type'
        + '&columnFilters%5B1%5D.values%5B0%5D=' + encodeURIComponent('在库')
        + '&columnFilters%5B1%5D.values%5B1%5D=' + encodeURIComponent('在途')
        + '&columnFilters%5B1%5D.values%5B2%5D=' + encodeURIComponent('在制')
        + '&columnFilters%5B1%5D.mode=IN');
    }
    return API_BASE + '/crm/stock-availability/page?' + p.join('&');
  }

  const betaNameCache = new Map();      // materialNo -> productDesc
  const betaNamePending = new Map();    // materialNo -> Promise

  function fetchMaterialName(code) {
    if (!code) return Promise.resolve('');
    if (betaNameCache.has(code)) return Promise.resolve(betaNameCache.get(code));
    if (betaNamePending.has(code)) return betaNamePending.get(code);
    const p = api('GET', API_BASE + '/crm/product-v2/fuzzy-page?keyword=' + encodeURIComponent(code)
      + '&pageNo=1&pageSize=20&countryCode=DE')
      .then((j) => {
        const it = ((j && j.data && (j.data.list || j.data.records)) || [])[0] || {};
        const name = it.productDesc || it.productName || '';
        betaNameCache.set(code, name);
        betaNamePending.delete(code);
        return name;
      })
      .catch(() => { betaNamePending.delete(code); return ''; });
    betaNamePending.set(code, p);
    return p;
  }

  function fillBetaMaterialName(code, cell) {
    if (!code || !cell) return;
    fetchMaterialName(code).then(function (name) { if (cell.isConnected) cell.textContent = name; });
  }

  async function openAddRowBetaDialog(win) {
    const orgOptions = await fetchOrgOptions();
    const savedBetaOrgCode = String(S.betaOrgCode || '');
    const defaultOrgCode = orgOptions.some((o) => o.code === savedBetaOrgCode) ? savedBetaOrgCode : '';
    return new Promise(function (resolve) {
      const doc = win.document;
      const overlay = doc.createElement('div');
      overlay.id = ADD_ROW_BETA_DLG_ID;
      overlay.style.cssText = 'position:fixed;inset:0;z-index:2147483000;background:rgba(0,0,0,.45);'
        + 'display:flex;align-items:center;justify-content:center;visibility:visible!important;'
        + 'font:14px/1.6 system-ui,-apple-system,"Segoe UI",Roboto,Helvetica,Arial,"Microsoft YaHei",sans-serif;';
      const box = doc.createElement('div');
      box.style.cssText = 'width:1280px;max-width:96vw;height:84vh;background:#fff;border-radius:12px;'
        + 'display:flex;flex-direction:column;overflow:hidden;box-shadow:0 12px 40px rgba(0,0,0,.22);';

      const TH = (t) => '<th style="padding:8px 10px;white-space:nowrap;">' + t + '</th>';
      box.innerHTML =
        '<div style="display:flex;align-items:center;justify-content:space-between;padding:12px 16px;border-bottom:1px solid #ebeef5;">'
        + '<div style="font-weight:700;font-size:15px;">添加行Beta · 库存可用量（跨仓库）</div>'
        + '<button data-close type="button" style="border:0;background:none;font-size:20px;line-height:1;cursor:pointer;color:#a8abb2;">&times;</button>'
        + '</div>'
        + '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;padding:12px 16px;background:#fafafa;border-bottom:1px solid #ebeef5;font-size:13px;">'
        + '<label>库存组织&nbsp;<select data-org style="height:30px;max-width:260px;padding:0 6px;border:1px solid #dcdfe6;border-radius:4px;">'
        + '<option value="" disabled' + (defaultOrgCode ? '' : ' selected') + '>请选择库存组织</option>'
        + orgOptions.map((o) => '<option value="' + escHtml(o.code) + '">' + escHtml(o.name) + '</option>').join('')
        + '</select></label>'
        + '<label>物料编码&nbsp;<input data-material placeholder="请输入物料编码" style="width:170px;height:30px;padding:0 8px;border:1px solid #dcdfe6;border-radius:4px;"></label>'
        + '<label>仓库名称&nbsp;<input data-warehouse placeholder="请输入仓库名称" style="width:200px;height:30px;padding:0 8px;border:1px solid #dcdfe6;border-radius:4px;"></label>'
        + '<label>批次号&nbsp;<input data-batch placeholder="批次号（精确匹配）" style="width:170px;height:30px;padding:0 8px;border:1px solid #dcdfe6;border-radius:4px;"></label>'
        + '<label>库存类型&nbsp;<select data-type style="height:30px;padding:0 6px;border:1px solid #dcdfe6;border-radius:4px;">'
        + '<option value="">全部</option>'
        + '<option value="在库">在库</option><option value="在途">在途</option><option value="在制">在制</option>'
        + '</select></label>'
        + '<button data-query type="button" style="height:30px;padding:0 16px;border:0;border-radius:4px;background:#409eff;color:#fff;cursor:pointer;">查询</button>'
        + '<button data-reset type="button" style="height:30px;padding:0 16px;border:1px solid #dcdfe6;border-radius:4px;background:#fff;color:#606266;cursor:pointer;">重置</button>'
        + '</div>'
        + '<div style="flex:1;overflow:auto;">'
        + '<table style="width:100%;border-collapse:collapse;font-size:13px;">'
        + '<thead><tr style="background:#f0f2f5;text-align:left;position:sticky;top:0;">'
        + '<th style="padding:8px 10px;width:36px;"><input type="checkbox" data-all style="cursor:pointer;"></th>'
        + TH('物料编码') + TH('物料名称') + TH('型号') + TH('仓库名称') + TH('库存组织')
        + TH('预计入库时间') + TH('类型') + TH('数量') + TH('可用量') + TH('批次号')
        + TH('调拨单号') + TH('调拨出单号') + TH('在制交付日期') + TH('在制交付日期更新')
        + '</tr></thead>'
        + '<tbody><tr><td colspan="15" style="padding:24px;text-align:center;color:#909399;">加载中…</td></tr></tbody>'
        + '</table>'
        + '</div>'
        + '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;padding:8px 16px;border-top:1px solid #ebeef5;font-size:13px;color:#606266;">'
        + '<span data-count></span>'
        + '<span style="display:flex;align-items:center;gap:8px;">'
        + '<span data-total></span>'
        + '<select data-pagesize style="height:28px;padding:0 6px;border:1px solid #dcdfe6;border-radius:4px;">'
        + '<option value="10">10 条/页</option><option value="20">20 条/页</option>'
        + '<option value="50">50 条/页</option><option value="100">100 条/页</option>'
        + '</select>'
        + '<button data-prev type="button" style="height:28px;padding:0 12px;border:1px solid #dcdfe6;border-radius:4px;background:#fff;cursor:pointer;">上一页</button>'
        + '<span data-pageinfo></span>'
        + '<button data-next type="button" style="height:28px;padding:0 12px;border:1px solid #dcdfe6;border-radius:4px;background:#fff;cursor:pointer;">下一页</button>'
        + '</span>'
        + '<span>'
        + '<button data-cancel type="button" style="height:32px;padding:0 16px;margin-right:8px;border:1px solid #dcdfe6;border-radius:4px;background:#fff;cursor:pointer;">取消</button>'
        + '<button data-ok type="button" style="height:32px;padding:0 16px;border:0;border-radius:4px;background:#409eff;color:#fff;cursor:pointer;">确定</button>'
        + '</span></div>';
      overlay.appendChild(box);
      (doc.body || doc.documentElement).appendChild(overlay);
      if (!doc.getElementById('gnx-beta-style')) {
        const st = doc.createElement('style');
        st.id = 'gnx-beta-style';
        st.textContent = '#gnx-add-row-beta-dialog tbody tr:hover{background:#f5f7fa;}';
        (doc.head || doc.documentElement).appendChild(st);
      }

      const selected = new Map();   // stockAvailabileId -> rec（跨页保留勾选）
      let betaLastList = [];
      let betaPage = 1;
      let betaPageSize = 10;
      let betaTotal = 0;
      function close() { overlay.remove(); }

      const orgSel = box.querySelector('[data-org]');
      orgSel.value = defaultOrgCode;
      const currentOrgCode = () => orgSel.value || '';

      function renderRows(list) {
        betaLastList = list || [];
        const tb = box.querySelector('tbody');
        tb.innerHTML = '';
        if (!list.length) {
          tb.innerHTML = '<tr><td colspan="15" style="padding:24px;text-align:center;color:#909399;">无可用库存</td></tr>';
          return;
        }
        list.forEach(function (rec) {
          const tr = doc.createElement('tr');
          tr.style.cssText = 'border-bottom:1px solid #f2f3f5;';
          const cell = (v) => '<td style="padding:8px 10px;white-space:nowrap;">' + escHtml(v == null ? '' : v) + '</td>';
          const orgText = orgNameOf(rec.orgCode, orgOptions) || rec.orgCode || '';
          tr.innerHTML =
            '<td style="padding:8px 10px;"><input type="checkbox" style="cursor:pointer;"></td>'
            + cell(rec.materialNo) + '<td style="padding:8px 10px;white-space:nowrap;" data-name></td>'
            + cell(rec.productModel) + cell(rec.warehouseName) + cell(orgText)
            + cell(fmtDate(rec.expectStockTime)) + cell(rec.type)
            + cell(rec.stockNum) + '<td style="padding:8px 10px;color:#67c23a;">' + escHtml(rec.availability == null ? '' : rec.availability) + '</td>'
            + cell(rec.batchNo) + cell(rec.transferApplyNo) + cell(rec.transferOrderApplyNo)
            + cell(rec.deliveryDate) + cell(rec.deliveryDateUpdate);
          const cb = tr.querySelector('input[type=checkbox]');
          if (selected.has(rec.id)) cb.checked = true;   // 跨页返回时恢复勾选
          cb.addEventListener('change', function () {
            if (cb.checked) selected.set(rec.id, rec); else selected.delete(rec.id);
            updateCount();
          });
          tr.addEventListener('dblclick', function () {
            cb.checked = !cb.checked;
            if (cb.checked) selected.set(rec.id, rec); else selected.delete(rec.id);
            updateCount();
          });
          tb.appendChild(tr);
          fillBetaMaterialName(rec.materialNo, tr.querySelector('[data-name]'));
        });
      }

      function updateCount() {
        const el = box.querySelector('[data-count]');
        if (el) el.textContent = selected.size ? ('已选 ' + selected.size + ' 行') : '勾选一行或多行后点「确定」';
      }

      function renderPager() {
        const pages = Math.max(1, Math.ceil(betaTotal / betaPageSize));
        const t = box.querySelector('[data-total]');
        const i = box.querySelector('[data-pageinfo]');
        if (t) t.textContent = '共 ' + betaTotal + ' 条';
        if (i) i.textContent = betaPage + ' / ' + pages;
        const pv = box.querySelector('[data-prev]');
        const nx = box.querySelector('[data-next]');
        if (pv) pv.disabled = betaPage <= 1;
        if (nx) nx.disabled = betaPage >= pages;
      }

      function load(keepSelection) {
        const tb = box.querySelector('tbody');
        const orgCode = currentOrgCode();
        if (!orgCode) {
          tb.innerHTML = '<tr><td colspan="15" style="padding:24px;text-align:center;color:#e6a23c;">请先选择库存组织</td></tr>';
          betaTotal = 0;
          renderPager();
          return;
        }
        tb.innerHTML = '<tr><td colspan="15" style="padding:24px;text-align:center;color:#909399;">查询中…</td></tr>';
        const url = buildAddRowBetaUrl({
          orgCode,
          materialNo: box.querySelector('[data-material]').value.trim(),
          warehouseName: box.querySelector('[data-warehouse]').value.trim(),
          batchNo: box.querySelector('[data-batch]').value.trim(),
          type: box.querySelector('[data-type]').value,
          pageNo: betaPage,
          pageSize: betaPageSize,
        });
        if (!keepSelection) selected.clear();
        updateCount();
        api('GET', url).then(function (j) {
          const d = (j && j.data) || {};
          betaTotal = Number(d.total || 0);
          renderRows(d.list || d.records || []);
          renderPager();
        }).catch(function (err) {
          tb.innerHTML = '<tr><td colspan="15" style="padding:24px;text-align:center;color:#f56c6c;">查询失败：'
            + escHtml(err && err.message ? err.message : String(err)) + '</td></tr>';
          betaTotal = 0;
          renderPager();
        });
      }

      box.querySelector('[data-close]').addEventListener('click', function () { close(); resolve([]); });
      box.querySelector('[data-cancel]').addEventListener('click', function () { close(); resolve([]); });
      box.querySelector('[data-query]').addEventListener('click', function () { betaPage = 1; load(false); });
      box.querySelector('[data-reset]').addEventListener('click', function () {
        box.querySelector('[data-material]').value = '';
        box.querySelector('[data-warehouse]').value = '';
        box.querySelector('[data-batch]').value = '';
        box.querySelector('[data-type]').value = '';
        betaPage = 1;
        load(false);
      });
      box.querySelector('[data-pagesize]').addEventListener('change', function (e) {
        betaPageSize = Number(e.target.value) || 10;
        betaPage = 1;
        load(true);
      });
      box.querySelector('[data-org]').addEventListener('change', function (e) {
        S.betaOrgCode = e.target.value;
        saveSettings();
        betaPage = 1;
        selected.clear();
        updateCount();
        load(false);
      });
      box.querySelector('[data-prev]').addEventListener('click', function () {
        if (betaPage > 1) { betaPage--; load(true); }
      });
      box.querySelector('[data-next]').addEventListener('click', function () {
        if (betaPage * betaPageSize < betaTotal) { betaPage++; load(true); }
      });
      box.querySelector('[data-all]').addEventListener('change', function (e) {
        const on = e.target.checked;
        betaLastList.forEach(function (r) { if (on) selected.set(r.id, r); else selected.delete(r.id); });
        box.querySelectorAll('tbody tr').forEach(function (tr) {
          const cb = tr.querySelector('input[type=checkbox]');
          if (cb) cb.checked = on;
        });
        updateCount();
      });
      box.querySelector('[data-ok]').addEventListener('click', function () {
        if (!selected.size) { showDialog({ message: '请先勾选要添加的明细行。', type: 'warn' }); return; }
        const picked = Array.from(selected.values());
        Promise.all(picked.map(function (rec) {
          return fetchMaterialName(rec.materialNo).then(function (name) {
            return mapStockRowToAddRow(rec, name);
          });
        })).then(function (rows) {
          close();
          resolve(rows);
        }).catch(function (err) {
          showDialog({ message: '准备明细行失败：' + (err && err.message ? err.message : String(err)), type: 'error' });
        });
      });

      updateCount();
      load(false);
    });
  }

  function setupAddRowBeta(win, doc) {
    if (!featureOn('create.addRowBeta')) {
      const old = doc.getElementById(ADD_ROW_BETA_BTN_ID);
      if (old) old.remove();
      return;
    }
    if (doc.getElementById(ADD_ROW_BETA_BTN_ID)) return;

    const addBtn = Array.from(doc.querySelectorAll('button')).find(function (b) {
      return (b.innerText || '').trim() === '添加行';
    });
    if (!addBtn || !addBtn.parentElement) return;

    const btn = doc.createElement('button');
    btn.id = ADD_ROW_BETA_BTN_ID;
    btn.type = 'button';
    btn.className = addBtn.className;
    btn.innerHTML = '<span>添加行Beta</span>';
    btn.style.marginLeft = '8px';
    btn.addEventListener('click', function () {
      if (!featureOn('create.addRowBeta')) return;
      openAddRowBetaDialog(win).then(function (rows) {
        if (!rows || !rows.length) return;
        const onSuccess = addRowSuccessFn();
        if (!onSuccess) { showDialog({ message: '未找到页面的加行回调，请刷新页面后重试。', type: 'error' }); return; }
        onSuccess(rows);
      }).catch(function (err) {
        showDialog({ message: '添加行Beta 出错：' + (err && err.message ? err.message : String(err)), type: 'error' });
      });
    });
    addBtn.parentElement.insertBefore(btn, addBtn.nextSibling);
  }

  function runOnce(win, doc) {
    const isHome = win.location.pathname === '/' || /^\/index(?:\/|\.html)?$/.test(win.location.pathname);
    const onCrm = /\/crm\//.test(win.location.href) || isHome;
    const hasStockIframe = [...doc.querySelectorAll('iframe')].some((f) => f.src && TARGET_RE.test(f.src));
    if (onCrm || hasStockIframe) {
      ensureGearButton(win, doc);
    }

    try { setupInvoiceQuery(win, doc); } catch (e) { /* 忽略 */ }
    if (RESERVATION_RE.test(win.location.href)) {
      try { applyOaOrderLink(win, doc); } catch (e) { /* 忽略 */ }
    }
    if (win === PAGE_WIN) {
      try { scheduleNavCustomize(win, doc); } catch (e) { /* 忽略 */ }
    }
    if (!S.enabled) return;

    if (TARGET_RE.test(win.location.href)) {
      const pageRoot = [...doc.querySelectorAll('.el-form-item')]
        .find((item) => item.textContent.includes('库存组织编码'));
      if (pageRoot) {
        const oldState = win.__gwFilterState;
        if (oldState && oldState.href === win.location.href && oldState.pageRoot === pageRoot) {
          if (!oldState.running && !oldState.done) runAutomation(win, doc, oldState); // 上次失败→重试
        } else {
          const state = { href: win.location.href, pageRoot, running: false, done: false };
          win.__gwFilterState = state;
          runAutomation(win, doc, state);
        }
      }
      if (featureOn('stock.sortOptimize') && win.__gwGlobalArrivalSort) {
        try { win.__gwGlobalArrivalSort.bind(); } catch (e) { /* 忽略 */ }
      }
      applyStockSummary(win, doc);
      applyWideWarehouseColumn(win, doc);
    } else {
      delete win.__gwFilterState;
      const summary = win.__gnxStockSummary;
      if (summary && (summary.data || doc.getElementById(SUMMARY_ID))) {
        invalidateSummary(win, doc);
      } else {
        removeSummaryBar(doc);
      }
      restoreWideWarehouseColumn(win);
    }

    if (RESERVATION_RE.test(win.location.href)) {
      setupWeekTooltips(win, doc);
      setupReservation(win, doc);
      setupMoveButton();
      applyMoveButtonPlacement();
      setupCopyUpgrade(win, doc);
      setupOaDownload(win, doc);
      try { applyOaOrderLink(win, doc); } catch (e) { /* 忽略 */ }
      if (featureOn('res.invoice')) setupInvoiceTab(win, doc);
      resyncReservation();
    }

    if (CREATE_RE.test(win.location.href)) {
      setupAddRowBeta(win, doc);
    }

    const iframe = [...doc.querySelectorAll('iframe')]
      .find((f) => f.src && TARGET_RE.test(f.src));
    if (iframe && iframe.contentWindow) {
      try { runOnce(iframe.contentWindow, iframe.contentDocument); }
      catch (e) { /* 跨域 iframe：内嵌脚本会自己跑 */ }
    }
  }

  function start(win, doc) {
    try { applyNavCustomize(win, doc); } catch (e) { /* 忽略 */ }
    runOnce(win, doc);
    new MutationObserver(() => runOnce(win, doc)).observe(doc.documentElement, {
      childList: true,
      subtree: true,
    });
    scheduleAutoUpdateCheck(win, doc);
  }

  start(PAGE_WIN, PAGE_WIN.document);
})();
