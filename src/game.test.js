import { Ship } from './ship.js';
import { Gameboard } from './gameboard.js';

describe('Ship Factory / Class', () => {
  test('increments hits when hit() is called', () => {
    const ship = new Ship(3);
    ship.hit();
    expect(ship.hits).toBe(1);
  });

  test('calculates if ship is sunk', () => {
    const ship = new Ship(2);
    ship.hit();
    expect(ship.isSunk()).toBe(false);
    ship.hit();
    expect(ship.isSunk()).toBe(true);
  });
});

describe('Gameboard Class', () => {
  test('places ship at specific coordinates', () => {
    const board = new Gameboard();
    const ship = board.placeShip(3, 0, 0);
    expect(board.ships.length).toBe(1);
  });

  test('receives attack and hits ship', () => {
    const board = new Gameboard();
    board.placeShip(2, 0, 0);
    expect(board.receiveAttack(0, 0)).toBe(true);
  });

  test('records missed attack', () => {
    const board = new Gameboard();
    board.placeShip(2, 0, 0);
    board.receiveAttack(5, 5);
    expect(board.missedAttacks).toEqual([[5, 5]]);
  });

  test('reports all ships sunk correctly', () => {
    const board = new Gameboard();
    board.placeShip(1, 0, 0);
    board.receiveAttack(0, 0);
    expect(board.allShipsSunk()).toBe(true);
  });
});