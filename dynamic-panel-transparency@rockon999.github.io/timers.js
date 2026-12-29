import GLib from 'gi://GLib';

/* IDs of every pending source, so that they can all be dropped on disable. */
const active = new Set();

function add(handler, ms, repeat, args) {
    const id = GLib.timeout_add(GLib.PRIORITY_DEFAULT, ms, () => {
        if (!repeat) active.delete(id);

        handler?.(...args);

        /* The handler may have cleared its own interval. */
        return repeat && active.has(id) ? GLib.SOURCE_CONTINUE : GLib.SOURCE_REMOVE;
    });

    active.add(id);

    return id;
}

/**
 * @param {(...args: any[]) => any} handler
 * @param {number} ms
 * @returns {number}
 */
export function setTimeout(handler, ms, ...args) {
    return add(handler, ms, false, args);
}

/**
 * @param {(...args: any[]) => any} handler
 * @param {number} ms
 * @returns {number}
 */
export function setInterval(handler, ms, ...args) {
    return add(handler, ms, true, args);
}

/**
 * @param {number} id
 */
export function clearTimer(id) {
    if (active.delete(id)) GLib.source_remove(id);
}

export { clearTimer as clearTimeout, clearTimer as clearInterval };

/** Removes every pending timer. */
export function clearAllTimers() {
    for (const id of [...active]) clearTimer(id);
}
