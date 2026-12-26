document.addEventListener('DOMContentLoaded', function () {
  var menuButton = document.getElementById('menu-button');
  var siteNav = document.getElementById('site-nav');
  var yearElements = document.querySelectorAll('[data-year]');

  for (var y = 0; y < yearElements.length; y++) {
    yearElements[y].textContent = new Date().getFullYear();
  }

  if (menuButton && siteNav) {
    menuButton.addEventListener('click', function () {
      var isOpen = siteNav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      menuButton.textContent = isOpen ? 'Fermer' : 'Menu';
    });
  }

  var contactForm = document.getElementById('contact-form');
  var contactStatus = document.getElementById('contact-status');

  if (contactForm && contactStatus) {
    contactForm.addEventListener('submit', function (event) {
      var name = document.getElementById('name').value.trim();
      var email = document.getElementById('email').value.trim();
      var message = document.getElementById('message').value.trim();

      if (name === '' || email === '' || message === '') {
        event.preventDefault();
        contactStatus.textContent = 'Merci de remplir les champs obligatoires avant l’envoi.';
        return;
      }

      contactStatus.textContent = 'Votre logiciel de messagerie va préparer le message.';
    });
  }

  var quizForm = document.getElementById('quiz-form');
  var quizResult = document.getElementById('quiz-result');
  var scoreTitle = document.getElementById('score-title');
  var scoreText = document.getElementById('score-text');
  var correctionList = document.getElementById('correction-list');

  if (quizForm && quizResult) {
    var correctAnswers = {
      q1: 'b',
      q2: 'a',
      q3: 'c',
      q4: 'b',
      q5: 'a',
      q6: 'c',
      q7: 'b',
      q8: 'a',
      q9: 'c',
      q10: 'b'
    };

    var answersText = [
      'HTML décrit la structure de la page.',
      'CSS signifie Cascading Style Sheets.',
      'JavaScript rend la page interactive côté navigateur.',
      'Une balise sémantique décrit le rôle du contenu.',
      'Une media query adapte le style à la taille de l’écran.',
      'Un formulaire utilise notamment la balise form.',
      'Le DOM représente la structure du document manipulable par JavaScript.',
      'Une feuille CSS externe est liée avec link.',
      'Une liste non ordonnée utilise ul.',
      'Un événement click réagit à un clic de l’utilisateur.'
    ];

    quizForm.addEventListener('submit', function (event) {
      event.preventDefault();
      var score = 0;
      var correction = '';

      for (var question in correctAnswers) {
        var selected = quizForm.querySelector('input[name="' + question + '"]:checked');
        if (selected && selected.value === correctAnswers[question]) {
          score++;
        }
      }

      for (var i = 0; i < answersText.length; i++) {
        correction += '<li>' + answersText[i] + '</li>';
      }

      scoreTitle.textContent = 'Résultat : ' + score + ' / 10';
      scoreText.textContent = score >= 5 ? 'Bravo, les bases sont bien maîtrisées.' : 'Relisez les notions puis réessayez pour progresser.';
      correctionList.innerHTML = correction;
      quizResult.classList.add('visible');
      quizResult.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }
});
