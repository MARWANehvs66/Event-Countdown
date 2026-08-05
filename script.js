let deferredPrompt;
const installBtn = document.getElementById('installBtn');

window.addEventListener('beforeinstallprompt', (e) => {
  // منع النافذة التلقائية من الظهور فوراً
  e.preventDefault();
  deferredPrompt = e;
  // إظهار الزرار الخاص بك للمستخدم
  installBtn.style.display = 'block';
});

installBtn.addEventListener('click', async () => {
  if (deferredPrompt) {
    // إظهار نافذة التثبيت الرسمية عند الضغط على الزر
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      console.log('تم التثبيت بنجاح');
    }
    deferredPrompt = null;
    installBtn.style.display = 'none';
  }
});