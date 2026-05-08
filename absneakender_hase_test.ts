import { assertEquals } from "@std/assert";
import { AbsneakenderHase } from "./absneakender_hase.ts";
import { GewinnbarerHase } from "./gewinnbarer_hase.ts";

Deno.test("Verlosung verteilt die korrekte Anzahl Preise", () => {
  // Arrange
  const teilnehmer = ["@a", "@b", "@c", "@d"];
  const preise = [
    new GewinnbarerHase("Preis A", 2),
    new GewinnbarerHase("Preis B", 1),
  ];

  // Act
  const gewinnerMitPreis = new AbsneakenderHase(
    teilnehmer,
    preise,
  ).fuehreVerlosungDurch();

  // Assert
  assertEquals(gewinnerMitPreis.size, 3);
});
