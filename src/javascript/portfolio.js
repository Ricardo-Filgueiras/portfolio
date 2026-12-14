// Controle acessível do menu mobile (sem dependências externas)
const initMobileNav = () => {
  const toggleButton = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('site-nav');

  if (!toggleButton || !navMenu) return;

  const setMenuState = (isOpen) => {
    toggleButton.setAttribute('aria-expanded', String(isOpen));
    toggleButton.setAttribute(
      'aria-label',
      isOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'
    );
    navMenu.classList.toggle('is-open', isOpen);
  };

  toggleButton.addEventListener('click', () => {
    const isCurrentlyOpen = toggleButton.getAttribute('aria-expanded') === 'true';
    setMenuState(!isCurrentlyOpen);
  });

  navMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      setMenuState(false);
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navMenu.classList.contains('is-open')) {
      setMenuState(false);
      toggleButton.focus();
    }
  });
};

document.addEventListener('DOMContentLoaded', initMobileNav);
