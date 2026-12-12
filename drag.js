function enableDragging(host, root) {
  let position = {right:16, bottom:12};
  let gesture, movedByUser = false;
  const clamp = (value, max) => Math.max(4, Math.min(value, max - 4));

  function place() {
    const bounds = host.getBoundingClientRect();
    host.style.right = clamp(position.right, innerWidth - bounds.width) + 'px';
    host.style.bottom = clamp(position.bottom, innerHeight - bounds.height) + 'px';
  }
  chrome.storage.local.get('sproutPosition').then(({sproutPosition:p}) => {
    if (!movedByUser && !gesture && Number.isFinite(p?.right) && Number.isFinite(p?.bottom)) {
      position = p;
      place();
    }
  }).catch(()=>{});
  new ResizeObserver(place).observe(host);
  window.addEventListener('resize', place);
  for (const handle of [root.querySelector('#bot'), root.querySelector('section')]) {
    let suppressClick = false;
    handle.addEventListener('pointerdown', event => {
      if (!event.isPrimary || event.button !== 0) return;
      suppressClick = false;
      const target = event.target;
      if (target.closest('input,textarea,select,[contenteditable=true]')) return;
      // Leave native scrollbar tracks available for scrolling.
      if (target.scrollHeight > target.clientHeight || target.scrollWidth > target.clientWidth) {
        const box = target.getBoundingClientRect();
        if (event.clientX >= box.left + target.clientLeft + target.clientWidth ||
            event.clientY >= box.top + target.clientTop + target.clientHeight) return;
      }
      const rect = host.getBoundingClientRect();
      gesture = {id:event.pointerId, x:event.clientX, y:event.clientY,
        right:innerWidth - rect.right, bottom:innerHeight - rect.bottom, moving:false};
      // Capture on the original control so a stationary press still clicks it.
      target.setPointerCapture(event.pointerId);
    });
    handle.addEventListener('pointermove', event => {
      if (gesture?.id !== event.pointerId) return;
      const dx = event.clientX - gesture.x, dy = event.clientY - gesture.y;
      if (!gesture.moving && Math.hypot(dx,dy) < 5) return;
      gesture.moving = movedByUser = true;
      const bounds = host.getBoundingClientRect();
      position = {right:clamp(gesture.right - dx, innerWidth - bounds.width),
        bottom:clamp(gesture.bottom - dy, innerHeight - bounds.height)};
      place();
    });
    function finish(event) {
      if (gesture?.id !== event.pointerId) return;
      suppressClick = gesture.moving;
      gesture = null;
      if (suppressClick) chrome.storage.local.set({sproutPosition:position}).catch(()=>{});
    }
    handle.addEventListener('pointerup', finish);
    handle.addEventListener('lostpointercapture', finish);
    handle.addEventListener('pointercancel', finish);
    handle.addEventListener('dragstart', event => { if (gesture) event.preventDefault(); });
    handle.addEventListener('click', event => {
      if (suppressClick && event.detail) {
        event.preventDefault();
        event.stopImmediatePropagation();
      }
      suppressClick = false;
    }, true);
  }
}
