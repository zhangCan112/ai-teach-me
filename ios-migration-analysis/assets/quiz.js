/* ============================================================
   quiz.js — 可复用检索练习组件
   用法（在课程 HTML 中）：
     <div id="quiz"></div>
     <script>
       Quiz.mount(document.getElementById("quiz"), {
         title: "检索练习",
         questions: [
           { q: "题干",
             options: ["A", "B", "C", "D"],   // 各选项字数尽量一致
             answer: 2,                        // 正确索引（0 起）
             why: "答案解析，含出处链接" }
         ]
       });
     </script>
   设计原则（来自教学技能规范）：
   - 立即反馈：作答即判分并给出理由（紧反馈回路）
   - 选项字数一致、正确答案位置在出题时手动轮换
   - 支持重做（提取练习 > 再认）
   ============================================================ */
window.Quiz = (function () {
  "use strict";

  function el(tag, cls, html) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (html != null) node.innerHTML = html;
    return node;
  }

  function renderQuestion(q, idx, total, api) {
    var wrap = el("div", "quiz-q");
    wrap.appendChild(el("h3", null,
      "第 " + (idx + 1) + " 题 / " + total + "　" + q.q));

    var list = el("div", "quiz-options");
    q.options.forEach(function (opt, i) {
      var btn = el("button", "quiz-opt",
        '<span class="opt-key">' + "ABCD"[i] + "</span>" + opt);
      btn.type = "button";
      btn.addEventListener("click", function () {
        if (wrap.dataset.done) return;
        wrap.dataset.done = "1";
        var opts = list.querySelectorAll(".quiz-opt");
        opts.forEach(function (b, j) {
          b.disabled = true;
          if (j === q.answer) b.classList.add("correct");
          else if (b === btn) b.classList.add("wrong");
        });
        var why = el("p", "quiz-why", (i === q.answer ? "✔ " : "✘ ") + q.why);
        wrap.appendChild(why);
        api.answered(i === q.answer);
      });
      list.appendChild(btn);
    });
    wrap.appendChild(list);
    return wrap;
  }

  function mount(container, config) {
    var questions = config.questions;
    var total = questions.length;
    var correct = 0, answered = 0;

    container.classList.add("quiz");
    if (config.title) container.appendChild(el("p", "quiz-intro", config.title));

    var score = el("p", "quiz-score");
    var root = el("div");

    function answeredTick(ok) {
      answered++; if (ok) correct++;
      if (answered === total) {
        score.innerHTML = total > 0
          ? "得分：<strong>" + correct + " / " + total + "</strong>　" +
            (correct === total
              ? "全对 —— 试着过几天回来不做任何复习直接重测，检验长期记忆。"
              : "错题即信号：回到对应小节，10 秒内用自己的话复述要点，再重做本测。");
        var again = el("button", "quiz-reset", "再测一遍");
        again.type = "button";
        again.addEventListener("click", function () { mount(container, config); });
        score.appendChild(again);
      }
    }

    var api = { answered: answeredTick };

    questions.forEach(function (q, i) {
      root.appendChild(renderQuestion(q, i, total, api));
    });

    container.appendChild(root);
    container.appendChild(score);

    // 组件私有样式（仅注入一次）
    if (!document.getElementById("quiz-style")) {
      var css = el("style");
      css.id = "quiz-style";
      css.textContent =
        ".quiz-q{margin:0 0 2.2rem}.quiz-q h3{font-size:1rem;margin:0 0 .8rem;line-height:1.5}" +
        ".quiz-options{display:grid;gap:.55rem}.quiz-opt{text-align:left;font:inherit;font-size:.92rem;" +
        "line-height:1.5;padding:.55rem .9rem;border:1px solid #d8d2c4;border-radius:6px;background:#fff;" +
        "cursor:pointer;transition:border-color .15s}.quiz-opt:hover:not(:disabled){border-color:#0f6b5c}" +
        ".quiz-opt .opt-key{display:inline-block;width:1.4em;font-weight:700;color:#0f6b5c}" +
        ".quiz-opt:disabled{cursor:default;opacity:.85}.quiz-opt.correct{border-color:#1a7f37;" +
        "background:#e9f5ec;opacity:1}.quiz-opt.wrong{border-color:#c0392b;background:#fdecea;opacity:1}" +
        ".quiz-why{font-family:-apple-system,'Segoe UI','PingFang SC','Microsoft YaHei',sans-serif;" +
        "font-size:.85rem;color:#555;margin:.7rem 0 0;padding:.6rem .8rem;border-left:3px solid #0f6b5c;" +
        "background:#f4f1e8;border-radius:0 4px 4px 0}.quiz-score{font-size:.95rem}.quiz-reset{margin-left:1rem;" +
        "font:inherit;font-size:.8rem;padding:.3rem .9rem;border:1px solid #0f6b5c;border-radius:5px;" +
        "background:none;color:#0f6b5c;cursor:pointer}";
      document.head.appendChild(css);
    }
  }

  return { mount: mount };
})();
