import { Pencil } from "@/components/sketch/pencil";
import type { Drawing } from "@/components/sketch/sketch_geometry";
import { Island } from "./seascape/island";
import { Sky } from "./seascape/sky";
import { Water } from "./seascape/water";
import { Hull } from "./ship/hull";
import { Masts } from "./ship/masts";
import { Rigging } from "./ship/rigging";
import { Sails, spanker } from "./ship/sails";
import { masts } from "./voyage_space";

export const voyage_seed = 1805;

export function build_voyage_drawing(): Drawing[] {
    const pencil = new Pencil(voyage_seed);
    const sky = new Sky(pencil);
    const island = new Island(pencil);
    const water = new Water(pencil);
    const hull = new Hull(pencil);
    const poles = new Masts(pencil);
    const sails = new Sails(pencil);
    const rigging = new Rigging(pencil);
    return [
        ...sky.draw(),
        ...island.draw_far_headland(),
        ...island.draw(),
        ...water.draw(),
        ...water.draw_ship_wake(),
        ...rigging.draw_stays(),
        ...poles.draw_pole(masts.mizzen),
        ...sails.draw_spanker(),
        poles.draw_spar(spanker.throat, spanker.peak, 4),
        poles.draw_spar(spanker.tack, spanker.clew, 4.5),
        ...sails.draw_square(masts.mizzen, true, false),
        ...poles.draw_yards(masts.mizzen),
        ...poles.draw_pole(masts.main),
        ...sails.draw_square(masts.main, true, true),
        ...poles.draw_yards(masts.main),
        ...sails.draw_staysails(),
        ...poles.draw_pole(masts.fore),
        ...sails.draw_square(masts.fore, false, true),
        ...poles.draw_yards(masts.fore),
        ...hull.draw(),
        ...rigging.draw_bowsprit(),
        ...sails.draw_jibs(),
        ...rigging.draw_shrouds(),
        ...rigging.draw_running(),
    ];
}

export const voyage_drawing: Drawing[] = build_voyage_drawing();
