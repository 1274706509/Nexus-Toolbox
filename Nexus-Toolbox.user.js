// ==UserScript==
// @name         Nexus Toolbox(For EU)
// @name:zh-CN   Nexus Toolbox(For EU)
// @namespace    goodwe.nexus.toolbox
// @version      1.1.3
// @description  右下角 ⚙ 打开面板，每个功能都有独立开关，可即时开启/关闭（无需刷新）：库存可用量（自动选组织/自动筛可用量/排序优化/物料库存汇总：在库·在途·在制总可用量，可只统计GE仓库/仓库名称列加宽）、预留单（隐藏预留数量为0的行/悬停ISO周数/库存状态筛选/默认每页条数）、挪库存（挪用公共库存按钮，含创建→提交→跨库挪单→撤回→删除闭环）、跨库挪单（去除仓库必选限制）、新增预留单（「添加行Beta」：用库存可用量(page)接口跨仓库搜索并加明细行，库存组织可选；预留单/实单备货的「复制」升级为复制主表/复制全部）、OA下载（预留单详情「复制」旁新增「下载」：配置 OA 账号密码后按订单编号精确搜索，搜到才显示，可选 PI/BPO 的 PDF/DOC；优先复用浏览器中的 OA 会话，仅在会话过期时才自动登录刷新，密码可切换明文；账号密码本地保存，脚本更新不丢失）。设置存本地，并自动继承旧脚本原有设置；⚙ 面板内可「检查更新」，发现新版本一键拉起油猴安装页。
// @description:zh-CN 右下角 ⚙ 打开面板，每个功能都有独立开关，可即时开启/关闭（无需刷新）：库存可用量（自动选组织/自动筛可用量/排序优化/物料库存汇总：在库·在途·在制总可用量，可只统计GE仓库/仓库名称列加宽）、预留单（隐藏预留数量为0的行/悬停ISO周数/库存状态筛选/默认每页条数）、挪库存（挪用公共库存按钮，含创建→提交→跨库挪单→撤回→删除闭环）、跨库挪单（去除仓库必选限制）、新增预留单（「添加行Beta」：用库存可用量(page)接口跨仓库搜索并加明细行，库存组织可选；预留单/实单备货的「复制」升级为复制主表/复制全部）、OA下载（预留单详情「复制」旁新增「下载」：配置 OA 账号密码后按订单编号精确搜索，搜到才显示，可选 PI/BPO 的 PDF/DOC；优先复用浏览器中的 OA 会话，仅在会话过期时才自动登录刷新，密码可切换明文；账号密码本地保存，脚本更新不丢失）。设置存本地，并自动继承旧脚本原有设置；⚙ 面板内可「检查更新」，发现新版本一键拉起油猴安装页。
// @author       Ryan
// @icon         data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NCA2NCIgd2lkdGg9IjY0IiBoZWlnaHQ9IjY0Ij48cmVjdCB3aWR0aD0iNjQiIGhlaWdodD0iNjQiIHJ4PSIxNCIgZmlsbD0iIzQwOWVmZiIvPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDgsOCkgc2NhbGUoMikiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI2ZmZmZmZiIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxjaXJjbGUgY3g9IjEyIiBjeT0iMTIiIHI9IjMiLz48cGF0aCBkPSJNMTkuNCAxNWExLjY1IDEuNjUgMCAwIDAgLjMzIDEuODJsLjA2LjA2YTIgMiAwIDAgMSAwIDIuODMgMiAyIDAgMCAxLTIuODMgMGwtLjA2LS4wNmExLjY1IDEuNjUgMCAwIDAtMS44Mi0uMzMgMS42NSAxLjY1IDAgMCAwLTEgMS41MVYyMWEyIDIgMCAwIDEtMiAyIDIgMiAwIDAgMS0yLTJ2LS4wOUExLjY1IDEuNjUgMCAwIDAgOSAxOS40YTEuNjUgMS42NSAwIDAgMC0xLjgyLjMzbC0uMDYuMDZhMiAyIDAgMCAxLTIuODMgMCAyIDIgMCAwIDEgMC0yLjgzbC4wNi0uMDZhMS42NSAxLjY1IDAgMCAwIC4zMy0xLjgyIDEuNjUgMS42NSAwIDAgMC0xLjUxLTFIM2EyIDIgMCAwIDEtMi0yIDIgMiAwIDAgMSAyLTJoLjA5QTEuNjUgMS42NSAwIDAgMCA0LjYgOWExLjY1IDEuNjUgMCAwIDAtLjMzLTEuODJsLS4wNi0uMDZhMiAyIDAgMCAxIDAtMi44MyAyIDIgMCAwIDEgMi44MyAwbC4wNi4wNmExLjY1IDEuNjUgMCAwIDAgMS44Mi4zM0g5YTEuNjUgMS42NSAwIDAgMCAxLTEuNTFWM2EyIDIgMCAwIDEgMi0yIDIgMiAwIDAgMSAyIDJ2LjA5YTEuNjUgMS42NSAwIDAgMCAxIDEuNTEgMS42NSAxLjY1IDAgMCAwIDEuODItLjMzbC4wNi0uMDZhMiAyIDAgMCAxIDIuODMgMCAyIDIgMCAwIDEgMCAyLjgzbC0uMDYuMDZhMS42NSAxLjY1IDAgMCAwLS4zMyAxLjgyVjlhMS42NSAxLjY1IDAgMCAwIDEuNTEgMUgyMWEyIDIgMCAwIDEgMiAyIDIgMiAwIDAgMS0yIDJoLS4wOWExLjY1IDEuNjUgMCAwIDAtMS41MSAxeiIvPjwvZz48L3N2Zz4=
// @match        https://crm.goodwe.com:2001/*
// @run-at       document-idle
// @grant        GM_xmlhttpRequest
// @grant        unsafeWindow
// @connect      oa.goodwe.com
// @connect      its.goodwe.com
// @updateURL    https://cdn.jsdelivr.net/gh/1274706509/Nexus-Toolbox@main/Nexus-Toolbox.meta.js
// @downloadURL  https://cdn.jsdelivr.net/gh/1274706509/Nexus-Toolbox@main/Nexus-Toolbox.user.js
// ==/UserScript==

(function () {
  'use strict';

  // 新增 GM_xmlhttpRequest 权限后，油猴会把脚本放进沙箱运行。
  // 页面级的 DOM / 请求 / 存储都显式走真实 window，避免原有 XHR/fetch/sessionStorage 钩子失效。
  const PAGE_WIN = (() => {
    try { return (typeof unsafeWindow !== 'undefined' && unsafeWindow) ? unsafeWindow : window; }
    catch (e) { return window; }
  })();

  /* =========================================================================
   * 0. 常量与设置
   * =======================================================================*/

  const SETTINGS_KEY = 'goodwe_nexus_toolbox_settings';
  const LEGACY_KEY   = 'goodwe_gw_settings';   // 旧「Nexus tool」的设置键，用于一次性迁移

  // 每个功能一个开关：true=启用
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
    'oa.download': true,           // 预留单详情：OA 下载（PI/BPO），仅在 OA 搜索到该订单时显示
    'oa.username': '',             // OA 登录账号（与设置一起存本地，脚本更新后仍保留）
    'oa.password': '',             // OA 登录密码（与设置一起存本地，脚本更新后仍保留）
    'update.autoCheck': true,      // 启动时自动检查更新（每 24h 最多一次）
    // —— 参数项（非开关，不在面板里暴露） ——
    'update.lastCheckAt': 0,       // 上次检查更新时间戳
    'update.latestVersion': '',    // 上次查到的远端版本（用来点 ⚙ 红点 / 跨页面提示）
    orgName: 'GoodWe Europe GmbH',
    betaOrgCode: '',                // 添加行Beta 上次选的库存组织 code；空 = 未选择（不按名称/旧 code 猜默认）
    availMin: '1',
    availMax: '999999',
    defaultMaterial: 'NBG8000-07-00P',
    pageSize: '50',
  };

  function loadSettings() {
    const out = Object.assign({}, DEFAULTS);
    // 迁移旧设置（同名参数 + 旧开关名映射到新的模块化键名）
    try {
      const raw = PAGE_WIN.localStorage.getItem(LEGACY_KEY);
      if (raw) {
        const old = JSON.parse(raw) || {};
        if (old.autoFilter !== undefined) out['stock.autoFilter'] = !!old.autoFilter;
        if (old.globalSort !== undefined) out['stock.sortOptimize'] = !!old.globalSort;
        // 旧键 showZeroQty 语义相反：展示0行 == 不隐藏0行
        if (old.showZeroQty !== undefined) out['res.hideZeroQty'] = !old.showZeroQty;
        ['orgName', 'availMin', 'availMax', 'defaultMaterial', 'pageSize'].forEach((k) => {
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

  /* =========================================================================
   * 1. 通用工具
   * =======================================================================*/

  const API_BASE  = 'https://crm.goodwe.com:2001/admin-api';
  const TENANT_ID = '1';
  const MAX_OFFER = '9999999';    // 可用量筛选上界（与抓包一致）

  /* ---- 库存组织（orgCode → 名称）：运行时动态获取 ----
   * 「库存组织编码」下拉的选项来自系统字典 crm_sales_organization，组织会调整，
   * 因此不把 code/名称固化在脚本里。每次用到时直接请求当前字典；取不到就报错，
   * 不再回退旧缓存、旧 code 或全局默认组织。
   * 订单相关操作（挪用公共库存）默认使用订单自身的 salesOrganization，
   * 弹窗里允许手动切换其他组织。
   */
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

  // 给受控 input 赋值（绕过 Vue 的 value 拦截）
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

  // 库存行的 expectStockTime 可能是 epoch 毫秒数，转成 YYYY-MM-DD
  function fmtDate(v) {
    if (v == null || v === '') return null;
    if (typeof v === 'number') { const d = new Date(v); return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`; }
    return String(v);
  }
  // 仅当值为非空字符串时才返回，否则 null（避免把数量/数字误当单号）
  function strOrNull(v) { return (typeof v === 'string' && v.trim() !== '') ? v : null; }

  function decodeStored(key) {
    try {
      const value = JSON.parse(PAGE_WIN.localStorage.getItem(key));
      if (!value) return '';
      const raw = value.v;
      if (typeof raw !== 'string') return raw == null ? '' : String(raw);
      // 正常是 JSON 字符串（带引号）；页面刷新 token 的瞬间也可能直接存明文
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

  // 统一请求：走页面原生 fetch（同源，自动带 Cookie / Origin / Referer）
  // 页面会在后台刷新 token；刷新瞬间脚本可能拿到旧 token 而收到 401。
  // GET 请求遇到 401 时等 500ms 重新取一次 token 再试，避免汇总偶发不出来。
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

  /* =========================================================================
   * 2. 静默层：临时隐藏所有会弹出的浮层（自动化过程不可见）
   * =======================================================================*/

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

  // 放行窗口内不得把「跨库挪单」弹窗一起藏掉（否则自动化会把用户正在用的弹窗弄没）
  function setBypassActive(on) {
    PAGE_WIN.__gwBypassActive = !!on;
    const style = document.getElementById('gw-silent-style');
    if (style) style.textContent = silentCss(!on);
  }
  setBypassActive(false);

  /* =========================================================================
   * 3. 库存可用量：排序优化（按预计入库时间整体重排）
   * =======================================================================*/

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

    function formatValue(prop, row) {
      const value = row[prop];
      if (prop === 'expectStockTime' || prop === 'expectArrivalDate'
        || prop === 'deliveryDate' || prop === 'deliveryDateUpdate') {
        if (value == null || value === '') return '';
        const date = new Date(Number(value));
        return Number.isNaN(date.getTime()) ? String(value) : date.toISOString().slice(0, 10);
      }
      return value == null ? '' : String(value);
    }

    function getColumnProps(table) {
      return [...table.querySelectorAll('thead th')].map((th) => ({
        prop: th.querySelector('.column-filter-sort')?.getAttribute('prop') || '',
        cls: [...th.classList].find((name) => /^el-table_\d+_column_\d+$/.test(name)) || '',
      }));
    }

    function render() {
      // 只在库存可用量路由改写表格；进入其它页面（如预留单详情）后不得污染其数据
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
      const columns = getColumnProps(table);
      const bodyRows = [...table.querySelectorAll('table.el-table__body tbody tr')];
      pageRows.forEach((row, index) => {
        const tr = bodyRows[index]; if (!tr) return;
        columns.forEach((column, colIndex) => {
          if (!column.prop) return;
          // 类名优先定位（抗列拖拽/隐藏）；类名缺失才退回表头序号
          const cell = (column.cls && tr.querySelector('.' + column.cls)) || tr.children[colIndex];
          const content = cell?.querySelector('.cell');
          if (content) {
            const nextValue = formatValue(column.prop, row);
            // 只有内容确实变化时才写 DOM，避免 MutationObserver 自己触发无限重绘
            if (content.textContent !== nextValue) content.textContent = nextValue;
          }
        });
      });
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
    // 判断是否带筛选条件（而非页面默认的全量查询）。只有带筛选的查询才值得自动重排，
    // 否则页面首次/重开的默认查询会触发“全量拉取整个数据集”，导致极慢。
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
          // 重置排序状态，等待新的结果再重排
          state.active = false;
          state.rows = [];
          // 仅在「带筛选条件」的查询（用户/自动化搜索）时自动重新加载并排序；
          // 页面默认的无筛选查询不自动全量加载（交给自动化去设置筛选后触发），
          // 自动化运行期间也无需重复触发（自动化自身会 activate）。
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

  /* =========================================================================
   * 4. 库存可用量：自动选组织 / 自动筛可用量
   * =======================================================================*/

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
    setInputValue(win, minInput, S.availMin);
    setInputValue(win, maxInput, S.availMax);

    const popup = minInput.closest('.el-popper') || minInput.parentElement?.parentElement;
    const confirm = [...(popup || doc).querySelectorAll('button')]
      .find((button) => button.textContent.trim() === '确认' && visible(button));
    if (!confirm) throw new Error('找不到可用量筛选确认按钮');
    click(win, confirm);
  }

  // 在指定 window/document 内执行一次静默自动化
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

  /* =========================================================================
   * 4.5 库存可用量：物料库存汇总（在库 / 在制 / 在途）
   *
   * 需求：用户主动点击「搜索」后，在界面上汇总该物料在当前「库存组织编码」
   * 下的三个总可用量：在库、在途、在制。只保留三个数字，其余信息不展示。
   *
   * 实现要点：
   *   1) 数据源：/crm/stock-availability/page（type IN 在库/在途/在制），
   *      每页 200 条逐页拉全，不依赖当前表格的类型/可用量筛选与分页；
   *   2) 库存组织：跟随页面上「库存组织编码」的当前选择 —— 名称经
   *      crm_sales_organization 字典换成 code；页面自身搜索请求里的
   *      orgCode 作为兜底（字典名称重复时优先用页面实际请求的组织）；
   *   3) 口径：只统计 availability > 0 的行（与「自动筛选可用量」1~999999
   *      的可见口径一致，负可用量不计入）；
   *   4) 「只展示GE仓库库存」（默认开）：剔除仓库名称不含「GE」的仓库；
   *   5) 展示：搜索表单「导出」按钮右侧的一行「汇总 在库/在途/在制」，字号与页面一致。
   * =======================================================================*/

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

  // 读取页面上的「物料编码 / 库存组织编码」当前值（每轮重读，兼容 Vue 重渲染）
  function readStockForm(doc) {
    const input = [...doc.querySelectorAll('input')]
      .find((item) => item.placeholder === '请输入物料编码');
    const materialNo = input ? String(input.value || '').trim() : '';
    const formItem = [...doc.querySelectorAll('.el-form-item')]
      .find((item) => item.textContent.includes('库存组织编码'));
    const select = formItem ? formItem.querySelector('.el-select') : null;
    let orgName = '';
    if (select) {
      // 已选项：Element Plus 各版本可能放在 .el-select__placeholder（无 is-transparent）
      // 或其它 .el-select__selected-item 里；输入框壳/占位文案都排除掉。
      const texts = [...select.querySelectorAll('.el-select__selected-item')]
        .filter((item) => !item.classList.contains('is-transparent'))
        .map((item) => item.textContent.trim())
        .filter((text) => text && !/^请选择/.test(text));
      orgName = texts.length ? texts[texts.length - 1] : '';
    }
    return { input: input, materialNo: materialNo, orgName: orgName };
  }

  // 组织名称 → orgCode：字典精确匹配；名称重复 / 字典取不到时用页面请求兜底
  async function resolveSummaryOrg(state, orgName, materialNo) {
    if (!state.orgOptions) {
      try { state.orgOptions = await fetchOrgOptions(); } catch (e) { state.orgOptions = null; }
    }
    const options = state.orgOptions || [];
    // 兜底只认「同一个物料」的页面请求，避免物料换了还沿用上一次搜索的组织
    const last = state.lastReq && state.lastReq.materialNo === materialNo ? state.lastReq : null;
    if (!orgName) return last ? last.orgCode : '';
    const hits = options.filter((o) => o.name === orgName);
    if (hits.length === 1) return hits[0].code;
    if (hits.length > 1) {
      if (last && hits.some((o) => o.code === last.orgCode)) return last.orgCode;
      return hits[0].code;
    }
    // 字典里没有同名项：只有页面请求确实用的这个组织名称时才沿用它的 code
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

  // 拉全该物料在指定组织下的 在库/在途/在制 行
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

  // 一次遍历同时算出「仅GE仓库」和「全部仓库」两套汇总：
  // 用户切换「只展示GE仓库库存」时直接换显示，不再重新请求/计算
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

  // 汇总栏：放在搜索表单「导出」按钮右侧，与按钮同一行并垂直居中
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
    // 兜底：搜索表单结构变化时，仍放在明细表上方
    const table = findStockTable(doc);
    if (!table || !table.parentNode) return null;
    table.parentNode.insertBefore(bar, table);
    return bar;
  }

  function removeSummaryBar(doc) {
    const bar = doc.getElementById(SUMMARY_ID);
    if (bar) bar.remove();
  }

  // 只改三个数字；值相同时不写 DOM，避免 MutationObserver 自己触发重绘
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

  // 表单被用户改动 / 开始新一轮搜索：作废旧结果并收起汇总栏
  function invalidateSummary(win, doc) {
    const state = summaryState(win);
    state.seq++;
    state.data = null;
    removeSummaryBar(doc);
  }

  // 用户点「搜索」后执行一次：拉全数据，同时算好 GE / 全部两套汇总并缓存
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
      // 请求期间用户又改了表单：丢弃本次结果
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

  // 只认用户对原生「搜索」按钮的真实点击（isTrusted）：
  // 脚本自动填值、自动搜索、以及输入框实时输入都不会触发计算。
  function installSummaryTrigger(win, doc, state) {
    if (state.installed) return;
    state.installed = true;

    // 记录页面自身搜索请求里的 orgCode/materialNo，组织字典取不到时兜底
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
        // 等页面先处理完本次点击，再读表单里的最终值
        win.setTimeout(() => { runSummarySearch(win, doc).catch(() => {}); }, 0);
        return;
      }
      // 点汇总栏本身（看数字）不能把汇总弄没
      if (event.target && event.target.closest && event.target.closest('#' + SUMMARY_ID)) return;
      // 只认「重置」；导出等按钮不改变查询条件，不应收起汇总
      const btn = event.target && event.target.closest ? event.target.closest('button') : null;
      if (btn && (btn.innerText || '').trim() === '重置') invalidateSummary(win, doc);
    }, true);

    // 物料编码变化（含清除按钮）：立即收起旧结果
    doc.addEventListener('input', (event) => {
      const target = event.target;
      if (target && target.matches && target.matches('input[placeholder="请输入物料编码"]')) {
        invalidateSummary(win, doc);
      }
    }, true);

    // 库存组织变化：收起旧结果
    doc.addEventListener('change', (event) => {
      const target = event.target;
      const item = target && target.closest ? target.closest('.el-form-item') : null;
      if (item && (item.innerText || '').includes('库存组织编码')) invalidateSummary(win, doc);
    }, true);
  }

  // 对外入口：安装一次性的搜索触发器；已有结果且表单没变时只刷新显示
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

  /* =========================================================================
   * 4.6 库存可用量：放宽「仓库名称」列
   *   直接改 Element Plus Table 组件里的列宽并 doLayout()，让组件自己重算
   *   colgroup / 表格总宽 / 单元格宽度；DOM 上硬改会被下一次 layout 覆盖。
   * =======================================================================*/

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
    // 找不到时限流，避免每个 DOM mutation 都深遍历一次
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
    // 只处理「原始宽度」和「目标宽度」；用户手动拖到其它宽度时尊重用户
    if (width !== orig && width !== target) return;
    if (width === target && Number(col.realWidth) === target) return;
    col.width = target;
    relayoutStockTable(comp);
  }

  /* =========================================================================
   * 5. 预留单详情：预计入库时间悬停显示 ISO 周数
   * =======================================================================*/

  const WEEK_TEXT = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六'];

  // yyyy-MM-dd → ISO8601 周数信息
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

  // 只处理「预计入库时间」列：按表头文字定位列（每次重扫，兼容列拖拽/隐藏），为单元格写入悬停提示
  function applyWeekTooltip(win, doc) {
    if (!RESERVATION_RE.test(win.location.href)) return;

    if (!featureOn('res.weekTooltip')) {
      // 关闭时：只摘掉我们自己写上去的那部分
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

  // 为预留单详情建立一次性的扫表监听：初次 + DOM 变化（排序/筛选/分页/数据刷新）后防抖重扫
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

  /* =========================================================================
   * 6. 预留明细：库存状态客户端筛选 + 隐藏预留数量为0的行 + 默认每页条数
   * =======================================================================*/

  function findReservationTable(doc) {
    // 预留明细标签页的表：同时含「国际仓库」与「库存状态」
    return [...doc.querySelectorAll('.el-table')].find((t) => {
      const ths = [...t.querySelectorAll('thead th')].map((th) => th.textContent.trim());
      return ths.includes('国际仓库') && ths.includes('库存状态');
    });
  }

  // 列定位：表头文字 → { index, cls, hidden }。
  // ⚠ 列顺序与显隐由用户在页面上控制（Element Plus 支持拖拽表头、列设置），
  //    固定下标会串列：例如隐藏「批次号」后 cells[9] 变成「创建人」，把姓名当批次号提交。
  //    统一用「表头文字 → el-table_N_column_M 类名」定位，类名缺失时才退回表头序号。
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

  // 用列类名（el-table_N_column_M）定位单元格，避免列拖拽/隐藏导致串列
  function cellClass(table, text) {
    const col = columnMap(table).get(text);
    return col ? col.cls : '';
  }

  // 取某列的单元格：类名优先（抗拖拽/隐藏），退化到表头序号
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

  // 行长显隐：同时考虑「库存状态」筛选 与 「预留数量为0」隐藏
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

  // 关闭「库存状态筛选」时：移除注入的筛选入口，并把列名文本还原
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
      // 严格复刻原生筛选列：column-filter-sort + 标签 span，避免图标污染列名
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

  // 判断分页控件是否属于指定表格所在的标签页容器。
  // 关键：不能用「沿表格向上找第一个 el-pagination」——预留单详情的两张表在同一个
  // el-tabs__content 下（预留单明细在前、预留明细在后），向上冒泡时先撞到的是
  // 「预留单明细」分页；标签切换动画期间两张表同时可见，于是会把条数错设到预留单明细上。
  function belongsToTablePane(pag, table) {
    const pane = table.closest('.el-tab-pane');
    if (pane) return !!pane.contains(pag);
    // 非标签页结构：退回到「表格与分页同处一个只含单个分页的容器」
    let node = table.parentElement;
    for (let i = 0; i < 6 && node; i++) {
      const pags = [...node.querySelectorAll('.el-pagination')].filter((p) => !p.closest('.el-table'));
      if (pags.length === 1) return pags[0] === pag;
      node = node.parentElement;
    }
    return true;
  }

  // 找出属于指定表格所在标签页的分页控件（排除嵌套表格内部的分页）
  function pickPaginatorsIn(node, table) {
    const pane = table.closest('.el-tab-pane');
    return [...node.querySelectorAll('.el-pagination')]
      .filter((p) => !p.closest('.el-table'))
      .filter((p) => !pane || p.closest('.el-tab-pane') === pane);
  }

  // 找到与指定表格关联的分页控件。
  // ⚠ 不能用「向上冒泡、遇到第一个 el-pagination 就返回」：预留单详情的两张表同处一个
  // el-tabs__content（预留单明细在前、预留明细在后），冒泡到 el-tabs__content 时会先撞上
  // 「预留单明细」的分页；而标签切换动画期间两张表同时可见，于是条数会被错设到预留单明细上。
  // 正确做法：向上逐层找「恰好只有一个分页」的容器（= 该表格自己的分页区），
  // 只有分页已被拆到更外层时才退回更靠上的兄弟容器。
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

  // 无感设置默认每页条数：仅处理「预留明细」表格关联的分页，不影响页面上的其它分页（如预留单明细）。
  // 通过 hidePopups 隐藏所有浮层，因此打开下拉/点击选项的过程用户肉眼不可见。
  // 幂等策略：以「分页控件元素」为标识记一次（表格/分页被重建 = 换了新元素 = 重新设一次），
  // 所以每次打开或切回预留明细都能拿到 50 条/页，而用户在同一实例里的手动修改会被尊重。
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
            // 没找到目标选项（下拉已在别处打开/被静默层挡住）：撤掉本次标记，交给下一轮重试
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
    // 防抖：等 Vue 渲染稳定后再一次性刷新，避免与排序重渲染竞态
    let timer = null;
    const debouncedApply = () => {
      if (timer) win.clearTimeout(timer);
      timer = win.setTimeout(() => { timer = null; applyReservationFeatures(win, doc); }, 150);
    };
    win.__gwReservationDebounced = debouncedApply;
    debouncedApply(); // 首次也等稳定后再刷新
    new win.MutationObserver(debouncedApply).observe(doc.body, { childList: true, subtree: true });
  }

  // 「预留明细」标签页是否处于激活态（按钮只属于这个标签页）
  function isDetailTabActive() {
    const tab = Array.from(document.querySelectorAll('.el-tabs__item')).filter(function (t) {
      return (t.innerText || '').trim() === '预留明细';
    })[0];
    return !!tab && tab.className.toString().indexOf('is-active') >= 0;
  }

  // 「延期释放」按钮是否在 DOM 里（与「挪用公共库存」同一个容器）
  function hasDeferReleaseButton() {
    return Array.from(document.querySelectorAll('button')).some(function (b) {
      return (b.innerText || '').trim() === '延期释放';
    });
  }

  // 关闭某个预留明细功能后，立即把页面恢复成“没被改过”的样子
  function resyncReservation() {
    const doc = document;
    if (S.enabled && featureOn('res.statusFilter') && featureOn('res.weekTooltip')) return;
    if (!S.enabled || !featureOn('res.statusFilter')) cleanupStatusFilter(doc);
    if (!S.enabled || !featureOn('res.weekTooltip')) applyWeekTooltip(PAGE_WIN, doc);
    const table = findReservationTable(doc);
    if (table) applyRowVisibility(PAGE_WIN, table);
  }

  /* =========================================================================
   * 7. 「挪用公共库存」（原「Goodwe Nexus：挪库存」）
   * =======================================================================*/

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

  // ---------------- 预留类型（reservationType）前置校验 ----------------
  // 「挪用公共库存」只对「预留单」（reservationType === 1）成立；其它类型（工厂单/实单备货/
  // 退换货借机…）点了直接报错，不再走下去建单。来源与页面自身一致：
  // GET /admin-api/crm/order/get?id=<详情页 url 上的订单 id> → data.reservationType
  const RESERVATION_TYPE_OK = 1;     // 1=预留单（crm_reservation_type 字典）

  // ---------------- 源预留单 ----------------
  // 一次取全量订单数据：预留类型校验、销售组织（salesOrganization）都以这份数据为准。
  // 不再为了「类型」单独取一次、再在别处用默认组织去猜。
  async function getSrcOrder() {
    const srcId = getSrcOrderId();
    if (!srcId) throw new Error('无法从地址栏解析源订单 id');
    const order = (await api('GET', API_BASE + '/crm/order/get?id=' + encodeURIComponent(srcId))).data;
    if (!order) throw new Error('未获取到源预留单信息');
    return order;
  }

  // 把类型编号翻成中文（crm_reservation_type 字典，如 1=预留单、2=工厂单），拿不到就退回编号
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

  // 取产品信息（物料名称 productDesc、模型、质保）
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

  // ---------------- 定位“预留明细”表（带选择框的那张） ----------------
  // 判据：详情页里只有「预留明细」带「国际仓库」列（上面那张「预留单明细」没有），
  // 所以认这一个表头就够，不必再靠 cells[0..3] 的固定下标猜。
  // 兜底：万一「国际仓库」列被隐藏，退到「预留单明细号 + 预留数量」两列同时存在。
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

  // 勾选列：按 Element Plus 的 selection 列类名定位，列被挪走也不会读错
  function isRowChecked(tr) {
    const selectionTd = tr.querySelector('td.el-table-column--selection')
      || Array.from(tr.children).find((td) => td.querySelector('.el-checkbox, input[type=checkbox]'));
    if (!selectionTd) return false;
    const cb = selectionTd.querySelector('input[type=checkbox], .el-checkbox__input');
    if (!cb) return false;
    if (cb.type === 'checkbox') return cb.checked;
    return cb.className && cb.className.toString().indexOf('is-checked') >= 0;
  }

  /* =========================================================================
   * 6.5 自绘对话框（替代原生 alert）
   *   为什么不用原生 alert：
   *   1) 用户勾选「阻止此页面创建更多对话框」后，alert 会被静默吞掉——校验提示
   *      无声消失，而挪用库存是写操作（建单→提交→挪单→撤回→删除），不能没有反馈；
   *   2) 后台标签页/失焦状态下 alert 也会被浏览器抑制；
   *   3) 原生弹窗标题栏是 crm.goodwe.com 的域名，4 步操作要弹好几次，观感也差。
   *   ⚠ 语义必须保持「阻塞」：调用处一律 `await showDialog(...)`。
   *      以「挪库成功」为例，原代码靠 alert 阻塞来保证 refreshPageData() 一定在用户
   *      确认之后才执行；换成自动消失的 toast 会让表格在用户看清结果前就被重建。
   *   样式直接复用页面的 Element Plus 变量，尽量与原生弹窗一致。
   * =======================================================================*/

  const MODAL_ICONS = {
    info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
    success: '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/>',
    warn: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    error: '<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/>',
  };
  const MODAL_TITLES = { info: '提示', success: '成功', warn: '注意', error: '操作失败' };
  const MODAL_COLORS = { info: '#409eff', success: '#67c23a', warn: '#e6a23c', error: '#f56c6c' };

  // 对话框自己的样式：同时带上 !important，保证不被静默层（.el-select-dropdown /
  // .el-popper / .el-overlay）的 visibility:hidden 连坐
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

  // 自绘对话框（Promise 版）：resolve(true)=确认，resolve(false)=取消/点遮罩/关闭
  //   opts = { message, type: 'info'|'success'|'warn'|'error', title, confirmText, cancelText }
  //   只传 message 时等价于原来的 alert()：只有标题、正文和「确定」。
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

      // 遮罩点击 = 取消；有确认无取消时点遮罩等同关闭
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

      // 焦点留在宿主上，避免 Enter 被页面其它监听吃掉
      host.tabIndex = -1;
      try { host.focus({ preventScroll: true }); } catch (e) { /* 忽略 */ }
      doc.addEventListener('keydown', onKey, true);
    });
  }

  // 语法糖：等价于原来的 alert(message)，但非阻塞且可 await
  function showAlert(message, type, title) {
    return showDialog({ message: message, type: type, title: title });
  }

  // 读取某行：返回 { materialNo, reserveQty, model, warehouseName, batchNo }
  // ⚠ 一律按表头文字 → 列类名读取，不再用固定下标：列被隐藏/拖动后，
  //    cells[9] 这类取值会变成相邻列（例如把「创建人」当批次号写进建单 body）。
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
    };
  }

  // 从选中行读取“预留单明细号”列的值（用于 targetItemId）。找不到该列则直接报错，不继续。
  // 同样按表头文字 → 列类名定位，列被拖拽/隐藏时不会读到别的列。
  function getSelectedItemId(tr, table) {
    const t = table || tr.closest('.el-table') || tr.closest('table');
    if (!t || !columnMap(t).has('预留单明细号')) {
      throw new Error('未找到“预留单明细号”列（可能已被隐藏），请先显示该列后再操作。');
    }
    const v = cellText(t, tr, '预留单明细号');
    if (!v) throw new Error('“预留单明细号”列为空，无法取得明细行id。');
    return v;
  }

  // ---------------- 库存可用量弹窗 ----------------
  // orderOrgCode 由调用方传入当前订单的 salesOrganization，作为下拉框默认值；
  // 用户可以在弹窗内切换其他库存组织，查询与选中行都以当前下拉值为准。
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
              // ★ 输入框 = min(选中行可用量, 申请数量基准(预留数量))：可用量更大时回升，但不超预留数量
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

  // 取某订单下的明细行列表
  async function orderItems(orderId) {
    const j = await api('GET', API_BASE + '/crm/order/item/page?pageNo=1&pageSize=200&id=' + encodeURIComponent(orderId));
    return (j && j.data && (j.data.list || j.data.records)) || [];
  }

  // 第二步：跨库挪单（move-item-v2）。sourceItemId=新订单明细行B，targetItemId=选中行“预留单明细号”，moveQuantity=申请数量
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

  // 第三步：撤回临时订单（删除前置，否则删除会失败）
  async function doWithdrawTempOrder(orderId) {
    const w = await api('PUT', API_BASE + '/crm/order/withdraw?id=' + encodeURIComponent(orderId));
    return w.data;
  }

  // 第四步：删除临时订单（闭环）
  async function doDeleteTempOrder(orderId) {
    const d = await api('DELETE', API_BASE + '/crm/order/delete?id=' + encodeURIComponent(orderId));
    return d.data;
  }

  // ---------------- 核心：创建并提交 ----------------
  // 临时中转订单的 salesOrganization 必须取用户选中的库存行组织：
  // 该订单要落在库存所属组织下，才能使用这个组织的仓库/库存。
  // 默认未切换组织时，选中的就是订单同组织，因此与源订单一致。
  async function createAndSubmit(stock, row, product, applyQty, targetItemId, src) {
    if (!src) throw new Error('缺少源预留单信息，已停止建单');
    const salesOrganization = String(stock.orgCode == null ? '' : stock.orgCode).trim();
    if (!salesOrganization) throw new Error('选中库存行缺少库存组织，已停止建单');
    if (!product) throw new Error('缺少产品信息，已停止建单');

    // ★ 申请数量校验：默认用选中行预留数量；若（手动改后的）申请数量 > 可用量 或 > 预留数量 则提交失败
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
    // ★ 第二步：跨库挪单（创建+提交订单B 后自动执行）
    const move = await doCrossWarehouseMove(newId, targetItemId, applyQty);
    // ★ 第三步：撤回临时订单（删除前置）
    const wdr = await doWithdrawTempOrder(newId);
    // ★ 第四步：删除临时订单（创建→提交→挪单→撤回→删除 完成闭环）
    const del = await doDeleteTempOrder(newId);
    return { newId: newId, submit: sub.data, move: move, withdraw: wdr.data, delete: del.data };
  }

  // 让当前详情页重新取数并更新 DOM，且不刷新整个文档
  // 1) 首选：直接点应用自带的 TagsView「刷新当前标签页」按钮（svg[data-icon="ep:refresh-right"]）
  // 2) 备选：自己复刻 —— 先清 keep-alive 缓存，再走 /redirect/:path(.*) 重挂载组件
  // 3) 兜底：都拿不到时退回整页 location.reload()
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

  // 刷新后把标签页切回「预留明细」
  //   ⚠ 关键：必须先等组件重建完成，再去判断/点击。一上来就查 is-active 的话，
  //     那时 DOM 还是旧的、「预留明细」本来就处于激活态，会被误判成“已就位”直接返回，
  //     重建完成后就停在默认的「预留单明细」。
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
    // 拿旧组件的标签节点当锚点：它从文档里消失 == 组件已重建完成
    const oldTab = findDetailTab() || document.querySelector('.el-tabs__item');
    let waited = 0;
    (function waitRemount() {
      waited += 100;
      if (oldTab && oldTab.isConnected && waited < 3000) { setTimeout(waitRemount, 100); return; }
      ensureDetailTab(24);
    })();
  }

  // ---------------- 挪库存主流程 ----------------
  let _busy = false;
  async function moveStockMain() {
    if (!featureOn('move.crossMove')) { await showAlert('「挪用公共库存」功能已在 Nexus 工具箱中关闭。', 'warn'); return; }
    if (_busy) { await showAlert('正在处理中，请稍候…'); return; }
    _busy = true;
    try {
      // ★ 前置校验：只有「预留单」(reservationType === 1) 才允许挪用公共库存。
      //   必须在弹窗/建单之前拦住——否则会白填一遍库存再在提交/挪单环节炸掉，甚至留下脏数据。
      //   同时取当前订单的 salesOrganization，作为弹窗默认组织；建单的销售组织用用户选中的库存组织。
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
      const targetItemId = getSelectedItemId(checked[0], body.table);   // ★ 选中行的“预留单明细号”，找不到会抛错

      const product = await getProductInfo(row.materialNo);
      const stock = await openStockModal(row.materialNo, product.productName, row.reserveQty, src.salesOrganization);   // ★ 初始申请数量=该行预留数量；默认组织=当前订单 salesOrganization，可在弹窗切换
      if (!stock || stock.canceled) return;
      const res = await createAndSubmit(stock.rec, row, product, stock.qty, targetItemId, src);   // ★ qty 为输入框(自动/手动)最终值
      // ⚠ 必须 await：原来的 alert() 是阻塞的，靠它保证「用户确认后」才刷新表格。
      await showAlert('挪库成功', 'success');
      console.log('[Nexus 挪用公共库存] 完成', { row: row, stock: stock, result: res });
      // ★ 任务成功后，让详情页重新取数并更新 DOM（不刷新整个文档）
      if (refreshPageData()) restoreDetailTab();
    } catch (err) {
      const msg = err && err.message ? err.message : String(err);
      await showAlert('操作失败：' + msg, 'error');
      console.error('[Nexus 挪用公共库存] 出错', err);
    } finally {
      _busy = false;
    }
  }

  // ---------------- 注入控件（“挪用公共库存”按钮 + 申请数量输入框） ----------------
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
      btn.addEventListener('click', function () { moveStockMain(); });
      wrap.appendChild(btn);
    }
    return wrap;
  }

  // 「挪用公共库存」只在「预留明细」恰好选中 1 行时显示；0 行或多行都不显示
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
    // 按钮属于「预留明细」标签页：不在该标签页（或该容器还没渲染）时不要注入，
    // 免得「延期释放」不存在时把按钮塞到别处去。
    if (!hasDeferReleaseButton() || !isDetailTabActive()) {
      const stale = document.getElementById('gnx-controls');
      if (stale) stale.remove();
      return false;
    }
    // 仅在恰好选中 1 行时显示；未选 / 多选都隐藏
    if (countCheckedDetailRows() !== 1) {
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
    return true;
  }

  function setupMoveButton() {
    if (PAGE_WIN.__gnxMoveBtnReady) return;
    PAGE_WIN.__gnxMoveBtnReady = true;
    applyMoveButtonPlacement();
    // 持久监听：SPA 切换 / 详情页重绘导致控件被清掉时自动补回（不断开）
    new MutationObserver(function () { applyMoveButtonPlacement(); })
      .observe(document.body, { childList: true, subtree: true });
    // 勾选变化时立即刷新（Element Plus 勾选只改 class/checked，不一定触发 childList）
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
    // 兜底轮询：个别重绘不被 observer 捕获时，也能在 1s 内补回
    setInterval(applyMoveButtonPlacement, 1000);
  }

  /* =========================================================================
   * 8. 跨库挪单：未选仓库免校验 + 去掉必填红星
   * =======================================================================*/

  const DUMMY_ID   = '__GNX_ANY__';
  const DUMMY_NAME = '不限仓库';
  const SEARCH_API = '/admin-api/crm/order/item/page';        // 跨库挪单的目标行搜索
  const MOVE_API   = '/admin-api/crm/order/move-item-v2';     // 跨库挪单提交
  const FALLBACK_MS = 30000;                                   // 兜底复位

  let bypassActive = false;          // 是否处于“本次按钮点击触发的放行窗口”
  let bypassFallbackTimer = null;
  let cachedPage = null;

  // ---------- 定位页面组件实例（模板 ref 挂在它上面） ----------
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

  // ---------- 拿“仓库选择器”回调 onSuccess（父组件写 _ 的那段） ----------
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

  // ---------- 「跨库挪单」弹窗与目标仓库显示值 ----------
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

  // ---------- 复位：把目标仓库恢复置空 ----------
  function bypassReset() {
    bypassActive = false;
    setBypassActive(false);
    if (bypassFallbackTimer) { clearTimeout(bypassFallbackTimer); bypassFallbackTimer = null; }
    try { setWarehouse('', ''); } catch (e) { /* 忽略 */ }
  }
  function onRelevantDone() { if (bypassActive) bypassReset(); }

  // ---------- 请求层：仅在放行窗口内剔除 warehouseId ----------
  // 说明：包装器常驻安装、只判断行为开关，所以开关能随时开/关，不需要重新打补丁，
  //       也不会与「排序优化」对 XHR.open 的包装互相覆盖。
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

  // ---------- 捕获阶段监听「查询 / 确定」点击（唯一触发点） ----------
  document.addEventListener('click', function (e) {
    if (!featureOn('move.warehouseBypass')) return;
    const btn = e.target && e.target.closest && e.target.closest('button');
    if (!btn) return;
    const label = (btn.innerText || '').trim();
    if (label !== '查询' && label !== '确定') return;

    const dlg = findKuakDialog();
    if (!dlg || !dlg.contains(btn)) return;     // 只认「跨库挪单」弹窗里的这两个按钮

    // 情况1：用户已主动选择仓库 → 什么都不做
    if (warehouseDisplay()) return;

    // 情况2：未选仓库 → 临时写入占位仓库让校验通过（不阻止默认行为，应用逻辑继续跑）
    if (!setWarehouse(DUMMY_ID, DUMMY_NAME)) return;
    bypassActive = true;
    setBypassActive(true);   // 同时让静默层不再连「跨库挪单」弹窗一起隐藏
    if (bypassFallbackTimer) clearTimeout(bypassFallbackTimer);
    bypassFallbackTimer = setTimeout(bypassReset, FALLBACK_MS);
  }, true);

  // ---------- 去掉「目标仓库」的必填红星（现已非必填） ----------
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

  /* =========================================================================
   * 8.5 「复制」升级：复制主表 / 复制全部
   *   工厂单(reservationType=2)页面自带下拉；预留单(1)/实单备货(3)只有一个「复制」，
   *   它内部走的是「只带表头」的那条逻辑。这里补一个「复制全部」：
   *   - 复制主表：直接点原生按钮，完全走页面自己的逻辑（零风险）
   *   - 复制全部：先按 order/get 取明细行，临时拦截一次 sessionStorage.setItem，
   *     把 items 合并进页面即将写入的复制数据，再点原生按钮，页面照常跳转。
   *   之所以拦截而不是自己拼 payload：表头字段有 30+ 个，跟着页面自己的实现走不会漏。
   * =======================================================================*/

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

  // 订单明细行 → 创建页 form.items 的条目形状（与「添加行Beta」的 onSuccess 行结构一致）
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

  // 一次性拦截 sessionStorage.setItem：把 items 塞进页面即将写入的复制数据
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

  // 与工厂单按钮上的箭头完全一致（Element Plus ep:arrow-down）
  const COPY_ARROW_SVG = '<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" role="img" width="1em" height="1em"'
    + ' viewBox="0 0 1024 1024" data-icon="ep:arrow-down" class="iconify iconify--ep">'
    + '<path fill="currentColor" d="M831.872 340.864L512 652.672L192.128 340.864a30.59 30.59 0 0 0-42.752 0'
    + 'a29.12 29.12 0 0 0 0 41.6L489.664 714.24a32 32 0 0 0 44.672 0l340.288-331.712a29.12 29.12 0 0 0 0-41.728'
    + 'a30.59 30.59 0 0 0-42.752 0z"></path></svg>';

  let _copyBtn = null;      // 当前接管的原生「复制」按钮
  let _copyMenu = null;     // 复用 Element Plus 结构的菜单

  function findCopyButton(doc) {
    return [...doc.querySelectorAll('button')].find((b) => {
      if (b.getAttribute('aria-haspopup')) return false;          // 工厂单自带下拉，跳过
      if (b.closest('[data-gnx-copy-menu]')) return false;
      return (b.innerText || '').trim() === '复制';
    }) || null;
  }

  // 只补一个原生同款箭头，按钮本身的 DOM / 类名 / 宽度都不动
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

  // 原生按钮自己的 click 逻辑（绕过我们的捕获拦截）
  function nativeCopy(btn) {
    btn.dataset.gnxBypass = '1';
    try { btn.click(); } finally { delete btn.dataset.gnxBypass; }
  }

  async function copyAllWithItems(btn) {
    try {
      const detail = await loadOrderDetail();
      const type = Number(detail.reservationType) || 1;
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

  async function applyCopyUpgrade(win, doc) {
    if (!RESERVATION_RE.test(win.location.href)) return;

    if (!featureOn('copy.upgrade')) {
      teardownCopyUpgrade(doc);
      return;
    }

    const btn = findCopyButton(doc);
    if (!btn) return;
    if (_copyBtn === btn && btn.dataset.gnxCopyReady === '1') return;

    let detail;
    try { detail = await loadOrderDetail(); } catch (e) { return; }
    const type = Number(detail.reservationType) || 1;
    if (!COPY_DATA_KEY[type]) return;   // 只处理预留单(1)/实单备货(3)

    _copyBtn = btn;
    btn.dataset.gnxCopyReady = '1';
    decorateCopyButton(btn);
    installCopyCapture(win, doc);
  }

  function setupCopyUpgrade(win, doc) {
    if (win.__gnxCopyReady) return;
    if (!RESERVATION_RE.test(win.location.href)) return;
    win.__gnxCopyReady = true;
    let timer = null;
    const run = () => {
      if (timer) win.clearTimeout(timer);
      timer = win.setTimeout(() => { timer = null; applyCopyUpgrade(win, doc); }, 300);
    };
    run();
    new win.MutationObserver(run).observe(doc.body, { childList: true, subtree: true });
  }

  /* =========================================================================
   * 8.6 OA 下载：PI / BPO（跨系统联动）
   *
   * 流程：
   *   1) 预留单详情读取订单编号（reservationNo），例如 D186261215-2；
   *   2) 通过 GM_xmlhttpRequest 带着 OA 登录态，在 OA「查询流程」用
   *      requestname = 订单编号:<订单号>, 精确搜索；只有流程标题精确匹配该
   *      订单号时，才在 Nexus 页面「复制」旁显示「下载」；
   *      （不把 loadForm 放在显示按钮之前：该接口实测约 3s，会把按钮拖慢）
   *   3) 点击「下载」出现 PI/BPO 的 PDF/DOC 四个菜单项，走 OA 下载接口取文件。
   *   4) PI 所需的 chqy/fplx 在后台预取 loadForm，点击 PI 时如果尚未返回则等待；
   *      BPO 只依赖流程 id，不等待 loadForm。
   *
   * OA 登录：
   *   - 优先复用浏览器中已有的 OA 会话（cookie），不主动登录，避免每次启动都占时间；
   *   - 只有 OA 接口明确返回登录过期（errorCode=002 / 登录超时）时，才用账号密码重登一次并重试；
   *   - 登录失败弹窗；用户名/密码错误时提示去 ⚙ 设置界面更新；
   *   - 账号密码与其它设置一起存 localStorage，脚本更新不会清空。
   * =======================================================================*/

  const OA_BASE = 'https://oa.goodwe.com:8088';
  const OA_ITS_BASE = 'https://its.goodwe.com:9999';
  const OA_ITS_TOKEN = 'E891A1DD88F646AFA8889BB0A925BFBC';   // OA 下载页自身使用的固定 token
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

  // GM_xmlhttpRequest（需要 @grant；@grant none 时给了明确报错，避免静默失败）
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
    if (!oaHasCreds()) {
      var needCreds = new Error('未配置 OA 账号密码');
      needCreds.oaNeedCreds = true;
      throw needCreds;
    }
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

  // 返回 { requestId } 或 null；只查 OA 搜索结果，不等 loadForm（实测约 3s）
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
    // 有多个标题精确包含订单号的流程时，优先销售合同（下载按钮只挂在该表单上）
    var chosen = candidates.find(function (row) {
      return /销售合同/.test(String(row.workflowidspan || ''));
    }) || candidates[0];
    return { requestId: String(chosen.requestid) };
  }

  // chqy / fplx 只在下载 PI 时需要，点击下载时再取；拿到按钮后后台预取，不压住按钮显示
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

  function oaSpawnDownloadStep(win, doc, copyBtn) {
    var orderId = getSrcOrderId();
    if (!orderId) return;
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
    if (oaCheck.status === 'ready') {
      ensureOaDownloadButton(win, doc, copyBtn);
      return;
    }
    if (oaCheck.status !== 'idle') return;

    oaCheck.status = 'checking';
    var gen = oaCheck.generation;
    var inFlight = (async function () {
      try {
        var detail = await loadOrderDetail();
        if (gen !== oaCheck.generation) return;
        var orderNo = String((detail && detail.reservationNo) || '').trim();
        if (!orderNo) throw new Error('订单编号为空，无法搜索 OA');
        oaCheck.orderNo = orderNo;
        var found = await oaFindOrderInOa(orderNo);
        if (gen !== oaCheck.generation) return;
        if (!found) {
          oaCheck.status = 'notfound';
          oaCheck.at = Date.now();
          return;
        }
        oaCheck.status = 'ready';
        oaCheck.requestId = found.requestId;
        oaCheck.at = Date.now();
        // 后台预热 chqy/fplx，点击 PI 时直接复用；不阻塞按钮显示
        oaLoadFormInfo(found.requestId).catch(function () {});
      } catch (err) {
        if (gen !== oaCheck.generation) return;
        oaCheck.status = 'error';
        oaCheck.error = err;
        oaCheck.at = Date.now();
        console.warn('[Nexus OA 下载] 查询 OA 失败：', err && err.message ? err.message : err);
      }
    })();
    oaCheck.inFlight = inFlight;
    inFlight.then(function () {
      if (oaCheck.inFlight === inFlight) oaCheck.inFlight = null;
      if (gen === oaCheck.generation) {
        win.setTimeout(function () {
          applyOaDownload(win, doc).catch(function () {});
        }, 0);
      }
    }, function () {
      if (oaCheck.inFlight === inFlight) oaCheck.inFlight = null;
    });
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
      if (oaCheck.orderId || oaCheck.status !== 'idle') {
        oaCheck.generation++;
        oaCheck.orderId = '';
        oaCheck.orderNo = '';
        oaCheck.credsKey = '';
        oaCheck.status = 'idle';
        oaCheck.requestId = '';
        oaCheck.error = null;
        oaCheck.inFlight = null;
      }
      return;
    }
    var orderId = getSrcOrderId();
    if (!orderId) return;
    var copyBtn = findCopyButton(doc);
    // 先发起 OA 查询（不必等复制按钮出现），按钮何时能插由页面 DOM 决定
    oaSpawnDownloadStep(win, doc, copyBtn);
    if (!copyBtn) {
      oaRemoveDownloadButton(doc);
      return;
    }
  }

  function teardownOaDownload() {
    closeOaDownloadMenu();
    oaRemoveDownloadButton(PAGE_WIN.document);
    oaCheck.generation++;
    oaCheck.orderId = '';
    oaCheck.orderNo = '';
    oaCheck.credsKey = '';
    oaCheck.status = 'idle';
    oaCheck.requestId = '';
    oaCheck.error = null;
    oaCheck.inFlight = null;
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
    if (win.__gnxOaDownloadReady) return;
    win.__gnxOaDownloadReady = true;
    var timer = null;
    var run = function () {
      if (timer) return;                       // 节流而不是防抖：页面持续变化时不把插入无限往后推
      timer = win.setTimeout(function () {
        timer = null;
        applyOaDownload(win, doc).catch(function () {});
      }, 60);
    };
    applyOaDownload(win, doc).catch(function () {});
    new win.MutationObserver(run).observe(doc.body, { childList: true, subtree: true });
  }

  /* =========================================================================
   * 9. 设置面板（⚙）：每个功能一个开关，切换即生效
   * =======================================================================*/

  const PANEL_ID = 'gnx-toolbox-panel';
  const GEAR_ID  = 'gnx-toolbox-gear';

  function removeSettingsPanel() {
    const overlay = document.getElementById(PANEL_ID);
    if (overlay) overlay.remove();
    updateBoxRef = null;
  }

  // 开关切换后把改动立刻反映到页面上
  function applyEverything(win, doc) {
    if (!S.enabled) {
      // 总开关关闭：撤掉本脚本注入的一切（⚙ 保留，否则没法再打开）
      try {
        const w = document.getElementById('gnx-controls'); if (w) w.remove();
        const p = document.getElementById('gw-status-panel'); if (p) p.remove();
        cleanupStatusFilter(document);
        applyWeekTooltip(PAGE_WIN, document);
        restorePopups(document);
      } catch (e) { /* 忽略 */ }
      try { teardownCopyUpgrade(document); } catch (e) { /* 忽略 */ }
      try { teardownOaDownload(); } catch (e) { /* 忽略 */ }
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
    try { applyStockSummary(win, doc); } catch (e) { /* 忽略 */ }
    try { applyWideWarehouseColumn(win, doc); } catch (e) { /* 忽略 */ }
    ensureGearButton(win, doc);
  }

  function openSettingsPanel(win, doc) {
    removeSettingsPanel();
    refreshGearBadge(doc);   // 别的 frame / 上次会话查到的结果先点亮红点
    const overlay = doc.createElement('div');
    overlay.id = PANEL_ID;
    overlay.style.cssText = 'position:fixed;inset:0;z-index:999999;background:rgba(17,24,39,.5);display:flex;align-items:center;justify-content:center;font:14px/1.6 system-ui,-apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;color:#1f2937;';
    const panel = doc.createElement('div');
    panel.style.cssText = 'width:560px;max-width:94vw;max-height:90vh;overflow:auto;background:#fff;border-radius:14px;box-shadow:0 10px 60px rgba(0,0,0,.35);';

    const head = doc.createElement('div');
    head.style.cssText = 'display:flex;align-items:center;justify-content:space-between;padding:16px 20px;border-bottom:1px solid #e5e7eb;';
    const titleWrap = doc.createElement('div');
    const title = doc.createElement('div');
    title.textContent = 'Nexus工具箱(For EU)';
    title.style.cssText = 'font-weight:700;font-size:16px;color:#111827;';
    const subtitle = doc.createElement('div');
    subtitle.textContent = '所有功能仅对EU定制，其他区域未适配';
    subtitle.style.cssText = 'font-size:12px;color:#9ca3af;margin-top:2px;';
    titleWrap.appendChild(title); titleWrap.appendChild(subtitle);
    const close = doc.createElement('button');
    close.textContent = '×';
    close.style.cssText = 'border:none;background:none;font-size:22px;line-height:1;cursor:pointer;color:#6b7280;padding:0 4px;';
    close.onclick = () => removeSettingsPanel();
    head.appendChild(titleWrap); head.appendChild(close);
    panel.appendChild(head);

    const body = doc.createElement('div');
    body.style.cssText = 'padding:10px 20px 20px;';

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

    // 复选框行（用于「只展示GE仓库库存」这类默认勾选的选择框）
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

    // OA 账号 / 密码输入块；密码默认 password，可勾选「显示密码」切到明文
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
      hint.textContent = '账号密码保存在本机浏览器，脚本更新后仍会保留；优先复用浏览器中的 OA 会话，只有会话过期时才自动登录刷新。';
      hint.style.cssText = 'font-size:12px;color:#9ca3af;line-height:1.6;';
      wrap.appendChild(hint);
      return wrap;
    };

    const moduleHeader = (text, isFirst) => {
      const wrap = doc.createElement('div');
      wrap.style.cssText = 'margin:' + (isFirst ? '2px 0 8px' : '18px 0 8px') + ';';
      if (!isFirst) {
        const line = doc.createElement('div');
        line.style.cssText = 'height:1px;background:#e5e7eb;margin-bottom:10px;';
        wrap.appendChild(line);
      }
      const label = doc.createElement('div');
      label.textContent = text;
      label.style.cssText = 'font-size:13px;color:#1f2937;font-weight:700;letter-spacing:.4px;';
      wrap.appendChild(label);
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
      // 组织列表只来自当前字典；不保留字典里已不存在的旧名称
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

    const mkNum = (key, w) => {
      const i = doc.createElement('input');
      i.type = 'number'; i.value = S[key];
      i.style.cssText = 'width:' + w + ';padding:6px 8px;border:1px solid #d1d5db;border-radius:8px;font-size:14px;';
      i.addEventListener('change', () => { S[key] = String(i.value); saveSettings(); });
      return i;
    };

    // —— 总开关 ——
    const master = showToggle('启用 Nexus 工具箱', 'enabled', '关闭后所有功能立即停用（含下方全部开关）');
    master.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px;border:1px solid #dbeafe;background:#f8fbff;border-radius:10px;margin:6px 0 4px;';
    body.appendChild(master);

    // —— 库存可用量 ——
    body.appendChild(moduleHeader('库存可用量', false));
    body.appendChild(showToggle('自动选择库存组织', 'stock.autoOrg', '进页面后自动把「库存组织编码」切到下面选定的组织'));
    body.appendChild(makeOrgRow());

    const autoRow = doc.createElement('div');
    autoRow.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:10px;padding:11px 0;border-bottom:1px solid #f3f4f6;';
    const autoLeft = doc.createElement('div');
    autoLeft.style.cssText = 'display:flex;align-items:center;gap:10px;';
    const autoLabel = doc.createElement('span');
    autoLabel.textContent = '自动筛选可用量';
    autoLabel.style.cssText = 'color:#374151;';
    autoLeft.appendChild(autoLabel); autoLeft.appendChild(makeSwitch('stock.autoFilter'));
    const range = doc.createElement('div');
    range.style.cssText = 'display:flex;align-items:center;gap:6px;';
    range.appendChild(mkNum('availMin', '70px'));
    const dash = doc.createElement('span'); dash.textContent = '—'; dash.style.cssText = 'color:#9ca3af;';
    range.appendChild(dash);
    range.appendChild(mkNum('availMax', '90px'));
    autoRow.appendChild(autoLeft); autoRow.appendChild(range);
    body.appendChild(autoRow);

    body.appendChild(showToggle('排序优化', 'stock.sortOptimize', '按预计入库时间对全部数据整体排序（点该列表头可切换升降序）'));
    body.appendChild(showToggle('物料库存汇总', 'stock.summary', '点「搜索」后在「导出」按钮旁汇总该物料在库/在途/在制的总可用量'));
    body.appendChild(showCheckbox('只展示GE仓库库存', 'stock.geOnly', '汇总时剔除仓库名称不含「GE」的仓库；取消勾选则统计全部仓库'));
    body.appendChild(showToggle('放宽仓库名称列', 'stock.wideWarehouse', '把「仓库名称」列默认加宽到 280px（表格可横向滚动）'));

    // —— 预留单 ——
    body.appendChild(moduleHeader('预留单', false));
    body.appendChild(showToggle('隐藏预留数量为0的行', 'res.hideZeroQty', '预留数量为 0 的明细行不展示'));
    body.appendChild(showToggle('预计入库时间悬停显示 ISO 周数', 'res.weekTooltip', '悬停「预计入库时间」单元格显示「xxxx年第N周 星期X」'));
    body.appendChild(showToggle('库存状态客户端筛选', 'res.statusFilter', '在「库存状态」列表头加筛选图标，可勾选显示哪些状态'));
    body.appendChild(showToggle('复制按钮升级', 'copy.upgrade', '预留单/实单备货的「复制」增加「复制全部」（明细行一并带出）'));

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
      // 允许切换后重新应用一次（旧实现用 Set 去重，一次页面只设一次）
      PAGE_WIN.__gwPageSizeDone = new Set();
      try { if (typeof PAGE_WIN.__gwReservationApply === 'function') PAGE_WIN.__gwReservationApply(); } catch (e) { /* 忽略 */ }
    });
    sizeRow.appendChild(sizeLabel); sizeRow.appendChild(sizeSel);
    body.appendChild(sizeRow);

    // —— OA 下载 ——
    body.appendChild(moduleHeader('OA 下载', false));
    body.appendChild(showToggle('PI / BPO 下载', 'oa.download', '预留单详情在「复制」旁显示「下载」；只有 OA 搜索到该订单时才出现'));
    body.appendChild(makeOaCredRow());

    // —— 挪库存 / 跨库挪单 ——
    body.appendChild(moduleHeader('挪库存 · 跨库挪单', false));
    body.appendChild(showToggle('挪用公共库存', 'move.crossMove', '预留明细页新增按钮'));
    body.appendChild(showToggle('跨库挪单·未选仓库免校验', 'move.warehouseBypass', '去除跨库挪单功能的仓库必选限制'));

    // —— 新增预留单 · 明细行 ——
    body.appendChild(moduleHeader('新增预留单 · 明细行', false));
    body.appendChild(showToggle('添加行Beta', 'create.addRowBeta', '在「添加行」旁新增按钮：去除新增行仓库限制'));

    // —— 更新（检查更新 / 一键拉起安装页） ——
    body.appendChild(moduleHeader('更新', false));
    body.appendChild(showToggle('启动时自动检查更新', 'update.autoCheck', '每 24 小时最多一次；发现新版本时 ⚙ 上显示红点'));
    const updateBox = doc.createElement('div');
    updateBox.id = 'gnx-update-box';
    body.appendChild(updateBox);
    updateBoxRef = { box: updateBox, win: win, doc: doc };
    renderUpdateBox(updateBox, win, doc);

    const foot = doc.createElement('div');
    foot.style.cssText = 'display:flex;justify-content:space-between;align-items:center;padding:16px 0 0;';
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
    body.appendChild(foot);

    panel.appendChild(body);
    overlay.appendChild(panel);
    overlay.addEventListener('click', (e) => { if (e.target === overlay) removeSettingsPanel(); });
    (doc.body || doc.documentElement).appendChild(overlay);
  }

  function ensureGearButton(win, doc) {
    // ⚠ 即使总开关关闭也保留齿轮，否则用户没法再打开面板把它开回来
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

  // 面板可能开在 iframe 里：把改动广播出去，外层 / 内嵌页各自重新同步一次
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

  /* =========================================================================
   * 9.5 主动检查更新 + 一键更新（⚙ 面板里的「检查更新」）
   *
   * 为什么脚本要自己查：Tampermonkey 自带的更新是「后台按周期轮询
   * @updateURL 里的 @version」，周期默认 24h 且带随机延迟；脚本既触发不了它，
   * 也不知道它什么时候跑，想看「现在有没有新版」只能去油猴面板点。
   *
   * 能做到什么：
   *   1) 检测：自己 fetch 远端 .user.js，解析头部 @version，与 GM_info 里的
   *      已安装版本比对（@grant none 下没有 GM_* 函数，但 GM_info 仍然可用）；
   *   2) 提示：⚙ 上红点 + 右下角小提示 + 面板版本行；启动时最多每 24h 自动查一次；
   *   3) 安装：油猴**没有**「静默安装/写入脚本」的 API（安全设计，否则任意网页都能
   *      改脚本）。但脚本可以替用户打开 .user.js 地址 —— 油猴会直接拉起安装页，
   *      用户点「安装 / 更新」即可，装完刷新本页生效。
   *   结论：「检测 + 提醒 + 一键拉起安装页」是可做的闭环，「后台静默自动装」不行。
   *
   * 缓存：jsDelivr 对分支（@main）缓存 12h，手动检查前先调 purge 清一次缓存
   * （被墙 / CORS 失败都忽略），清不掉就退 GitHub raw，避免「刚推的新版查不到」。
   * =======================================================================*/

  const UPDATE_REPO = '1274706509/Nexus-Toolbox';
  const UPDATE_BRANCH = 'main';
  const UPDATE_CDN = 'https://cdn.jsdelivr.net/gh/' + UPDATE_REPO + '@' + UPDATE_BRANCH + '/';
  const UPDATE_SCRIPT_URL = UPDATE_CDN + 'Nexus-Toolbox.user.js';
  const UPDATE_RAW_URL = 'https://raw.githubusercontent.com/' + UPDATE_REPO + '/' + UPDATE_BRANCH + '/Nexus-Toolbox.user.js';
  const UPDATE_PURGE_URL = 'https://purge.jsdelivr.net/gh/' + UPDATE_REPO + '@' + UPDATE_BRANCH + '/Nexus-Toolbox.user.js';
  const UPDATE_CHECK_INTERVAL = 24 * 60 * 60 * 1000;   // 自动检查最小间隔
  const UPDATE_TOAST_KEY = 'gnx_update_toast_version';  // 同一版本每次会话只提示一次

  // GM_info 由油猴注入（官方文档明确）
  const GM_INFO = (() => {
    try { return (typeof GM_info !== 'undefined') ? GM_info : null; } catch (e) { return null; }
  })();
  // ⚠ 兜底值：拿不到 GM_info（例如手动注入调试）时用，改版本号时与头部 @version 一起改
  const LOCAL_VERSION = (GM_INFO && GM_INFO.script && GM_INFO.script.version) || '1.1.3';

  let updateRun = null;       // 进行中的检查（Promise），防重复点击
  let updateResult = null;    // 本 frame 最近一次检查结果
  let updateBoxRef = null;    // 当前打开面板里的更新区域 { box, win, doc }

  const storedLatestVersion = () => String(S['update.latestVersion'] || '').trim();

  // 版本比较：按数字段比大小（1.0.10 > 1.0.9）；预发布后缀忽略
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

  // 解析油猴脚本头部（meta.js 与 user.js 通用）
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

  // 源顺序：@downloadURL（一般是 jsDelivr）→ GitHub raw；去重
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

    // 手动检查：先清 jsDelivr 的分支缓存，保证「刚推上去的版本」能立刻看到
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

  // 检查结果广播给其它 frame（例如面板开在内嵌页、⚙ 在顶层壳）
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
    // 只认同源 frame 的消息（file:// / 沙箱页 origin 为 null，跳过校验）
    const origin = String(event.origin || '');
    if (origin && origin !== 'null' && PAGE_WIN.location.origin && origin !== PAGE_WIN.location.origin) return;
    S['update.latestVersion'] = String(d.version);
    if (d.at) S['update.lastCheckAt'] = Number(d.at);
    saveSettings();
    refreshUpdateUi();
  });

  /* ---------- 更新：⚙ 红点 / 小提示 ---------- */

  function applyGearBadge(btn, doc) {
    if (!btn) return;
    const d = doc || document;
    const latest = storedLatestVersion();
    const has = !!latest && cmpVersion(latest, LOCAL_VERSION) > 0;
    let dot = btn.querySelector('.gnx-gear-dot');
    if (has && !dot) {
      dot = d.createElement('span');
      dot.className = 'gnx-gear-dot';
      // ⚙ 本身是 position:fixed，子元素用绝对定位贴右上角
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

  /* ---------- 更新：面板里的展示 ---------- */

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

  // 打开 .user.js：油猴会拦截并直接拉起「安装 / 更新」页
  function openInstaller(win, doc, res) {
    const url = installUrlOf(res);
    let opened = null;
    try { opened = win.open(url, '_blank'); } catch (e) { opened = null; }
    if (opened) { try { opened.opener = null; } catch (e) { /* 跨域忽略 */ } }
    if (res) res.installOpenedAt = Date.now();
    refreshUpdateUi();
    if (!opened) {
      // 弹窗被拦：把地址摆出来，用户可复制到地址栏打开（同样会拉起安装页）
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

  // 启动时自动查一次（每 24h 最多一次，只在顶层页面跑，避免每个 iframe 各查一遍）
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

  /* =========================================================================
   * 11. 新增预留单：「添加行Beta」——用 /stock-availability/page 跨仓库加明细行
   *   为什么另开按钮：原生「添加行」走 /stock-availability/query，该接口**强制
   *   要求 warehouseCode**（缺则 400「仓库编码不能为空」），只能查当前订单仓库；
   *   而 /stock-availability/page 不要求仓库，天然支持跨仓库。原生弹窗完全不动。
   *   加行落点：复用页面 ref（stockAvailabilityAddDialogRef）上的 onSuccess(rows[])
   *   —— 它会补 preOrderNo/customerNo/customerName、调 product-v2 富化
   *   （productName / warranty / standardWarranty / spareWarranty）并追加到 form.items。
   * =======================================================================*/

  const ADD_ROW_BETA_BTN_ID = 'gnx-add-row-beta-btn';
  const ADD_ROW_BETA_DLG_ID = 'gnx-add-row-beta-dialog';

  // 创建/编辑预留单页的组件实例（模板 ref 挂在它上面）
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

  // page 行 → 「添加行」交给 onSuccess 的行形状（productName/质保由页面 product-v2 富化）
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

  // 按需求拼 /stock-availability/page 的查询 URL
  //   组织：由弹窗按当前字典选项传入，不再固定 orgCode
  //   可用量：availability(1~999999,BETWEEN)
  //   类型：未选 → columnFilters[1]=type IN (在库,在途,在制)；已选 → type=<值>
  //   仓库：warehouseName=<输入值>（不限仓库时不带）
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

  // 补「物料名称」（page 接口不返回，用 product-v2 取，带缓存 + 去重并发）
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
    // 每次打开弹窗都重新取库存组织字典（组织会调整，不能沿用写死的 code/名称）
    const orgOptions = await fetchOrgOptions();
    // 只沿用上次明确选过的 code；失效就要求重新选，不按名称/旧 code 猜默认组织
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
      // 行悬停淡高亮（与「挪用公共库存」一致的观感）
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

      // 库存组织：只认上次明确选过的 code；没有就不选，等用户自己选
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
      // 切换库存组织：记住选择并重新查询（换组织后原来勾选的行不再适用，清空）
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
        // 确保每行的「物料名称」已取到（page 接口不返回，用 product-v2 补），再交给页面 onSuccess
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

  // 「添加行Beta」按钮：插在原生「添加行」后面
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

  /* =========================================================================
   * 10. 启动：按需激活
   * =======================================================================*/

  function runOnce(win, doc) {
    // ⚙ 设置入口：会用到本脚本的页面上常驻
    // ⚙ 设置入口：CRM 内**所有**页面常驻（含订单列表 /crm/order 等），
    //    否则切到那些页面就没法再打开面板开关功能
    const onCrm = /\/crm\//.test(win.location.href);
    const hasStockIframe = [...doc.querySelectorAll('iframe')].some((f) => f.src && TARGET_RE.test(f.src));
    if (onCrm || hasStockIframe) {
      ensureGearButton(win, doc);
    }

    if (!S.enabled) return;

    // 模式一：当前 frame 本身就是库存可用量页（顶层直开 / SPA 路由 / 内嵌 iframe）
    if (TARGET_RE.test(win.location.href)) {
      // 只有目标表单已经挂载，才建立本次页面实例的状态；否则等待 DOM 监听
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
      // 排序优化控件绑定（开关关闭时不绑定、也不改写表格）
      if (featureOn('stock.sortOptimize') && win.__gwGlobalArrivalSort) {
        try { win.__gwGlobalArrivalSort.bind(); } catch (e) { /* 忽略 */ }
      }
      // 物料库存汇总（在库/在途/在制）：物料编码有值时显示
      applyStockSummary(win, doc);
      // 放宽「仓库名称」列
      applyWideWarehouseColumn(win, doc);
    } else {
      // 离开目标路由时清除旧状态，确保复用同一个内嵌 window 再次进入时会重跑
      delete win.__gwFilterState;
      // 同时作废汇总缓存：下次进页面必须重新点「搜索」才会再展示
      const summary = win.__gnxStockSummary;
      if (summary && (summary.data || doc.getElementById(SUMMARY_ID))) {
        invalidateSummary(win, doc);
      } else {
        removeSummaryBar(doc);
      }
      restoreWideWarehouseColumn(win);
    }

    if (RESERVATION_RE.test(win.location.href)) {
      // 预留单详情·预计入库时间：悬停显示 ISO 周数（独立于预留明细表格）
      setupWeekTooltips(win, doc);
      // 预留单详情·预留明细：库存状态筛选 / 预留数量为0的显隐 / 默认每页条数
      setupReservation(win, doc);
      // 预留单详情·「挪用公共库存」按钮
      setupMoveButton();
      applyMoveButtonPlacement();
      // 预留单详情·「复制」升级为 复制主表/复制全部（预留单、实单备货）
      setupCopyUpgrade(win, doc);
      // 预留单详情·OA 下载（PI/BPO）：仅在 OA 搜到该订单时显示「下载」
      setupOaDownload(win, doc);
      // 关掉的功能立刻恢复原样
      resyncReservation();
    }

    // 新增/编辑预留单：「添加行Beta」按钮（跨仓库加明细行）
    if (CREATE_RE.test(win.location.href)) {
      setupAddRowBeta(win, doc);
    }

    // 模式二：当前页面是外层壳，页面里有指向库存页的内嵌 iframe
    const iframe = [...doc.querySelectorAll('iframe')]
      .find((f) => f.src && TARGET_RE.test(f.src));
    if (iframe && iframe.contentWindow) {
      try { runOnce(iframe.contentWindow, iframe.contentDocument); }
      catch (e) { /* 跨域 iframe：内嵌脚本会自己跑 */ }
    }
  }

  function start(win, doc) {
    runOnce(win, doc);
    new MutationObserver(() => runOnce(win, doc)).observe(doc.documentElement, {
      childList: true,
      subtree: true,
    });
    scheduleAutoUpdateCheck(win, doc);
  }

  start(PAGE_WIN, PAGE_WIN.document);
})();
