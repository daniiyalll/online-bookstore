// Cover art + short descriptions for the seeded novels.
export const BOOK_META = {
    "peer-e-kamil": {
        cover: "/covers/peer-e-kamil.svg",
        match: 99,
        description:
            "Imama Hashim and Salar Sikander — two lives pulled in opposite directions, bound by one search for meaning, faith and the perfect guide.",
    },
    "jannat ke pattay": {
        cover: "/covers/jannat-ke-pattay.svg",
        match: 97,
        description:
            "Haya Suleman's journey from Istanbul to a life she never planned — secrets, sacrifice and leaves of paradise.",
    },
    namal: {
        cover: "/covers/namal.svg",
        match: 96,
        description:
            "A story of revenge, justice and redemption woven around the verses of Surah An-Naml. Nothing is what it seems.",
    },
    "aab-e-hayat": {
        cover: "/covers/aab-e-hayat.svg",
        match: 95,
        description:
            "The sequel to Peer-e-Kamil — Salar and Imama face wealth, power and the trials that come with both.",
    },
    mushaf: {
        cover: "/covers/mushaf.svg",
        match: 94,
        description:
            "Mehmal's life changes when a copy of the Quran finds its way to her — a short, powerful story of guidance.",
    },
    bakht: {
        cover: "/covers/bakht.svg",
        match: 93,
        description:
            "Fate, family and the choices that shape a life — a sweeping Urdu novel about luck and what we make of it.",
    },
    "harry potter and the philosopher's stone": {
        cover: "/covers/harry-potter.svg",
        match: 98,
        description:
            "A boy who lived discovers he is a wizard and begins his first year at Hogwarts School of Witchcraft and Wizardry.",
    },
    "the hobbit": {
        cover: "/covers/the-hobbit.svg",
        match: 96,
        description:
            "Bilbo Baggins leaves his comfortable hobbit-hole for a quest with thirteen dwarves and the dragon Smaug.",
    },
    dune: {
        cover: "/covers/dune.svg",
        match: 95,
        description:
            "Paul Atreides travels to Arrakis, the desert planet and only source of the spice melange. The greatest sci-fi epic ever written.",
    },
    "the alchemist": {
        cover: "/covers/the-alchemist.svg",
        match: 94,
        description:
            "Santiago, an Andalusian shepherd, follows his dream to the pyramids of Egypt in search of treasure — and himself.",
    },
    "the adventures of sherlock holmes": {
        cover: "/covers/sherlock-holmes.svg",
        match: 95,
        description:
            "Twelve classic cases for the world's greatest detective and Dr Watson, from A Scandal in Bohemia onwards.",
    },
    "gone girl": {
        cover: "/covers/gone-girl.svg",
        match: 93,
        description:
            "Amy Dunne disappears on her fifth wedding anniversary. Her husband Nick becomes the prime suspect. Nothing adds up.",
    },
    "and then there were none": {
        cover: "/covers/and-then-there-were-none.svg",
        match: 96,
        description:
            "Ten strangers lured to an island, one by one they die. Agatha Christie's masterpiece — the best-selling mystery of all time.",
    },
    "pride and prejudice": {
        cover: "/covers/pride-and-prejudice.svg",
        match: 94,
        description:
            "Elizabeth Bennet spars with the proud Mr Darcy in Jane Austen's sharp, funny romance of manners.",
    },
    "the great gatsby": {
        cover: "/covers/the-great-gatsby.svg",
        match: 93,
        description:
            "Jay Gatsby's glittering parties hide a single obsession — Daisy Buchanan. The definitive Jazz Age novel.",
    },
    "jane eyre": {
        cover: "/covers/jane-eyre.svg",
        match: 92,
        description:
            "An orphaned governess, a brooding master, and a secret locked in the attic of Thornfield Hall.",
    },
};

export function metaFor(book) {
    return BOOK_META[String(book?.title || "").trim().toLowerCase()] || null;
}

export const CATEGORY_ROWS = [
    "Urdu Novels",
    "Fiction & Fantasy",
    "Mystery & Thriller",
    "Romance & Classics",
];
