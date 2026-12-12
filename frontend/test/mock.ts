// Mock of @wailsio/runtime for headless visual testing of the reader.
// The bindings import CancellablePromise as a value and only use then/catch/
// await, so a Promise subclass satisfies both.
export class CancellablePromise<T> extends Promise<T> {}

const kana = "あいうえおかきくけこさしすせそたちつてとなにぬねのはひふへほまみむめもやゆよらりるれろわをん";

function fakeBook() {
    const paragraphs = [];
    for (let i = 0; i < 40; i++) {
        let text = "";
        for (let j = 0; j < 120; j++) text += kana[(i * 7 + j) % kana.length];
        paragraphs.push({ index: i, text });
    }
    return { path: "test", title: "Test", encoding: "UTF-8", chapters: [], paragraphs };
}

function resolve(id: number, args: unknown[]): unknown {
    console.log("[mock] call", id);
    switch (id) {
        case 2758386894: return ["UTF-8"];            // Encodings
        case 3723463392: return fakeBook();           // Load
        case 3202970713: return "test";               // PendingFile
        case 4181794346: return [null, false];        // PositionFor
        case 2444402007: return [];                   // Recent
        case 1618510507: return [];                   // dict Status
        default: return null;                         // Report/Save/Quit/...
    }
    void args;
}

export const Call = {
    ByID(id: number, ...args: unknown[]): CancellablePromise<unknown> {
        return new CancellablePromise((res) => res(resolve(id, args)));
    },
};

export const Create = {
    Data: (x: unknown) => x,
    Any: (x: unknown) => x,
    // Curried like the real runtime: Create.Array(factory) -> mapper.
    Array: (f: (v: unknown) => unknown) => (src: unknown) =>
        Array.isArray(src) ? src.map(f) : src,
    Nullable: (f: unknown) => f,
};

export const Events = {
    On(_name: string, _cb: (ev: { data?: unknown }) => void) {},
    Off(_name: string) {},
};