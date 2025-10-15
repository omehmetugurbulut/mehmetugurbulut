// Temel etkileşimler: geçerli gezinmeyi işaretleme, basit form doğrulaması ve mailto geri dönüşü
document.addEventListener('DOMContentLoaded', ()=>{
  const navLinks = document.querySelectorAll('.nav a');
  navLinks.forEach(a=>{
    if(location.pathname.endsWith(a.getAttribute('href')) || (location.pathname.endsWith('/') && a.getAttribute('href')==='index.html')){
      a.classList.add('active');
    }
  });
});

function handleContactSubmit(e){
  e.preventDefault();
  const name = document.getElementById('c_name').value.trim();
  const email = document.getElementById('c_email').value.trim();
  const message = document.getElementById('c_message').value.trim();
  const msgEl = document.getElementById('formMsg');
  if(!name || !email || !message){ msgEl.style.display='block'; msgEl.textContent='Lütfen tüm alanları doldurun.'; return false;}
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){ msgEl.style.display='block'; msgEl.textContent='Geçerli bir e-posta girin.'; return false;}
  const subject = encodeURIComponent('Web Sitesi Mesajı — ' + name);
  const body = encodeURIComponent('İsim: ' + name + '\nE-posta: ' + email + '\n\nMesaj:\n' + message);
  window.location.href = 'mailto:mehmetugurbulut@hotmail.com,emrullah.grlt@hotmail.com?subject=' + subject + '&body=' + body;
  msgEl.style.display='block'; msgEl.textContent='E-posta uygulamanız açıldıysa mesajınız hazırlandı. Alternatif: mehmetugurbulut@hotmail.com';
  return false;
}