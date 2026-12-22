(function () {
  document.body.classList.add('sponsor-page-active');
  var banner = document.getElementById('banner');
  if (banner) banner.remove();

  var I18N = {
    zh: {
      docTitle: "赞助 - Pdone's Blog",
      heroKicker: "支持 pdone",
      heroTitle: "你的支持，<br>会变成持续更新的动力",
      heroLead: "我在业余时间维护着几个免费开源的小项目，也写一些顺手的小工具放在博客上。如果它们帮你省下过一点时间，欢迎赞助支持。金额随意，多少都是心意。",
      heroCtaPrimary: "去支持",
      heroCtaSecondary: "先看看项目",
      heroNote: "不想花钱也没关系，页面最下面还有别的帮忙方式。",
      waysTitle: "选一种顺手的方式",
      waysLead: "微信、支付宝、爱发电都能用；在海外的话可以试试 PayPal。",
      qrRewardTitle: "微信赞赏码",
      qrRewardDesc: "用微信扫一扫，金额随意",
      qrRewardAria: "放大微信赞赏码",
      qrZoomHint: "点击可放大",
      qrOpenGo: "显示",
      qrAlipayTitle: "支付宝收款码",
      qrAlipayDesc: "用支付宝扫一扫",
      qrAlipayAria: "放大支付宝收款码",
      qrWechatTitle: "微信收款码",
      qrWechatDesc: "用微信扫一扫",
      qrWechatAria: "放大微信收款码",
      qrPaypalDesc: "海外朋友可用",
      wayAfdianTitle: "爱发电",
      wayAfdianDesc: "按月或一次性支持，支付宝和微信都能付",
      wayAfdianGo: "前往",
      paypalGo: "前往",
      useTitle: "你的支持会用在",
      use1Title: "Token费用",
      use1Desc: "给 AI 助手充点额度，补代码、查问题、翻文档都靠它。",
      use2Title: "域名续费",
      use2Desc: "awaw.cc 的域名每年续一次，让这些项目有个固定的家。",
      use3Title: "个人业余时间",
      use3Desc: "修 bug、写文档、回 issue，多半是下班后挤出来的时间。",
      use4Title: "熬夜咖啡",
      use4Desc: "深夜改代码时的续命水，一杯就能多撑一会儿。",
      use5Title: "测试设备",
      use5Desc: "手机、电脑和不同的系统，亲手跑过一遍才放心。",
      projectsTitle: "我在维护的开源项目",
      p1Desc: "洛雪音乐自定义音源",
      p2Desc: "在电脑上控制 Android 设备",
      p3Desc: "盯盘用的股票提醒工具",
      p4Desc: "轻量级定时任务调度器",
      p5Desc: "自用油猴脚本集",
      p6Desc: "在任意页面快速搜书签的浏览器扩展",
      p6Badge: "新",
      projectsFine: "Star 数统计于 2026 年 12 月。",
      freeTitle: "不花钱，也可以帮上忙",
      freeLead: "手头不宽裕或者只是路过，完全没关系，下面这些事同样有用。",
      freeLink1: "给喜欢的项目点个 Star",
      freeLink2: "遇到问题来提 Issue",
      freeLink3: "把它分享给刚好需要的朋友",
      sponsorsTitle: "赞助者",
      sponsorsHeading: "谢谢每一份支持",
      sponsorsEmpty: "这面墙还空着，第一个名字留给你。",
      sponsorsNote: "赞助后想留个名字，或者以前赞助过的朋友想补进名单，发封邮件到 <a href='mailto:uaen@qq.com'>uaen@qq.com</a> 告诉我就好。",
      sponsorSlotFirst: "你的名字",
      sponsorsAria: "赞助者名单",
      footerContact: "企业合作或其它想法：",
      dialogClose: "关闭",
      qrInfo: {
        "wechat-reward": { name: "微信赞赏码", desc: "打开微信扫一扫，金额随意。" },
        "alipay": { name: "支付宝收款码", desc: "打开支付宝扫一扫，金额随意。" },
        "wechat-pay": { name: "微信收款码", desc: "打开微信扫一扫，金额随意。" }
      }
    },
    en: {
      docTitle: "Sponsor - Pdone's Blog",
      heroKicker: "Support pdone",
      heroTitle: "Your support powers<br>ongoing updates",
      heroLead: "I maintain a few free, open-source projects in my spare time and share handy little tools on this blog. If any of them have saved you some time, consider supporting them. Any amount is welcome.",
      heroCtaPrimary: "Support",
      heroCtaSecondary: "See the projects",
      heroNote: "No budget? No problem—there are more ways to help at the bottom of this page.",
      waysTitle: "Pick whichever is easiest",
      waysLead: "WeChat, Alipay, and Afdian all work—if you're overseas, PayPal is the easiest.",
      qrRewardTitle: "WeChat reward code",
      qrRewardDesc: "Scan with WeChat, any amount",
      qrRewardAria: "Enlarge WeChat reward code",
      qrZoomHint: "Click to enlarge",
      qrOpenGo: "Show",
      qrAlipayTitle: "Alipay QR code",
      qrAlipayDesc: "Scan with Alipay",
      qrAlipayAria: "Enlarge Alipay QR code",
      qrWechatTitle: "WeChat Pay QR code",
      qrWechatDesc: "Scan with WeChat",
      qrWechatAria: "Enlarge WeChat Pay QR code",
      qrPaypalDesc: "For international supporters",
      wayAfdianTitle: "Afdian",
      wayAfdianDesc: "Monthly or one-time support, payable with Alipay or WeChat",
      wayAfdianGo: "Visit",
      paypalGo: "Visit",
      useTitle: "Where your support goes",
      use1Title: "Token costs",
      use1Desc: "Top-ups for my AI assistant—it helps write code, debug, and dig through docs.",
      use2Title: "Domain renewal",
      use2Desc: "Renewing awaw.cc once a year so these projects keep a stable home.",
      use3Title: "My spare time",
      use3Desc: "Fixing bugs, writing docs, and replying to issues—mostly squeezed in after work.",
      use4Title: "Late-night coffee",
      use4Desc: "Fuel for late-night coding—one cup buys a little more focus.",
      use5Title: "Test devices",
      use5Desc: "Phones, computers, and different systems—nothing ships until I've tested it myself.",
      projectsTitle: "Open-source projects I maintain",
      p1Desc: "Custom music sources for LX Music",
      p2Desc: "Control Android devices from your computer",
      p3Desc: "A stock watching and alert tool",
      p4Desc: "A lightweight task scheduler",
      p5Desc: "A collection of personal userscripts",
      p6Desc: "A browser extension to search bookmarks on any page",
      p6Badge: "New",
      projectsFine: "Star counts as of December 2026.",
      freeTitle: "Help without spending a cent",
      freeLead: "Short on cash or just passing by? No worries—these still help a lot.",
      freeLink1: "Star a project you like",
      freeLink2: "Report an issue you run into",
      freeLink3: "Share it with someone who needs it",
      sponsorsTitle: "Sponsors",
      sponsorsHeading: "Thank you for every bit of support",
      sponsorsEmpty: "This wall is still empty—the first name is yours to claim.",
      sponsorsNote: "Want your name listed, or sponsored before and want to be added? Email <a href='mailto:uaen@qq.com'>uaen@qq.com</a>.",
      sponsorSlotFirst: "Your name",
      sponsorsAria: "Sponsor list",
      footerContact: "Partnerships or anything else: ",
      dialogClose: "Close",
      qrInfo: {
        "wechat-reward": { name: "WeChat reward code", desc: "Scan with WeChat. Any amount is welcome." },
        "alipay": { name: "Alipay QR code", desc: "Scan with Alipay. Any amount is welcome." },
        "wechat-pay": { name: "WeChat Pay QR code", desc: "Scan with WeChat. Any amount is welcome." }
      }
    }
  };

  var qrImages = {
    "wechat-reward": { light: "/assets/sponsor/wechat-reward.webp", dark: "/assets/sponsor/wechat-reward-dark.webp" },
    "alipay": { light: "/assets/sponsor/alipay.webp", dark: "/assets/sponsor/alipay-dark.webp" },
    "wechat-pay": { light: "/assets/sponsor/wechat-pay.webp", dark: "/assets/sponsor/wechat-pay-dark.webp" }
  };

  var lang = (function () {
    var p = new URLSearchParams(location.search).get("lang");
    if (p === "zh" || p === "en") return p;
    try {
      var s = localStorage.getItem("sponsor-lang");
      if (s === "zh" || s === "en") return s;
    } catch (e) {}
    var nav = (navigator.languages && navigator.languages[0]) || navigator.language || "zh";
    return String(nav).toLowerCase().indexOf("zh") === 0 ? "zh" : "en";
  })();

  function dict() { return I18N[lang]; }

  var dialog = document.getElementById("qrDialog");
  var dialogImage = document.getElementById("qrDialogImage");
  var dialogTitle = document.getElementById("qrDialogTitle");
  var dialogDesc = document.getElementById("qrDialogDesc");
  var currentDialogKey = null;

  function isDarkScheme() {
    return document.documentElement.getAttribute("data-user-color-scheme") === "dark";
  }

  function qrSrc(key, dark) {
    var item = qrImages[key];
    if (!item) return "";
    return dark ? item.dark : item.light;
  }

  function syncQrImages() {
    if (dialog && dialog.open && currentDialogKey && dialogImage) {
      var src = qrSrc(currentDialogKey, isDarkScheme());
      if (src && dialogImage.getAttribute("src") !== src) dialogImage.src = src;
    }
  }

  function fillDialog(key) {
    var info = dict().qrInfo[key];
    if (!info) return;
    dialogTitle.textContent = info.name;
    dialogDesc.textContent = info.desc;
    if (dialogImage) dialogImage.alt = info.name;
  }

  function applyLang(next) {
    lang = next;
    var d = dict();
    document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = d.docTitle;
    document.querySelectorAll("#sponsor-page [data-i18n]").forEach(function (el) {
      var k = el.dataset.i18n;
      if (d[k] != null) el.textContent = d[k];
    });
    document.querySelectorAll("#sponsor-page [data-i18n-html]").forEach(function (el) {
      var k = el.dataset.i18nHtml;
      if (d[k] != null) el.innerHTML = d[k];
    });
    document.querySelectorAll("#sponsor-page [data-i18n-placeholder]").forEach(function (el) {
      var k = el.dataset.i18nPlaceholder;
      if (d[k] != null) el.placeholder = d[k];
    });
    document.querySelectorAll("#sponsor-page [data-i18n-aria]").forEach(function (el) {
      var k = el.dataset.i18nAria;
      if (d[k] != null) el.setAttribute("aria-label", d[k]);
    });
    document.querySelectorAll("#sponsor-page [data-i18n-title]").forEach(function (el) {
      var k = el.dataset.i18nTitle;
      if (d[k] != null) el.setAttribute("title", d[k]);
    });
    document.querySelectorAll("#sponsor-page [data-i18n-alt]").forEach(function (el) {
      var k = el.dataset.i18nAlt;
      if (d[k] != null) el.alt = d[k];
    });
    var lt = document.getElementById("sponsorLangToggle");
    if (lt) {
      lt.textContent = lang === "zh" ? "EN" : "中文";
      lt.setAttribute("aria-label", lang === "zh" ? "Switch to English" : "切换到中文");
    }
    if (dialog.open && currentDialogKey) fillDialog(currentDialogKey);
  }

  var langToggle = document.getElementById("sponsorLangToggle");
  if (langToggle) {
    langToggle.addEventListener("click", function () {
      var next = lang === "zh" ? "en" : "zh";
      try { localStorage.setItem("sponsor-lang", next); } catch (e) {}
      applyLang(next);
    });
  }

  var dialogOpenToken = 0;

  function openQrDialog(key) {
    if (!qrImages[key] || !dialog) return;
    var token = ++dialogOpenToken;
    currentDialogKey = key;
    fillDialog(key);
    var src = qrSrc(key, isDarkScheme());
    if (dialogImage && dialogImage.getAttribute("src") !== src) {
      dialogImage.src = src;
    }
    function show() {
      if (token !== dialogOpenToken) return;
      if (!dialog.open) dialog.showModal();
    }
    // 等新二维码解码完成再展示弹层，避免先闪出上一次的旧图
    if (dialogImage && dialogImage.decode) {
      dialogImage.decode().then(show, show);
      return;
    }
    show();
  }

  document.querySelectorAll("#sponsor-page [data-qr-open]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      openQrDialog(btn.dataset.qrOpen);
    });
  });
  if (dialog) {
    var closeBtn = document.getElementById("qrDialogClose");
    if (closeBtn) closeBtn.addEventListener("click", function () { dialog.close(); });
    dialog.addEventListener("click", function (e) { if (e.target === dialog) dialog.close(); });
    dialog.addEventListener("close", function () { dialogOpenToken++; });
  }

  syncQrImages();
  if (window.MutationObserver) {
    new MutationObserver(syncQrImages).observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-user-color-scheme"]
    });
  }
  applyLang(lang);
})();
