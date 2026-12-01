// 收費標準頁：搜尋與分類標示（一般維護不需修改此檔）
(function () {
  var input = document.getElementById('feeSearch');
  var empty = document.getElementById('feeEmpty');
  var cats = [].slice.call(document.querySelectorAll('.fee-cat'));
  var chips = [].slice.call(document.querySelectorAll('.chip'));

  // 搜尋：依項目名稱與說明文字過濾
  if (input) {
    input.addEventListener('input', function () {
      var q = input.value.trim();
      var shown = 0;
      cats.forEach(function (cat) {
        var any = false;
        cat.querySelectorAll('.fee-row').forEach(function (row) {
          var hit = !q || row.textContent.indexOf(q) > -1;
          row.hidden = !hit;
          row.classList.toggle('hit', !!q && hit);
          if (hit) { any = true; shown++; }
        });
        cat.hidden = !any;
      });
      empty.hidden = shown > 0;
    });
  }

  // 捲動時標示目前所在分類
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        chips.forEach(function (c) {
          var on = c.getAttribute('href') === '#' + en.target.id;
          c.classList.toggle('on', on);
          if (on && c.scrollIntoView) c.parentNode.scrollLeft = c.offsetLeft - 24;
        });
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    cats.forEach(function (c) { io.observe(c); });
  }
})();
