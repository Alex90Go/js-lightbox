jquery.lightbox
===============

Tiny jQuery lightbox with gallery navigation, 2011.
~90 lines, no dependencies beyond jQuery 1.6.

Use
---

    <a href="big.jpg" data-lightbox><img src="thumb.jpg"></a>
    <script src="jquery.lightbox.js"></script>
    <script>
      $("[data-lightbox]").lightbox({ speed: 200 });
    </script>

Options: { speed: ms, overlay: 0..1 }. See demo.html.
