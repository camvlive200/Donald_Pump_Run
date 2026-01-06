import { GameState, GAME_CONFIG } from "./game-types";

export class GameRenderer {
  ctx: CanvasRenderingContext2D;
  canvas: HTMLCanvasElement;
  frameCount: number = 0;

  constructor(canvas: HTMLCanvasElement) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d')!;
  }

  render(state: GameState) {
    this.frameCount++;
    const { width, height } = this.canvas;
    
    // Clear canvas
    this.ctx.fillStyle = '#1a1a2e'; // Dark background
    this.ctx.fillRect(0, 0, width, height);

    // Draw Grid (Retro feel)
    this.drawGrid(width, height);

    // Draw Coins
    state.coins.forEach(coin => {
      this.drawCoin(coin.x, coin.y, coin.width, this.frameCount);
    });

    // Draw Player
    this.drawPlayer(state.player, this.frameCount);

    // Pump Mode Visuals
    if (state.player.isPumped) {
      this.drawPumpEffect(state.player);
    }
  }

  private drawGrid(width: number, height: number) {
    this.ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
    this.ctx.lineWidth = 1;
    const gridSize = 40;

    for (let x = 0; x <= width; x += gridSize) {
      this.ctx.beginPath();
      this.ctx.moveTo(x, 0);
      this.ctx.lineTo(x, height);
      this.ctx.stroke();
    }

    for (let y = 0; y <= height; y += gridSize) {
      this.ctx.beginPath();
      this.ctx.moveTo(0, y);
      this.ctx.lineTo(width, y);
      this.ctx.stroke();
    }
  }

  private drawPlayer(player: GameState['player'], frame: number) {
    const { x, y, width, height, isPumped } = player;

    this.ctx.save();
    
    // Glow effect
    this.ctx.shadowBlur = isPumped ? 20 : 10;
    this.ctx.shadowColor = isPumped ? 'var(--accent)' : 'var(--primary)';

    // Body
    this.ctx.fillStyle = isPumped ? '#d946ef' : '#f97316'; // Purple if pumped, Orange normally
    
    // Simple wobble animation when moving
    const wobble = (player.vx !== 0 || player.vy !== 0) 
      ? Math.sin(frame * 0.2) * 2 
      : 0;

    this.ctx.translate(x + width/2, y + height/2);
    this.ctx.rotate(wobble * Math.PI / 180);
    
    // Draw "Donald Pump" (Muscle shape - simplistic)
    this.ctx.fillRect(-width/2, -height/2, width, height);
    
    // Eyes (Sunglasses)
    this.ctx.fillStyle = '#000';
    this.ctx.fillRect(-10, -5, 20, 8);

    this.ctx.restore();
  }

  private drawCoin(x: number, y: number, size: number, frame: number) {
    this.ctx.save();
    
    const floatY = Math.sin(frame * 0.1) * 3;
    
    this.ctx.shadowBlur = 10;
    this.ctx.shadowColor = '#22d3ee'; // Cyan glow
    this.ctx.fillStyle = '#22d3ee';
    
    this.ctx.beginPath();
    this.ctx.arc(x + size/2, y + size/2 + floatY, size/2, 0, Math.PI * 2);
    this.ctx.fill();
    
    // Shine
    this.ctx.fillStyle = '#fff';
    this.ctx.beginPath();
    this.ctx.arc(x + size/2 - 2, y + size/2 + floatY - 2, 2, 0, Math.PI * 2);
    this.ctx.fill();

    this.ctx.restore();
  }

  private drawPumpEffect(player: GameState['player']) {
    // Particle effect logic could go here
    this.ctx.strokeStyle = `rgba(217, 70, 239, ${Math.random() * 0.5})`;
    this.ctx.lineWidth = 2;
    this.ctx.beginPath();
    this.ctx.arc(
      player.x + player.width/2, 
      player.y + player.height/2, 
      player.width + Math.random() * 10, 
      0, 
      Math.PI * 2
    );
    this.ctx.stroke();
  }
}
