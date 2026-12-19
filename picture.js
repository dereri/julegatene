const themes = {
  nicolai: { sky: "#152949", horizon: "#6688b8", glow: "#f9db88", roof: "#a84639", moonX: 410, cabinX: 102, treeX: 354, steps: 12 },
  sigurd: {
    steps: 16,
    snippet: [
      'def gave():',
      '    start = "jule"',
      '    for tall in [2, 5, 6, 8]:',
      '        if tall % 3 == 0:',
      '            return start + "grøt"',
      '        elif tall > 6:',
      '            return start + "brus"',
      '        elif tall == 4:',
      '            return start + "nisse"',
      '    return start + "gave"',
    ],
  },
  joachim: { scene: "fireplace", steps: 14 },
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

  function rect(x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
  }

  function present(x, y, color) {
    rect(x, y, 44, 37, color);
    rect(x - 3, y, 50, 9, color);
    rect(x + 19, y - 2, 6, 39, "#ffd991");
    shape([[x+22,y],[x+10,y-12],[x+6,y-5],[x+22,y],[x+34,y-12],[x+38,y-5]], "#ffd991");
  }

  if (theme.scene === "fireplace") {
    const wall = ctx.createLinearGradient(0, 0, 0, 425);
    wall.addColorStop(0, "#432841");
    wall.addColorStop(1, "#803d46");
    rect(0, 0, 512, 512, wall);
    rect(0, 414, 512, 98, "#705247");
    for (const y of [435, 468, 499]) rect(0, y, 512, 2, "#563e39");

    rect(105, 212, 302, 196, "#ac6656");
    for (let y = 229; y < 406; y += 27) {
      rect(105, y, 302, 2, "#d08a70");
      for (let x = 127 + ((y - 229) / 27 % 2) * 28; x < 402; x += 55) {
        rect(x, y, 2, 27, "#d08a70");
      }
    }
    rect(176, 274, 160, 132, "#332530");
    rect(88, 198, 336, 17, "#d59966");
    rect(89, 400, 334, 16, "#bd835d");
    shape([[205,390],[216,365],[231,371],[253,320],[269,352],[281,340],[307,381],[298,394]], "#ef874b");
    shape([[236,392],[256,352],[264,379],[280,365],[289,393]], "#ffd481");
    rect(205, 390, 101, 9, "#594037");

    for (const [x, h] of [[108,36],[154,53],[337,51],[383,36]]) {
      const top = 198 - h;
      rect(x, top, 16, h, "#fff0bc");
      rect(x+7, top-6, 2, 7, "#50383c");
      circle(x+8, top-12, 6, "#ffc460");
    }
    for (const [x, color] of [[139,"#872e48"],[237,"#24534d"],[335,"#872e48"]]) {
      shape([[x,212],[x+29,212],[x+26,251],[x+40,259],[x+39,272],[x+21,278],[x-3,265],[x,247]], color);
      rect(x-2, 214, 33, 11, "#ffeed0");
    }
    [[42,445,"#ab495d"],[116,455,"#39736b"],[232,448,"#ba5464"],[342,455,"#418077"],[419,445,"#ab495d"]]
      .forEach(([x,y,color]) => present(x,y,color));
    return 'url("' + canvas.toDataURL() + '")';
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

  for (const [x,y] of [[52,419],[252,412],[450,418]]) {
    circle(x, y+31, 20, "#f7fbff");
    circle(x, y+8, 14, "#f7fbff");
    rect(x-12, y-10, 24, 5, "#27384e");
    rect(x-8, y-19, 16, 11, "#27384e");
    circle(x-4, y+5, 1.8, "#26364d");
    circle(x+4, y+5, 1.8, "#26364d");
    shape([[x,y+8],[x+12,y+11],[x,y+13]], "#d77b42");
    rect(x-11, y+18, 22, 6, "#b94c55");
  }
  present(119, 457, "#a84658");
  present(345, 456, "#39776c");
  for (const [x,y] of [[30,354],[224,352],[300,465],[475,353],[482,465]]) {
    ctx.save();
    ctx.translate(x,y);
    ctx.beginPath();
    ctx.moveTo(0, 29);
    ctx.lineTo(0, 6);
    ctx.arc(8, 6, 8, Math.PI, 0, false);
    ctx.lineTo(16, 10);
    ctx.lineWidth = 7;
    ctx.lineCap = "round";
    ctx.strokeStyle = "#fff4df";
    ctx.stroke();
    ctx.strokeStyle = "#bd384d";
    ctx.setLineDash([5,5]);
    ctx.stroke();
    ctx.restore();
  }
  return 'url("' + canvas.toDataURL() + '")';
}

function drawSnippet(ctx, snippet) {
  const accent = ["#9be3ad", "#ffcb91", "#d9b8ff", "#9bdcf8"];
  const rowColors = ["#203e36", "#413528", "#3b3051", "#244251"];
  ctx.fillStyle = "#182634";
  ctx.fillRect(0, 0, 512, 512);

  snippet.forEach((line, index) => {
    const top = 20 + index * 48;
    const band = Math.floor(index / 3);
    ctx.fillStyle = rowColors[band];
    ctx.fillRect(8, top, 496, 40);
    ctx.fillStyle = accent[band];
    ctx.fillRect(8, top, 4, 40);
    ctx.font = "600 17px monospace";
    ctx.fillText(String(index + 1), 18, top + 26);
    ctx.font = "600 21px monospace";
    ctx.fillText(line, 48, top + 28);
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
