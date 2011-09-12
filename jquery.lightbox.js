/**
 * jquery.lightbox - minimal gallery lightbox, 2011.
 * Usage: $("a[data-lightbox]").lightbox({ speed: 200 });
 */
(function ($) {
  "use strict";

  var defaults = { speed: 200, overlay: 0.7 };
  var $ov, $st, items, idx;

  function overlay() {
    return $("<div id='lb-overlay'></div>").css({
      position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
      background: "#000", opacity: 0, cursor: "pointer",
      zIndex: 9998
    });
  }

  function stage() {
    return $("<div id='lb-stage'></div>").css({
      position: "fixed", top: "50%", left: "50%",
      transform: "translate(-50%,-50%)",
      zIndex: 9999, display: "none"
    });
  }

  function close() {
    $ov.fadeOut(defaults.speed);
    $st.fadeOut(defaults.speed);
  }

  function show(i) {
    idx = i;
    var src = items.eq(i).attr("href");
    $st.empty()
      .append($("<img>").attr("src", src))
      .fadeIn(defaults.speed);
  }

  $.fn.lightbox = function (opts) {
    var o = $.extend({}, defaults, opts);
    return this.on("click", function (e) {
      e.preventDefault();
      items = $(this).parent().find("[data-lightbox]");
      idx = items.index(this);
      if (!$ov) { $ov = overlay(); $("body").append($ov); }
      if (!$st) { $st = stage();  $("body").append($st); }
      $ov.css({ display: "block" })
         .animate({ opacity: o.overlay }, o.speed);
      $ov.unbind("click").on("click", close);
      show(idx);
    });
  };
})(jQuery);
