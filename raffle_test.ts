import { assertEquals } from "@std/assert";
import { RaffleLogic } from "./RaffleLogic.ts";
import { Price } from "./Price.ts";

Deno.test("If Entries > Prices, all should be raffled.", () => {
  // Arrange
    const entries: string[] = 
        [
            "Guy1",
            "Guy2",
            "Guy3",
            "Guy4",
            "Guy5",
        ];
    const prices: Price[] = 
        [
            new Price("Price1", 1),
            new Price("Price2", 1),
            new Price("Price3", 2),
        ];

  const logic = new RaffleLogic(entries, prices);

  // Act
  const winCount = logic.raffle().size;

  // Assert
  assertEquals(winCount, 4);
});

Deno.test("If Entries < Prices, Prices should eq. entries", () => {
  // Arrange
    const entries: string[] = 
        [
            "Guy1",
            "Guy2",
            "Guy3",
            "Guy4",
            "Guy5",
        ];
    const prices: Price[] = 
        [
            new Price("Price1", 1),
            new Price("Price2", 2),
            new Price("Price3", 1),
            new Price("Price4", 1),
            new Price("Price5", 1)
        ];

  const logic = new RaffleLogic(entries, prices);

  // Act
  const winCount = logic.raffle().size;

  // Assert
  assertEquals(winCount, 5);
});

