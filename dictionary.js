/**
 * Dictionary words for Word Ladder Solver
 * Same words as dictionary.txt
 */

const DICTIONARY = [
    // Original words
    'COLD', 'CORD', 'CARD', 'WARD', 'WARM',
    'HATE', 'LATE', 'LANE', 'LONE', 'LOSE', 'LOST',
    'LAST', 'CAST', 'CASE', 'BASE', 'BARE', 'BARK',
    'DARK', 'DARE', 'CARE', 'CORE', 'BORE', 'BORN',
    'BURN', 'TURN', 'TURF', 'SURF', 'SURE', 'CURE',
    'CUTE', 'MUTE', 'MATE', 'MATH', 'PATH', 'BATH',
    'BATS', 'BITS', 'BITE', 'SITE', 'SIDE',
    // New words - Work/Word chain
    'WORD', 'WORK', 'FORK', 'PORK', 'PORT', 'SORT', 'SORE', 'WORE', 'MORE',
    // Love/Life chain
    'MOVE', 'LOVE', 'LIVE', 'LIFE', 'LIKE', 'LAKE', 'BAKE', 'MAKE', 'WAKE',
    'WAVE', 'WANE', 'WINE', 'WIDE', 'RIDE', 'HIDE', 'HIKE', 'HIRE',
    // Fire/Find chain
    'FIRE', 'FINE', 'FIND', 'FUND', 'HAND', 'HANG', 'BANG', 'BANK', 'RANK', 'TANK',
    // Walk/Talk chain
    'TALK', 'WALK', 'WALL', 'BALL', 'BELL', 'BELT', 'BEST', 'BENT', 'BEAT',
    // Bear/Beer chain
    'BEAR', 'BEER', 'DEER', 'DEAR', 'DEAD', 'HEAD', 'HEAL', 'HEAT', 'MEAT', 'MEAN', 'LEAN', 'LEAD',
    // Road/Load chain
    'LOAD', 'ROAD', 'TOAD', 'TOLD', 'GOLD', 'BOLD', 'BOND', 'POND', 'FOND',
    // Food/Good chain
    'FOOD', 'GOOD', 'MOOD', 'MOON', 'NOON', 'SOON', 'SONG', 'LONG', 'LUNG', 'HUNG', 'HUNT', 'HURT',
    // Park/Part chain
    'PART', 'PARK', 'MARK', 'MARS', 'CARS', 'BARS', 'EARS', 'FEAR', 'GEAR', 'YEAR', 'WEAR', 'WEAK', 'PEAK', 'PEAR', 'TEAR', 'TEAM', 'TERM',
    // Farm/Form chain
    'FIRM', 'FORM', 'WORM', 'WORN', 'CORN', 'HORN', 'HARM', 'FARM', 'FARE', 'FAME', 'GAME', 'GATE', 'GAVE', 'GALE', 'PALE',
    // File/Fill chain
    'PILE', 'FILE', 'FILL', 'BILL', 'KILL', 'KING', 'RING', 'SING', 'SINK', 'LINK', 'LINE', 'MINE', 'MINT', 'HINT', 'TINT', 'TINY',
    // Town/Down chain
    'TOWN', 'DOWN', 'DAWN', 'FAWN', 'LAWN', 'YAWN', 'YARN', 'BARN'
];

// Create a Set for O(1) lookup
const dictionarySet = new Set(DICTIONARY);
