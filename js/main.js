import { Fancybox } from "@fancyapps/ui";
import { Mask, MaskInput } from "maska";
import "jquery";

import "../sass/_app.scss";
import "@fancyapps/ui/dist/fancybox/fancybox.css";
import "./slider.js";
import "./cart.js";

Fancybox.bind("[data-fancybox]", {});

new MaskInput("[data-maska]");
// ----------------------------burger-menu--------------------------------------------------
$(function () {
  $(".header-burger").click(function (event) {
    $(".header-burger, .burger-menu").toggleClass("active");
    $("html").toggleClass("lock");
  });
});
// -----------------------------------mobile-search-----------------------------------------
$(function () {
  $(".mobile-search__btn").click(function (event) {
    $(".mobile-search__body").toggleClass("active");
    $("html").toggleClass("lock");
  });

  $(".mobile-search__close").click(function (event) {
    $(".mobile-search__body").removeClass("active");
    $("html").removeClass("lock");
  });
});
// -----------------------------------header-catalog---------------------------------------
$(function () {
  $(".header__catalog__btn").click(function () {
    $(this).toggleClass("active");
    $(this).siblings(".header__catalog__list").slideToggle();
  });
});

//--------------------------------- delivery-popup-tabs--------------------------------------
$(function () {
  $(".delivery-popup__tabs__btn:first-child").addClass("active");
  $(".delivery-popup__tabs__btn").click(function () {
    $(".delivery-popup__tabs__btn").removeClass("active");
    $(".delivery-popup__tabs__content").removeClass("active");
    $(this).addClass("active");
    $(
      `.delivery-popup__tabs__content[data-tab="${this.dataset.tab}"]`,
    ).addClass("active");
  });
});


// ------------------------------datetime-select------------------------------------------------
document.querySelectorAll("[data-select]").forEach(initCustomSelect);

function initCustomSelect(root) {
  const trigger = root.querySelector(".datetime-select__trigger");
  const valueEl = root.querySelector(".datetime-select__value");
  const list = root.querySelector(".datetime-select__list");
  const options = [...root.querySelectorAll(".datetime-select__option")];
  const input = root.querySelector('input[type="hidden"]');

  trigger.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = root.classList.contains("is-open");
    closeAllSelects();
    if (!isOpen) open();
  });

  options.forEach((opt) => {
    opt.addEventListener("click", () => select(opt));
  });


  // клик вне
  document.addEventListener("click", (e) => {
    if (!root.contains(e.target)) close();
  });

  function open() {
    root.classList.add("is-open");
    trigger.setAttribute("aria-expanded", "true");
    list.setAttribute("tabindex", "-1");
    focusActiveOption();
  }

  function close() {
    root.classList.remove("is-open");
    trigger.setAttribute("aria-expanded", "false");
    options.forEach((o) => o.classList.remove("is-hovered"));
  }

  function focusActiveOption() {
    const active = list.querySelector(".is-active") || options[0];
    options.forEach((o) => o.classList.remove("is-hovered"));
    active?.classList.add("is-hovered");
    active?.scrollIntoView({ block: "nearest" });
  }

  function select(opt) {
    const value = opt.dataset.value;
    const text = opt.textContent.trim();

    valueEl.textContent = text;
    input.value = value;

    options.forEach((o) => {
      o.classList.toggle("is-active", o === opt);
      o.setAttribute("aria-selected", o === opt ? "true" : "false");
      o.classList.remove("is-hovered");
    });

    close();
    trigger.focus();
  }
}
function closeAllSelects() {
  document.querySelectorAll("[data-select].is-open").forEach((el) => {
    el.classList.remove("is-open");
    el.querySelector(".datetime-select__trigger")?.setAttribute(
      "aria-expanded",
      "false",
    );
  });
}
//------------------------------------ counter----------------------------------------------
$(function () {
  $(".js-open-counter").click(function () {
    $(this).parent().siblings(".product-card__counter").addClass("active");
  });
});

document.addEventListener("DOMContentLoaded", () => {
  const parsePrice = (text) => {
    const normalized = text.trim().replace(/\s/g, "").replace(",", ".");
    return parseFloat(normalized) || 0;
  };

  const formatPrice = (value) => {
    const rounded = Math.round(value * 100) / 100;
    return Number.isInteger(rounded)
      ? String(rounded)
      : rounded.toFixed(1).replace(".", ",");
  };
  const initCounter = (counter) => {
    const decrementBtn = counter.querySelector(".js-decrement");
    const incrementBtn = counter.querySelector(".js-increment");
    const valueEl = counter.querySelector(".product-card__counter__value");
    const priceEl = counter.querySelector(".product-card__counter__price");

    const unitPrice = parsePrice(priceEl.textContent);
    let count = parseInt(valueEl.textContent, 10) || 1;

    const render = () => {
      valueEl.textContent = count;
      priceEl.textContent = formatPrice(unitPrice * count);
    };

    decrementBtn.addEventListener("click", () => {
      if (count > 1) {
        count -= 1;
      } else {
        counter.classList.remove("active");
      }

      render();
    });

    incrementBtn.addEventListener("click", () => {
      count += 1;
      render();
    });

    render();
  };

  document.querySelectorAll(".product-card__counter").forEach(initCounter);
});

// ------------------------------------ reviews----------------------------------------------
function initReviews() {
  document.querySelectorAll(".reviews__item").forEach((item) => {
    const text = item.querySelector(".reviews__item__text");
    const btn = item.querySelector(".reviews__item__toggle");
    if (!text || !btn) return;

    const isClamped = () => text.scrollHeight > text.clientHeight + 1;

    if (isClamped()) {
      btn.classList.add("is-visible");
    }

    btn.addEventListener("click", () => {
      const opened = text.classList.toggle("is-open");
      btn.textContent = opened ? "Свернуть" : "Читать полностью";

      if (!opened) {
        btn.classList.toggle("is-visible", isClamped());
      }
    });
  });
}

window.addEventListener("load", initReviews);

// ---------------------------------register-form----------------------------------------------

Fancybox.bind("[data-fancybox]", {
  closeExisting: true,

  showClass: false,
  hideClass: false,
});

// ------------------------------------password---------------------------------------------

document.addEventListener("DOMContentLoaded", () => {
  const toggleBtns = document.querySelectorAll(".js-password-toggle");

  toggleBtns.forEach((button) => {
    button.addEventListener("click", function () {
      const wrapper = this.closest(".password-wrapper");

      const passwordInput = wrapper.querySelector(".js-password-input");

      const type =
        passwordInput.getAttribute("type") === "password" ? "text" : "password";

      passwordInput.setAttribute("type", type);

      this.classList.toggle("is-visible");
    });
  });
});

// -----------------------------------cookies----------------------------------------------

document.addEventListener("DOMContentLoaded", () => {
  const cookies = document.querySelector(".cookies");

  cookies.querySelector(".cookies__close").addEventListener("click", () => {
    cookies.style.display = "none";
  });
});
