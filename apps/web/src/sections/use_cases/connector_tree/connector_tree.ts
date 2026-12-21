export type TreeLeaf = {
    label: string;
    right: number;
    y: number;
    path: string;
};

type TreeOptions = {
    root_x: number;
    root_y: number;
    first_right: number;
    step_x: number;
    step_y: number;
    drop_gap: number;
    radius: number;
};

export class ConnectorTree {
    readonly width = 300;
    readonly height = 200;

    constructor(
        private readonly labels: string[],
        private readonly options: TreeOptions,
    ) {}

    root() {
        return { x: this.options.root_x, y: this.options.root_y };
    }

    leaves(): TreeLeaf[] {
        return this.labels.map((label, index) => {
            const right =
                this.options.first_right + index * this.options.step_x;
            const y = this.options.root_y + (index + 1) * this.options.step_y;
            return { label, right, y, path: this.branch(index, right, y) };
        });
    }

    private branch(index: number, right: number, y: number) {
        const { root_x, root_y, drop_gap, radius } = this.options;
        const drop_x = right + drop_gap;
        const end_x = right - 8;
        const start = `M ${root_x + 20} ${root_y} H ${drop_x - radius}`;
        const is_last = index === this.labels.length - 1;
        const corner = is_last
            ? `Q ${drop_x} ${root_y} ${drop_x} ${root_y + radius}`
            : `H ${drop_x}`;
        return `${start} ${corner} V ${y - radius} Q ${drop_x} ${y} ${drop_x - radius} ${y} H ${end_x}`;
    }
}
