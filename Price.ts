export class Price {

  constructor(
    private priceName: string,
    private winnerNumber: number,
  ) {}

  public get getPrice(): string {
    return this.priceName;
  }

  public get getWinnerNumber(): number {
    return this.winnerNumber;
  }

  public set setWinnerNumber(neuerHase: number) {
    this.winnerNumber = neuerHase;
  }
}
