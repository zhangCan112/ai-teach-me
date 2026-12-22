/* ============================================================
   drill.js — 可复用决策演练组件
   场景卡逐张出牌，用户在真实约束下做判断，立即得到裁决反馈。
   用法：
     <div id="drill"></div>
     <script>
       Drill.mount(document.getElementById("drill"), {
         title: "决策演练",
         cards: [
           { title: "场景标题",
             context: "约束描述（HTML 允许）",
             options: [
               { label: "选项 A", verdict: "good",
                 why: "为何是好选择（HTML 允许，可带出处链接）" },
               { label: "选项 B", verdict: "bad",  why: "……" },
               { label: "选项 C", verdict: "ok",   why: "……" }
             ],
             source: { label: "案例出处", url: "https://…" }  // 可选
           }
         ]
       });
     </script>
   verdict 取值：good（最佳）/ ok（可行但次优）/ bad（应避免）
   ============================================================ */
window.Drill = (function () {
  "use strict";

  var VERDICT = {
    good: { cls: "good", tag: "✔ 最佳判断", note: "这就是高级顾问会拍板的方向。" },
    ok:   { cls: "ok",   tag: "△ 可行，次优", note: "不算错，但有更稳的路。" },
    bad:  { cls: "bad",  tag: "✘ 高风险", note: "真实项目里这步棋大概率翻车。" }
  };

  function el(tag, cls, html) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (html != null) node.innerHTML = html;
    return node;
  }

  function renderCard(card, idx, total, onDone) {
    var wrap = el("article", "drill-card");

    var head = el("div", "drill-head",
      '<span class="drill-count">场景 ' + (idx + 1) + " / " + total + "</span>" +
      '<span class="drill-title">' + card.title + "</span>");
    wrap.appendChild(head);

    wrap.appendChild(el("p", "drill-context", card.context));

    var list = el("div", "drill-options");
    var picked = {};

    card.options.forEach(function (opt, i) {
      var btn = el("button", "drill-opt",
        '<span class="opt-key">' + "ABC"[i] + "</span>" + opt.label);
      btn.type = "button";
      btn.addEventListener("click", function () {
        if (wrap.dataset.done) return;
        wrap.dataset.done = "1";
        var v = VERDICT[opt.verdict];
        var opts = list.querySelectorAll(".drill-opt");
        opts.forEach(function (b, j) {
          b.disabled = true;
          if (j === i) b.classList.add(v.cls);
        });
        var fb = el("div", "drill-feedback " + v.cls,
          '<p class="drill-verdict">' + v.tag + " — " + (opt.verdict === "good"
            ? "正确。" : opt.verdict === "ok" ? "可以接受。" : "这里要小心。") +
            "</p>" +
          '<p class="drill-why">' + opt.why + "</p>" +
          (card.source
            ? '<p class="drill-src">参照：<a href="' + card.source.url +
              '" target="_blank" rel="noopener">' + card.source.label + "</a></p>"
            : ""));
        wrap.appendChild(fb);
        onDone(opt.verdict);
      });
      list.appendChild(btn);
    });
    wrap.appendChild(list);
    return wrap;
  }

  function mount(container, config) {
    var cards = config.cards;
    var total = cards.length;
    var tally = { good: 0, ok: 0, bad: 0 };

    container.classList.add("drill");
    if (config.title) container.appendChild(el("p", "drill-intro", config.title));

    var stage = el("div");
    var summary = el("p", "drill-summary");

    function show(idx) {
      stage.innerHTML = "";
      summary.innerHTML = "";
      if (idx >= total) {
        summary.innerHTML =
          "结果：<strong>" + tally.good + "</strong> 个最佳判断 / " +
          tally.ok + " 个次优 / " + tally.bad + " 个高风险。" +
          (tally.good === total
            ? "全中。把你的判断理由讲给同事听——讲得清才是真的会。"
            : "高风险与次优的选择，正是后续课程要逐个拆解的决策点。");
        var again = el("button", "drill-reset", "再练一遍");
        again.type = "button";
        again.addEventListener("click", function () { mount(container, config); });
        summary.appendChild(again);
        return;
      }
      stage.appendChild(renderCard(cards[idx], idx, total, function (verdict) {
        tally[verdict]++;
        var next = el("button", "drill-next", idx + 1 < total ? "下一场景 →" : "查看结果 →");
        next.type = "button";
        next.addEventListener("click", function () { show(idx + 1); });
        summary.appendChild(next);
      }));
    }

    show(0);
    container.appendChild(stage);
    container.appendChild(summary);

    if (!document.getElementById("drill-style")) {
      var css = el("style");
      css.id = "drill-style";
      css.textContent =
        ".drill-card{border:1px solid #d8d2c4;border-radius:8px;padding:1.1rem 1.3rem;background:#fff}" +
        ".drill-head{display:flex;align-items:baseline;gap:.8rem;margin-bottom:.6rem;" +
        "font-family:-apple-system,'Segoe UI','PingFang SC','Microsoft YaHei',sans-serif}" +
        ".drill-count{font-size:.72rem;letter-spacing:.1em;color:#555;white-space:nowrap}" +
        ".drill-title{font-weight:700;font-size:1rem}" +
        ".drill-context{font-size:.92rem;color:#333;margin:0 0 1rem}" +
        ".drill-options{display:grid;gap:.55rem}.drill-opt{text-align:left;font:inherit;font-size:.9rem;" +
        "padding:.5rem .9rem;border:1px solid #d8d2c4;border-radius:6px;background:#fffef9;cursor:pointer}" +
        ".drill-opt:hover:not(:disabled){border-color:#0f6b5c}.drill-opt:disabled{cursor:default}" +
        ".drill-opt .opt-key{display:inline-block;width:1.4em;font-weight:700;color:#0f6b5c}" +
        ".drill-opt.good{border-color:#1a7f37;background:#e9f5ec}.drill-opt.ok{border-color:#9a6700;background:#fdf3d7}" +
        ".drill-opt.bad{border-color:#c0392b;background:#fdecea}" +
        ".drill-feedback{margin-top:1rem;padding:.8rem 1rem;border-radius:6px;font-family:sans-serif;font-size:.86rem}" +
        ".drill-feedback.good{background:#e9f5ec;border:1px solid #1a7f37}" +
        ".drill-feedback.ok{background:#fdf3d7;border:1px solid #9a6700}" +
        ".drill-feedback.bad{background:#fdecea;border:1px solid #c0392b}" +
        ".drill-verdict{margin:0 0 .4rem;font-weight:700}.drill-why{margin:0 0 .4rem;line-height:1.6;color:#333}" +
        ".drill-src{margin:0;font-size:.8rem}.drill-summary{margin-top:1rem;font-size:.95rem}" +
        ".drill-next,.drill-reset{font:inherit;font-size:.85rem;padding:.4rem 1rem;margin-top:1rem;" +
        "border:1px solid #0f6b5c;border-radius:5px;background:none;color:#0f6b5c;cursor:pointer}";
      document.head.appendChild(css);
    }
  }

  return { mount: mount };
})();
