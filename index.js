/* ==========================================================================
   VedaSpice - Interactive Scripts & Animations
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize AOS (Animate On Scroll)
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 800,
      easing: 'ease-out-cubic',
      once: true,
      offset: 60
    });
  }

  // 2. Sticky Navbar Scroll Effect & Back to Top Button
  const navbar = document.querySelector('.main-navbar');
  const backToTop = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    if (navbar) {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }

    if (backToTop) {
      if (window.scrollY > 300) {
        backToTop.style.display = 'inline-flex';
      } else {
        backToTop.style.display = 'none';
      }
    }
  });

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 3. Product Category Filter (on product.html)
  const filterBtns = document.querySelectorAll('.filter-btn');
  const productItems = document.querySelectorAll('.product-item');

  if (filterBtns.length > 0 && productItems.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active', 'btn-gradient'));
        filterBtns.forEach(b => b.classList.add('btn-outline-secondary'));
        btn.classList.remove('btn-outline-secondary');
        btn.classList.add('active', 'btn-gradient');

        const filter = btn.getAttribute('data-filter');
        productItems.forEach(item => {
          const category = item.getAttribute('data-category');
          if (filter === 'all' || category === filter) {
            item.style.display = 'block';
            item.classList.add('animate__animated', 'animate__fadeInUp');
          } else {
            item.style.display = 'none';
          }
        });
      });
    });
  }

  // 4. Contact Form Submission Handler -> WhatsApp Redirect
  const contactForms = document.querySelectorAll('.contact-form-js');
  contactForms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const inputs = form.querySelectorAll('input, select, textarea');
      const details = [];
      inputs.forEach(input => {
        const val = input.value.trim();
        if (val) {
          const label = input.closest('.col-md-6, .col-12')?.querySelector('label')?.textContent.trim() || 'Field';
          details.push(`*${label}:* ${val}`);
        }
      });

      if (details.length > 0) {
        const message = `Hello Golden Orca! New Contact Inquiry:%0A%0A${encodeURIComponent(details.join('\n'))}`;
        window.open(`https://wa.me/918983888185?text=${message}`, '_blank');
      }

      const alertBox = form.querySelector('.form-success-msg');
      if (alertBox) {
        alertBox.classList.remove('d-none');
        form.reset();
        setTimeout(() => {
          alertBox.classList.add('d-none');
        }, 5000);
      }
    });
  });

  // 5. Request Quote Modal -> WhatsApp Redirect
  const quoteForm = document.getElementById('quoteModalForm');
  if (quoteForm) {
    quoteForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('qName').value.trim();
      const email = document.getElementById('qEmail').value.trim();
      const mobile = document.getElementById('qMobile').value.trim();
      const purpose = document.getElementById('qPurpose').value.trim();
      const address = document.getElementById('qAddress').value.trim();

      const message =
        `Hello Golden Orca! I would like to request a quote:%0A%0A` +
        `*Name:* ${encodeURIComponent(name)}%0A` +
        `*Email:* ${encodeURIComponent(email)}%0A` +
        `*Mobile:* ${encodeURIComponent(mobile)}%0A` +
        `*Purpose:* ${encodeURIComponent(purpose)}%0A` +
        `*Address:* ${encodeURIComponent(address)}`;

      const whatsappUrl = `https://wa.me/918983888185?text=${message}`;
      window.open(whatsappUrl, '_blank');

      const modalEl = document.getElementById('quoteModal');
      if (modalEl && typeof bootstrap !== 'undefined') {
        const modalInstance = bootstrap.Modal.getInstance(modalEl);
        if (modalInstance) modalInstance.hide();
      }
      quoteForm.reset();
    });
  }
});
