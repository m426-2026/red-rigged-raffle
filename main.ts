import { RaffleLogic } from "./RaffleLogic.ts";
import { Price } from "./Price.ts";

export class Verlosung {
  public main() {
    const entries = [
      "@Gangsta2007",
      "@LockeDerBoss",
      "@MiiMiiSeinBruder",
      "@AlphaKevin",
      "@RedSoldier499",
      "@Louisa12",
      "@Drachenlord",
      "@Tanzverbot",
      "@tiger10ab",
      "@kaesekrokette99",
      "@fortnite4ever",
      "@ColdplayFan",
      "@Sören2013",
      "@MichiJackson",
      "@WBSLegal",
      "@Ronaldo7",
      "@Timmmäääh",
      "@SonGoku2011",
      "@NarutoBoy2000",
      "@Diggah69",
      "@roflomat",
      "@waifu_weeb",
      "@derp",
      "@MaxPower9000",
      "@MikrowellenPizza2006",
      "@MeddlFan",
      "@SpecialNeedChild37",
      "@LeonMachere",
      "@LeonMachere",
      "@LeonMachere",
      "@LeonMachere",
      "@LeonMachere",
      "@LeonMachere",
      "@LeonMachere",
      "@LeonMachere",
      "@LeonMachere",
      "@LeonMachere",
      "@LeonMachere",
      "@LeonMachere",
      "@SimonDesue",
      "@SimonDesue",
      "@SimonDesue",
      "@SimonDesue",
      "@SimonDesue",
      "@SimonDesue",
      "@PrinzPuma",
      "@PrinzPuma",
      "@PrinzPuma",
      "@PrinzPuma",
    ];
    const prices = [
      new Price("iPhone 17 Pro", 1),
      new Price("Trip nach Dubai", 1),
      new Price("Stepper nach Istanbul", 1),
      new Price("Flug nach Zypern", 1),
      new Price("10 kg Haribo", 2),
      new Price("PlayStation 5 Slim", 3),
      new Price("gebrauchte Sneaker", 5),
    ];
    const winners = new RaffleLogic(
      entries,
      prices,
    ).raffle();
    for (const [participant, price] of winners.entries()) {
      console.log(`${participant} gewinnt ${price}`);
    }
  }
}

new Verlosung().main();
