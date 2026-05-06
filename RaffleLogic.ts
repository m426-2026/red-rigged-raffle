import { Price } from "./Price.ts";

export class RaffleLogic {
  constructor(
    private entries: string[],
    private prices: Price[],
  ) {}

  //Main Logic
  public raffle(): Map<string, string> {
    const assignedPrices = new Map<string, string>();
    const entries = new Array<string>();

    const winners = this.selectWinners(entries);
    const raffleResults = this.assignPrices(assignedPrices, winners)

   return raffleResults
  }

  //Selects participants, and removes them from Pool.
  private selectWinners(participants: string[] ){
     while (this.entries.length > 0) {
      const randomNumber = Math.random();
      const selectedNumber = Math.floor(
        randomNumber * this.entries.length,
      );
      const selectedParticipant = this.entries[selectedNumber];
      participants.push(selectedParticipant);
      this.entries.pop();
    }
    //Returns empty participant array!
    return participants
  }

  //Assigns entries to prices
  private assignPrices(assignedPrices: Map<string, string>, winners: string[]){
     while (this.prices.length > 0 && winners.length > 0) {
      const nextPrice = this.prices[0];
      const nextWinner = winners.shift() || "";
      assignedPrices.set(nextWinner, nextPrice.getPrice);
      if (nextPrice.getWinnerNumber > 0) {
        this.prices.shift();
      } else {
        this.prices[0].setWinnerNumber--;
      }
    }
    return assignedPrices;
  }
}
