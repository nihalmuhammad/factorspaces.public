// Progressive enhancement: without JavaScript the enquiry links open the visitor's email app.
const contactDialog = document.querySelector('#contact-dialog');
const enquiryForm = document.querySelector('#enquiry-form');

if (contactDialog && enquiryForm) {
  const submitButton = enquiryForm.querySelector('[type="submit"]');
  // Order matters: "Menu Player" must match before the plain "Dunch" key.
  const subjectToService = [
    ['FactorPOS', 'FactorPOS'],
    ['Menu Player', 'Dunch Menu Player'],
    ['Dunch', 'Dunch setup'],
    ['WhatsApp', 'WhatsApp Business store'],
    ['Google', 'Google Business Profile'],
    ['AI SEO', 'AI SEO for restaurants'],
    ['prototyp', 'Hardware and software prototyping'],
  ];

  if (typeof contactDialog.showModal === 'function') {
    document.querySelectorAll('a[data-enquire]').forEach(link => {
      link.addEventListener('click', event => {
        event.preventDefault();
        const subject = new URL(link.href).searchParams.get('subject') || '';
        const match = subjectToService.find(([key]) => subject.includes(key));
        enquiryForm.elements.service.value = match ? match[1] : 'General enquiry';
        contactDialog.showModal();
      });
    });
    contactDialog.querySelector('.dialog-close').addEventListener('click', () => contactDialog.close());
  }

  enquiryForm.addEventListener('submit', () => {
    enquiryForm.elements._subject.value = `FactorSpaces enquiry: ${enquiryForm.elements.service.value}`;
    submitButton.textContent = 'Sending…';
  });
  window.addEventListener('pageshow', () => { submitButton.textContent = 'Send enquiry'; });
}
