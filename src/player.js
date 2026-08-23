import { Gameboard } from './gameboard.js';

export class Player {
  constructor(name, isComputer = false) {
    this.name = name;
    this.isComputer = isComputer;
    this.gameboard = new Gameboard();
  }

  getRandomCoordinates(boardSize = 10) {
    const x = Math.floor(Math.random() * boardSize);
    const y = Math.floor(Math.random() * boardSize);
    return [x, y];
  }

  makeRandomAttack(enemyBoard) {
    if (!this.isComputer) return;

    let attacked = false;
    while (!attacked) {
      const [x, y] = this.getRandomCoordinates(enemyBoard.size);
      
      const isMissed = enemyBoard.missedAttacks.some(([cx, cy]) => cx === x && cy === y);
      const isHit = enemyBoard.successfulAttacks.some(([cx, cy]) => cx === x && cy === y);

      if (!isMissed && !isHit) {
        enemyBoard.receiveAttack(x, y);
        attacked = true;
        return [x, y];
      }
    }
  }
}