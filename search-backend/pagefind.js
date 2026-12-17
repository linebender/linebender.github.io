let vocabulary;

export function loadVocabulary() {
    vocabulary ??= fetch("/pagefind/words.txt").then(async response => {
        if (!response.ok) throw new Error(response.statusText);
        return (await response.text()).split("\n");
    }).catch(() => {
        vocabulary = undefined;
        return null;
    });
    return vocabulary;
}

export function matchesVocabulary(query, words) {
    const tokens = query.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").trim().split(/\s+/);
    // Leave tokens with punctuation or digits to Pagefind's own parser.
    return tokens.every(token => !/^[a-z][a-z_]*$/.test(token) ||
        words.some(word => word.startsWith(token)));
}

// Pagefind Component UI uses this factory from its configured bundle path.
export function createInstance({ onUnavailable, ...options }) {
    const index = import("/pagefind/pagefind.js").then(pagefind => pagefind.createInstance(options));
    let latestSearch = 0;
    return {
        async filters() {
            try {
                return await (await index).filters();
            } catch {
                onUnavailable();
                return {};
            }
        },
        async search(query, searchOptions) {
            const searchId = ++latestSearch;
            const reportFailure = () => {
                if (searchId === latestSearch) onUnavailable(query);
            };
            try {
                const matches = await (await index).search(query, searchOptions);
                for (const result of matches?.results ?? []) {
                    const loadData = result.data;
                    result.data = async () => {
                        try {
                            return await loadData();
                        } catch (error) {
                            reportFailure();
                            throw error;
                        }
                    };
                }
                return matches;
            } catch {
                reportFailure();
                return null;
            }
        },
    };
}
