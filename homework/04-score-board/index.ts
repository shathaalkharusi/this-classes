// Task 4: score-board
// A small project: private list, methods and getters.
//
// - players is a private array of Player.
// - addPlayer(name) adds a player with 0 points.
// - addPoints(name, points) adds points. Unknown names are ignored.
// - The getter leader returns the player with the most points, or undefined when there are no players.
// - The getter total returns all points together.
// - Check: npx tsc --noEmit. Run: npx tsx index.ts
//
// Expected result:
// nobody
// Max
// 35

interface Player {
  name: string;
  points: number;
}

// Write the class ScoreBoard here.

class ScoreBoard{
  private players: Player[] = [];

  addPlayer(name: string): void {
    this.players.push({name: name, points: 0});
  }

  addPoints(name: string, points: number): void {
    const player = this.players.find(player => player.name === name);

    if (player) {
        player.points += points;
    }
  }

  get leader(): Player | undefined {
    if (this.players.length === 0) {
        return undefined;
    }

    return this.players.reduce((best, current) =>
        current.points > best.points ? current : best
    );
  }
  get total(): number {
    return this.players.reduce((sum, player) => sum + player.points, 0);
  }
}

const board = new ScoreBoard();
console.log(board.leader?.name ?? "nobody");

board.addPlayer("Ana");
board.addPlayer("Max");
board.addPoints("Ana", 10);
board.addPoints("Max", 25);
board.addPoints("Ira", 99);

console.log(board.leader?.name);
console.log(board.total);
