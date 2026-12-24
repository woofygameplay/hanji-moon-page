(() => {
  if (!('IntersectionObserver' in window)) return;
  const scene = document.querySelector('.night-scene');
  const cover = scene.querySelector('img');
  const canvas = scene.querySelector('canvas');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const viewer = document.querySelector('#viewer');
  const {sin, cos, PI} = Math;

  // All anchors use pixels of the corresponding painting. The two paintings have
  // different compositions, so a single set of relative positions would drift.
  const landscape = {
    size: [1670, 941],
    spirits: [
      [[437,1217,1240],[451,1213,1247],[474,1208,1265],[503,1203,1279],
       [529,1196,1286],[550,1208,1277],[568,1214,1262],[577,1222,1244]],
      [[392,1281,1297],[408,1275,1302],[428,1268,1311],[450,1273,1311],[472,1288,1302]],
      [[389,1328,1339],[400,1324,1342],[417,1319,1349],[433,1323,1347],[446,1328,1340]],
      [[382,1358,1366],[399,1352,1372],[414,1355,1373],[423,1359,1367]]
    ],
    valley: [[1230,349,-508,38,24,179,.23], [714,514,408,-40,17,139,.25]],
    steps: [1396,493,-274,110,11.5,95,.22],
    lamp: [1197,664],
    glow: [[1208,767],[1191,809],[1184,854]],
    gate: [[1380,329],[1466,316]]
  };
  const portrait = {
    size: [910, 1728],
    spirits: [
      [[1263,526,547],[1275,522,554],[1294,513,563],[1320,507,576],
       [1346,503,582],[1362,511,576],[1377,524,559],[1386,531,547]],
      [[1223,577,591],[1236,573,596],[1254,562,606],[1276,568,604],[1296,579,595]],
      [[1220,616,626],[1232,612,630],[1251,605,637],[1269,615,628]],
      [[1214,641,650],[1223,638,654],[1235,635,656],[1249,639,652]]
    ],
    valley: [[555,1187,-462,26,24,150,.23], [82,1346,325,-54,17,119,.25]],
    steps: [675,1304,-217,95,11.5,81,.22],
    lamp: [505,1457],
    glow: [[518,1546],[505,1585],[494,1626]],
    gate: [[656,1170],[732,1160]]
  };

  // Cache a soft silhouette once per figure. Each row gives y, left and right.
  // Only the small moving layers need repainting. The underlying image stays put.
  function cutout(rows, index) {
    const depth = [1,.61,.43,.31][index];
    const edge = Math.ceil(depth * 10 + 3);
    const x = Math.min(...rows.map(r => r[1])) - edge;
    const y = rows[0][0] - edge;
    const last = rows[rows.length - 1];
    const sprite = document.createElement('canvas');
    sprite.width = Math.max(...rows.map(r => r[2])) + edge - x;
    sprite.height = last[0] + edge - y;
    const mask = sprite.getContext('2d');
    let row = 0;
    for (let line = 0; line < sprite.height; line++) {
      const h = y + line;
      if (row < rows.length - 2 && h > rows[row + 1][0]) row++;
      const a = rows[row], b = rows[row + 1];
      const f = Math.min(1, Math.max(0, (h - a[0]) / (b[0] - a[0])));
      const left = a[1] + f * (b[1] - a[1]) - edge - x;
      const right = a[2] + f * (b[2] - a[2]) + edge - x;
      const rim = edge / (right - left);
      const fade = mask.createLinearGradient(left, 0, right, 0);
      fade.addColorStop(0, 'transparent');
      fade.addColorStop(rim, 'black');
      fade.addColorStop(1 - rim, 'black');
      fade.addColorStop(1, 'transparent');
      mask.globalAlpha = Math.min(1, line / edge, (sprite.height - line) / edge);
      mask.fillStyle = fade;
      mask.fillRect(0, line, sprite.width, 1);
    }
    mask.globalAlpha = 1;
    mask.globalCompositeOperation = 'source-in';
    mask.drawImage(cover, -x, -y);
    return {sprite,x,y,depth,hemX:(last[1]+last[2])*.5,hemY:last[0]-10};
  }

  const halos = new Map();
  function shade(x,y,w,h,tint,opacity) {
    if (!halos.has(tint)) {
      const stamp = document.createElement('canvas');
      stamp.width = stamp.height = 96;
      const brush = stamp.getContext('2d');
      const falloff = brush.createRadialGradient(48,48,0,48,48,48);
      for (const [stop,alpha] of [[0,'ff'],[.17,'b3'],[.48,'3b'],[1,'00']])
        falloff.addColorStop(stop, tint + alpha);
      brush.fillStyle = falloff;
      brush.fillRect(0,0,96,96);
      halos.set(tint, stamp);
    }
    ctx.globalAlpha = opacity;
    ctx.drawImage(halos.get(tint), x-w, y-h, 2*w, 2*h);
  }

  function mist(t, x,y,dx,dy,period,width,opacity) {
    for (let i = 0; i < 4; i++) {
      const phase = (t / period + i*.25) % 1;
      const turn = phase * 2 * PI;
      const px = x + dx*phase;
      const py = y + dy*phase + 7*sin(turn*2+i*2.4);
      const fade = opacity * sin(turn*.5)**2;
      const size = width * (1+.19*cos(turn+i*4.3));
      shade(px,py,size,size*.24,'#afdce6',fade*.76);
      for (let j = 0; j < 5; j++) {
        const curl = turn*3 + i*1.7 + j*1.4;
        const lift = .052*sin(curl) + .027*sin(curl*2);
        shade(px+(j-2)*.25*size,py+lift*size,size*.44,size*(.061+.019*cos(curl)),'#cbf5f5',fade*.68);
      }
    }
  }

  function lantern(t) {
    const [x,y] = art.lamp;
    const flame = .5+.24*sin(t*3.2)+.14*sin(t*7.6+.4)+.08*sin(t*12.4+1.7)+.04*sin(t*19.1);
    shade(x,y,45,61,'#722408',.62*(1-flame));
    shade(x,y,98,120,'#ff932c',.37*flame);
    shade(x+2*sin(t*5.6),y+5-8*flame,22,32,'#fffece',.95*flame);
    for (const [rx,ry] of art.glow) {
      shade(rx,ry,63,21,'#642c12',.31*(1-flame));
      shade(rx,ry,31+26*flame,12,'#ffdf77',.58*flame);
    }
    art.gate.forEach(([gx,gy],i) => {
      shade(gx,gy,29,40,'#ff9335',.26+.12*sin(t*3.7+i*2.2)+.08*sin(t*6.7+i*4.1));
    });
  }

  function paint(t) {
    ctx.clearRect(0,0,canvas.width,canvas.height);
    for (const bank of art.valley) mist(t,...bank);
    for (let i = ghosts.length-1; i >= 0; i--) {
      const {sprite,x,y,depth,hemX,hemY} = ghosts[i];
      const phase = t*(1.31+i*.14)+i*2.16;
      const dx = 2.4*sin(.73*phase)*depth;
      const dy = (4.9*sin(phase)+sin(phase*1.83))*depth;
      ctx.globalAlpha = 1;
      ctx.drawImage(sprite,x+dx,y+dy);
      shade(hemX+dx,hemY+dy,53*depth,37*depth,'#99faff',.21+.10*cos(phase));
    }
    mist(t,...art.steps);
    lantern(t);
  }

  // Keep the original picture as a static fallback. Don't advance the clock
  // while hidden, below the fold, in the video viewer or under reduced motion.
  let art, ctx, ghosts, frame, last, elapsed = 0, visible = false;
  function tick(now) {
    if (!last || now - last >= 1000/30 - 1) {
      if (last) elapsed += Math.min(100, now-last) / 1000;
      last = now;
      paint(elapsed);
      canvas.hidden = false;
    }
    frame = requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frame);
    last = 0;
    if (reduced.matches || !cover.complete || !cover.naturalWidth) {
      canvas.hidden = true;
      return;
    }
    if (!visible || document.hidden || viewer.open) return;
    const next = cover.naturalWidth === portrait.size[0] ? portrait : landscape;
    if (next.size[0] !== cover.naturalWidth || next.size[1] !== cover.naturalHeight) {
      canvas.hidden = true;
      return;
    }
    if (next !== art) {
      canvas.hidden = true;
      [canvas.width,canvas.height] = next.size;
      ctx = canvas.getContext('2d');
      if (!ctx) return;
      art = next;
      ghosts = art.spirits.map(cutout);
    }
    frame = requestAnimationFrame(tick);
  }
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(scene);
  new MutationObserver(sync).observe(viewer, {attributes:true, attributeFilter:['open']});
  document.addEventListener('visibilitychange',sync);
  cover.addEventListener('load',sync);
  cover.addEventListener('error',sync);
  reduced.addEventListener('change',sync);
})();
