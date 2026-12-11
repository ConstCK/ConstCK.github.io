export const CONFIG = {
    THEMES: ['mint', 'dark-saas', 'light-saas', 'luxury', 'burgundy'],
    DEFAULT_THEME: 'mint',

    LANGUAGES: ['ru', 'en'],
    DEFAULT_LANGUAGE: 'ru',

    SCROLL_THRESHOLD: 300,
    SCROLL_THROTTLE_DELAY: 16,

    ANIMATION_DELAY: 100,
    BADGE_ANIMATION_DELAY: 100,
    SECTION_ANIMATION_DELAY: 100,

    TIP_DURATION: 5000,
    TIP_SHOW_DELAY: 2000,

    STORAGE_PREFIX: 'cv',
    STORAGE_KEYS: {
        THEME: 'theme',
        THEME_MANUAL: 'theme-manual',
        LANGUAGE: 'lang',
        SECTIONS_STATE: 'sections-state',
        TIPS_SHOWN: 'tips-shown'
    },

    DEFAULT_OPEN_SECTIONS: 2,

    KEYBOARD_SHORTCUTS: {
        PRINT: 'KeyP',
        THEME_SWITCH: 'KeyK',
        OPEN_ALL: 'KeyO',
        CLOSE_ALL: 'KeyC'
    },

    BACK_TO_TOP_BUTTON: {
        SHOW_THRESHOLD: 300,
        SIZE: 50,
        BOTTOM_OFFSET: 30,
        RIGHT_OFFSET: 42
    },

    OBSERVER_OPTIONS: {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    }
};
