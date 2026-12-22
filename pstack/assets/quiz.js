/* ============================================================
   pstack 学习课程 · 可复用测验组件（与工作区 dsh 课程共用同一 API：DSHQuiz.mount）
   用法：
     DSHQuiz.mount(document.getElementById('quiz'), [
       { q: '题干', options: ['A', 'B', 'C', 'D'], answer: 0, explain: '解析（可含 <a> 链接）' },
       ...
     ])
   立即反馈：点击即判分并展示解析；全部答完显示总分。
   ============================================================ */
(function () {
  function mount(el, questions) {
    el.classList.add('dsh-quiz');
    var progress = document.createElement('div');
    progress.className = 'quiz-progress';
    el.appendChild(progress);
    var score = 0, answered = 0;

    function updateProgress() {
      progress.textContent = answered === questions.length
        ? '已完成全部 ' + questions.length + ' 题'
        : '已答 ' + answered + ' / ' + questions.length + ' 题';
    }

    questions.forEach(function (item, qi) {
      var fieldset = document.createElement('fieldset');
      fieldset.className = 'quiz-q';
      var legend = document.createElement('legend');
      legend.textContent = 'Q' + (qi + 1) + '．' + item.q;
      fieldset.appendChild(legend);

      var explain = document.createElement('div');
      explain.className = 'explain';
      explain.innerHTML = item.explain || '';

      item.options.forEach(function (text, oi) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'opt';
        btn.textContent = text;
        btn.addEventListener('click', function () {
          var buttons = fieldset.querySelectorAll('.opt');
          buttons.forEach(function (b) { b.disabled = true; });
          if (oi === item.answer) {
            btn.classList.add('correct');
            score += 1;
          } else {
            btn.classList.add('wrong');
            buttons[item.answer].classList.add('correct');
          }
          explain.classList.add('show');
          answered += 1;
          updateProgress();
          if (answered === questions.length) {
            var total = document.createElement('div');
            total.className = 'quiz-score';
            total.textContent = '得分：' + score + ' / ' + questions.length +
              (score === questions.length ? ' —— 全对！可以进入下一课了。' : ' —— 答错的题看一眼解析，明天再回来重测一次。');
            el.appendChild(total);
          }
        });
        fieldset.appendChild(btn);
      });

      fieldset.appendChild(explain);
      el.appendChild(fieldset);
    });

    updateProgress();
  }
  window.DSHQuiz = { mount: mount };
})();
