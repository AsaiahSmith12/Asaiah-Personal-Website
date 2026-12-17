/*
 * Asaiah Smith — CST-120 Milestone 7 interactions.
 * Dependencies: jQuery 3.7.1, Bootstrap 5.3.3 bundle, and AOS 2.3.4 (CDN; licenses in README.md).
 * This file contains shared progressive enhancement and validation logic only.
 */
$(function () {
  // jQuery hide/show: slideToggle reveals or hides the quick tip without reloading the page.
  $('#tip-toggle').on('click', function () {
    const $tip = $('#quick-tip');
    const willExpand = $(this).attr('aria-expanded') !== 'true';
    $tip.stop(true, true).slideToggle(180);
    // Keep the visual state, accessible state, and live announcement synchronized.
    $(this).attr('aria-expanded', String(willExpand));
    $(this).text(willExpand ? 'Hide quick tip' : 'Show quick tip');
    $('#interaction-status').text(willExpand ? 'The quick tip is visible.' : 'The quick tip is hidden.');
  });

  // Toggle a reusable focus class instead of repeatedly rewriting inline styles.
  $('#highlight-toggle').on('click', function () {
    const isOn = !$('body').hasClass('focus-mode');
    $('body').toggleClass('focus-mode', isOn);
    $(this).attr('aria-pressed', String(isOn));
    $(this).text(isOn ? 'Remove highlight' : 'Highlight key information');
    $('#interaction-status').text(isOn ? 'Key information is highlighted.' : 'Standard page styling is restored.');
  });

  // Bootstrap validation: required controls and type=email are checked in the browser.
  // Invalid forms stay on the page and receive .was-validated for visible feedback.
  // Valid forms proceed with their normal POST request; this script never stores field values.
  document.querySelectorAll('form.needs-validation').forEach(function (form) {
    form.addEventListener('submit', function (event) {
      if (!form.checkValidity()) {
        event.preventDefault();
        event.stopPropagation();
      }
      form.classList.add('was-validated');
    });
  });

  // AOS scroll reveals are optional and disabled when reduced motion is requested.
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (window.AOS && !reduceMotion) {
    document.documentElement.classList.add('aos-enabled');
    AOS.init({ duration: 550, once: true, offset: 60 });
  }
});
