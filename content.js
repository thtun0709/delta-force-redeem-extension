(() => {
  if (window.__DF_REDEEM_STATION_INIT__) return;
  window.__DF_REDEEM_STATION_INIT__ = true;

  const VERSION = '1.1.0';
  const STORAGE_KEYS = {
    SETTINGS: 'df_redeem_settings',
    VAULT: 'df_redeem_vault',
    HISTORY: 'df_redeem_history',
    UI_STATE: 'df_redeem_ui_state'
  };

  const DEFAULT_SETTINGS = {
    lang: 'vi',
    delayMs: 1500,
    autoClosePopup: true,
    dedupeCodes: true,
    skipSucceededHistory: false
  };

  const I18N = {
    vi: {
      launcherText: 'DELTA FORCE / MỞ TRẠM REDEEM',
      topTitle: 'TRẠM ĐỔI MÃ',
      subtitle: 'AUTO REDEEM',
      tabRedeem: 'Đổi mã',
      tabVault: 'Kho code',
      tabHistory: 'Lịch sử',
      connected: 'Garena đã kết nối',
      disconnected: 'Chưa đăng nhập Garena',
      statusReady: 'SẴN SÀNG',
      statusRunning: 'ĐANG CHẠY',
      statusDone: 'HOÀN TẤT',
      statusStopped: 'ĐÃ DỪNG',
      opTag: '01 / SUPPLY OPERATION',
      heroReadyBadge: 'SẴN SÀNG',
      heroRunningBadge: 'ĐANG XỬ LÝ',
      heroDoneBadge: 'ĐÃ XỬ LÝ',
      heroReadyTitle: 'Sẵn sàng tiếp nhận giftcode.',
      heroReadySub: 'Dán danh sách mã (xuống dòng, cách nhau bằng dấu phẩy hoặc khoảng trắng) rồi bấm bắt đầu.',
      heroRunningTitle: 'Đang thực hiện đổi mã...',
      heroRunningSub: 'Hệ thống đang tự động điền và gửi từng mã qua trang Garena.',
      heroDoneTitle: 'Lượt đổi đã hoàn tất.',
      heroDoneSub: 'Xem lại kết quả, sao chép mã thành công hoặc xuất báo cáo.',
      heroStoppedTitle: 'Nhiệm vụ đã tạm dừng.',
      heroStoppedSub: 'Bạn có thể xem kết quả đã xử lý hoặc bắt đầu lượt mới.',
      inputLabel: 'Danh sách Giftcode (dấu phẩy, khoảng trắng hoặc xuống dòng)',
      inputPlaceholder: 'Dán các mã giftcode vào đây...\nHỗ trợ:\n• code1, code2, code3\n• code1 code2 code3\n• Mỗi dòng 1 mã',
      btnPaste: 'Dán clipboard',
      btnFromVault: 'Lấy từ kho',
      btnClear: 'Xóa',
      btnStart: 'Bắt đầu đổi mã',
      btnStop: 'Dừng nhiệm vụ',
      btnNewRun: 'Đổi lượt mới',
      monitorTitle: 'Theo dõi nhiệm vụ',
      liveOp: 'LIVE OPERATION',
      statSuccess: 'Thành công',
      statFail: 'Thất bại',
      statPending: 'Còn lại',
      logTitle: 'Nhật ký xử lý',
      events: 'sự kiện',
      copySuccess: 'Sao chép mã thành công',
      exportCsv: 'Xuất CSV',
      copiedToast: 'Đã sao chép vào clipboard!',
      hintReady: 'Hỗ trợ dán nhiều mã cùng lúc, tự động lọc trùng.',
      hintRunning: 'Đang chạy tự động... không nên đóng tab trong lúc xử lý.',
      hintDone: 'Kết quả đã xử lý bên trên. Bạn có thể xuất CSV.',
      hintNotLogged: 'Hãy đăng nhập tài khoản Garena trên trang để bắt đầu đổi mã.',
      settingsTitle: 'Cài đặt vận hành',
      delayLabel: 'Khoảng chờ giữa mỗi mã (giây)',
      autoCloseLabel: 'Tự động đóng popup kết quả trên trang',
      dedupeLabel: 'Tự động lọc mã trùng lặp',
      skipHistoryLabel: 'Bỏ qua mã đã đổi thành công trong lịch sử',
      vaultAddPlaceholder: 'Nhập mã để lưu vào kho (dấu phẩy, khoảng trắng hoặc xuống dòng)...',
      vaultAddBtn: 'Thêm vào kho',
      vaultPushBtn: 'Đưa mã chưa dùng sang Đổi mã',
      vaultClearBtn: 'Xóa tất cả',
      vaultEmpty: 'Kho code đang trống. Hãy thêm mã để lưu dùng dần.',
      vaultUnused: 'Chưa dùng',
      vaultUsed: 'Đã đổi',
      historyEmpty: 'Chưa có lịch sử lượt đổi nào.',
      historyClearBtn: 'Xóa lịch sử',
      footerLeft: 'COMMUNITY UTILITY • KHÔNG LIÊN KẾT GARENA',
      noCodesAlert: 'Vui lòng nhập ít nhất 1 mã giftcode hợp lệ.',
      notConnectedAlert: 'Không tìm thấy ô nhập code (chưa đăng nhập Garena). Hãy đăng nhập trước rồi bấm làm mới.',
      resSuccess: 'Thành công',
      resFail: 'Thất bại',
      resUnknown: 'Đã gửi',
      donateBtn: 'Ủng hộ',
      donateTitle: 'Ủng hộ tác giả',
      donateSub: 'Cảm ơn bạn đã sử dụng Trạm Đổi Mã Delta Force! Quét mã QR bên dưới nếu bạn muốn mời mình một ly cà phê nhé.'
    },
    en: {
      launcherText: 'DELTA FORCE / OPEN REDEEM STATION',
      topTitle: 'REDEEM STATION',
      subtitle: 'AUTO REDEEM',
      tabRedeem: 'Redeem',
      tabVault: 'Code Vault',
      tabHistory: 'History',
      connected: 'Garena Connected',
      disconnected: 'Not Signed In',
      statusReady: 'READY',
      statusRunning: 'RUNNING',
      statusDone: 'COMPLETED',
      statusStopped: 'STOPPED',
      opTag: '01 / SUPPLY OPERATION',
      heroReadyBadge: 'STANDBY',
      heroRunningBadge: 'ACTIVE',
      heroDoneBadge: 'PROCESSED',
      heroReadyTitle: 'Ready to process giftcodes.',
      heroReadySub: 'Paste your codes (separated by commas, spaces, or new lines) and launch.',
      heroRunningTitle: 'Processing redeem queue...',
      heroRunningSub: 'Automatically submitting each code through the Garena page.',
      heroDoneTitle: 'Redeem batch completed.',
      heroDoneSub: 'Review results, copy successful codes, or export a CSV report.',
      heroStoppedTitle: 'Operation stopped.',
      heroStoppedSub: 'Review processed codes below or start a new batch.',
      inputLabel: 'Giftcode Queue (comma, space, or newline separated)',
      inputPlaceholder: 'Paste giftcodes here...\nSupports:\n• code1, code2, code3\n• code1 code2 code3\n• One code per line',
      btnPaste: 'Paste',
      btnFromVault: 'Load Vault',
      btnClear: 'Clear',
      btnStart: 'Start Redeem',
      btnStop: 'Stop Operation',
      btnNewRun: 'New Batch',
      monitorTitle: 'Mission Monitor',
      liveOp: 'LIVE OPERATION',
      statSuccess: 'Success',
      statFail: 'Failed',
      statPending: 'Remaining',
      logTitle: 'Execution Log',
      events: 'events',
      copySuccess: 'Copy Success Codes',
      exportCsv: 'Export CSV',
      copiedToast: 'Copied to clipboard!',
      hintReady: 'Supports batch paste with automatic deduplication.',
      hintRunning: 'Running automatically... keep this tab open.',
      hintDone: 'Results processed above. You can export CSV.',
      hintNotLogged: 'Please sign in to your Garena account on this page first.',
      settingsTitle: 'Operation Settings',
      delayLabel: 'Delay between codes (seconds)',
      autoCloseLabel: 'Auto-close page result popups',
      dedupeLabel: 'Auto-remove duplicate codes',
      skipHistoryLabel: 'Skip codes already succeeded in history',
      vaultAddPlaceholder: 'Enter codes to save to vault (comma, space, or newline)...',
      vaultAddBtn: 'Add to Vault',
      vaultPushBtn: 'Send Unused to Redeem',
      vaultClearBtn: 'Clear All',
      vaultEmpty: 'Code vault is empty. Add codes to store them locally.',
      vaultUnused: 'Unused',
      vaultUsed: 'Redeemed',
      historyEmpty: 'No redeem history yet.',
      historyClearBtn: 'Clear History',
      footerLeft: 'COMMUNITY UTILITY • NOT AFFILIATED WITH GARENA',
      noCodesAlert: 'Please enter at least 1 valid giftcode.',
      notConnectedAlert: 'Redeem input not found (not signed in). Please sign in and refresh.',
      resSuccess: 'Success',
      resFail: 'Failed',
      resUnknown: 'Submitted',
      donateBtn: 'Donate',
      donateTitle: 'Support the Author',
      donateSub: 'Thank you for using Delta Force Redeem Station! Scan the QR code below to buy me a coffee.'
    }
  };

  // Runtime state
  const state = {
    open: false,
    expanded: false,
    activeTab: 'redeem', // 'redeem' | 'vault' | 'history'
    settingsOpen: false,
    donateOpen: false,
    logOpen: true,
    connected: false,
    settings: { ...DEFAULT_SETTINGS },
    vault: [], // [{ code, addedAt, status: 'unused'|'used' }]
    history: [], // [{ id, startedAt, durationSec, delayMs, total, success, fail, items: [{code, status, message, time}] }]
    inputText: '',
    phase: 'idle', // 'idle' | 'running' | 'done' | 'stopped'
    stopRequested: false,
    currentBatch: null, // { startedAt, durationSec, delayMs, total, processed, success, fail, items: [], events: [] }
    toastMsg: '',
    toastTimer: null
  };

  // Passive network event buffer from network-hook.js
  let lastNetWaiter = null;
  window.addEventListener('message', (event) => {
    if (event.source !== window) return;
    const msg = event.data;
    if (!msg || msg.channel !== 'DF_REDEEM_NET_EVENT') return;
    if (lastNetWaiter) {
      // Filter out unrelated static/analytics calls by checking JSON structure or URL keywords
      const urlLower = (msg.url || '').toLowerCase();
      const hasJson = msg.data && typeof msg.data === 'object';
      const looksRelevant =
        urlLower.includes('cdk') ||
        urlLower.includes('redeem') ||
        urlLower.includes('exchange') ||
        urlLower.includes('gift') ||
        urlLower.includes('code') ||
        (hasJson &&
          ('ret' in msg.data ||
            'iRet' in msg.data ||
            'msg' in msg.data ||
            'sMsg' in msg.data ||
            'message' in msg.data ||
            'code' in msg.data ||
            'error' in msg.data));
      if (looksRelevant && hasJson) {
        const resolve = lastNetWaiter;
        lastNetWaiter = null;
        resolve(msg);
      }
    }
  });

  // Storage helpers
  function loadStorage() {
    return new Promise((resolve) => {
      if (!chrome?.storage?.local) return resolve();
      chrome.storage.local.get(
        [STORAGE_KEYS.SETTINGS, STORAGE_KEYS.VAULT, STORAGE_KEYS.HISTORY, STORAGE_KEYS.UI_STATE],
        (res) => {
          if (res[STORAGE_KEYS.SETTINGS]) {
            state.settings = { ...DEFAULT_SETTINGS, ...res[STORAGE_KEYS.SETTINGS] };
          }
          if (Array.isArray(res[STORAGE_KEYS.VAULT])) {
            state.vault = res[STORAGE_KEYS.VAULT];
          }
          if (Array.isArray(res[STORAGE_KEYS.HISTORY])) {
            state.history = res[STORAGE_KEYS.HISTORY];
          }
          if (res[STORAGE_KEYS.UI_STATE]) {
            state.expanded = Boolean(res[STORAGE_KEYS.UI_STATE].expanded);
          }
          resolve();
        }
      );
    });
  }

  function saveStorage(key, value) {
    if (!chrome?.storage?.local) return;
    chrome.storage.local.set({ [key]: value });
  }

  function t(key) {
    const dict = I18N[state.settings.lang] || I18N.vi;
    return dict[key] || key;
  }

  // DOM helpers for target Garena page
  function isElementVisible(el) {
    if (!el) return false;
    const style = window.getComputedStyle(el);
    if (style.display === 'none' || style.visibility === 'hidden' || style.opacity === '0') {
      return false;
    }
    const rect = el.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0;
  }

  function getPageControls() {
    const container =
      document.querySelector('.state.state-after.show') ||
      document.querySelector('.state-after.show') ||
      document.querySelector('.state.state-after');

    const input =
      (container && container.querySelector('input.exc-input')) ||
      document.querySelector('input.spr.exc-input') ||
      document.querySelector('input.exc-input');

    const button =
      (container && container.querySelector('a.btn-exchange')) ||
      document.querySelector('a.spr.btn-exchange') ||
      document.querySelector('a.btn-exchange');

    const isReady = Boolean(
      input &&
        button &&
        (document.querySelector('.state.state-after.show') || (isElementVisible(input) && isElementVisible(button)))
    );

    return { container, input, button, isReady };
  }

  function checkConnection() {
    const { isReady } = getPageControls();
    state.connected = isReady;
    return isReady;
  }

  function parseCodes(rawText) {
    const rawList = String(rawText || '')
      .split(/[\s\u00A0,;，|]+/)
      .map((s) => s.replace(/^["'`(\[{]+|["'`)\]}]+$/g, '').trim())
      .filter((s) => s.length >= 4);

    if (!state.settings.dedupeCodes) {
      return { codes: rawList, duplicates: 0 };
    }

    const seen = new Set();
    const unique = [];
    let duplicates = 0;
    for (const c of rawList) {
      const key = c.toUpperCase();
      if (seen.has(key)) {
        duplicates++;
      } else {
        seen.add(key);
        unique.push(c);
      }
    }
    return { codes: unique, duplicates };
  }

  function getSucceededHistorySet() {
    const set = new Set();
    for (const batch of state.history) {
      for (const item of batch.items || []) {
        if (item.status === 'success') {
          set.add(String(item.code).toUpperCase());
        }
      }
    }
    return set;
  }

  function setNativeInputValue(input, value) {
    const proto = window.HTMLInputElement.prototype;
    const desc = Object.getOwnPropertyDescriptor(proto, 'value');
    if (desc && desc.set) {
      desc.set.call(input, value);
    } else {
      input.value = value;
    }
    input.dispatchEvent(new Event('focus', { bubbles: true }));
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
    input.dispatchEvent(new KeyboardEvent('keyup', { bubbles: true, key: 'Enter' }));
  }

  function sleep(ms) {
    return new Promise((r) => setTimeout(r, ms));
  }

  function classifyMessage(text, jsonData) {
    const msgFromJson =
      jsonData &&
      (jsonData.msg ||
        jsonData.sMsg ||
        jsonData.message ||
        (jsonData.data && (jsonData.data.msg || jsonData.data.message)) ||
        '');

    const combined = String(text || msgFromJson || '').trim();
    const lower = combined.toLowerCase();

    const failPattern =
      /thất bại|không thành công|không hợp lệ|hết hạn|đã được sử dụng|đã sử dụng|đã nhận|không tồn tại|giới hạn|lỗi|sai mã|invalid|expired|already used|used|limit|fail|error|not exist|incorrect/i;
    const successPattern =
      /thành công|đổi quà thành công|chúc mừng|đã gửi|nhận quà|success|redeemed|claimed|congrat/i;

    if (jsonData && typeof jsonData === 'object') {
      const codeVal =
        'ret' in jsonData
          ? jsonData.ret
          : 'iRet' in jsonData
          ? jsonData.iRet
          : 'code' in jsonData
          ? jsonData.code
          : null;

      if (codeVal !== null && codeVal !== undefined) {
        if (codeVal === 0 || codeVal === '0' || codeVal === 200 || codeVal === '200') {
          if (!failPattern.test(lower)) {
            return { status: 'success', message: combined || t('resSuccess') };
          }
        } else {
          return { status: 'fail', message: combined || `Error code: ${codeVal}` };
        }
      }
    }

    if (combined) {
      if (failPattern.test(lower)) {
        return { status: 'fail', message: combined };
      }
      if (successPattern.test(lower)) {
        return { status: 'success', message: combined };
      }
    }

    return { status: 'unknown', message: combined || t('resUnknown') };
  }

  function findVisiblePopups() {
    const selectors = [
      '.pop',
      '.popup',
      '.dialog',
      '.modal',
      '.tips',
      '.toast',
      '.alert',
      '.dia',
      '[class*="pop"]',
      '[class*="dialog"]',
      '[class*="modal"]',
      '[class*="toast"]',
      '[class*="tip"]'
    ];
    const found = [];
    const seen = new Set();
    for (const sel of selectors) {
      let nodes;
      try {
        nodes = document.querySelectorAll(sel);
      } catch (_) {
        continue;
      }
      for (const el of nodes) {
        if (seen.has(el)) continue;
        if (el.id === 'df-redeem-station-host' || el.closest('#df-redeem-station-host')) continue;
        if (el.closest('.state-after') || el.closest('.state-before')) continue;
        if (!isElementVisible(el)) continue;
        const txt = (el.innerText || '').trim();
        if (txt.length >= 2 && txt.length <= 500) {
          seen.add(el);
          found.push(el);
        }
      }
    }
    return found;
  }

  function closePopupElement(popupEl) {
    if (!popupEl) return false;
    const btnSelectors = [
      '.btn-close',
      '.close',
      '.pop-close',
      '.dia-close',
      '.btn-ok',
      '.btn-confirm',
      'button',
      'a'
    ];
    for (const sel of btnSelectors) {
      const candidates = popupEl.querySelectorAll(sel);
      for (const c of candidates) {
        if (!isElementVisible(c)) continue;
        const txt = (c.innerText || c.getAttribute('title') || c.className || '').toLowerCase();
        if (
          sel.includes('close') ||
          sel.includes('ok') ||
          sel.includes('confirm') ||
          /xác nhận|đồng ý|đóng|ok|confirm|close|×|✕/.test(txt)
        ) {
          c.click();
          return true;
        }
      }
    }
    return false;
  }

  async function redeemSingleCode(code) {
    const { input, button, isReady } = getPageControls();
    if (!isReady || !input || !button) {
      return { status: 'fail', message: t('notConnectedAlert') };
    }

    const beforePopups = new Set(findVisiblePopups());

    // Prepare network waiter
    let netResult = null;
    const netPromise = new Promise((resolve) => {
      lastNetWaiter = (msg) => {
        netResult = msg;
        resolve(msg);
      };
    });

    // Prepare DOM popup waiter
    let popupText = '';
    let detectedPopupEl = null;
    const domPromise = new Promise((resolve) => {
      const checkDom = () => {
        const current = findVisiblePopups();
        for (const el of current) {
          if (!beforePopups.has(el)) {
            const txt = (el.innerText || '').replace(/\s+/g, ' ').trim();
            if (txt) {
              detectedPopupEl = el;
              popupText = txt;
              observer.disconnect();
              resolve(txt);
              return true;
            }
          }
        }
        return false;
      };

      const observer = new MutationObserver(() => {
        checkDom();
      });
      observer.observe(document.body, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['class', 'style']
      });

      setTimeout(() => {
        observer.disconnect();
        resolve('');
      }, 3800);
    });

    // Fill input & click exchange button
    setNativeInputValue(input, code);
    await sleep(120);
    button.click();

    // Wait for either network response, DOM popup, or timeout
    await Promise.race([
      netPromise.then(() => sleep(280)), // brief wait so popup text also renders if any
      domPromise,
      sleep(4200)
    ]);
    lastNetWaiter = null;

    // One more check for newly shown popup text
    if (!popupText) {
      const current = findVisiblePopups();
      for (const el of current) {
        if (!beforePopups.has(el)) {
          detectedPopupEl = el;
          popupText = (el.innerText || '').replace(/\s+/g, ' ').trim();
          break;
        }
      }
    }

    if (state.settings.autoClosePopup && detectedPopupEl) {
      await sleep(150);
      closePopupElement(detectedPopupEl);
    }

    // Clear input after submission
    setNativeInputValue(input, '');

    return classifyMessage(popupText, netResult && netResult.data);
  }

  function formatTime(ts) {
    const d = new Date(ts);
    return d.toLocaleTimeString('vi-VN', { hour12: false });
  }

  function formatDateTime(ts) {
    const d = new Date(ts);
    return d.toLocaleString('vi-VN', { hour12: false });
  }

  function showToast(msg) {
    state.toastMsg = msg;
    if (state.toastTimer) clearTimeout(state.toastTimer);
    render();
    state.toastTimer = setTimeout(() => {
      state.toastMsg = '';
      render();
    }, 2400);
  }

  function markVaultUsed(code) {
    const upper = String(code).toUpperCase();
    let changed = false;
    for (const v of state.vault) {
      if (String(v.code).toUpperCase() === upper && v.status !== 'used') {
        v.status = 'used';
        changed = true;
      }
    }
    if (changed) saveStorage(STORAGE_KEYS.VAULT, state.vault);
  }

  async function startBatch() {
    if (state.phase === 'running') return;

    if (!checkConnection()) {
      showToast(t('notConnectedAlert'));
      render();
      return;
    }

    const { codes: parsed } = parseCodes(state.inputText);
    let queue = parsed;
    let skippedCount = 0;

    if (state.settings.skipSucceededHistory) {
      const succeededSet = getSucceededHistorySet();
      const filtered = [];
      for (const c of queue) {
        if (succeededSet.has(c.toUpperCase())) {
          skippedCount++;
        } else {
          filtered.push(c);
        }
      }
      queue = filtered;
    }

    if (queue.length === 0) {
      showToast(t('noCodesAlert'));
      return;
    }

    const startedAt = Date.now();
    state.phase = 'running';
    state.stopRequested = false;
    state.currentBatch = {
      id: `batch_${startedAt}`,
      startedAt,
      durationSec: 0,
      delayMs: state.settings.delayMs,
      total: queue.length,
      processed: 0,
      success: 0,
      fail: 0,
      items: [],
      events: [
        {
          time: formatTime(startedAt),
          type: 'info',
          text:
            state.settings.lang === 'vi'
              ? `Khởi động lượt đổi ${queue.length} code${skippedCount ? ` (đã bỏ qua ${skippedCount} mã đã đổi)` : ''}`
              : `Started batch of ${queue.length} codes${skippedCount ? ` (skipped ${skippedCount})` : ''}`
        }
      ]
    };
    render();

    for (let i = 0; i < queue.length; i++) {
      if (state.stopRequested) break;

      const code = queue[i];
      const res = await redeemSingleCode(code);
      const now = Date.now();

      state.currentBatch.processed += 1;
      state.currentBatch.durationSec = Math.max(1, Math.round((now - startedAt) / 1000));

      if (res.status === 'success') {
        state.currentBatch.success += 1;
        markVaultUsed(code);
      } else if (res.status === 'fail') {
        state.currentBatch.fail += 1;
      }

      state.currentBatch.items.push({
        code,
        status: res.status,
        message: res.message,
        time: formatTime(now)
      });

      state.currentBatch.events.push({
        time: formatTime(now),
        type: res.status,
        text: `${code} — ${res.message}`
      });

      render();

      if (i < queue.length - 1 && !state.stopRequested) {
        await sleep(state.settings.delayMs);
      }
    }

    const finishedAt = Date.now();
    state.currentBatch.durationSec = Math.max(1, Math.round((finishedAt - startedAt) / 1000));
    state.phase = state.stopRequested ? 'stopped' : 'done';
    state.currentBatch.events.push({
      time: formatTime(finishedAt),
      type: 'info',
      text:
        state.phase === 'stopped'
          ? state.settings.lang === 'vi'
            ? 'Nhiệm vụ đã dừng theo yêu cầu.'
            : 'Operation stopped by user.'
          : state.settings.lang === 'vi'
          ? `Hoàn tất lượt đổi (${state.currentBatch.success}/${state.currentBatch.total} thành công).`
          : `Batch completed (${state.currentBatch.success}/${state.currentBatch.total} succeeded).`
    });

    // Persist to history
    state.history.unshift({
      id: state.currentBatch.id,
      startedAt: state.currentBatch.startedAt,
      durationSec: state.currentBatch.durationSec,
      delayMs: state.currentBatch.delayMs,
      total: state.currentBatch.total,
      success: state.currentBatch.success,
      fail: state.currentBatch.fail,
      items: state.currentBatch.items
    });
    if (state.history.length > 50) state.history = state.history.slice(0, 50);
    saveStorage(STORAGE_KEYS.HISTORY, state.history);

    render();
  }

  function exportBatchToCsv(batch) {
    if (!batch || !batch.items || batch.items.length === 0) return;
    const rows = [['Code', 'Status', 'Message', 'Time']];
    for (const item of batch.items) {
      rows.push([
        item.code,
        item.status,
        String(item.message || '').replace(/"/g, '""'),
        item.time || ''
      ]);
    }
    const csvContent =
      '\uFEFF' + rows.map((r) => r.map((cell) => `"${cell}"`).join(',')).join('\r\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `delta-force-redeem-${new Date(batch.startedAt || Date.now())
      .toISOString()
      .slice(0, 19)
      .replace(/[:T]/g, '-')}.csv`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function copySuccessCodes(batch) {
    if (!batch || !batch.items) return;
    const ok = batch.items.filter((i) => i.status === 'success').map((i) => i.code);
    if (ok.length === 0) {
      showToast(state.settings.lang === 'vi' ? 'Không có mã thành công để sao chép.' : 'No successful codes to copy.');
      return;
    }
    navigator.clipboard
      .writeText(ok.join('\n'))
      .then(() => showToast(t('copiedToast')))
      .catch(() => {});
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Build Shadow DOM host
  const host = document.createElement('div');
  host.id = 'df-redeem-station-host';
  host.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:2147483646;';
  document.documentElement.appendChild(host);

  const shadow = host.attachShadow({ mode: 'open' });

  const STYLE = `
    :host {
      all: initial;
      font-family: 'Segoe UI', -apple-system, BlinkMacSystemFont, Roboto, sans-serif;
      color: #e6f2ec;
    }
    * { box-sizing: border-box; }

    /* Launcher button (bottom-right) */
    .launcher {
      position: fixed;
      right: 18px;
      bottom: 18px;
      pointer-events: auto;
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 11px 16px;
      background: linear-gradient(180deg, #0d1915 0%, #09120f 100%);
      border: 1px solid rgba(0, 255, 136, 0.55);
      box-shadow: 0 0 22px rgba(0, 255, 136, 0.18), 0 8px 24px rgba(0, 0, 0, 0.65);
      color: #e9fff5;
      font-size: 12px;
      font-weight: 700;
      letter-spacing: 0.08em;
      cursor: pointer;
      transition: transform 0.15s ease, box-shadow 0.15s ease, border-color 0.15s ease;
    }
    .launcher:hover {
      transform: translateY(-2px);
      border-color: #00ff88;
      box-shadow: 0 0 28px rgba(0, 255, 136, 0.32), 0 10px 28px rgba(0, 0, 0, 0.75);
    }
    .launcher-icon {
      width: 22px;
      height: 22px;
      border: 1px solid rgba(0, 255, 136, 0.45);
      background: rgba(0, 255, 136, 0.08);
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    /* Main Panel */
    .panel {
      position: fixed;
      top: 14px;
      right: 14px;
      bottom: 14px;
      width: 416px;
      max-width: calc(100vw - 28px);
      pointer-events: auto;
      display: flex;
      flex-direction: column;
      background: #0c1210;
      border: 1px solid rgba(0, 255, 136, 0.25);
      box-shadow: 0 16px 48px rgba(0, 0, 0, 0.82), 0 0 0 1px rgba(0, 255, 136, 0.08) inset;
      overflow: hidden;
      transition: width 0.2s ease;
    }
    .panel.expanded {
      width: 540px;
    }

    /* Top Bar */
    .topbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 10px 14px;
      background: #090e0c;
      border-bottom: 1px solid rgba(255, 255, 255, 0.07);
    }
    .topbar-left {
      display: flex;
      align-items: center;
      gap: 10px;
      font-size: 12px;
      font-weight: 800;
      letter-spacing: 0.08em;
      color: #f0faf5;
    }
    .mini-badge {
      width: 24px;
      height: 24px;
      border: 1px solid rgba(0, 255, 136, 0.4);
      background: rgba(0, 255, 136, 0.08);
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .topbar-actions {
      display: flex;
      gap: 6px;
    }
    .icon-btn {
      width: 28px;
      height: 28px;
      background: #101916;
      border: 1px solid rgba(255, 255, 255, 0.12);
      color: #b7ccc2;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      font-size: 13px;
      transition: all 0.15s ease;
    }
    .icon-btn:hover, .icon-btn.active {
      border-color: rgba(0, 255, 136, 0.55);
      color: #00ff88;
      background: rgba(0, 255, 136, 0.08);
    }

    /* Brand Bar */
    .brandbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 12px 14px;
      background: linear-gradient(180deg, #0d1613 0%, #0b1210 100%);
      border-bottom: 1px solid rgba(255, 255, 255, 0.07);
    }
    .brand-left {
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .brand-logo {
      width: 34px;
      height: 34px;
      border: 1px solid rgba(0, 255, 136, 0.4);
      background: linear-gradient(135deg, rgba(0, 255, 136, 0.14), rgba(0, 255, 136, 0.03));
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .brand-name {
      font-size: 16px;
      font-weight: 900;
      letter-spacing: 0.04em;
      line-height: 1.1;
      color: #ffffff;
    }
    .brand-name span { color: #00ff88; }
    .brand-sub {
      font-size: 10px;
      letter-spacing: 0.16em;
      color: #7c968a;
      margin-top: 2px;
      font-weight: 600;
    }
    .brand-right {
      display: flex;
      align-items: center;
      gap: 6px;
    }
    .pill-btn {
      height: 30px;
      padding: 0 10px;
      background: #101916;
      border: 1px solid rgba(255, 255, 255, 0.12);
      color: #d6e8df;
      font-size: 11px;
      font-weight: 700;
      letter-spacing: 0.04em;
      display: inline-flex;
      align-items: center;
      gap: 6px;
      cursor: pointer;
      transition: all 0.15s ease;
    }
    .pill-btn:hover, .pill-btn.active {
      border-color: rgba(0, 255, 136, 0.55);
      color: #00ff88;
      background: rgba(0, 255, 136, 0.08);
    }

    /* Tabs */
    .tabs {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      background: #0a100e;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    }
    .tab {
      position: relative;
      padding: 12px 8px;
      background: transparent;
      border: none;
      border-right: 1px solid rgba(255, 255, 255, 0.05);
      color: #8ea69b;
      font-size: 12px;
      font-weight: 700;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 7px;
      cursor: pointer;
      transition: all 0.15s ease;
    }
    .tab:last-child { border-right: none; }
    .tab:hover { color: #e2f5ec; background: rgba(255, 255, 255, 0.02); }
    .tab.active {
      color: #00ff88;
      background: linear-gradient(180deg, rgba(0, 255, 136, 0.09) 0%, rgba(0, 255, 136, 0.02) 100%);
    }
    .tab.active::after {
      content: '';
      position: absolute;
      left: 16%;
      right: 16%;
      bottom: 0;
      height: 2px;
      background: #00ff88;
      box-shadow: 0 0 8px rgba(0, 255, 136, 0.7);
    }

    /* Connection Bar */
    .connbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 9px 14px;
      background: #0b1210;
      border-bottom: 1px solid rgba(255, 255, 255, 0.07);
      font-size: 12px;
    }
    .conn-left {
      display: flex;
      align-items: center;
      gap: 8px;
      color: #c5dad0;
    }
    .dot {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background: #00ff88;
      box-shadow: 0 0 8px rgba(0, 255, 136, 0.8);
    }
    .dot.offline {
      background: #ff5c5c;
      box-shadow: 0 0 8px rgba(255, 92, 92, 0.7);
    }
    .conn-right {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .status-chip {
      padding: 3px 8px;
      font-size: 10px;
      font-weight: 800;
      letter-spacing: 0.08em;
      border: 1px solid rgba(0, 255, 136, 0.45);
      background: rgba(0, 255, 136, 0.1);
      color: #00ff88;
    }
    .status-chip.running {
      border-color: rgba(255, 200, 55, 0.55);
      background: rgba(255, 200, 55, 0.12);
      color: #ffd15c;
    }
    .status-chip.stopped {
      border-color: rgba(255, 107, 107, 0.5);
      background: rgba(255, 107, 107, 0.12);
      color: #ff8585;
    }
    .refresh-btn {
      background: transparent;
      border: none;
      color: #9bb5a9;
      cursor: pointer;
      padding: 3px;
      display: flex;
      align-items: center;
    }
    .refresh-btn:hover { color: #00ff88; }

    /* Settings Drawer */
    .settings-drawer {
      padding: 12px 14px;
      background: #0f1916;
      border-bottom: 1px solid rgba(0, 255, 136, 0.2);
      display: flex;
      flex-direction: column;
      gap: 10px;
      font-size: 12px;
    }
    .settings-title {
      font-size: 11px;
      font-weight: 800;
      letter-spacing: 0.1em;
      color: #00ff88;
      text-transform: uppercase;
    }
    .setting-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      color: #d0e3da;
    }
    .setting-row input[type="number"] {
      width: 72px;
      padding: 4px 8px;
      background: #09100e;
      border: 1px solid rgba(0, 255, 136, 0.35);
      color: #ffffff;
      font-size: 12px;
      font-weight: 700;
      text-align: center;
    }
    .setting-row input[type="checkbox"] {
      accent-color: #00ff88;
      width: 15px;
      height: 15px;
      cursor: pointer;
    }

    /* Scrollable Body */
    .body {
      flex: 1;
      overflow-y: auto;
      padding: 14px;
      display: flex;
      flex-direction: column;
      gap: 14px;
    }
    .body::-webkit-scrollbar { width: 5px; }
    .body::-webkit-scrollbar-track { background: #0a100e; }
    .body::-webkit-scrollbar-thumb { background: rgba(0, 255, 136, 0.28); }

    /* Hero Banner */
    .hero {
      position: relative;
      padding: 14px;
      background: linear-gradient(125deg, #0d1c17 0%, #0c1412 65%, #0e1e18 100%);
      border: 1px solid rgba(0, 255, 136, 0.22);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      overflow: hidden;
    }
    .hero-meta {
      display: flex;
      align-items: center;
      gap: 8px;
      font-family: Consolas, monospace;
      font-size: 10px;
      letter-spacing: 0.1em;
      color: #7ca894;
      margin-bottom: 6px;
    }
    .hero-pill {
      padding: 2px 6px;
      background: rgba(0, 255, 136, 0.16);
      border: 1px solid rgba(0, 255, 136, 0.4);
      color: #00ff88;
      font-weight: 800;
      font-size: 9px;
    }
    .hero-title {
      font-size: 17px;
      font-weight: 800;
      color: #ffffff;
      line-height: 1.25;
      margin-bottom: 5px;
    }
    .hero-sub {
      font-size: 11.5px;
      color: #9cb3a8;
      line-height: 1.4;
    }
    .reticle {
      width: 78px;
      height: 70px;
      flex-shrink: 0;
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      border: 1px dashed rgba(0, 255, 136, 0.25);
      background: radial-gradient(circle, rgba(0, 255, 136, 0.14) 0%, transparent 72%);
    }
    .reticle-label {
      font-family: Consolas, monospace;
      font-size: 7.5px;
      letter-spacing: 0.08em;
      color: #00ff88;
      margin-top: 4px;
    }

    /* Section Header */
    .sec-head {
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 13px;
      font-weight: 800;
      color: #f0faf5;
    }
    .sec-badge {
      width: 20px;
      height: 20px;
      background: #00ff88;
      color: #07140e;
      font-size: 11px;
      font-weight: 900;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    /* Cards */
    .card {
      background: #101715;
      border: 1px solid rgba(255, 255, 255, 0.09);
      padding: 13px;
      display: flex;
      flex-direction: column;
      gap: 11px;
    }

    /* Input Area */
    .code-textarea {
      width: 100%;
      min-height: 130px;
      resize: vertical;
      background: #090f0d;
      border: 1px solid rgba(0, 255, 136, 0.24);
      color: #e9fff5;
      font-family: Consolas, 'Courier New', monospace;
      font-size: 12.5px;
      line-height: 1.55;
      padding: 10px;
      outline: none;
    }
    .code-textarea:focus {
      border-color: #00ff88;
      box-shadow: 0 0 0 2px rgba(0, 255, 136, 0.12);
    }
    .input-meta {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 11px;
      color: #8ea69b;
    }
    .btn-row {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }
    .sub-btn {
      padding: 6px 10px;
      background: #13201c;
      border: 1px solid rgba(255, 255, 255, 0.12);
      color: #d6ebe1;
      font-size: 11px;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.15s ease;
    }
    .sub-btn:hover {
      border-color: rgba(0, 255, 136, 0.55);
      color: #00ff88;
    }
    .sub-btn.danger:hover {
      border-color: rgba(255, 92, 92, 0.55);
      color: #ff8080;
    }

    /* Live Operation Progress */
    .op-label {
      font-family: Consolas, monospace;
      font-size: 10px;
      letter-spacing: 0.14em;
      color: #6df0b0;
      font-weight: 700;
    }
    .progress-top {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
    }
    .progress-count {
      font-size: 18px;
      font-weight: 800;
      color: #ffffff;
    }
    .progress-pct {
      font-size: 20px;
      font-weight: 900;
      color: #00ff88;
      font-family: Consolas, monospace;
    }
    .seg-bar {
      display: grid;
      grid-template-columns: repeat(20, 1fr);
      gap: 2px;
      height: 8px;
    }
    .seg {
      background: rgba(255, 255, 255, 0.08);
    }
    .seg.filled {
      background: #00ff88;
      box-shadow: 0 0 6px rgba(0, 255, 136, 0.55);
    }
    .summary-line {
      font-size: 12.5px;
      color: #dfeee7;
      font-weight: 600;
    }
    .summary-sub {
      font-size: 11.5px;
      color: #88a095;
    }
    .stat-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 8px;
    }
    .stat-box {
      padding: 10px;
      background: #0d1613;
      border: 1px solid rgba(255, 255, 255, 0.09);
    }
    .stat-box.ok { border-color: rgba(0, 255, 136, 0.3); }
    .stat-box.err { border-color: rgba(255, 92, 92, 0.28); }
    .stat-num {
      font-size: 18px;
      font-weight: 900;
      line-height: 1.1;
    }
    .stat-box.ok .stat-num { color: #00ff88; }
    .stat-box.err .stat-num { color: #ff7b7b; }
    .stat-box.pending .stat-num { color: #c7d9d0; }
    .stat-lbl {
      font-size: 11px;
      color: #8da69a;
      margin-top: 4px;
    }

    /* Collapsible Log */
    .log-box {
      border: 1px solid rgba(255, 255, 255, 0.1);
      background: #0b110f;
    }
    .log-head {
      width: 100%;
      padding: 10px 12px;
      background: transparent;
      border: none;
      color: #eef8f3;
      display: flex;
      align-items: center;
      justify-content: space-between;
      cursor: pointer;
      font-size: 12.5px;
      font-weight: 700;
    }
    .log-count {
      color: #93aba0;
      font-size: 11.5px;
      font-weight: 600;
      display: inline-flex;
      align-items: center;
      gap: 8px;
    }
    .log-list {
      border-top: 1px solid rgba(255, 255, 255, 0.07);
      max-height: 180px;
      overflow-y: auto;
      padding: 8px 10px;
      display: flex;
      flex-direction: column;
      gap: 6px;
      font-family: Consolas, monospace;
      font-size: 11px;
    }
    .log-item {
      display: flex;
      gap: 8px;
      line-height: 1.35;
      color: #c2d6cc;
    }
    .log-time { color: #678075; flex-shrink: 0; }
    .log-item.success .log-msg { color: #00ff88; }
    .log-item.fail .log-msg { color: #ff8080; }
    .log-item.unknown .log-msg { color: #ffd15c; }

    /* Vault & History Lists */
    .list-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 9px 10px;
      background: #0c1311;
      border: 1px solid rgba(255, 255, 255, 0.08);
      font-size: 12px;
    }
    .code-mono {
      font-family: Consolas, monospace;
      font-weight: 700;
      color: #f0fff8;
      word-break: break-all;
    }
    .tag {
      padding: 2px 6px;
      font-size: 10px;
      font-weight: 700;
      border: 1px solid rgba(0, 255, 136, 0.35);
      color: #00ff88;
      background: rgba(0, 255, 136, 0.08);
      flex-shrink: 0;
    }
    .tag.used {
      border-color: rgba(255, 255, 255, 0.16);
      color: #879e93;
      background: rgba(255, 255, 255, 0.04);
    }
    .empty-msg {
      text-align: center;
      padding: 26px 12px;
      color: #7d968a;
      font-size: 12px;
      border: 1px dashed rgba(255, 255, 255, 0.1);
    }

    /* Bottom Action Bar */
    .bottom-bar {
      padding: 12px 14px 10px;
      background: #0a100e;
      border-top: 1px solid rgba(255, 255, 255, 0.08);
      display: flex;
      flex-direction: column;
      gap: 9px;
    }
    .hint-line {
      display: flex;
      align-items: center;
      gap: 7px;
      font-size: 11.5px;
      color: #9cb3a8;
    }
    .hint-diamond { color: #00ff88; font-size: 10px; }
    .primary-btn {
      width: 100%;
      padding: 12px 14px;
      background: #00f07c;
      border: none;
      color: #04150d;
      font-size: 13.5px;
      font-weight: 900;
      letter-spacing: 0.02em;
      cursor: pointer;
      transition: filter 0.15s ease, transform 0.1s ease;
    }
    .primary-btn:hover { filter: brightness(1.08); }
    .primary-btn:active { transform: scale(0.995); }
    .primary-btn.stop {
      background: #ff5757;
      color: #ffffff;
    }
    .primary-btn:disabled {
      opacity: 0.45;
      cursor: not-allowed;
    }

    /* Footer */
    .footer {
      padding: 7px 14px;
      background: #070b0a;
      border-top: 1px solid rgba(255, 255, 255, 0.06);
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-family: Consolas, monospace;
      font-size: 9.5px;
      letter-spacing: 0.06em;
      color: #627a6f;
    }

    /* Toast */
    .toast {
      position: absolute;
      left: 14px;
      right: 14px;
      bottom: 106px;
      padding: 9px 12px;
      background: #0d241b;
      border: 1px solid #00ff88;
      color: #eafff5;
      font-size: 12px;
      font-weight: 700;
      text-align: center;
      box-shadow: 0 8px 20px rgba(0, 0, 0, 0.65);
      z-index: 20;
    }

    /* Code preview chips */
    .code-preview {
      display: flex;
      flex-wrap: wrap;
      gap: 5px;
      max-height: 76px;
      overflow-y: auto;
    }
    .code-chip {
      padding: 2px 7px;
      background: rgba(0, 255, 136, 0.09);
      border: 1px solid rgba(0, 255, 136, 0.32);
      color: #a8ffd6;
      font-family: Consolas, monospace;
      font-size: 11px;
      font-weight: 700;
    }
    .code-chip.more {
      background: rgba(255, 255, 255, 0.06);
      border-color: rgba(255, 255, 255, 0.16);
      color: #9bb3a8;
    }

    /* Donate Modal */
    .donate-backdrop {
      position: absolute;
      inset: 0;
      background: rgba(5, 10, 8, 0.84);
      backdrop-filter: blur(4px);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 16px;
      z-index: 30;
    }
    .donate-modal {
      width: 100%;
      max-width: 340px;
      background: #0e1714;
      border: 1px solid rgba(0, 255, 136, 0.45);
      box-shadow: 0 18px 42px rgba(0, 0, 0, 0.85), 0 0 24px rgba(0, 255, 136, 0.14);
      display: flex;
      flex-direction: column;
      overflow: hidden;
    }
    .donate-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 11px 14px;
      background: #0a110e;
      border-bottom: 1px solid rgba(0, 255, 136, 0.2);
      font-size: 13px;
      font-weight: 800;
      color: #00ff88;
    }
    .donate-body {
      padding: 14px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 12px;
      text-align: center;
    }
    .donate-sub {
      font-size: 12px;
      color: #b7ccc2;
      line-height: 1.45;
    }
    .donate-img-wrap {
      width: 100%;
      padding: 8px;
      background: #090f0d;
      border: 1px solid rgba(0, 255, 136, 0.3);
      display: flex;
      align-items: center;
      justify-content: center;
    }
    .donate-img {
      max-width: 100%;
      max-height: 360px;
      object-fit: contain;
      display: block;
      border-radius: 3px;
    }
  `;

  function deltaSvg(size = 14) {
    return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none">
      <path d="M12 3L21 20H3L12 3Z" fill="#00ff88"/>
      <path d="M12 10L16 17.5H8L12 10Z" fill="#0b1411"/>
      <rect x="8.5" y="18" width="7" height="2" fill="#00ff88"/>
    </svg>`;
  }

  function renderCodePreviewHtml(codes) {
    if (!codes || codes.length === 0) return '';
    const maxShow = 12;
    const shown = codes
      .slice(0, maxShow)
      .map((c) => `<span class="code-chip">${escapeHtml(c)}</span>`)
      .join('');
    const extra =
      codes.length > maxShow ? `<span class="code-chip more">+${codes.length - maxShow}</span>` : '';
    return shown + extra;
  }

  function renderRedeemTab() {
    const { codes, duplicates } = parseCodes(state.inputText);
    const batch = state.currentBatch;
    const isWorkingOrResult = state.phase !== 'idle' && batch;

    let heroBadge = t('heroReadyBadge');
    let heroTitle = t('heroReadyTitle');
    let heroSub = t('heroReadySub');
    if (state.phase === 'running') {
      heroBadge = t('heroRunningBadge');
      heroTitle = t('heroRunningTitle');
      heroSub = t('heroRunningSub');
    } else if (state.phase === 'done') {
      heroBadge = t('heroDoneBadge');
      heroTitle = t('heroDoneTitle');
      heroSub = t('heroDoneSub');
    } else if (state.phase === 'stopped') {
      heroBadge = t('statusStopped');
      heroTitle = t('heroStoppedTitle');
      heroSub = t('heroStoppedSub');
    }

    let mainSection = '';
    if (!isWorkingOrResult) {
      mainSection = `
        <div class="sec-head">
          <span class="sec-badge">A</span>
          <span>${escapeHtml(t('inputLabel'))}</span>
        </div>
        <div class="card">
          <textarea class="code-textarea" id="df-code-input" placeholder="${escapeHtml(t('inputPlaceholder'))}">${escapeHtml(state.inputText)}</textarea>
          <div class="input-meta">
            <span id="df-code-count">${codes.length} ${state.settings.lang === 'vi' ? 'mã hợp lệ' : 'valid codes'}${duplicates ? ` · ${duplicates} ${state.settings.lang === 'vi' ? 'trùng đã lọc' : 'duplicates removed'}` : ''}</span>
            <span>${(state.settings.delayMs / 1000).toFixed(1)}s / code</span>
          </div>
          <div class="code-preview" id="df-code-preview">${renderCodePreviewHtml(codes)}</div>
          <div class="btn-row">
            <button class="sub-btn" id="df-btn-paste">${escapeHtml(t('btnPaste'))}</button>
            <button class="sub-btn" id="df-btn-load-vault">${escapeHtml(t('btnFromVault'))} (${state.vault.filter((v) => v.status !== 'used').length})</button>
            <button class="sub-btn danger" id="df-btn-clear">${escapeHtml(t('btnClear'))}</button>
          </div>
        </div>
      `;
    } else {
      const pct = batch.total > 0 ? Math.round((batch.processed / batch.total) * 100) : 0;
      const filledSegs = Math.round((pct / 100) * 20);
      const segsHtml = Array.from({ length: 20 }, (_, idx) => `<div class="seg ${idx < filledSegs ? 'filled' : ''}"></div>`).join('');
      const remaining = Math.max(0, batch.total - batch.processed);
      const delaySec = (batch.delayMs / 1000).toFixed(1).replace('.', ',');

      const eventsHtml = batch.events
        .map(
          (ev) => `
          <div class="log-item ${ev.type}">
            <span class="log-time">[${escapeHtml(ev.time)}]</span>
            <span class="log-msg">${escapeHtml(ev.text)}</span>
          </div>`
        )
        .join('');

      mainSection = `
        <div class="sec-head">
          <span class="sec-badge">C</span>
          <span>${escapeHtml(t('monitorTitle'))}</span>
        </div>
        <div class="card">
          <div class="op-label">${escapeHtml(t('liveOp'))}</div>
          <div class="progress-top">
            <div class="progress-count">${batch.processed} / ${batch.total} code</div>
            <div class="progress-pct">${pct}%</div>
          </div>
          <div class="seg-bar">${segsHtml}</div>
          <div class="summary-line">
            ${
              state.settings.lang === 'vi'
                ? `Đã xử lý ${batch.processed} code · ${batch.success} thành công`
                : `Processed ${batch.processed} codes · ${batch.success} succeeded`
            }
          </div>
          <div class="summary-sub">
            ${
              state.settings.lang === 'vi'
                ? `Thời gian ${batch.durationSec} giây · Khoảng chờ ${delaySec} giây`
                : `Elapsed ${batch.durationSec}s · Delay ${(batch.delayMs / 1000).toFixed(1)}s`
            }
          </div>
          <div class="stat-grid">
            <div class="stat-box ok">
              <div class="stat-num">${batch.success}</div>
              <div class="stat-lbl">${escapeHtml(t('statSuccess'))}</div>
            </div>
            <div class="stat-box err">
              <div class="stat-num">${batch.fail}</div>
              <div class="stat-lbl">${escapeHtml(t('statFail'))}</div>
            </div>
            <div class="stat-box pending">
              <div class="stat-num">${remaining}</div>
              <div class="stat-lbl">${escapeHtml(t('statPending'))}</div>
            </div>
          </div>

          <div class="log-box">
            <button class="log-head" id="df-toggle-log">
              <span>${escapeHtml(t('logTitle'))}</span>
              <span class="log-count">${batch.events.length} ${escapeHtml(t('events'))} ${state.logOpen ? '▴' : '▾'}</span>
            </button>
            ${state.logOpen ? `<div class="log-list">${eventsHtml}</div>` : ''}
          </div>

          ${
            state.phase !== 'running'
              ? `<div class="btn-row">
                  <button class="sub-btn" id="df-copy-ok">${escapeHtml(t('copySuccess'))}</button>
                  <button class="sub-btn" id="df-export-csv">${escapeHtml(t('exportCsv'))}</button>
                </div>`
              : ''
          }
        </div>
      `;
    }

    return `
      <div class="hero">
        <div>
          <div class="hero-meta">
            <span>${escapeHtml(t('opTag'))}</span>
            <span class="hero-pill">${escapeHtml(heroBadge)}</span>
          </div>
          <div class="hero-title">${escapeHtml(heroTitle)}</div>
          <div class="hero-sub">${escapeHtml(heroSub)}</div>
        </div>
        <div class="reticle">
          ${deltaSvg(32)}
          <div class="reticle-label">TARGET / VERIFIED</div>
        </div>
      </div>
      ${mainSection}
    `;
  }

  function renderVaultTab() {
    const itemsHtml =
      state.vault.length === 0
        ? `<div class="empty-msg">${escapeHtml(t('vaultEmpty'))}</div>`
        : state.vault
            .map(
              (v, idx) => `
          <div class="list-item">
            <span class="code-mono">${escapeHtml(v.code)}</span>
            <div style="display:flex;align-items:center;gap:6px;">
              <span class="tag ${v.status === 'used' ? 'used' : ''}">${escapeHtml(v.status === 'used' ? t('vaultUsed') : t('vaultUnused'))}</span>
              <button class="sub-btn danger df-vault-del" data-idx="${idx}" style="padding:2px 7px;">✕</button>
            </div>
          </div>`
            )
            .join('');

    return `
      <div class="card">
        <textarea class="code-textarea" id="df-vault-input" style="min-height:84px;" placeholder="${escapeHtml(t('vaultAddPlaceholder'))}"></textarea>
        <div class="btn-row">
          <button class="sub-btn" id="df-vault-add" style="border-color:rgba(0,255,136,0.5);color:#00ff88;">+ ${escapeHtml(t('vaultAddBtn'))}</button>
          <button class="sub-btn" id="df-vault-push">${escapeHtml(t('vaultPushBtn'))}</button>
          <button class="sub-btn danger" id="df-vault-clear">${escapeHtml(t('vaultClearBtn'))}</button>
        </div>
      </div>
      <div style="display:flex;flex-direction:column;gap:6px;">
        ${itemsHtml}
      </div>
    `;
  }

  function renderHistoryTab() {
    if (state.history.length === 0) {
      return `<div class="empty-msg">${escapeHtml(t('historyEmpty'))}</div>`;
    }
    const itemsHtml = state.history
      .map(
        (h, idx) => `
      <div class="card" style="gap:8px;">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span style="font-weight:800;font-size:12.5px;color:#fff;">${escapeHtml(formatDateTime(h.startedAt))}</span>
          <button class="sub-btn df-hist-csv" data-idx="${idx}" style="padding:3px 8px;">CSV</button>
        </div>
        <div style="font-size:11.5px;color:#9bb3a8;">
          ${h.total} code · <span style="color:#00ff88;font-weight:700;">${h.success} OK</span> · <span style="color:#ff8080;font-weight:700;">${h.fail} Fail</span> · ${h.durationSec}s
        </div>
        <div style="display:flex;flex-direction:column;gap:4px;max-height:110px;overflow-y:auto;font-family:Consolas,monospace;font-size:11px;">
          ${(h.items || [])
            .map(
              (it) =>
                `<div class="log-item ${it.status}"><span class="log-msg">${escapeHtml(it.code)} — ${escapeHtml(it.message)}</span></div>`
            )
            .join('')}
        </div>
      </div>`
      )
      .join('');

    return `
      <div style="display:flex;justify-content:flex-end;">
        <button class="sub-btn danger" id="df-hist-clear">${escapeHtml(t('historyClearBtn'))}</button>
      </div>
      ${itemsHtml}
    `;
  }

  function render() {
    checkConnection();

    if (!state.open) {
      shadow.innerHTML = `
        <style>${STYLE}</style>
        <button class="launcher" id="df-open-btn">
          <span class="launcher-icon">${deltaSvg(14)}</span>
          <span>${escapeHtml(t('launcherText'))}</span>
        </button>
      `;
      shadow.getElementById('df-open-btn').addEventListener('click', () => {
        state.open = true;
        render();
      });
      return;
    }

    let statusText = t('statusReady');
    let statusClass = '';
    if (state.phase === 'running') {
      statusText = t('statusRunning');
      statusClass = 'running';
    } else if (state.phase === 'done') {
      statusText = t('statusDone');
    } else if (state.phase === 'stopped') {
      statusText = t('statusStopped');
      statusClass = 'stopped';
    }

    let tabBody = '';
    if (state.activeTab === 'redeem') tabBody = renderRedeemTab();
    else if (state.activeTab === 'vault') tabBody = renderVaultTab();
    else tabBody = renderHistoryTab();

    let hintText = !state.connected
      ? t('hintNotLogged')
      : state.phase === 'running'
      ? t('hintRunning')
      : state.phase === 'done' || state.phase === 'stopped'
      ? t('hintDone')
      : t('hintReady');

    let primaryLabel = t('btnStart');
    let primaryClass = 'primary-btn';
    if (state.phase === 'running') {
      primaryLabel = t('btnStop');
      primaryClass = 'primary-btn stop';
    } else if (state.phase === 'done' || state.phase === 'stopped') {
      primaryLabel = t('btnNewRun');
    }

    shadow.innerHTML = `
      <style>${STYLE}</style>
      <div class="panel ${state.expanded ? 'expanded' : ''}">
        <div class="topbar">
          <div class="topbar-left">
            <span class="mini-badge">${deltaSvg(13)}</span>
            <span>${escapeHtml(t('topTitle'))}</span>
          </div>
          <div class="topbar-actions">
            <button class="icon-btn ${state.expanded ? 'active' : ''}" id="df-btn-expand" title="Resize">⛶</button>
            <button class="icon-btn" id="df-btn-min" title="Minimize">—</button>
          </div>
        </div>

        <div class="brandbar">
          <div class="brand-left">
            <div class="brand-logo">${deltaSvg(20)}</div>
            <div>
              <div class="brand-name">DELTA <span>FORCE</span></div>
              <div class="brand-sub">${escapeHtml(t('subtitle'))}</div>
            </div>
          </div>
          <div class="brand-right">
            <button class="pill-btn" id="df-btn-lang">🌐 ${state.settings.lang.toUpperCase()}</button>
            <button class="pill-btn ${state.donateOpen ? 'active' : ''}" id="df-btn-donate">☕ ${escapeHtml(t('donateBtn'))}</button>
            <button class="icon-btn ${state.settingsOpen ? 'active' : ''}" id="df-btn-settings" title="Settings">⚙</button>
          </div>
        </div>

        <div class="tabs">
          <button class="tab ${state.activeTab === 'redeem' ? 'active' : ''}" data-tab="redeem">◎ ${escapeHtml(t('tabRedeem'))}</button>
          <button class="tab ${state.activeTab === 'vault' ? 'active' : ''}" data-tab="vault">⊞ ${escapeHtml(t('tabVault'))}</button>
          <button class="tab ${state.activeTab === 'history' ? 'active' : ''}" data-tab="history">◷ ${escapeHtml(t('tabHistory'))}</button>
        </div>

        <div class="connbar">
          <div class="conn-left">
            <span class="dot ${state.connected ? '' : 'offline'}"></span>
            <span>${escapeHtml(state.connected ? t('connected') : t('disconnected'))}</span>
          </div>
          <div class="conn-right">
            <span class="status-chip ${statusClass}">${escapeHtml(statusText)}</span>
            <button class="refresh-btn" id="df-btn-refresh" title="Refresh">↻</button>
          </div>
        </div>

        ${
          state.settingsOpen
            ? `
          <div class="settings-drawer">
            <div class="settings-title">${escapeHtml(t('settingsTitle'))}</div>
            <label class="setting-row">
              <span>${escapeHtml(t('delayLabel'))}</span>
              <input type="number" id="df-set-delay" min="0.5" max="15" step="0.5" value="${(state.settings.delayMs / 1000).toFixed(1)}" />
            </label>
            <label class="setting-row">
              <span>${escapeHtml(t('autoCloseLabel'))}</span>
              <input type="checkbox" id="df-set-autoclose" ${state.settings.autoClosePopup ? 'checked' : ''} />
            </label>
            <label class="setting-row">
              <span>${escapeHtml(t('dedupeLabel'))}</span>
              <input type="checkbox" id="df-set-dedupe" ${state.settings.dedupeCodes ? 'checked' : ''} />
            </label>
            <label class="setting-row">
              <span>${escapeHtml(t('skipHistoryLabel'))}</span>
              <input type="checkbox" id="df-set-skiphist" ${state.settings.skipSucceededHistory ? 'checked' : ''} />
            </label>
          </div>
        `
            : ''
        }

        <div class="body">
          ${tabBody}
        </div>

        ${state.toastMsg ? `<div class="toast">${escapeHtml(state.toastMsg)}</div>` : ''}

        ${
          state.donateOpen
            ? `
          <div class="donate-backdrop" id="df-donate-backdrop">
            <div class="donate-modal" id="df-donate-modal">
              <div class="donate-head">
                <span>☕ ${escapeHtml(t('donateTitle'))}</span>
                <button class="icon-btn" id="df-donate-close" title="Close">✕</button>
              </div>
              <div class="donate-body">
                <div class="donate-sub">${escapeHtml(t('donateSub'))}</div>
                <div class="donate-img-wrap">
                  <img class="donate-img" src="${chrome?.runtime?.getURL ? chrome.runtime.getURL('icons/donate.jpg') : ''}" alt="Donate QR" />
                </div>
              </div>
            </div>
          </div>
        `
            : ''
        }

        ${
          state.activeTab === 'redeem'
            ? `
          <div class="bottom-bar">
            <div class="hint-line">
              <span class="hint-diamond">◆</span>
              <span>${escapeHtml(hintText)}</span>
            </div>
            <button class="${primaryClass}" id="df-primary-action">${escapeHtml(primaryLabel)}</button>
          </div>
        `
            : ''
        }

        <div class="footer">
          <span>${escapeHtml(t('footerLeft'))}</span>
          <span>OPS / ${VERSION}</span>
        </div>
      </div>
    `;

    bindEvents();
  }

  function bindEvents() {
    shadow.getElementById('df-btn-min')?.addEventListener('click', () => {
      state.open = false;
      render();
    });

    shadow.getElementById('df-btn-expand')?.addEventListener('click', () => {
      state.expanded = !state.expanded;
      saveStorage(STORAGE_KEYS.UI_STATE, { expanded: state.expanded });
      render();
    });

    shadow.getElementById('df-btn-lang')?.addEventListener('click', () => {
      state.settings.lang = state.settings.lang === 'vi' ? 'en' : 'vi';
      saveStorage(STORAGE_KEYS.SETTINGS, state.settings);
      render();
    });

    shadow.getElementById('df-btn-donate')?.addEventListener('click', () => {
      state.donateOpen = !state.donateOpen;
      render();
    });

    shadow.getElementById('df-donate-close')?.addEventListener('click', () => {
      state.donateOpen = false;
      render();
    });

    shadow.getElementById('df-donate-backdrop')?.addEventListener('click', (e) => {
      if (e.target && e.target.id === 'df-donate-backdrop') {
        state.donateOpen = false;
        render();
      }
    });

    shadow.getElementById('df-btn-settings')?.addEventListener('click', () => {
      state.settingsOpen = !state.settingsOpen;
      render();
    });

    shadow.getElementById('df-btn-refresh')?.addEventListener('click', () => {
      checkConnection();
      render();
    });

    shadow.querySelectorAll('.tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeTab = btn.dataset.tab;
        render();
      });
    });

    // Settings inputs
    shadow.getElementById('df-set-delay')?.addEventListener('change', (e) => {
      const sec = Math.max(0.5, Math.min(15, parseFloat(e.target.value) || 1.5));
      state.settings.delayMs = Math.round(sec * 1000);
      saveStorage(STORAGE_KEYS.SETTINGS, state.settings);
      render();
    });
    shadow.getElementById('df-set-autoclose')?.addEventListener('change', (e) => {
      state.settings.autoClosePopup = e.target.checked;
      saveStorage(STORAGE_KEYS.SETTINGS, state.settings);
    });
    shadow.getElementById('df-set-dedupe')?.addEventListener('change', (e) => {
      state.settings.dedupeCodes = e.target.checked;
      saveStorage(STORAGE_KEYS.SETTINGS, state.settings);
      render();
    });
    shadow.getElementById('df-set-skiphist')?.addEventListener('change', (e) => {
      state.settings.skipSucceededHistory = e.target.checked;
      saveStorage(STORAGE_KEYS.SETTINGS, state.settings);
    });

    // Redeem tab events
    const codeInput = shadow.getElementById('df-code-input');
    if (codeInput) {
      codeInput.addEventListener('input', (e) => {
        state.inputText = e.target.value;
        const { codes, duplicates } = parseCodes(state.inputText);
        const meta = shadow.getElementById('df-code-count');
        if (meta) {
          meta.textContent = `${codes.length} ${state.settings.lang === 'vi' ? 'mã hợp lệ' : 'valid codes'}${duplicates ? ` · ${duplicates} ${state.settings.lang === 'vi' ? 'trùng đã lọc' : 'duplicates removed'}` : ''}`;
        }
        const preview = shadow.getElementById('df-code-preview');
        if (preview) {
          preview.innerHTML = renderCodePreviewHtml(codes);
        }
      });
    }

    shadow.getElementById('df-btn-paste')?.addEventListener('click', async () => {
      try {
        const text = await navigator.clipboard.readText();
        if (text) {
          state.inputText = state.inputText ? `${state.inputText}\n${text}` : text;
          render();
        }
      } catch (_) {
        showToast(state.settings.lang === 'vi' ? 'Hãy nhấn Ctrl+V trực tiếp vào ô nhập.' : 'Press Ctrl+V directly in the box.');
      }
    });

    shadow.getElementById('df-btn-load-vault')?.addEventListener('click', () => {
      const unused = state.vault.filter((v) => v.status !== 'used').map((v) => v.code);
      if (unused.length === 0) {
        showToast(state.settings.lang === 'vi' ? 'Không có mã chưa dùng trong kho.' : 'No unused codes in vault.');
        return;
      }
      state.inputText = unused.join('\n');
      render();
    });

    shadow.getElementById('df-btn-clear')?.addEventListener('click', () => {
      state.inputText = '';
      render();
    });

    shadow.getElementById('df-toggle-log')?.addEventListener('click', () => {
      state.logOpen = !state.logOpen;
      render();
    });

    shadow.getElementById('df-copy-ok')?.addEventListener('click', () => {
      copySuccessCodes(state.currentBatch);
    });

    shadow.getElementById('df-export-csv')?.addEventListener('click', () => {
      exportBatchToCsv(state.currentBatch);
    });

    shadow.getElementById('df-primary-action')?.addEventListener('click', () => {
      if (state.phase === 'idle') {
        startBatch();
      } else if (state.phase === 'running') {
        state.stopRequested = true;
      } else {
        state.phase = 'idle';
        state.currentBatch = null;
        render();
      }
    });

    // Vault tab events
    shadow.getElementById('df-vault-add')?.addEventListener('click', () => {
      const ta = shadow.getElementById('df-vault-input');
      const { codes } = parseCodes(ta ? ta.value : '');
      if (codes.length === 0) return;
      const existing = new Set(state.vault.map((v) => v.code.toUpperCase()));
      let added = 0;
      for (const c of codes) {
        if (!existing.has(c.toUpperCase())) {
          state.vault.unshift({ code: c, addedAt: Date.now(), status: 'unused' });
          existing.add(c.toUpperCase());
          added++;
        }
      }
      saveStorage(STORAGE_KEYS.VAULT, state.vault);
      showToast(state.settings.lang === 'vi' ? `Đã thêm ${added} mã vào kho.` : `Added ${added} codes to vault.`);
      render();
    });

    shadow.getElementById('df-vault-push')?.addEventListener('click', () => {
      const unused = state.vault.filter((v) => v.status !== 'used').map((v) => v.code);
      if (unused.length === 0) {
        showToast(state.settings.lang === 'vi' ? 'Kho không còn mã chưa dùng.' : 'No unused codes in vault.');
        return;
      }
      state.inputText = unused.join('\n');
      state.phase = 'idle';
      state.activeTab = 'redeem';
      render();
    });

    shadow.getElementById('df-vault-clear')?.addEventListener('click', () => {
      state.vault = [];
      saveStorage(STORAGE_KEYS.VAULT, state.vault);
      render();
    });

    shadow.querySelectorAll('.df-vault-del').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.idx);
        state.vault.splice(idx, 1);
        saveStorage(STORAGE_KEYS.VAULT, state.vault);
        render();
      });
    });

    // History tab events
    shadow.getElementById('df-hist-clear')?.addEventListener('click', () => {
      state.history = [];
      saveStorage(STORAGE_KEYS.HISTORY, state.history);
      render();
    });

    shadow.querySelectorAll('.df-hist-csv').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.idx);
        exportBatchToCsv(state.history[idx]);
      });
    });
  }

  // Listen to toolbar popup messages
  if (chrome?.runtime?.onMessage) {
    chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
      if (msg && msg.type === 'OPEN_STATION') {
        state.open = true;
        render();
        sendResponse({ ok: true });
      }
    });
  }

  // Init
  loadStorage().then(() => {
    render();
    // Re-check login state periodically in case user logs in after page load
    setInterval(() => {
      const prev = state.connected;
      const now = checkConnection();
      if (prev !== now && state.open) {
        render();
      }
    }, 2500);
  });
})();
