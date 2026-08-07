/* js/contact.js */
// ===== Contact Page: Form Validation, Map, Live Chat =====
document.addEventListener('DOMContentLoaded', () => {
  initContactPage();
});

function initContactPage() {
  const form = document.querySelector('.contact-form form');
  const faqToggles = document.querySelectorAll('.faq-toggle');
  const chatBtn = document.querySelector('.live-chat-toggle');
  const chatWindow = document.querySelector('.live-chat-window');
  const chatClose = document.querySelector('.live-chat-close');
  const chatInput = document.querySelector('.live-chat-input');
  const chatMessages = document.querySelector('.live-chat-messages');
  const mapIframe = document.querySelector('.map-wrapper iframe');
  
  // ===== Form Validation & Submit =====
  if (form) {
    const fields = form.querySelectorAll('.form-input, .form-textarea, .form-select');
    
    fields.forEach(field => {
      field.addEventListener('blur', () => validateField(field));
      field.addEventListener('input', () => clearError(field));
    });
    
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      let isValid = true;
      fields.forEach(field => { if (!validateField(field)) isValid = false; });
      
      if (!isValid) {
        const firstError = form.querySelector('.form-group.has-error .form-input, .form-group.has-error .form-textarea');
        firstError?.focus();
        return;
      }
      
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalHTML = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i data-lucide="loader" class="animate-spin"></i> กำลังส่ง...';
      lucide.createIcons();
      
      // Simulate Formspree/Netlify/EmailJS submit
      try {
        // const formData = new FormData(form);
        // await fetch('https://formspree.io/f/your-id', { method: 'POST', body: formData, headers: { 'Accept': 'application/json' } });
        await new Promise(r => setTimeout(r, 1500)); // Simulate network
        
        showToast('ส่งข้อความสำเร็จ! เราจะติดต่อกลับโดยเร็วที่สุด', 'success');
        form.reset();
        fields.forEach(f => f.classList.remove('has-value'));
      } catch (err) {
        showToast('เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง', 'error');
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalHTML;
        lucide.createIcons();
      }
    });
    
    // Float label effect
    fields.forEach(field => {
      field.addEventListener('input', () => field.classList.toggle('has-value', field.value.trim() !== ''));
      if (field.value.trim() !== '') field.classList.add('has-value');
    });
  }
  
  function validateField(field) {
    const group = field.closest('.form-group');
    const value = field.value.trim();
    let valid = true;
    let message = '';
    
    if (field.hasAttribute('required') && !value) {
      valid = false; message = 'กรุณากรอกข้อมูลนี้';
    } else if (field.type === 'email' && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      valid = false; message = 'รูปแบบอีเมลไม่ถูกต้อง';
    } else if (field.type === 'tel' && value && !/^[0-9\s\-+()]{9,}$/.test(value)) {
      valid = false; message = 'เบอร์โทรศัพท์ไม่ถูกต้อง';
    }
    
    group.classList.toggle('has-error', !valid);
    const errorEl = group.querySelector('.form-error');
    if (errorEl) errorEl.textContent = message;
    
    return valid;
  }
  
  function clearError(field) {
    const group = field.closest('.form-group');
    if (group.classList.contains('has-error')) {
      validateField(field); // Re-validate on input
    }
  }
  
  // ===== FAQ Accordion =====
  faqToggles.forEach(toggle => {
    toggle.addEventListener('click', () => {
      const item = toggle.closest('.faq-item');
      const content = item.querySelector('.faq-content');
      const isOpen = item.classList.contains('open');
      
      // Close others (optional: remove for multi-open)
      document.querySelectorAll('.faq-item.open').forEach(openItem => {
        if (openItem !== item) {
          openItem.classList.remove('open');
          openItem.querySelector('.faq-content').style.maxHeight = 0;
          openItem.querySelector('.faq-toggle').setAttribute('aria-expanded', 'false');
        }
      });
      
      item.classList.toggle('open', !isOpen);
      toggle.setAttribute('aria-expanded', !isOpen);
      content.style.maxHeight = isOpen ? 0 : content.scrollHeight + 'px';
    });
  });
  
  // ===== Live Chat UI (Mock) =====
  if (chatBtn && chatWindow) {
    chatBtn.addEventListener('click', () => toggleChat(true));
    chatClose?.addEventListener('click', () => toggleChat(false));
    
    function toggleChat(open) {
      chatWindow.classList.toggle('open', open);
      chatBtn.setAttribute('aria-expanded', open);
      if (open) setTimeout(() => chatInput?.focus(), 300);
    }
    
    chatInput?.addEventListener('keypress', (e) => {
      if (e.key === 'Enter' && chatInput.value.trim()) sendChatMessage(chatInput.value.trim());
    });
    
    function sendChatMessage(text) {
      addChatMessage(text, 'user');
      chatInput.value = '';
      
      // Bot reply simulation
      setTimeout(() => {
        const replies = [
          'ขอบคุณที่ติดต่อครับ ทีมงานจะตอบกลับภายในไม่กี่นาทีครับ 🌿',
          'สวัสดีครับ มีอะไรให้ช่วยไหมครับ? ☕️',
          'ขออภัยครับ ทีมงานกำลังให้บริการลูกค้าคนอื่นอยู่ โปรดรอสักครู่นะครับ 🍃'
        ];
        addChatMessage(replies[Math.floor(Math.random() * replies.length)], 'bot');
      }, 1000 + Math.random() * 1000);
    }
    
    function addChatMessage(text, sender) {
      const msg = document.createElement('div');
      msg.className = `chat-message ${sender}`;
      msg.innerHTML = `
        <div class="chat-avatar"><i data-lucide="${sender === 'bot' ? 'bot' : 'user'}"></i></div>
        <div class="chat-bubble">${text}</div>
      `;
      chatMessages.appendChild(msg);
      lucide.createIcons({ nodes: [msg] });
      chatMessages.scrollTop = chatMessages.scrollHeight;
    }
  }
  
  // ===== Map Interaction =====
  if (mapIframe) {
    // Prevent scroll zoom until clicked
    mapIframe.style.pointerEvents = 'none';
    mapIframe.parentElement.addEventListener('click', () => mapIframe.style.pointerEvents = 'auto');
    mapIframe.addEventListener('mouseleave', () => mapIframe.style.pointerEvents = 'none');
  }
  
  // ===== Toast Notification =====
  function showToast(message, type = 'info') {
    const container = getOrCreateToastContainer();
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
      <i data-lucide="${type === 'success' ? 'check-circle' : type === 'error' ? 'alert-circle' : 'info'}"></i>
      <span>${message}</span>
      <button class="toast-close"><i data-lucide="x"></i></button>
    `;
    lucide.createIcons({ nodes: [toast] });
    container.appendChild(toast);
    
    requestAnimationFrame(() => toast.classList.add('show'));
    
    toast.querySelector('.toast-close').addEventListener('click', () => removeToast(toast));
    setTimeout(() => removeToast(toast), 5000);
  }
  
  function getOrCreateToastContainer() {
    let container = document.querySelector('.toast-container');
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container';
      document.body.appendChild(container);
    }
    return container;
  }
  
  function removeToast(toast) {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }
  
  // Add toast styles dynamically if not in CSS
  if (!document.querySelector('#toast-styles')) {
    const style = document.createElement('style');
    style.id = 'toast-styles';
    style.textContent = `
      .toast-container { position: fixed; bottom: 2rem; right: 2rem; z-index: 10000; display: flex; flex-direction: column; gap: 0.5rem; pointer-events: none; }
      .toast { display: flex; align-items: center; gap: 0.75rem; padding: 1rem 1.5rem; background: var(--color-surface); border: 1px solid var(--color-border); border-radius: var(--radius-lg); box-shadow: var(--shadow-lg); transform: translateX(150%); opacity: 0; transition: all 0.4s var(--ease-out-expo); pointer-events: auto; min-width: 280px; max-width: 400px; }
      .toast.show { transform: translateX(0); opacity: 1; }
      .toast-success { border-left: 4px solid #27ae60; }
      .toast-error { border-left: 4px solid #c0392b; }
      .toast-info { border-left: 4px solid var(--color-primary); }
      .toast i { width: 20px; height: 20px; flex-shrink: 0; }
      .toast-success i { color: #27ae60; }
      .toast-error i { color: #c0392b; }
      .toast-close { background: none; border: none; padding: 0; color: var(--color-text-muted); margin-left: auto; opacity: 0.6; transition: opacity 0.2s; }
      .toast-close:hover { opacity: 1; }
      .live-chat-toggle { position: fixed; bottom: 5rem; right: 1.5rem; z-index: 900; }
      .live-chat-window { position: fixed; bottom: 5rem; right: 1.5rem; width: 360px; height: 480px; background: var(--color-surface); border: 1px solid var(--color-border); border-radius: var(--radius-xl); box-shadow: var(--shadow-lg); display: flex; flex-direction: column; transform: translateY(20px) scale(0.95); opacity: 0; visibility: hidden; transition: all 0.3s var(--ease-out-expo); z-index: 900; overflow: hidden; }
      .live-chat-window.open { transform: translateY(0) scale(1); opacity: 1; visibility: visible; }
      .live-chat-header { padding: 1rem 1.5rem; border-bottom: 1px solid var(--color-border); display: flex; align-items: center; justify-content: space-between; background: var(--color-bg-alt); }
      .live-chat-messages { flex: 1; padding: 1rem; overflow-y: auto; display: flex; flex-direction: column; gap: 1rem; }
      .chat-message { display: flex; gap: 0.5rem; max-width: 85%; }
      .chat-message.bot { align-self: flex-start; }
      .chat-message.user { align-self: flex-end; flex-direction: row-reverse; }
      .chat-avatar { width: 32px; height: 32px; border-radius: 50%; background: var(--color-primary); color: var(--color-cream); display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
      .chat-avatar i { width: 16px; height: 16px; }
      .chat-bubble { padding: 0.75rem 1rem; border-radius: var(--radius-lg); font-size: var(--fs-clamp-sm); line-height: var(--lh-normal); }
      .chat-message.bot .chat-bubble { background: var(--color-bg-alt); color: var(--color-text); border-bottom-left-radius: 4px; }
      .chat-message.user .chat-bubble { background: var(--color-primary); color: var(--color-cream); border-bottom-right-radius: 4px; }
      .live-chat-input-area { padding: 1rem; border-top: 1px solid var(--color-border); display: flex; gap: 0.5rem; }
      .live-chat-input { flex: 1; padding: 0.75rem 1rem; border: 1px solid var(--color-border); border-radius: var(--radius-full); font-size: var(--fs-clamp-sm); }
      .live-chat-input:focus { border-color: var(--color-border-focus); box-shadow: var(--focus-ring); }
      .animate-spin { animation: spin 1s linear infinite; }
      @keyframes spin { from { transform: rotate(0); } to { transform: rotate(360deg); } }
    `;
    document.head.appendChild(style);
  }
}