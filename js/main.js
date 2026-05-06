jQuery(document).ready(function($) {

  "use strict";

  // =========================
  // ✅ POPUP FUNCTION (NEW)
  // =========================
  function showPopup(type, text) {
    var popup = document.getElementById("formPopup");
    var icon = document.getElementById("popupIcon");
    var message = document.getElementById("popupText");

    if (!popup) return;

    popup.style.display = "flex";
    message.innerHTML = text;
	
	// REMOVE OLD CLASSES
  popup.classList.remove("success", "error");

  // ADD NEW CLASS
  popup.classList.add(type);

    if (type === "success") {
      icon.innerHTML = "<img src='images/icon-success.webp'>"
      icon.style.color = "green";
    } else {
      icon.innerHTML = "<img src='images/icon-error.webp'>";
      icon.style.color = "red";
    }

    setTimeout(function () {
      popup.style.display = "none";
    }, 6000);
  }

  $("#closePopup").on("click", function () {
    $("#formPopup").hide();
  });

  // =========================
  // Page loading animation
  // =========================
  $("#preloader").animate({ opacity: "0" }, 600, function () {
    setTimeout(function () {
      $("#preloader").css("visibility", "hidden").fadeOut();
    }, 300);
  });

  // =========================
  // Header scroll
  // =========================
  $(window).scroll(function () {
    var scroll = $(window).scrollTop();
    var box = $(".header-text").height();
    var header = $("header").height();

    if (scroll >= box - header) {
      $("header").addClass("background-header");
    } else {
      $("header").removeClass("background-header");
    }
  });

  // Sticky header
  $(window).scroll(function () {
    var scroll = $(window).scrollTop();
    if (scroll >= 100) $("header").addClass("header-scrolled");
    else $("header").removeClass("header-scrolled");
  });

  // =========================
  // Modal
  // =========================
  $(".enquire-now-fab").on("click", function () {
    $("#basicExampleModal").modal("show");
  });

  setInterval(function () {
    $("#basicExampleModal").modal("show");
  }, 120000);

  // =========================
  // Smooth scroll
  // =========================
  var topMenu = $("#header"),
    topMenuHeight = topMenu.outerHeight() + 1,
    menuItems = topMenu.find("a"),
    scrollItems = menuItems.map(function () {
      var item = $($(this).attr("href"));
      if (item.length) return item;
    });

  menuItems.click(function (e) {
    var href = $(this).attr("href"),
      offsetTop = href === "#" ? 0 : $(href).offset().top - topMenuHeight + 1;

    $("html, body").stop().animate({ scrollTop: offsetTop }, 850);
    $(".navbar-collapse").removeClass("show");
    e.preventDefault();
  });

  // =========================
  // Slider
  // =========================
  if ($(".slider").length) {
    $(".slider").slick({
      autoplay: true,
      speed: 800,
      lazyLoad: "progressive",
      arrows: false,
      dots: true,
    });

    // if ($.fn.slickAnimation) {
      // $(".slider").slickAnimation();
    // }
  }

  // Floor slider
  if ($(".floor-slider").length) {
    $(".floor-slider").slick({
      slidesToShow: 3,
      autoplay: true,
      arrows: true,
      responsive: [
        { breakpoint: 992, settings: { slidesToShow: 2 } },
        { breakpoint: 576, settings: { slidesToShow: 1 } },
      ],
    });
  }

  // =========================
  // Accordion
  // =========================
  $(".accordion .acc-content").hide();
  $(".accordion").each(function () {
    var first = $(this).find(".acc-item").first();
    first.addClass("active");
    first.find(".acc-content").show();
  });

  $(document).on("click", ".accordion .acc-btn", function (e) {
    e.preventDefault();
    var item = $(this).closest(".acc-item");
    var accordion = $(this).closest(".accordion");
    var content = item.children(".acc-content");

    if (item.hasClass("active")) {
      item.removeClass("active");
      content.slideUp(300);
    } else {
      accordion.find(".acc-item").removeClass("active");
      accordion.find(".acc-content").slideUp(300);
      item.addClass("active");
      content.slideDown(300);
    }
  });

  // =========================
  // Scroll to top
  // =========================
  var scrollBtn = $("#scrollTopBtn");

  $(window).on("scroll", function () {
    if ($(window).scrollTop() > 300) {
      scrollBtn.addClass("show");
    } else {
      scrollBtn.removeClass("show");
    }
  });

  scrollBtn.on("click", function (e) {
    e.preventDefault();
    $("html, body").animate({ scrollTop: 0 }, 600);
  });

  // =========================
  // GALLERY + FANCYBOX
  // =========================
  $(window).on("load", function () {

    if ($(".gallery-slider").length && !$(".gallery-slider").hasClass("slick-initialized")) {
      $(".gallery-slider").slick({
        slidesToShow: 6,
        autoplay: true,
        arrows: false,
        responsive: [
          { breakpoint: 1200, settings: { slidesToShow: 4 } },
          { breakpoint: 768, settings: { slidesToShow: 2 } },
          { breakpoint: 576, settings: { slidesToShow: 1 } },
        ],
      });
    }

    if (typeof Fancybox !== "undefined") {
      Fancybox.bind("[data-fancybox]", {});
    }
  });

  // =========================
  // AOS
  // =========================
  window.addEventListener("load", function () {
    if (typeof AOS !== "undefined") {
      AOS.init({
        duration: 1000,
        once: true,
      });
    }
  });

  // =========================
  // SIMPLE IMAGE SLIDER
  // =========================
  var slides = document.querySelectorAll(".slide1");
  var index = 0;

  if (slides.length) {
    setInterval(function () {
      slides[index].classList.remove("active");
      index = (index + 1) % slides.length;
      slides[index].classList.add("active");
    }, 3000);
  }

  // =========================
  // CAPTCHA
  // =========================
  function generateCaptcha(id) {
    var el = document.getElementById("captchaValue" + id);
    if (!el) return;
    el.value = Math.floor(1000 + Math.random() * 9000);
  }

  generateCaptcha(1);
  generateCaptcha(2);

  $("#refreshCaptcha1").click(function () { generateCaptcha(1); });
  $("#refreshCaptcha2").click(function () { generateCaptcha(2); });

  // =========================
  // FORM HANDLER (FIXED)
  // =========================
  function handleForm(id) {
  var form = document.getElementById("enquiryForm" + id);
  if (!form) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    var name = $("#name" + id).val().trim();
    var phone = $("#phone" + id).val().trim();
    var captchaInput = $("#captchaInput" + id).val().trim();
    var captchaValue = $("#captchaValue" + id).val();

    var nameRegex = /^[A-Za-z\s]+$/;
    var phoneRegex = /^[6-9][0-9]{9}$/;

    var messageBox = document.getElementById("formMessage" + id);

    function showInline(msg, type) {
      messageBox.style.display = "block";
      messageBox.className = "form-msg " + type;
      messageBox.innerHTML = msg;
    }

    // VALIDATION
    if (!nameRegex.test(name)) {
      if (id === 2) showInline("Name should contain only letters.", "error");
      else showPopup("error", "Name should contain only letters.");
      return;
    }

    if (!phoneRegex.test(phone)) {
      if (id === 2) showInline("Enter valid mobile number.", "error");
      else showPopup("error", "Enter valid mobile number.");
      return;
    }

    if (captchaInput !== captchaValue) {
      if (id === 2) showInline("Invalid captcha.", "error");
      else showPopup("error", "Invalid captcha.");
      generateCaptcha(id);
      return;
    }

    var formData = new FormData(form);

    fetch(form.action, {
      method: "POST",
      body: formData,
    })
      .then(res => res.text())
      .then(() => {

        if (id === 2) {
          showInline("Form Submitted Successfully", "success");
        } else {
          showPopup("success", "Form Submitted Successfully");
        }

        form.reset();
        generateCaptcha(id);
      })
      .catch(() => {
        if (id === 2) {
          showInline("Something went wrong!", "error");
        } else {
          showPopup("error", "Something went wrong!");
        }
      });
  });
}

  handleForm(1);
  handleForm(2);

  // =========================
  // INPUT RESTRICTIONS
  // =========================
  $("input[name='name']").on("input", function () {
    this.value = this.value.replace(/[^A-Za-z\s]/g, "");
  });

  $("input[name='phone']").on("input", function () {
    this.value = this.value.replace(/\D/g, "").slice(0, 10);
  });

});