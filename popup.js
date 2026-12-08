const TARGET_URL = 'https://redeem.df.garena.sg/vi/cdkgarena.html';

document.addEventListener('DOMContentLoaded', () => {
  const vaultEl = document.getElementById('stat-vault');
  const okEl = document.getElementById('stat-ok');
  const descEl = document.getElementById('status-desc');
  const mainBtn = document.getElementById('main-btn');

  // Load stats from local storage
  chrome.storage.local.get(['df_redeem_vault', 'df_redeem_history'], (res) => {
    const vault = Array.isArray(res.df_redeem_vault) ? res.df_redeem_vault : [];
    const history = Array.isArray(res.df_redeem_history) ? res.df_redeem_history : [];
    const unusedCount = vault.filter((v) => v.status !== 'used').length;
    const totalOk = history.reduce((sum, h) => sum + (Number(h.success) || 0), 0);

    vaultEl.textContent = String(unusedCount);
    okEl.textContent = String(totalOk);
  });

  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    const tab = tabs && tabs[0];
    const onRedeemPage = tab && tab.url && tab.url.startsWith('https://redeem.df.garena.sg/');

    if (onRedeemPage) {
      descEl.textContent = 'Bạn đang ở trang Đổi Giftcode Delta Force. Bấm nút dưới để mở bảng Đổi code Delta Force.';
      mainBtn.textContent = 'Mở Đổi code Delta Force';
      mainBtn.addEventListener('click', () => {
        chrome.tabs.sendMessage(tab.id, { type: 'OPEN_STATION' }, () => {
          window.close();
        });
      });
    } else {
      descEl.textContent = 'Mở trang Đổi Giftcode Garena Delta Force để bắt đầu nhập danh sách mã tự động.';
      mainBtn.textContent = 'Mở trang Đổi Giftcode';
      mainBtn.addEventListener('click', () => {
        chrome.tabs.create({ url: TARGET_URL });
        window.close();
      });
    }
  });
});
