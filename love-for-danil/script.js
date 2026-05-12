function showNextMessage() {
    const nextMessage = document.getElementById('next-message');
    const button = document.querySelector('.love-button');
    
    // Меняем текст кнопки
    button.textContent = 'Спасибо, что ответил! ❤️';
    button.disabled = true;
    button.style.background = '#27ae60';
    
    // Показываем следующее сообщение
    nextMessage.classList.remove('hidden');
    
    // Добавляем анимацию появления
    nextMessage.style.animation = 'fadeIn 1s ease-out';
}

// Добавляем эффект появления сердца при загрузке
document.addEventListener('DOMContentLoaded', function() {
    const heart = document.querySelector('.heart');
    heart.style.opacity = '0';
    setTimeout(() => {
        heart.style.transition = 'opacity 1s';
        heart.style.opacity = '1';
    }, 500);
});
