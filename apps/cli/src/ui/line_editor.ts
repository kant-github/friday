export interface LineState {
    value: string;
    cursor: number;
}

export interface LineWindow {
    before: string;
    at: string;
    after: string;
}

export default class LineEditor {
    static of(value: string): LineState {
        return { value, cursor: value.length };
    }

    static insert(state: LineState, text: string): LineState {
        return {
            value:
                state.value.slice(0, state.cursor) +
                text +
                state.value.slice(state.cursor),
            cursor: state.cursor + text.length,
        };
    }

    static backspace(state: LineState): LineState {
        if (state.cursor === 0) {
            return state;
        }
        return {
            value:
                state.value.slice(0, state.cursor - 1) +
                state.value.slice(state.cursor),
            cursor: state.cursor - 1,
        };
    }

    static delete_word(state: LineState): LineState {
        const left = state.value.slice(0, state.cursor);
        const kept = left.replace(/\s*\S+\s*$/, "");
        return {
            value: kept + state.value.slice(state.cursor),
            cursor: kept.length,
        };
    }

    static clear_before(state: LineState): LineState {
        return { value: state.value.slice(state.cursor), cursor: 0 };
    }

    static move(state: LineState, by: number): LineState {
        const cursor = Math.min(
            state.value.length,
            Math.max(0, state.cursor + by),
        );
        return { ...state, cursor };
    }

    static home(state: LineState): LineState {
        return { ...state, cursor: 0 };
    }

    static end(state: LineState): LineState {
        return { ...state, cursor: state.value.length };
    }

    static window(state: LineState, room: number): LineWindow {
        const start = Math.max(0, state.cursor - room + 1);
        const shown = (state.value + " ").slice(start, start + room);
        const at = state.cursor - start;
        return {
            before: shown.slice(0, at),
            at: shown.slice(at, at + 1) || " ",
            after: shown.slice(at + 1),
        };
    }
}
