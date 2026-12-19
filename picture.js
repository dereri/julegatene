const themes = {
  nicolai: { sky: "#152949", horizon: "#6688b8", glow: "#f9db88", roof: "#a84639", moonX: 410, cabinX: 102, treeX: 354, steps: 12 },
  sigurd: {
    steps: 16,
    snippet: ['def gave():', '    tekst = "JULE" + "BRUS"', '    return tekst.lower()', 'gave()'],
  },
  joachim: { sky: "#292344", horizon: "#af6b83", glow: "#ffc490", roof: "#853e59", moonX: 350, cabinX: 172, treeX: 385, steps: 14 },
};

function drawPicture(theme) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 512;
  const ctx = canvas.getContext("2d");

  if (theme.snippet) {
    drawSnippet(ctx, theme.snippet);
    return 'url("' + canvas.toDataURL() + '")';
  }

  function shape(points, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    points.forEach(([x, y], index) => {
      if (index === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.fill();
  }

  function circle(x, y, radius, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, 2 * Math.PI);
    ctx.fill();
  }

  const sky = ctx.createLinearGradient(0, 0, 0, 360);
  sky.addColorStop(0, theme.sky);
  sky.addColorStop(1, theme.horizon);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 512, 512);

  const aurora = ctx.createLinearGradient(0, 0, 512, 0);
  aurora.addColorStop(0, "transparent");
  aurora.addColorStop(0.55, theme.glow);
  aurora.addColorStop(1, "transparent");
  ctx.globalAlpha = 0.48;
  ctx.fillStyle = aurora;
  ctx.beginPath();
  ctx.moveTo(-10, 157);
  ctx.bezierCurveTo(135, 190, 186, 79, 334, 123);
  ctx.bezierCurveTo(400, 143, 440, 142, 526, 109);
  ctx.bezierCurveTo(442, 170, 387, 163, 326, 151);
  ctx.bezierCurveTo(191, 125, 132, 217, -10, 157);
  ctx.fill();
  ctx.globalAlpha = 1;

  circle(theme.moonX, 87, 37, "#fff0be");
  circle(theme.moonX - 10, 81, 6, "#efd59e");
  circle(theme.moonX + 10, 101, 8, "#efd59e");
  for (let i = 0; i < 42; i++) {
    const x = (i * 103 + 27) % 512;
    const y = (i * 47 + 12) % 205;
    if (Math.hypot(x - theme.moonX, y - 87) > 44) {
      circle(x, y, i % 5 === 0 ? 2.4 : 1.2, "#fff2d7");
    }
  }

  shape([[0,302],[100,140],[166,236],[258,123],[351,239],[420,166],[512,269],[512,398],[0,398]], "#435676");
  shape([[53,216],[100,140],[166,236],[104,192]], "#cfdbeb");
  shape([[193,202],[258,123],[322,204],[264,174]], "#eff1f7");
  shape([[375,222],[420,166],[476,230],[426,205]], "#d9e3ef");
  shape([[0,342],[103,310],[229,348],[362,295],[512,322],[512,512],[0,512]], "#9cb6d3");
  shape([[0,402],[149,363],[254,388],[401,346],[512,390],[512,512],[0,512]], "#e6edf4");
  shape([[0,484],[144,424],[294,452],[424,406],[512,431],[512,512],[0,512]], "#c7daeb");

  for (let i = 0; i < 8; i++) {
    const x = 23 + i * 67;
    const y = 338 + (i * 31) % 40;
    shape([[x,y-70],[x-24,y],[x+24,y]], "#31516a");
    shape([[x,y-70],[x-11,y-37],[x+11,y-37]], "#dce8ef");
  }

  const x = theme.cabinX;
  shape([[x-23,432],[x+109,419],[x+142,449],[x+4,457]], "#9db5ce");
  ctx.fillStyle = theme.roof;
  ctx.fillRect(x, 359, 109, 68);
  ctx.fillRect(x + 81, 307, 13, 44);
  shape([[x-16,364],[x+51,308],[x+123,364]], "#26334e");
  shape([[x-19,356],[x+51,299],[x+122,357],[x+105,357],[x+51,316],[x+4,357]], "#f5f6f5");
  ctx.fillStyle = "#ffdb78";
  ctx.fillRect(x + 14, 379, 23, 21);
  ctx.fillRect(x + 74, 379, 22, 21);
  ctx.fillStyle = "#392e48";
  ctx.fillRect(x + 46, 384, 19, 43);
  ctx.fillRect(x + 24, 379, 3, 21);
  ctx.fillRect(x + 83, 379, 3, 21);

  const tree = theme.treeX;
  ctx.fillStyle = "#573c43";
  ctx.fillRect(tree - 7, 418, 14, 31);
  [[319,393,37],[346,419,49],[374,444,59]].forEach(([top, bottom, width]) => {
    shape([[tree,top],[tree-width,bottom],[tree+width,bottom]], "#246052");
    shape([[tree,top],[tree-width*0.57,top+37],[tree+width*0.61,top+39]], "#c9e1df");
  });
  [[-12,370],[16,385],[-26,411],[24,426],[1,407]].forEach(([dx,y]) => {
    circle(tree + dx, y, 4.5, theme.glow);
  });
  return 'url("' + canvas.toDataURL() + '")';
}

function drawSnippet(ctx, snippet) {
  const accent = ["#9be3ad", "#ffcb91", "#d9b8ff", "#9bdcf8"];
  const rowColors = ["#203e36", "#413528", "#3b3051", "#244251"];
  ctx.fillStyle = "#182634";
  ctx.fillRect(0, 0, 512, 512);

  snippet.forEach((line, index) => {
    const top = 29 + index * 119;
    ctx.fillStyle = rowColors[index];
    ctx.fillRect(10, top, 492, 99);
    ctx.fillStyle = accent[index];
    ctx.fillRect(10, top, 5, 99);
    ctx.font = "600 21px monospace";
    ctx.fillText(String(index + 1), 28, top + 60);
    ctx.font = "600 27px monospace";
    ctx.fillText(line, 58, top + 60, 425);
  });
}

const width = 3;
const empty = width * width - 1;
const solved = Array.from({length: empty + 1}, (_, index) => index);

function neighbors(index) {
  const row = Math.floor(index / width);
  const column = index % width;
  return [
    ...(row > 0 ? [index - width] : []),
    ...(row < width - 1 ? [index + width] : []),
    ...(column > 0 ? [index - 1] : []),
    ...(column < width - 1 ? [index + 1] : []),
  ];
}

function swap(board, from, to) {
  [board[from], board[to]] = [board[to], board[from]];
}

function pictureDistance(board) {
  return board.reduce((distance, tile, index) => {
    if (tile === empty) return distance;
    return distance + Math.abs(index % width - tile % width) +
      Math.abs(Math.floor(index / width) - Math.floor(tile / width));
  }, 0);
}

function shufflePicture(steps) {
  const board = [...solved];
  let gap = empty;
  let previous = -1;
  for (let turn = 0; turn < steps || (turn < steps + 40 && pictureDistance(board) < 6); turn++) {
    const choices = neighbors(gap).filter((index) => index !== previous);
    const next = choices[Math.floor(Math.random() * choices.length)];
    swap(board, gap, next);
    previous = gap;
    gap = next;
  }
  if (gap === empty && pictureDistance(board) === 0) {
    swap(board, gap, neighbors(gap)[0]);
  }
  return board;
}

function startPicture({ boardElement, completedImage, preview, onComplete, theme }) {
  const art = drawPicture(theme);
  const board = shufflePicture(theme.steps);
  boardElement.style.setProperty("--art", art);
  completedImage.style.setProperty("--art", art);
  preview?.style.setProperty("--art", art);

  const tiles = board.map((_, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "tile";
    button.addEventListener("click", () => move(index));
    boardElement.append(button);
    return button;
  });

  boardElement.style.setProperty("--board-width", width);
  boardElement.style.setProperty("--tile-scale", width * 100 + "%");

  function render() {
    const gap = board.indexOf(empty);
    const available = neighbors(gap);
    tiles.forEach((button, index) => {
      const tile = board[index];
      const movable = available.includes(index);
      button.classList.toggle("gap", tile === empty);
      button.classList.toggle("movable", movable);
      button.tabIndex = movable ? 0 : -1;
      button.setAttribute("aria-disabled", String(!movable));
      const row = Math.floor(index / width) + 1;
      const column = index % width + 1;
      button.setAttribute("aria-label", tile === empty
        ? "Ledig rute, rad " + row + ", kolonne " + column
        : "Brikke " + (tile + 1) + ", rad " + row + ", kolonne " + column);
      button.style.backgroundPosition =
        (tile % width) * 100 / (width - 1) + "% " +
        Math.floor(tile / width) * 100 / (width - 1) + "%";
    });
  }

  function move(index) {
    const gap = board.indexOf(empty);
    if (!neighbors(gap).includes(index)) return;
    const hadFocus = document.activeElement === tiles[index];
    swap(board, index, gap);
    if (board.every((tile, position) => tile === solved[position])) {
      boardElement.hidden = true;
      completedImage.hidden = false;
      onComplete();
      return;
    }
    render();
    // The same piece now occupies the old gap.
    if (hadFocus) tiles[gap].focus();
  }

  render();
}
