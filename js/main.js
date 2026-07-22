  // Simple intersection observer for scroll animations
  document.addEventListener("DOMContentLoaded", function() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.animationPlayState = 'running';
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    
    document.querySelectorAll('.animate-up').forEach((el) => {
      el.style.animationPlayState = 'paused';
      observer.observe(el);
    });

    // WhatsApp dynamic links with product details
    const waNumber = "9647756669097";
    document.querySelectorAll('.product').forEach(product => {
      const btn = product.querySelector('.order-btn');
      if(btn) {
        const title = product.querySelector('h3').innerText.trim();
        const price = product.querySelector('.price').innerText.replace('د.ع', '').trim() + ' د.ع';
        
        // استخراج رابط الصورة
        const imgPath = product.querySelector('img').getAttribute('src');
        const fullImgUrl = new URL(imgPath, window.location.href).href;
        
        // رسالة خالية من الإيموجيز لتجنب أي مشاكل بالترميز
        const message = `مرحباً مدلل بيبي سبا،\nأود طلب الفستان التالي:\nالاسم: ${title}\nالسعر: ${price}\nرابط صورة الفستان: ${fullImgUrl}`;
        
        btn.href = `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`;
      }
    });
  });
