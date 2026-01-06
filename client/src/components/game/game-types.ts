export interface Position {
  x: number;
  y: number;
}

export interface Entity {
  id: string;
  type: 'player' | 'coin' | 'enemy';
  x: number;
  y: number;
  width: number;
  height: number;
  color: string;
}

export interface Player extends Entity {
  type: 'player';
  speed: number;
  isPumped: boolean;
  vx: number;
  vy: number;
}

export interface GameState {
  player: Player;
  coins: Entity[];
  enemies: Entity[];
  score: number;
  gameOver: boolean;
  viewport: { width: number; height: number };
}

export const GAME_CONFIG = {
  PLAYER_SIZE: 32,
  PLAYER_SPEED: 5,
  PUMPED_SPEED_MULTIPLIER: 1.5,
  PUMP_DURATION_MS: 5000,
  COIN_SIZE: 16,
  ENEMY_SIZE: 32,
  ENEMY_SPEED: 2,
};
