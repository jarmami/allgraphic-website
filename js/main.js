// Allgraphic — Home page interactions

document.addEventListener('DOMContentLoaded', function () {

  /* ---------- Mobile nav toggle ---------- */
  var navToggle = document.getElementById('navToggle');
  var siteNav = document.getElementById('siteNav');

  if (navToggle && siteNav) {
    navToggle.addEventListener('click', function () {
      var isOpen = siteNav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    siteNav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        siteNav.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------- Quote form validation ---------- */
  var form = document.getElementById('quoteForm');
  if (!form) return;

  var submitBtn = document.getElementById('submitBtn');
  var submitLabel = submitBtn.textContent;
  var isSpanish = (document.documentElement.lang || '').indexOf('es') === 0;
  var t = isSpanish ? {
    name: 'Escriba su nombre.',
    email: 'Escriba su correo.',
    emailInvalid: 'Escriba un correo válido.',
    projectType: 'Elija una opción.',
    sending: 'Enviando…'
  } : {
    name: 'Please enter your name.',
    email: 'Please enter your email.',
    emailInvalid: 'Please enter a valid email address.',
    projectType: 'Please select a project type.',
    sending: 'Sending…'
  };
  var successEl = document.getElementById('formSuccess');

  var fields = {
    name: { input: document.getElementById('name'), error: document.getElementById('nameError') },
    email: { input: document.getElementById('email'), error: document.getElementById('emailError') },
    projectType: { input: document.getElementById('projectType'), error: document.getElementById('projectTypeError') }
  };

  function setError(field, message) {
    var wrapper = field.input.closest('.form-field');
    wrapper.classList.add('field-error');
    field.error.textContent = message;
  }

  function clearError(field) {
    var wrapper = field.input.closest('.form-field');
    wrapper.classList.remove('field-error');
    field.error.textContent = '';
  }

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  Object.keys(fields).forEach(function (key) {
    fields[key].input.addEventListener('input', function () {
      clearError(fields[key]);
    });
  });

  var submitError = document.getElementById('formSubmitError');

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    // Honeypot: if filled, silently pretend success (likely a bot)
    var honeypot = document.getElementById('companyWebsite');
    var isHoneypotFilled = honeypot && honeypot.value;

    var valid = true;

    if (!fields.name.input.value.trim()) {
      setError(fields.name, t.name);
      valid = false;
    } else {
      clearError(fields.name);
    }

    if (!fields.email.input.value.trim()) {
      setError(fields.email, t.email);
      valid = false;
    } else if (!isValidEmail(fields.email.input.value.trim())) {
      setError(fields.email, t.emailInvalid);
      valid = false;
    } else {
      clearError(fields.email);
    }

    if (!fields.projectType.input.value) {
      setError(fields.projectType, t.projectType);
      valid = false;
    } else {
      clearError(fields.projectType);
    }

    if (!valid) return;

    if (submitError) submitError.hidden = true;
    submitBtn.disabled = true;
    submitBtn.textContent = t.sending;

    var formFields = document.getElementById('formFields');

    function showSuccess() {
      form.reset();
      if (formFields) formFields.hidden = true;
      submitBtn.disabled = false;
      submitBtn.textContent = submitLabel;
      if (successEl) successEl.hidden = false;
    }

    function showError() {
      submitBtn.disabled = false;
      submitBtn.textContent = submitLabel;
      if (submitError) submitError.hidden = false;
    }

    if (isHoneypotFilled) {
      // Don't actually send bot submissions, but keep the UX identical.
      setTimeout(showSuccess, 400);
      return;
    }

    fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { 'Accept': 'application/json' }
    })
      .then(function (res) { return res.json(); })
      .then(function (data) {
        if (data && data.ok) {
          showSuccess();
          // TODO: fire the conversion event (Meta Pixel + Conversions API)
          // once that integration is set up.
        } else {
          showError();
        }
      })
      .catch(showError);
  });
});
