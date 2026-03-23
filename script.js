// Adicionar efeitos extras
document.addEventListener('DOMContentLoaded', function() {
    // Efeito de ripple ao clicar
    const links = document.querySelectorAll('.link-item');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const ripple = document.createElement('div');
            ripple.classList.add('ripple');
            
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            
            this.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });

    // Log para verificar se tudo está funcionando
    console.log('Página carregada com sucesso! 🚀');
});


// Fazer o personagem seguir o mouse
document.addEventListener('mousemove', function(e) {
    const mascot = document.getElementById('mascot');
    if (!mascot) return;
    
    const x = e.clientX - 50; // Centraliza
    const y = e.clientY - 50;
    
    mascot.style.left = x + 'px';
    mascot.style.top = y + 'px';
    
    // Efeito de rotação suave
    mascot.style.transform = `rotate(${e.clientX / 10}deg)`;
});