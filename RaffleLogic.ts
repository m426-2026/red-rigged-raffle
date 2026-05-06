import { Price } from "./Price.ts";

export class RaffleLogic {
  constructor(
    private entries: string[],
    private prices: Price[],
  ) {}

  // Main logic
  public raffle(): Map<string, string> {
    const shuffledEntries = this.shuffleEntries();
    const raffleResults = this.assignPrices(shuffledEntries);
   return raffleResults;
  }

  // Returns a shuffled list of entries
  private shuffleEntries(){
    const shuffledList = new Array<string>();
    while (this.entries.length > 0) {
      const randomNumber = Math.random();
      const participantNumber = Math.floor(
        randomNumber * this.entries.length,
      );
      const selectedParticipant = this.entries[participantNumber];
      shuffledList.push(selectedParticipant);
      this.entries.splice(participantNumber, 1);
    }
    return shuffledList;
  }

  // Assigns a single price to entries.
  private assignPrices(shuffledEntries: string[]){
    const assignedPrices = new Map<string, string>();
    while (this.prices.length > 0 && shuffledEntries.length > 0) {
      const nextPrice = this.prices[0];
      const nextWinner = shuffledEntries.shift() || "";
      if (!assignedPrices.has(nextWinner)){
        assignedPrices.set(nextWinner, nextPrice.getPrice);
        if (nextPrice.getAmount <= 1) {
          this.prices.shift();
        } else {
          this.prices[0].setAmount = (nextPrice.getAmount - 1);
        }
      }
    }
    return assignedPrices;
  }
}
