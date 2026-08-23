import { Ship } from './ship.js';

export class Gameboard {
  constructor(size = 10) {
    this.size = size;
    this.ships = [];
    this.missedAttacks = [];
    this.successfulAttacks = [];
  }

  placeShip(length, x, y, isVertical = false) {
    const ship = new Ship(length);
    const coordinates = [];

    for (let i = 0; i < length; i++) {
      const coordX = isVertical ? x : x + i;
      const coordY = isVertical ? y + i : y;

      if (coordX >= this.size || coordY >= this.size) {
        throw new Error('Placement hors du plateau');
      }

      const isOccupied = this.ships.some(({ coords }) =>
        coords.some(([cx, cy]) => cx === coordX && cy === coordY)
      );

      if (isOccupied) {
        throw new Error('Emplacement déjà occupé');
      }

      coordinates.push([coordX, coordY]);
    }

    this.ships.push({ ship, coords: coordinates });
    return ship;
  }

  receiveAttack(x, y) {
    const isAlreadyMissed = this.missedAttacks.some(([cx, cy]) => cx === x && cy === y);
    const isAlreadyHit = this.successfulAttacks.some(([cx, cy]) => cx === x && cy === y);
    
    if (isAlreadyMissed || isAlreadyHit) {
      return false; // Coup légal déjà joué
    }

    for (const { ship, coords } of this.ships) {
      const hitFound = coords.some(([cx, cy]) => cx === x && cy === y);
      if (hitFound) {
        ship.hit();
        this.successfulAttacks.push([x, y]);
        return true;
      }
    }

    this.missedAttacks.push([x, y]);
    return false;
  }

  allShipsSunk() {
    return this.ships.every(({ ship }) => ship.isSunk());
  }
}