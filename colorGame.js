(function () {
  'use strict';

  var squares = document.querySelectorAll('.square');
  var colorDisplay = document.getElementById('colorDisplay');
  var message = document.getElementById('message');
  var header = document.querySelector('h1');
  var resetButton = document.getElementById('reset');
  var modeButtons = document.querySelectorAll('.mode');

  var mode = 'hard';
  var round;

  function startRound() {
    round = ColorGameCore.newRound(mode);
    colorDisplay.textContent = round.target;
    message.textContent = '';
    resetButton.textContent = 'New Colors';
    header.style.backgroundColor = '';
    squares.forEach(function (square, i) {
      var color = round.colors[i];
      square.hidden = !color;
      square.disabled = false;
      square.style.backgroundColor = color || '';
      square.setAttribute('aria-label', 'Color ' + (i + 1));
    });
  }

  function win() {
    round.won = true;
    message.textContent = 'Correct!';
    resetButton.textContent = 'Play Again?';
    header.style.backgroundColor = round.target;
    squares.forEach(function (square) {
      square.style.backgroundColor = round.target;
      square.disabled = true;
    });
  }

  squares.forEach(function (square, i) {
    square.addEventListener('click', function () {
      if (round.won) return;
      if (round.colors[i] === round.target) {
        win();
      } else {
        square.style.backgroundColor = '';
        square.disabled = true; // fade out the wrong guess
        message.textContent = 'Try Again';
      }
    });
  });

  modeButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      mode = button.dataset.mode;
      modeButtons.forEach(function (b) {
        var on = b === button;
        b.classList.toggle('selected', on);
        b.setAttribute('aria-pressed', String(on));
      });
      startRound();
    });
  });

  resetButton.addEventListener('click', startRound);
  startRound();
})();
