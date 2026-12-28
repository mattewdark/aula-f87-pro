// Drag-to-rotate preview for the virtual keyboard. No eval or dynamic code execution.
const targets = [
  { el: document.querySelector('.kbbody'), rx: 22, ry: 0, rz: -7, perspective: 1200 },
  { el: document.querySelector('.kbwrap'), rx: 12, ry: 0, rz: 0, perspective: 1100 },
  { el: document.querySelector('.draw-board'), rx: 10, ry: 0, rz: 0, perspective: 1100 },
];
for (const item of targets) {
  if (!item.el) continue;
  let down = false, moved = false, startX = 0, startY = 0, baseX = 0, baseY = 0;
  const apply = () => {
    if (item.el.classList.contains('kbbody')) {
      item.el.style.transform = `perspective(${item.perspective}px) rotateX(${item.rx}deg) rotateY(${item.ry}deg) rotateZ(${item.rz}deg)`;
    } else {
      const keyboard = item.el.classList.contains('kbwrap') ? item.el.querySelector('.kbd') : item.el;
      if (keyboard) keyboard.style.transform = `perspective(${item.perspective}px) rotateX(${item.rx}deg) rotateY(${item.ry}deg)`;
    }
  };
  item.el.addEventListener('pointerdown', e => {
    if (e.button !== 0) return;
    down = true; moved = false; startX = e.clientX; startY = e.clientY;
    baseX = item.rx; baseY = item.ry;
    item.el.classList.add('is-rotating');
    item.el.setPointerCapture?.(e.pointerId);
  });
  item.el.addEventListener('pointermove', e => {
    if (!down) return;
    const dx = e.clientX - startX, dy = e.clientY - startY;
    if (Math.abs(dx) + Math.abs(dy) > 4) moved = true;
    if (!moved) return;
    item.ry = Math.max(-45, Math.min(45, baseY + dx * .45));
    item.rx = Math.max(-8, Math.min(55, baseX - dy * .35));
    apply();
  });
  const stop = () => { down = false; item.el.classList.remove('is-rotating'); };
  item.el.addEventListener('pointerup', stop);
  item.el.addEventListener('pointercancel', stop);
  item.el.addEventListener('lostpointercapture', stop);
  apply();
}
