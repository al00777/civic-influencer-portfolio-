document.querySelectorAll('.scene').forEach(storyboard => {
  const transcript = storyboard.querySelector('.scene-transcript');
  const scenes = Array.from(transcript.querySelectorAll('li'), item => item.textContent);
  const screen = storyboard.querySelector('.scene-screen');
  const nextButton = storyboard.querySelector('.advance');
  let currentScene = 0;

  function showScene() {
    screen.textContent = `${currentScene + 1} / ${scenes.length} · ${scenes[currentScene]}`;
    nextButton.textContent = currentScene === scenes.length - 1
      ? 'Restart storyboard'
      : 'Next scene';
  }

  if (scenes.length === 0) return;
  nextButton.addEventListener('click', () => {
    currentScene = (currentScene + 1) % scenes.length;
    showScene();
  });

  showScene();
  transcript.hidden = true;
  screen.hidden = false;
  nextButton.hidden = scenes.length === 1;
});
