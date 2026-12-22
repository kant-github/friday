const scrolled_property = "--showcase-scrolled";
const timeline_query = "animation-timeline: view()";

export class TrackScroll {
    private frame_id = 0;
    private listening = false;

    constructor(
        private readonly track: HTMLElement,
        private readonly screens: number,
    ) {}

    start() {
        if (CSS.supports(timeline_query)) {
            return;
        }
        this.listening = true;
        window.addEventListener("scroll", this.schedule, { passive: true });
        window.addEventListener("resize", this.schedule);
        this.update();
    }

    dispose() {
        if (!this.listening) {
            return;
        }
        this.listening = false;
        cancelAnimationFrame(this.frame_id);
        this.frame_id = 0;
        window.removeEventListener("scroll", this.schedule);
        window.removeEventListener("resize", this.schedule);
        this.track.style.removeProperty(scrolled_property);
    }

    private readonly schedule = () => {
        if (this.frame_id) {
            return;
        }
        this.frame_id = requestAnimationFrame(() => {
            this.frame_id = 0;
            this.update();
        });
    };

    private update() {
        const rect = this.track.getBoundingClientRect();
        const screen = rect.height / this.screens;
        if (screen <= 0) {
            return;
        }
        this.track.style.setProperty(
            scrolled_property,
            String(-rect.top / screen),
        );
    }
}
