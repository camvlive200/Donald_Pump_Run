import { GameState, GAME_CONFIG, Player, Entity } from "./game-types";

export class GameEngine {
  state: GameState;
  private lastTime: number = 0;
  private pumpTimer: NodeJS.Timeout | null = null;

  constructor(width: number, height: number) {
    this.state = {
      player: {
        id: 'player',
        type: 'player',
        x: width / 2 - GAME_CONFIG.PLAYER_SIZE / 2,
        y: height / 2 - GAME_CONFIG.PLAYER_SIZE / 2,
        width: GAME_CONFIG.PLAYER_SIZE,
        height: GAME_CONFIG.PLAYER_SIZE,
        color: 'var(--primary)', // Orange
        speed: GAME_CONFIG.PLAYER_SPEED,
        isPumped: false,
        vx: 0,
        vy: 0,
      },
      coins: [],
      enemies: [],
      score: 0,
      gameOver: false,
      viewport: { width, height },
    };
    
    // Spawn initial coins
    this.spawnCoins(5);
  }

  private spawnCoins(count: number) {
    for (let i = 0; i < count; i++) {
      this.state.coins.push({
        id: Math.random().toString(36).substr(2, 9),
        type: 'coin',
        x: Math.random() * (this.state.viewport.width - GAME_CONFIG.COIN_SIZE),
        y: Math.random() * (this.state.viewport.height - GAME_CONFIG.COIN_SIZE),
        width: GAME_CONFIG.COIN_SIZE,
        height: GAME_CONFIG.COIN_SIZE,
        color: 'var(--secondary)', // Cyan
      });
    }
  }

  handleInput(keys: Set<string>) {
    const { player } = this.state;
    player.vx = 0;
    player.vy = 0;

    const speed = player.isPumped 
      ? player.speed * GAME_CONFIG.PUMPED_SPEED_MULTIPLIER 
      : player.speed;

    if (keys.has('ArrowUp') || keys.has('w')) player.vy = -speed;
    if (keys.has('ArrowDown') || keys.has('s')) player.vy = speed;
    if (keys.has('ArrowLeft') || keys.has('a')) player.vx = -speed;
    if (keys.has('ArrowRight') || keys.has('d')) player.vx = speed;

    // Normalize diagonal movement
    if (player.vx !== 0 && player.vy !== 0) {
      const factor = 1 / Math.sqrt(2);
      player.vx *= factor;
      player.vy *= factor;
    }
  }

  update(deltaTime: number) {
    if (this.state.gameOver) return;

    this.updatePlayer();
    this.checkCollisions();
    
    // Respawn coins if low
    if (this.state.coins.length < 3) {
      if (Math.random() < 0.05) this.spawnCoins(1);
    }
  }

  private updatePlayer() {
    const { player, viewport } = this.state;
    
    player.x += player.vx;
    player.y += player.vy;

    // Boundary checks
    player.x = Math.max(0, Math.min(player.x, viewport.width - player.width));
    player.y = Math.max(0, Math.min(player.y, viewport.height - player.height));
  }

  private checkCollisions() {
    const { player } = this.state;

    // Check Coin Collisions
    this.state.coins = this.state.coins.filter(coin => {
      if (this.isColliding(player, coin)) {
        this.collectCoin();
        return false;
      }
      return true;
    });

    // TODO: Add enemy logic later
  }

  private isColliding(a: Entity, b: Entity): boolean {
    return (
      a.x < b.x + b.width &&
      a.x + a.width > b.x &&
      a.y < b.y + b.height &&
      a.y + a.height > b.y
    );
  }

  private collectCoin() {
    this.state.score += 10;
    this.activatePumpMode();
  }

  private activatePumpMode() {
    const { player } = this.state;
    player.isPumped = true;
    
    // Reset timer if already active
    if (this.pumpTimer) clearTimeout(this.pumpTimer);
    
    this.pumpTimer = setTimeout(() => {
      player.isPumped = false;
      this.pumpTimer = null;
    }, GAME_CONFIG.PUMP_DURATION_MS);
  }

  reset() {
    if (this.pumpTimer) clearTimeout(this.pumpTimer);
    this.constructor(this.state.viewport.width, this.state.viewport.height);
  }
}
