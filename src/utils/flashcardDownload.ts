import { FlashCardItem, FlashCardShapeType } from '../data/flashcards';

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
): void {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number
): number {
  const words = text.split(' ');
  let line = '';
  let currentY = y;

  for (let i = 0; i < words.length; i++) {
    const testLine = line + words[i] + ' ';
    const metrics = ctx.measureText(testLine);
    if (metrics.width > maxWidth && i > 0) {
      ctx.fillText(line.trim(), x, currentY);
      line = words[i] + ' ';
      currentY += lineHeight;
    } else {
      line = testLine;
    }
  }
  if (line.trim()) {
    ctx.fillText(line.trim(), x, currentY);
    currentY += lineHeight;
  }
  return currentY;
}

function drawPolygon(ctx: CanvasRenderingContext2D, pts: Array<[number, number]>, fill: string, stroke: string) {
  ctx.beginPath();
  pts.forEach(([px, py], idx) => {
    if (idx === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  });
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 4;
  ctx.stroke();
}

function drawShapeOnCanvas(ctx: CanvasRenderingContext2D, shapeType: FlashCardShapeType, cx: number, cy: number) {
  ctx.save();
  ctx.translate(cx, cy);

  if (
    shapeType === 'persegi' ||
    shapeType === 'keliling_persegi' ||
    shapeType === 'luas_persegi' ||
    shapeType === 'cari_sisi_persegi' ||
    shapeType === 'sisi_sudut'
  ) {
    ctx.fillStyle = shapeType === 'luas_persegi' ? '#47FF75' : '#E8FFEE';
    ctx.strokeStyle = shapeType === 'keliling_persegi' ? '#2599FF' : '#087F2E';
    ctx.lineWidth = shapeType === 'keliling_persegi' ? 6 : 4;
    ctx.fillRect(-75, -75, 150, 150);
    ctx.strokeRect(-75, -75, 150, 150);
    // Right angle marker
    ctx.strokeStyle = '#2599FF';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(-75, -75, 22, 22);
    if (shapeType === 'sisi_sudut') {
      const corners: Array<[number, number]> = [
        [-75, -75],
        [75, -75],
        [75, 75],
        [-75, 75],
      ];
      corners.forEach(([x, y]) => {
        ctx.beginPath();
        ctx.arc(x, y, 8, 0, Math.PI * 2);
        ctx.fillStyle = '#FFDE59';
        ctx.fill();
        ctx.strokeStyle = '#0A2616';
        ctx.lineWidth = 2;
        ctx.stroke();
      });
    }
    ctx.fillStyle = '#0A2616';
    ctx.font = 'bold 20px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('s', 0, -86);
    ctx.fillText('s', 92, 6);
  } else if (
    shapeType === 'persegi_panjang' ||
    shapeType === 'keliling_persegipanjang' ||
    shapeType === 'luas_persegipanjang' ||
    shapeType === 'cari_lebar_pp'
  ) {
    ctx.fillStyle = shapeType === 'luas_persegipanjang' ? '#D6EDFF' : '#EAF5FF';
    ctx.strokeStyle = shapeType === 'keliling_persegipanjang' ? '#12B83E' : '#0D6ECD';
    ctx.lineWidth = shapeType === 'keliling_persegipanjang' ? 6 : 4;
    ctx.fillRect(-105, -60, 210, 120);
    ctx.strokeRect(-105, -60, 210, 120);
    ctx.strokeStyle = '#12B83E';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(-105, -60, 20, 20);
    ctx.fillStyle = '#0D6ECD';
    ctx.font = 'bold 20px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('p', 0, -72);
    ctx.fillText(shapeType === 'cari_lebar_pp' ? 'l = ?' : 'l', 124, 6);
  } else if (shapeType === 'diagonal') {
    ctx.fillStyle = '#FFF6C7';
    ctx.strokeStyle = '#D99B00';
    ctx.lineWidth = 4;
    ctx.fillRect(-95, -65, 190, 130);
    ctx.strokeRect(-95, -65, 190, 130);
    ctx.beginPath();
    ctx.moveTo(-95, -65);
    ctx.lineTo(95, 65);
    ctx.moveTo(95, -65);
    ctx.lineTo(-95, 65);
    ctx.strokeStyle = '#2599FF';
    ctx.lineWidth = 4;
    ctx.stroke();
  } else if (shapeType === 'segitiga_samasisi' || shapeType === 'jumlah_sudut_segitiga') {
    drawPolygon(
      ctx,
      [
        [0, -82],
        [-84, 72],
        [84, 72],
      ],
      shapeType === 'jumlah_sudut_segitiga' ? '#EAF5FF' : '#FFF6C7',
      shapeType === 'jumlah_sudut_segitiga' ? '#2599FF' : '#D99B00'
    );
    ctx.fillStyle = '#0A2616';
    ctx.font = 'bold 20px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(shapeType === 'jumlah_sudut_segitiga' ? '180°' : '60°', 0, 32);
  } else if (shapeType === 'segitiga_samakaki') {
    drawPolygon(
      ctx,
      [
        [0, -88],
        [-64, 76],
        [64, 76],
      ],
      '#EAF5FF',
      '#2599FF'
    );
  } else if (shapeType === 'segitiga_sembarang') {
    drawPolygon(
      ctx,
      [
        [-35, -80],
        [-92, 72],
        [98, 58],
      ],
      '#E8FFEE',
      '#087F2E'
    );
  } else if (shapeType === 'segitiga_siku') {
    drawPolygon(
      ctx,
      [
        [-75, -78],
        [-75, 74],
        [85, 74],
      ],
      '#E8FFEE',
      '#087F2E'
    );
    ctx.strokeStyle = '#2599FF';
    ctx.lineWidth = 3;
    ctx.strokeRect(-75, 50, 24, 24);
  } else if (shapeType === 'segitiga_lancip_tumpul') {
    drawPolygon(
      ctx,
      [
        [-58, -68],
        [-105, 68],
        [-10, 68],
      ],
      '#EAF5FF',
      '#2599FF'
    );
    drawPolygon(
      ctx,
      [
        [15, -35],
        [4, 68],
        [110, 68],
      ],
      '#FFF6C7',
      '#D99B00'
    );
  } else if (shapeType === 'keliling_luas_segitiga') {
    drawPolygon(
      ctx,
      [
        [0, -80],
        [-86, 72],
        [86, 72],
      ],
      '#E8FFEE',
      '#087F2E'
    );
    ctx.beginPath();
    ctx.setLineDash([7, 5]);
    ctx.moveTo(0, -80);
    ctx.lineTo(0, 72);
    ctx.strokeStyle = '#2599FF';
    ctx.lineWidth = 3.5;
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#0D6ECD';
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText('t', 12, 6);
    ctx.textAlign = 'center';
    ctx.fillText('alas (a)', 0, 96);
  } else if (shapeType === 'segi_lima') {
    const pts: Array<[number, number]> = [];
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
      pts.push([Math.cos(a) * 82, Math.sin(a) * 82]);
    }
    drawPolygon(ctx, pts, '#E8FFEE', '#087F2E');
  } else if (shapeType === 'segi_enam') {
    const pts: Array<[number, number]> = [];
    for (let i = 0; i < 6; i++) {
      const a = -Math.PI / 2 + (i * 2 * Math.PI) / 6;
      pts.push([Math.cos(a) * 84, Math.sin(a) * 84]);
    }
    drawPolygon(ctx, pts, '#FFDE59', '#6E4E00');
  } else if (shapeType === 'segi_delapan') {
    const pts: Array<[number, number]> = [];
    for (let i = 0; i < 8; i++) {
      const a = -Math.PI / 2 + (i * 2 * Math.PI) / 8;
      pts.push([Math.cos(a) * 84, Math.sin(a) * 84]);
    }
    drawPolygon(ctx, pts, '#D6EDFF', '#0D6ECD');
  }

  ctx.restore();
}

export function downloadFlashCardPng(card: FlashCardItem): void {
  const width = 1200;
  const height = 760;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Outer vibrant background
  ctx.fillStyle = '#EAF5FF';
  ctx.fillRect(0, 0, width, height);

  // Main white card
  roundRect(ctx, 32, 32, width - 64, height - 64, 34);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.strokeStyle = '#12B83E';
  ctx.lineWidth = 6;
  ctx.stroke();

  // Top Banner Bar
  roundRect(ctx, 64, 62, width - 128, 72, 20);
  ctx.fillStyle = '#47FF75';
  ctx.fill();
  ctx.strokeStyle = '#12B83E';
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.fillStyle = '#082912';
  ctx.font = 'bold 24px sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText(`GEOMETRI ISLAMI · FLASH CARD #${card.number}/20`, 92, 106);

  // Category tag on right of banner
  ctx.textAlign = 'right';
  ctx.font = 'bold 20px sans-serif';
  ctx.fillText(card.categoryLabel, width - 92, 105);

  // Left Visual Box
  roundRect(ctx, 64, 162, 340, 340, 26);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.strokeStyle = '#2599FF';
  ctx.lineWidth = 4;
  ctx.stroke();

  drawShapeOnCanvas(ctx, card.shapeType, 234, 332);

  // Right Content Area
  const contentX = 436;
  const contentMaxW = width - contentX - 72;

  ctx.textAlign = 'left';
  ctx.fillStyle = '#0A2616';
  ctx.font = 'bold 34px sans-serif';
  let nextY = wrapText(ctx, card.term, contentX, 202, contentMaxW, 42);

  // Formula Highlight Box
  const formulaTop = nextY + 12;
  roundRect(ctx, contentX, formulaTop, contentMaxW, 88, 18);
  ctx.fillStyle = '#EAF5FF';
  ctx.fill();
  ctx.strokeStyle = '#2599FF';
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.fillStyle = '#0D6ECD';
  ctx.font = 'bold 17px sans-serif';
  ctx.fillText('RUMUS UTAMA', contentX + 22, formulaTop + 28);

  ctx.fillStyle = '#0A2616';
  ctx.font = 'bold 24px monospace';
  ctx.fillText(card.formula, contentX + 22, formulaTop + 64, contentMaxW - 44);

  // Summary Explanation
  ctx.fillStyle = '#1F3B2B';
  ctx.font = '22px sans-serif';
  nextY = wrapText(ctx, card.summary, contentX, formulaTop + 128, contentMaxW, 32);

  // Bottom Islamic Example Banner
  const islamicTop = 532;
  roundRect(ctx, 64, islamicTop, width - 128, 128, 22);
  ctx.fillStyle = '#FFF6C7';
  ctx.fill();
  ctx.strokeStyle = '#D99B00';
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.fillStyle = '#6E4E00';
  ctx.font = 'bold 18px sans-serif';
  ctx.fillText('CONTOH & HIKMAH ISLAMI', 92, islamicTop + 34);

  ctx.fillStyle = '#2B2100';
  ctx.font = 'bold 21px sans-serif';
  wrapText(ctx, card.islamicExample, 92, islamicTop + 70, width - 184, 30);

  // Footer note
  ctx.fillStyle = '#426352';
  ctx.font = 'bold 16px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Media Pembelajaran Matematika Bangun Datar Kelas VII SMP · GEOMETRI ISLAMI', width / 2, height - 48);

  // Trigger download
  canvas.toBlob((blob) => {
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const slug = card.term
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    link.href = url;
    link.download = `flashcard-${card.number}-${slug}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }, 'image/png');
}
