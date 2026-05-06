import { assertEquals } from "@std/assert";
import { destinations } from "./Destinations.ts";

Deno.test("Dubai folgt auf Istanbul", () => {
  // Arrange
  const start = destinations.indexOf("Istanbul");

  // Act
  const nextStepper = destinations[start + 1];

  // Assert
  assertEquals(nextStepper, "Dubai");
});

Deno.test("Zypern folgt auf Dubai", () => {
  // Given
  const start = destinations.indexOf("Dubai");

  // When
  const nextStepper = destinations[start + 1];

  // Then
  assertEquals(nextStepper, "Zypern");
});
