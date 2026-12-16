const LessonStorage = (() => {
    const PREFIX = "opilab_lesson_";
    const TTL = 60 * 60 * 1000;

    function clear(taskId) {
        sessionStorage.removeItem(PREFIX + taskId);
    }

    function read(taskId) {
        try {
            const raw = sessionStorage.getItem(
                PREFIX + taskId
            );

            if (!raw) return null;

            const saved = JSON.parse(raw);

            if (
                !Number.isFinite(saved.expiresAt) ||
                Date.now() >= saved.expiresAt
            ) {
                clear(taskId);
                return null;
            }

            return saved;
        } catch {
            return null;
        }
    }

    function save(taskId, data) {
        try {
            const existing = read(taskId);

            const saved = {
                data: data,
                expiresAt: existing
                    ? existing.expiresAt
                    : Date.now() + TTL
            };

            sessionStorage.setItem(
                PREFIX + taskId,
                JSON.stringify(saved)
            );

            return true;
        } catch {
            return false;
        }
    }

    function load(taskId) {
        const saved = read(taskId);
        return saved ? saved.data : null;
    }

    function cleanup() {
        for (
            let i = sessionStorage.length - 1;
            i >= 0;
            i--
        ) {
            const key = sessionStorage.key(i);

            if (key && key.startsWith(PREFIX)) {
                read(key.slice(PREFIX.length));
            }
        }
    }

    cleanup();
    setInterval(cleanup, 1000);

    return {
        save,
        load,
        clear,
        cleanup
    };
})();
