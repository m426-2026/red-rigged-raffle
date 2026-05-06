import { assertEquals } from "@std/assert";
import { RaffleLogic } from "./RaffleLogic.ts";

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
    const prices: string[] = 
        [
            "Price1",
            "Price2",
            "Price3",
            "Price4",
        ];

  const logic = new RaffleLogic;

  // Act
  const winCount = logic.raffle(entries, prices).length();

  // Assert
  assertEquals(winCount, 4);
});

Deno.test("If Entries < Prices, Prices shoudl eq. entries", () => {
  // Arrange
    const entries: string[] = 
        [
            "Guy1",
            "Guy2",
            "Guy3",
            "Guy4",
            "Guy5",
        ];
    const prices: string[] = 
        [
            "Price1",
            "Price2",
            "Price3",
            "Price4",
            "Price5",
            "Price6",
        ];

  const logic = new RaffleLogic;

  // Act
  const winCount = logic.raffle(entries, prices).length();

  // Assert
  assertEquals(winCount, 5);
});

