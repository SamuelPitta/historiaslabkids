
// JavaScript
const imagem = document.getElementById('minhaImagem');
const video = document.getElementById('videoArvore');

imagem.addEventListener('mouseenter', () => {
  video.style.display = 'block';  // Mostra o vídeo
  video.play();                   // Começa a reproduzir o vídeo
});

imagem.addEventListener('mouseleave', () => {
  video.pause();                  // Pausa o vídeo
  video.style.display = 'none';  // Esconde o vídeo
  video.currentTime = 0;          // Volta o vídeo para o início
});
const botaoSom = document.getElementById('botaoSom');
botaoSom.addEventListener('click', () => {
  videoArvore.muted = false;
  videoArvore.volume = 1; // Ajusta volume máximo
  videoArvore.play();
     video.play(); 
});
