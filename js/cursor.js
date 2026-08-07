/* Forest Haven Cafe — Custom Cursor Module */
/* ใช้แยกหากไม่รวมใน animation.js */

window.ForestHaven = window.ForestHaven || {};

ForestHaven.Cursor = (() => {
  let cursor = null;
  let follower = null;
  let pos = { x: 0, y: 0 };
  let followerPos = { x: 0, y: 0 };
  let isVisible = false;
  let rafId = null;
  const ease = 0.15;
  const followerEase = 0.08;

  const init = () => {
    if (!ForestHaven.config.enableCursor) return;
    
    cursor = document.querySelector('.cursor');
    follower = document.querySelector('.cursor-follower');
    if (!cursor || !follower) return;

    bindEvents();
    startRenderLoop();
  };

  const bindEvents = () => {
    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseenter', onMouseEnter);
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mousedown', onMouseDown);
    document.addEventListener('mouseup', onMouseUp);

    // Interactive elements
    const interactive = 'a, button, .btn, .card, .menu-card, .gallery-item, input, textarea, select, [data-cursor]';
    document.querySelectorAll(interactive).forEach(el => {
      el.addEventListener('mouseenter', () => setState('hover'));
      el.addEventListener('mouseleave', () => setState('default'));
    });

    // Custom cursor types
    document.querySelectorAll('[data-cursor]').forEach(el => {
      el.addEventListener('mouseenter', () => setType(el.dataset.cursor));
      el.addEventListener('mouseleave', () => setType('default'));
    });
  };

  const onMouseMove = (e) => {
    pos.x = e.clientX;
    pos.y = e.clientY;
  };

  const onMouseEnter = () => {
    isVisible = true;
    cursor.style.opacity = '1';
    follower.style.opacity = '1';
  };

  const onMouseLeave = () => {
    isVisible = false;
    cursor.style.opacity = '0';
    follower.style.opacity = '0';
  };

  const onMouseDown = () => cursor.classList.add('cursor--click');
  const onMouseUp = () => cursor.classList.remove('cursor--click');

  const setState = (state) => {
    cursor.classList.toggle('cursor--large', state === 'hover');
  };

  const setType = (type) => {
    cursor.dataset.cursorType = type;
    if (type !== 'default') {
      cursor.style.borderColor = 'var(--color-gold-500)';
      cursor.style.background = 'rgba(245, 158, 11, 0.1)';
    } else {
      cursor.style.borderColor = 'var(--color-forest-500)';
      cursor.style.background = 'transparent';
    }
  };

  const startRenderLoop = () => {
    const render = () => {
      // Main cursor
      followerPos.x += (pos.x - followerPos.x) * ease;
      followerPos.y += (pos.y - followerPos.y) * ease;
      cursor.style.transform = `translate(${followerPos.x}px, ${followerPos.y}px) translate(-50%, -50%)`;

      // Follower (slower)
      const fX = followerPos.x + (pos.x - followerPos.x) * 0.3;
      const fY = followerPos.y + (pos.y - followerPos.y) * 0.3;
      follower.style.transform = `translate(${fX}px, ${fY}px) translate(-50%, -50%)`;

      rafId = requestAnimationFrame(render);
    };
    render();
  };

  const destroy = () => {
    if (rafId) cancelAnimationFrame(rafId);
    document.removeEventListener('mousemove', onMouseMove);
    document.removeEventListener('mouseenter', onMouseEnter);
    document.removeEventListener('mouseleave', onMouseLeave);
    document.removeEventListener('mousedown', onMouseDown);
    document.removeEventListener('mouseup', onMouseUp);
  };

  return { init, destroy };
})();