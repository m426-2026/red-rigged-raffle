//     _    _                          _                  _           _   _
//    / \  | |__  ___ _ __   ___  __ _| | _____ _ __   __| | ___ _ __| | | | __ _ ___  ___
//   / _ \ | '_ \/ __| '_ \ / _ \/ _` | |/ / _ \ '_ \ / _` |/ _ \ '__| |_| |/ _` / __|/ _ \
//  / ___ \| |_) \__ \ | | |  __/ (_| |   <  __/ | | | (_| |  __/ |  |  _  | (_| \__ \  __/
// /_/   \_\_.__/|___/_| |_|\___|\__,_|_|\_\___|_| |_|\__,_|\___|_|  |_| |_|\__,_|___/\___|

import { GewinnbarerHase } from "./gewinnbarer_hase.ts";

export class AbsneakenderHase {
  constructor(
    private teilnehmer: string[],
    private preise: GewinnbarerHase[],
  ) {}

  //  _____________________________
  // < Finger weg von meinem Code! >
  //  -----------------------------
  //       \                    / \  //\
  //        \    |\___/|      /   \//  \\
  //             /0  0  \__  /    //  | \ \
  //            /     /  \/_/    //   |  \  \
  //            @_^_@'/   \/_   //    |   \   \
  //            //_^_/     \/_ //     |    \    \
  //         ( //) |        \///      |     \     \
  //       ( / /) _|_ /   )  //       |      \     _\
  //     ( // /) '/,_ _ _/  ( ; -.    |    _ _\.-~        .-~~~^-.
  //   (( / / )) ,-{        _      `-.|.-~-.           .~         `.
  //  (( // / ))  '/\      /                 ~-. _ .-~      .-~^-.  \
  //  (( /// ))      `.   {            }                   /      \  \
  //   (( / ))     .----~-.\        \-'                 .~         \  `. \^-.
  //              ///.----..>        \             _ -~             `.  ^-`  ^-_
  //                ///-._ _ _ _ _ _ _}^ - - - - ~                     ~-- ,.-~
  //
//  _____
// < nö >
//  -----
//           \
//             \             .:---------:.
//               \        .:               :.
//                     .· __..~~       ~~..__ ·.
//                ___________________________________
//                 |  :   ---     | |     ---   :  |
//            __   | :   / @ \    | |    / @ \   : |
//           /  \   \:   \___/   /   \   \___/   :/
//   _  _  _ |  |    \          /     \          /
//  / \/ \/ \|  |    : --------         -------- :
//  |  |  | _|_ |    :    o   __________    o    :
//  \_/\_/\|    |     :  。 0 |   ||   |  0  。 :
//  |       \_  |      :-     \___/\___/      -:
//  |   _____   |       .-                   -.
//   \     /   /          .-               -.
//    \______ /              :-----------:
   

  public fuehreVerlosungDurch(): Map<string, string> {
    const gewinnerMitPreis = new Map<string, string>();
    const gemischteTeilnehmer = this.mischeTeilnehmer();

    while (this.preise.length > 0 && gemischteTeilnehmer.length > 0) {
      this.verloseNaechstenPreis(gemischteTeilnehmer, gewinnerMitPreis);
    }

    return gewinnerMitPreis;
  }

  private mischeTeilnehmer(): string[] {
    const verbleibendeTeilnehmer = [...this.teilnehmer];
    const gemischteTeilnehmer: string[] = [];

    // Fisher-Yates-artiges Ziehen in eine neue Liste.
    while (verbleibendeTeilnehmer.length > 0) {
      const zufallsIndex = Math.floor(
        Math.random() * verbleibendeTeilnehmer.length,
      );
      const ausgewaehlterTeilnehmer = verbleibendeTeilnehmer.splice(
        zufallsIndex,
        1,
      )[0];
      gemischteTeilnehmer.push(ausgewaehlterTeilnehmer);
    }

    return gemischteTeilnehmer;
  }

  private verloseNaechstenPreis(
    gemischteTeilnehmer: string[],
    gewinnerMitPreis: Map<string, string>,
  ) {
    const aktuellerPreis = this.preise[0];
    const gewinner = gemischteTeilnehmer.shift();

    if (!gewinner) {
      return;
    }

    gewinnerMitPreis.set(gewinner, aktuellerPreis.name);
    this.aktualisierePreisbestand(aktuellerPreis);
  }

  private aktualisierePreisbestand(aktuellerPreis: GewinnbarerHase) {
    if (aktuellerPreis.quantity > 1) {
      aktuellerPreis.quantity--;
      return;
    }

    this.preise.shift();
  }
}
