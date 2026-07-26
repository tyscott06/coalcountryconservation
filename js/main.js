document.getElementById('year').textContent = new Date().getFullYear();
document.querySelectorAll('.nav-toggle').forEach(btn => {
  btn.addEventListener('click', () => {
    const links = btn.nextElementSibling;
    links.style.display = links.style.display === 'flex' ? 'none' : 'flex';
    links.style.flexDirection = 'column';
    links.style.gap = '12px';
    links.style.position = 'absolute';
    links.style.right = '20px';
    links.style.top = '60px';
    links.style.background = 'white';
    links.style.padding = '16px';
    links.style.border = '1px solid #e3dfd9';
    links.style.borderRadius = '12px';
  });
});
