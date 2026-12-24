// โหลดใน <head> เพื่อให้สีถูกตั้งก่อนหน้าเว็บแสดง ค่าเริ่มต้นคือโหมดสว่าง
const root = document.documentElement;
try { root.dataset.theme = localStorage.getItem('theme') === 'dark' ? 'dark' : 'light'; } catch { root.dataset.theme = 'light'; }
addEventListener('DOMContentLoaded', () => {
  const form = document.querySelector('.theme');
  form.elements.theme.value = root.dataset.theme;
  form.addEventListener('change', () => {
    root.dataset.theme = form.elements.theme.value;
    try { localStorage.setItem('theme', root.dataset.theme); } catch {}
  });
});
