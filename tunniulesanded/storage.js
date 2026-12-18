const LessonStorage = (() => {
    const PREFIX = "opilab_lesson_";
    const TTL = 90 * 60 * 1000;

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
            try { clear(taskId); } catch {}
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

    const DIRECT_KEYS = [
        "opilab-inimeseopetus-8-religioon-01-v2",
        "opilab-inimeseopetus-8-religioon-01-v1",
        "opilab-informaatika-7-excel-salapildid-v1"
    ];
    function cleanup() {
        for (const key of DIRECT_KEYS) {
            try {
                const raw = sessionStorage.getItem(key);
                if (raw !== null) {
                    const data = JSON.parse(raw);
                    if (!Number.isFinite(data?.startedAt) || Date.now() >= data.startedAt + TTL || data.startedAt > Date.now()) sessionStorage.removeItem(key);
                }
                // Remove old persistent result copies only, not the language preference.
                localStorage.removeItem(key);
            } catch {}
        }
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
    if (typeof window !== "undefined") {
        window.addEventListener("focus", cleanup);
        window.addEventListener("pageshow", cleanup);
    }
    if (typeof document !== "undefined") document.addEventListener("visibilitychange", cleanup);

    return {
        save,
        load,
        clear,
        cleanup
    };
})();
