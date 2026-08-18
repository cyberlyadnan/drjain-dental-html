/* Appointment & contact form validation — vanilla JS */

(function () {
  'use strict';

  const d = window.clinicData;
  const appointments = [];

  function validateField(field) {
    const val = field.value.trim();
    const type = field.dataset.validate || field.type;
    const required = field.hasAttribute('required');
    let error = '';

    if (required && !val) {
      error = 'This field is required.';
    } else if (val) {
      if (type === 'email') {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!re.test(val)) error = 'Please enter a valid email address.';
      } else if (type === 'tel' || type === 'phone') {
        const re = /^[+]?[\d\s\-()]{8,15}$/;
        if (!re.test(val)) error = 'Please enter a valid phone number.';
      } else if (type === 'date') {
        const selected = new Date(val);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        if (selected < today) error = 'Please select a future date.';
      }
    }
    const group = field.closest('.form-group');
    if (group) {
      group.classList.toggle('has-error', !!error);
      field.classList.toggle('error', !!error);
      const errEl = group.querySelector('.form-error');
      if (errEl) errEl.textContent = error;
    }
    return !error;
  }

  function setupForm(formId, successMsg) {
    const form = document.getElementById(formId);
    if (!form) return;

    const fields = form.querySelectorAll('.form-control');

    fields.forEach(field => {
      field.addEventListener('blur', () => validateField(field));
      field.addEventListener('input', () => {
        const group = field.closest('.form-group');
        if (group && group.classList.contains('has-error')) validateField(field);
      });
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      let valid = true;
      fields.forEach(field => { if (!validateField(field)) valid = false; });

      if (!valid) {
        window.showToast && window.showToast('Please correct the highlighted fields.', 'bi-exclamation-circle');
        return;
      }

      // Collect data (prepared for future PHP integration)
      const data = {};
      fields.forEach(f => { data[f.name] = f.value.trim(); });
      appointments.push(data);

      // Show success state
      form.style.display = 'none';
      const successEl = document.getElementById(formId + '-success');
      if (successEl) {
        successEl.classList.remove('hidden');
        successEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      window.showToast && window.showToast(successMsg || 'Appointment request received.');
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    setupForm('appointment-form', 'Appointment request received. We will contact you shortly.');
    setupForm('contact-form', 'Message sent. We will get back to you soon.');

    // Populate service select
    const serviceSelect = document.getElementById('service-select');
    if (serviceSelect && d) {
      const services = [];
      if (d.dentalServices) services.push(...d.dentalServices.map(s => s.name));
      if (d.aestheticServices) services.push(...d.aestheticServices.map(s => s.name));
      serviceSelect.innerHTML = '<option value="">Select a treatment</option>' +
        services.map(s => `<option value="${s}">${s}</option>`).join('');
    }

    // Populate clinic select
    const clinicSelect = document.getElementById('clinic-select');
    if (clinicSelect && d && d.locations) {
      clinicSelect.innerHTML = '<option value="">Select a clinic</option>' +
        d.locations.map(l => `<option value="${l.name}">${l.name}</option>`).join('');
    }

    // Set min date to today
    const dateField = document.getElementById('preferred-date');
    if (dateField) {
      const today = new Date().toISOString().split('T')[0];
      dateField.min = today;
    }
  });
})();
