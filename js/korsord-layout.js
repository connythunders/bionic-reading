/*
 * korsord-layout.js
 * Fristående layoutmotor för korsord (ingen byggprocess, inga moduler).
 * Sätter globalen window.KorsordLayout och exporterar via module.exports i Node.
 *
 * API:
 *   KorsordLayout.normalize(answer) -> string
 *   KorsordLayout.generate(words, options) -> layout
 *     words:   [{ answer, clue }]
 *     options: { attempts = 60, seed, maxSize = 25 }
 *     layout:  { rows, cols, grid, placed, unplaced, across, down }
 */
(function (root) {
  'use strict';

  var ALLOWED = /[A-ZÅÄÖÉÜÆØ]/;

  // Versaler (svensk locale), ta bort allt som inte är tillåtna bokstäver.
  function normalize(answer) {
    if (answer === null || answer === undefined) return '';
    var s = String(answer).trim();
    try {
      s = s.toLocaleUpperCase('sv');
    } catch (e) {
      s = s.toUpperCase();
    }
    var out = '';
    for (var i = 0; i < s.length; i++) {
      var ch = s.charAt(i);
      if (ALLOWED.test(ch)) out += ch;
    }
    return out;
  }

  // Deterministisk PRNG (mulberry32).
  function makeRng(seed) {
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6d2b79f5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // Cellnyckel för gles rutnätskarta (koordinater kan bli negativa).
  var OFF = 4096;
  var WIDTH = 8192;
  function key(r, c) {
    return (r + OFF) * WIDTH + (c + OFF);
  }

  /* ---------- Ett enskilt layoutförsök ---------- */

  function Board(maxSize) {
    this.maxSize = maxSize;
    this.cells = new Map(); // key -> { ch, r, c, across: bool, down: bool }
    this.byLetter = {}; // bokstav -> [cell]
    this.words = []; // { item, row, col, dir }
    this.crossings = 0;
    this.minR = 0; this.maxR = -1; this.minC = 0; this.maxC = -1;
  }

  Board.prototype.get = function (r, c) {
    return this.cells.get(key(r, c));
  };

  // Returnerar antal korsningar om placeringen är giltig, annars -1.
  Board.prototype.check = function (word, r, c, dir) {
    var dr = dir === 'down' ? 1 : 0;
    var dc = dir === 'down' ? 0 : 1;
    var len = word.length;
    var empty = this.words.length === 0;

    // Ruta före start och efter slut måste vara tom.
    if (this.get(r - dr, c - dc)) return -1;
    if (this.get(r + dr * len, c + dc * len)) return -1;

    // Storleksgräns.
    if (!empty) {
      var nMinR = Math.min(this.minR, r);
      var nMaxR = Math.max(this.maxR, r + dr * (len - 1));
      var nMinC = Math.min(this.minC, c);
      var nMaxC = Math.max(this.maxC, c + dc * (len - 1));
      if (nMaxR - nMinR + 1 > this.maxSize || nMaxC - nMinC + 1 > this.maxSize) return -1;
    }

    var crosses = 0;
    for (var i = 0; i < len; i++) {
      var rr = r + dr * i;
      var cc = c + dc * i;
      var cell = this.get(rr, cc);
      if (cell) {
        if (cell.ch !== word.charAt(i)) return -1;
        if (dir === 'across' ? cell.across : cell.down) return -1;
        crosses++;
      } else {
        // Tom ruta: grannarna vid sidan om måste vara tomma.
        if (this.get(rr - dc, cc - dr) || this.get(rr + dc, cc + dr)) return -1;
      }
    }
    if (!empty && crosses === 0) return -1;
    return crosses;
  };

  Board.prototype.place = function (item, r, c, dir, crosses) {
    var word = item.answer;
    var dr = dir === 'down' ? 1 : 0;
    var dc = dir === 'down' ? 0 : 1;
    for (var i = 0; i < word.length; i++) {
      var rr = r + dr * i;
      var cc = c + dc * i;
      var k = key(rr, cc);
      var cell = this.cells.get(k);
      if (!cell) {
        cell = { ch: word.charAt(i), r: rr, c: cc, across: false, down: false };
        this.cells.set(k, cell);
        (this.byLetter[cell.ch] || (this.byLetter[cell.ch] = [])).push(cell);
      }
      cell[dir] = true;
    }
    if (this.words.length === 0) {
      this.minR = r; this.minC = c;
      this.maxR = r + dr * (word.length - 1);
      this.maxC = c + dc * (word.length - 1);
    } else {
      this.minR = Math.min(this.minR, r);
      this.minC = Math.min(this.minC, c);
      this.maxR = Math.max(this.maxR, r + dr * (word.length - 1));
      this.maxC = Math.max(this.maxC, c + dc * (word.length - 1));
    }
    this.crossings += crosses;
    this.words.push({ item: item, row: r, col: c, dir: dir });
  };

  // Hitta bästa placering för ett ord som korsar befintliga ord.
  Board.prototype.bestPlacement = function (item, rng, noise) {
    var word = item.answer;
    var len = word.length;
    var best = null;
    var bestScore = -Infinity;
    var seen = new Set();
    var curRows = this.maxR - this.minR + 1;
    var curCols = this.maxC - this.minC + 1;
    var curArea = curRows * curCols;

    for (var i = 0; i < len; i++) {
      var list = this.byLetter[word.charAt(i)];
      if (!list) continue;
      for (var j = 0; j < list.length; j++) {
        var cell = list[j];
        if (cell.across && cell.down) continue;
        var dir = cell.across ? 'down' : 'across';
        var r = dir === 'down' ? cell.r - i : cell.r;
        var c = dir === 'down' ? cell.c : cell.c - i;
        var sk = key(r, c) * 2 + (dir === 'down' ? 1 : 0);
        if (seen.has(sk)) continue;
        seen.add(sk);
        var crosses = this.check(word, r, c, dir);
        if (crosses < 1) continue;

        var endR = r + (dir === 'down' ? len - 1 : 0);
        var endC = c + (dir === 'down' ? 0 : len - 1);
        var nRows = Math.max(this.maxR, endR) - Math.min(this.minR, r) + 1;
        var nCols = Math.max(this.maxC, endC) - Math.min(this.minC, c) + 1;
        var growth = (nRows * nCols - curArea) / len;
        var score = crosses * 5 - growth - Math.abs(nRows - nCols) * 0.6;
        if (noise) score += rng() * noise;
        if (score > bestScore) {
          bestScore = score;
          best = { r: r, c: c, dir: dir, crosses: crosses };
        }
      }
    }
    return best;
  };

  function runAttempt(items, order, firstDir, maxSize, rng, noise) {
    var board = new Board(maxSize);
    var first = items[order[0]];
    var placedSet = new Set();
    if (first.answer.length <= maxSize) {
      board.place(first, 0, 0, firstDir, 0);
      placedSet.add(order[0]);
    }

    // Upprepa pass tills inget mer går att placera (tidigare missade ord
    // kan få plats när fler ord ligger i rutnätet).
    var progress = board.words.length > 0;
    while (progress) {
      progress = false;
      for (var n = 0; n < order.length; n++) {
        var idx = order[n];
        if (placedSet.has(idx)) continue;
        var item = items[idx];
        if (item.answer.length > maxSize) continue;
        var p = board.bestPlacement(item, rng, noise);
        if (p) {
          board.place(item, p.r, p.c, p.dir, p.crosses);
          placedSet.add(idx);
          progress = true;
        }
      }
    }
    return board;
  }

  // Jämför två försök: flest ord, sedan flest korsningar, sedan kompaktast.
  function compactness(board) {
    if (!board.words.length) return Infinity;
    var rows = board.maxR - board.minR + 1;
    var cols = board.maxC - board.minC + 1;
    var side = Math.max(rows, cols);
    return rows * cols + side * side;
  }

  function better(a, b) {
    if (!b) return true;
    if (a.words.length !== b.words.length) return a.words.length > b.words.length;
    if (a.crossings !== b.crossings) return a.crossings > b.crossings;
    return compactness(a) < compactness(b);
  }

  /* ---------- Bygg resultatobjektet ---------- */

  function buildLayout(board, items) {
    var placedIdx = new Set();
    var placed = [];
    var rows = 0, cols = 0, grid = [];

    if (board && board.words.length) {
      rows = board.maxR - board.minR + 1;
      cols = board.maxC - board.minC + 1;
      for (var r = 0; r < rows; r++) {
        var line = [];
        for (var c = 0; c < cols; c++) line.push('');
        grid.push(line);
      }
      board.cells.forEach(function (cell) {
        grid[cell.r - board.minR][cell.c - board.minC] = cell.ch;
      });

      var starts = {};
      board.words.forEach(function (w) {
        var p = {
          answer: w.item.answer,
          clue: w.item.clue,
          row: w.row - board.minR,
          col: w.col - board.minC,
          dir: w.dir,
          number: 0,
          index: w.item.index
        };
        placed.push(p);
        placedIdx.add(w.item.index);
        var sk = p.row * cols + p.col;
        (starts[sk] || (starts[sk] = [])).push(p);
      });

      // Numrering radvis; across och down från samma ruta delar nummer.
      var num = 0;
      for (var rr = 0; rr < rows; rr++) {
        for (var cc = 0; cc < cols; cc++) {
          var list = starts[rr * cols + cc];
          if (!list) continue;
          num++;
          for (var i = 0; i < list.length; i++) list[i].number = num;
        }
      }
      placed.sort(function (a, b) {
        return a.number - b.number || (a.dir === 'across' ? -1 : 1);
      });
    }

    var unplaced = [];
    items.forEach(function (it) {
      if (!placedIdx.has(it.index)) {
        unplaced.push({ answer: it.answer, clue: it.clue, index: it.index });
      }
    });

    return {
      rows: rows,
      cols: cols,
      grid: grid,
      placed: placed,
      unplaced: unplaced,
      across: placed.filter(function (p) { return p.dir === 'across'; }),
      down: placed.filter(function (p) { return p.dir === 'down'; })
    };
  }

  /* ---------- Huvudfunktion ---------- */

  function generate(words, options) {
    options = options || {};
    var attempts = Math.max(1, Math.floor(options.attempts || 60));
    var maxSize = Math.max(2, Math.floor(options.maxSize || 25));
    var seed = typeof options.seed === 'number' && isFinite(options.seed)
      ? Math.floor(options.seed) : 12345;
    var rng = makeRng(seed);

    // Normalisera, släng för korta ord och dubbletter (första förekomsten behålls).
    var items = [];
    var seenAnswers = new Set();
    (words || []).forEach(function (w, index) {
      if (!w) return;
      var answer = normalize(w.answer);
      if (answer.length < 2 || seenAnswers.has(answer)) return;
      seenAnswers.add(answer);
      items.push({ answer: answer, clue: w.clue == null ? '' : String(w.clue), index: index });
    });

    if (!items.length) return buildLayout(null, items);

    var base = items.map(function (_, i) { return i; });
    var best = null;

    for (var a = 0; a < attempts; a++) {
      var order;
      var noise;
      if (a === 0) {
        // Rent längst-först, deterministiskt.
        order = base.slice().sort(function (x, y) {
          return items[y].answer.length - items[x].answer.length || x - y;
        });
        noise = 0;
      } else {
        // Längst-först med slumpvis omblandning; ökande spridning.
        var jitter = 1 + (a / attempts) * 8;
        var keys = base.map(function (i) {
          return items[i].answer.length + rng() * jitter;
        });
        order = base.slice().sort(function (x, y) { return keys[y] - keys[x]; });
        noise = 1 + rng() * 3;
      }
      var firstDir = a === 0 || rng() < 0.5 ? 'across' : 'down';
      var board = runAttempt(items, order, firstDir, maxSize, rng, noise);
      if (better(board, best)) best = board;
    }

    return buildLayout(best, items);
  }

  var KorsordLayout = { normalize: normalize, generate: generate };

  root.KorsordLayout = KorsordLayout;
  if (typeof module !== 'undefined' && module.exports) module.exports = KorsordLayout;
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this));
