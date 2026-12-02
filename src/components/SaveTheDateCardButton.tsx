import { Check } from 'lucide-react';
import { useRef, useState } from 'react';

const CARD_WIDTH = 1080;
const CARD_HEIGHT = 1350;
const FILENAME = 'Idowu-and-Simbiat-Save-The-Date.png';

/**
 * Draws centered text with consistent letter-spacing across all browsers
 * (including Safari versions where ctx.letterSpacing may not be supported).
 */
function drawTrackedCenteredText(
  ctx: CanvasRenderingContext2D,
  text: string,
  centerX: number,
  y: number,
  tracking: number
) {
  const chars = Array.from(text);
  const widths = chars.map((ch) => ctx.measureText(ch).width);
  const totalWidth =
    widths.reduce((sum, w) => sum + w, 0) + tracking * Math.max(0, chars.length - 1);

  let cursorX = centerX - totalWidth / 2;
  ctx.textAlign = 'left';

  chars.forEach((ch, idx) => {
    ctx.fillText(ch, cursorX, y);
    cursorX += widths[idx] + tracking;
  });

  ctx.textAlign = 'center';
}

function drawFourPointStar(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  outerR: number,
  innerR: number,
  fill: string | CanvasGradient
) {
  ctx.save();
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const angle = (i * Math.PI) / 4 - Math.PI / 2;
    const radius = i % 2 === 0 ? outerR : innerR;
    const x = cx + Math.cos(angle) * radius;
    const y = cy + Math.sin(angle) * radius;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.restore();
}

function drawCornerOrnament(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  dirX: 1 | -1,
  dirY: 1 | -1
) {
  ctx.save();
  ctx.strokeStyle = '#C5A059';
  ctx.lineWidth = 2;

  // Delicate L-bracket accent inside the 52px frame
  ctx.beginPath();
  ctx.moveTo(x + dirX * 14, y + dirY * 46);
  ctx.lineTo(x + dirX * 14, y + dirY * 14);
  ctx.lineTo(x + dirX * 46, y + dirY * 14);
  ctx.stroke();

  // Small metallic gold diamond pin
  ctx.fillStyle = '#C5A059';
  ctx.beginPath();
  ctx.moveTo(x + dirX * 26, y + dirY * 21);
  ctx.lineTo(x + dirX * 31, y + dirY * 26);
  ctx.lineTo(x + dirX * 26, y + dirY * 31);
  ctx.lineTo(x + dirX * 21, y + dirY * 26);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

async function generateSaveTheDateBlob(): Promise<Blob | null> {
  if (document.fonts && document.fonts.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed with fallback system serif/sans fonts
    }
  }

  const canvas = document.createElement('canvas');
  canvas.width = CARD_WIDTH;
  canvas.height = CARD_HEIGHT;

  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const cx = CARD_WIDTH / 2;

  // 1. Warm ivory-to-blush-peach vertical gradient background
  const bgGradient = ctx.createLinearGradient(0, 0, 0, CARD_HEIGHT);
  bgGradient.addColorStop(0, '#FAF8F5');
  bgGradient.addColorStop(0.55, '#FCF3F2');
  bgGradient.addColorStop(1, '#FADADD');
  ctx.fillStyle = bgGradient;
  ctx.fillRect(0, 0, CARD_WIDTH, CARD_HEIGHT);

  // Subtle luminous pearl radial wash in center for editorial depth
  const centerGlow = ctx.createRadialGradient(cx, 560, 60, cx, 560, 560);
  centerGlow.addColorStop(0, 'rgba(255, 255, 255, 0.72)');
  centerGlow.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = centerGlow;
  ctx.fillRect(0, 0, CARD_WIDTH, CARD_HEIGHT);

  // Metallic gold linear gradient for borders and ornaments
  const goldGradient = ctx.createLinearGradient(40, 40, CARD_WIDTH - 40, CARD_HEIGHT - 40);
  goldGradient.addColorStop(0, '#B99246');
  goldGradient.addColorStop(0.35, '#D4AF37');
  goldGradient.addColorStop(0.65, '#C5A059');
  goldGradient.addColorStop(1, '#A98238');

  // 2. Double metallic Gold ornamental inner border frame (40px and 52px inset)
  ctx.strokeStyle = goldGradient;
  ctx.lineWidth = 2.5;
  ctx.strokeRect(40, 40, CARD_WIDTH - 80, CARD_HEIGHT - 80);

  ctx.strokeStyle = 'rgba(197, 160, 89, 0.65)';
  ctx.lineWidth = 1.25;
  ctx.strokeRect(52, 52, CARD_WIDTH - 104, CARD_HEIGHT - 104);

  // Clean corner accents at all 4 inner corners
  drawCornerOrnament(ctx, 52, 52, 1, 1);
  drawCornerOrnament(ctx, CARD_WIDTH - 52, 52, -1, 1);
  drawCornerOrnament(ctx, 52, CARD_HEIGHT - 52, 1, -1);
  drawCornerOrnament(ctx, CARD_WIDTH - 52, CARD_HEIGHT - 52, -1, -1);

  // Subtle Monogram Crest Medallion at Top
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, 205, 58, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
  ctx.fill();
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = goldGradient;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(cx, 205, 50, 0, Math.PI * 2);
  ctx.lineWidth = 0.85;
  ctx.strokeStyle = 'rgba(197, 160, 89, 0.5)';
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#B99246';
  ctx.font = '500 34px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('I & S', cx, 207);
  ctx.restore();

  // 3. Top Eyebrow: SAVE THE DATE (tracked-out uppercase, Gold #C5A059)
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = '#C5A059';
  ctx.font = '600 24px "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif';
  drawTrackedCenteredText(ctx, 'SAVE THE DATE', cx, 355, 10);

  // Small decorative star beneath eyebrow
  drawFourPointStar(ctx, cx, 398, 9, 3, goldGradient);

  // 4. Couple Names: Idowu & Simbiat (large classic serif, rich charcoal & metallic gold)
  ctx.textAlign = 'center';
  ctx.font = '500 96px "Cormorant Garamond", Georgia, serif';
  const leftName = 'Idowu ';
  const amp = '&';
  const rightName = ' Simbiat';

  const leftW = ctx.measureText(leftName).width;
  ctx.font = 'italic 400 94px "Cormorant Garamond", Georgia, serif';
  const ampW = ctx.measureText(amp).width;
  ctx.font = '500 96px "Cormorant Garamond", Georgia, serif';
  const rightW = ctx.measureText(rightName).width;

  const totalNameW = leftW + ampW + rightW;
  const startX = cx - totalNameW / 2;
  const namesY = 515;

  ctx.textAlign = 'left';
  ctx.fillStyle = '#2B2520';
  ctx.font = '500 96px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(leftName, startX, namesY);

  ctx.fillStyle = '#C5A059';
  ctx.font = 'italic 400 94px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(amp, startX + leftW, namesY);

  ctx.fillStyle = '#2B2520';
  ctx.font = '500 96px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(rightName, startX + leftW + ampW, namesY);
  ctx.textAlign = 'center';

  // Subtle Invitation Subline
  ctx.fillStyle = '#6E655D';
  ctx.font = 'italic 400 30px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('Together with their families, invite you to celebrate their union', cx, 578);

  // 5. Divider line in metallic Gold with center diamond
  const dividerY = 640;
  ctx.save();
  const lineGradLeft = ctx.createLinearGradient(cx - 260, dividerY, cx - 22, dividerY);
  lineGradLeft.addColorStop(0, 'rgba(197, 160, 89, 0)');
  lineGradLeft.addColorStop(1, '#C5A059');
  ctx.strokeStyle = lineGradLeft;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(cx - 260, dividerY);
  ctx.lineTo(cx - 22, dividerY);
  ctx.stroke();

  const lineGradRight = ctx.createLinearGradient(cx + 22, dividerY, cx + 260, dividerY);
  lineGradRight.addColorStop(0, '#C5A059');
  lineGradRight.addColorStop(1, 'rgba(197, 160, 89, 0)');
  ctx.strokeStyle = lineGradRight;
  ctx.beginPath();
  ctx.moveTo(cx + 22, dividerY);
  ctx.lineTo(cx + 260, dividerY);
  ctx.stroke();

  drawFourPointStar(ctx, cx, dividerY, 10, 3.5, goldGradient);
  ctx.restore();

  // 6. Date & Time
  ctx.fillStyle = '#2B2520';
  ctx.font = '600 36px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('Saturday, December 19th, 2026 • 10:00 AM', cx, 738);

  // 7. Venue
  ctx.fillStyle = '#8F6F32';
  ctx.font = '600 18px "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif';
  drawTrackedCenteredText(ctx, 'VENUE', cx, 818, 6);

  ctx.fillStyle = '#352E28';
  ctx.font = '500 30px "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif';
  ctx.fillText('Hallelujah Hotel, Arigidi Akoko, Ondo State', cx, 868);

  // Subtle horizontal hairline separator before dress code
  ctx.save();
  ctx.strokeStyle = 'rgba(197, 160, 89, 0.35)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(cx - 140, 932);
  ctx.lineTo(cx + 140, 932);
  ctx.stroke();
  ctx.restore();

  // 8. Dress Code + Mini Peach, White & Gold Swatches
  ctx.fillStyle = '#4A423B';
  ctx.font = '500 28px "Cormorant Garamond", Georgia, serif';
  ctx.fillText('Theme: Peach, White & Gold', cx, 996);

  const swatches = [
    { x: cx - 56, fill: '#F7CAC9', stroke: '#DF9F9D' },
    { x: cx, fill: '#FFFFFF', stroke: '#C5A059' },
    { x: cx + 56, fill: '#C5A059', stroke: '#9A7938' },
  ];

  swatches.forEach((swatch) => {
    ctx.save();
    ctx.beginPath();
    ctx.arc(swatch.x, 1044, 15, 0, Math.PI * 2);
    ctx.fillStyle = swatch.fill;
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = swatch.stroke;
    ctx.stroke();
    ctx.restore();
  });

  // 9. Subtle Bottom Brand Signature: Crafted by YellowCrowN (18px muted gold inside border)
  ctx.fillStyle = 'rgba(143, 111, 50, 0.78)';
  ctx.font = '500 18px "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif';
  drawTrackedCenteredText(ctx, 'Crafted by YellowCrowN', cx, 1252, 2.5);

  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), 'image/png', 1.0);
  });
}

export function SaveTheDateCardButton() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [saved, setSaved] = useState(false);
  const toastTimerRef = useRef<number | null>(null);

  const handleDownloadCard = async () => {
    if (isGenerating) return;
    setIsGenerating(true);

    try {
      const blob = await generateSaveTheDateBlob();
      if (!blob) return;

      const objectUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = objectUrl;
      link.download = FILENAME;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      window.setTimeout(() => {
        URL.revokeObjectURL(objectUrl);
      }, 1500);

      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      setSaved(true);
      toastTimerRef.current = window.setTimeout(() => {
        setSaved(false);
      }, 2500);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={handleDownloadCard}
        disabled={isGenerating}
        aria-label="Save The Date"
        aria-live="polite"
        className="w-48 h-11 overflow-hidden relative rounded-full border border-[#C5A059] bg-black/40 backdrop-blur-md flex items-center cursor-pointer hover:border-[#E5A91A] shadow-[0_0_20px_-6px_rgba(197,160,89,0.5)] transition-colors duration-300 disabled:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5A91A] focus-visible:ring-offset-2 focus-visible:ring-offset-black/40"
      >
        <span className="marquee-mask relative flex items-center w-full h-full overflow-hidden">
          <span className="marquee-scroll absolute left-0 inline-block uppercase tracking-[0.2em] text-xs font-semibold whitespace-nowrap text-[#E5A91A] drop-shadow-[0_0_6px_rgba(229,169,26,0.6)]">
            Save The Date
          </span>
        </span>
      </button>

      {/* Brief, Elegant Floating Confirmation Toast (2.5s) */}
      {saved && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2.5 rounded-full bg-[#2B2520]/95 border border-[#D4AF37]/65 px-5 py-3 text-xs sm:text-sm font-medium text-[#FAF8F5] shadow-[0_12px_32px_-8px_rgba(0,0,0,0.45)] backdrop-blur-md whitespace-nowrap"
        >
          <Check className="h-4 w-4 text-[#D4AF37] shrink-0" aria-hidden="true" />
          <span>Save-The-Date Card Saved!</span>
        </div>
      )}
    </>
  );
}
