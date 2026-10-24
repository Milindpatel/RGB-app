/* Pure game logic. Works in the browser (window.ColorGameCore) and Node (require). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.ColorGameCore = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var MODES = { easy: 3, hard: 6 };

  function randomColor(random) {
    var rnd = random || Math.random;
    var channel = function () { return Math.floor(rnd() * 256); };
    return 'rgb(' + channel() + ', ' + channel() + ', ' + channel() + ')';
  }

  /** `count` random colors with no duplicates, so there is exactly one correct square. */
  function generateColors(count, random) {
    var colors = [];
    while (colors.length < count) {
      var c = randomColor(random);
      if (colors.indexOf(c) === -1) colors.push(c);
    }
    return colors;
  }

  function newRound(mode, random) {
    var count = MODES[mode] || MODES.hard;
    var rnd = random || Math.random;
    var colors = generateColors(count, rnd);
    return { colors: colors, target: colors[Math.floor(rnd() * colors.length)], won: false };
  }

  return { MODES: MODES, randomColor: randomColor, generateColors: generateColors, newRound: newRound };
});
