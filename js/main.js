/* 健康公益宣传站 - 交互脚本 */
(function () {
  /* 简易轮播 */
  var slides = document.querySelectorAll(".banner-slide");
  var dotsWrap = document.querySelector(".banner-dots");
  if (slides.length && dotsWrap) {
    var index = 0;
    var timer;

    function goTo(i) {
      slides[index].classList.remove("active");
      dotsWrap.children[index].classList.remove("active");
      index = i;
      slides[index].classList.add("active");
      dotsWrap.children[index].classList.add("active");
    }

    for (var d = 0; d < slides.length; d++) {
      (function (i) {
        var span = document.createElement("span");
        if (i === 0) span.className = "active";
        span.addEventListener("click", function () {
          goTo(i);
          resetTimer();
        });
        dotsWrap.appendChild(span);
      })(d);
    }

    function next() {
      goTo((index + 1) % slides.length);
    }

    function resetTimer() {
      clearInterval(timer);
      timer = setInterval(next, 4500);
    }

    resetTimer();
  }

  /* 表单提交提示 */
  var form = document.getElementById("joinForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.querySelector('[name="name"]').value.trim();
      if (!name) {
        alert("请填写姓名");
        return;
      }
      alert("感谢 " + name + " 的报名！我们会尽快与您联系。\n（本页为演示，信息不会上传服务器）");
      form.reset();
    });
  }
})();
