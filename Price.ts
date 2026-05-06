export class Price {

  constructor(
    private priceName: string,
    private amount: number,
  ) {}

  public get getPrice(): string {
    return this.priceName;
  }

  public get getAmount(): number {
    return this.amount;
  }

  public set setAmount(newAmount: number) {
    this.amount = newAmount;
  }
}
