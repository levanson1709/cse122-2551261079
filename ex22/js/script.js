const toggleButton = document.getElementById('theme-toggle');
const statusNote = document.getElementById('theme-status');
const STORAGE_KEY = 'cse122-ex22-theme';

function readStoredTheme() {
    try {
        return window.localStorage.getItem(STORAGE_KEY);
    } catch (error) {
        return null;
    }
}

function saveStoredTheme(theme) {
    try {
        window.localStorage.setItem(STORAGE_KEY, theme);
    } catch (error) {
        return;
    }
}

function applyTheme(isDark) {
    document.body.classList.toggle('dark-theme', isDark);
    toggleButton.setAttribute('aria-checked', String(isDark));
    statusNote.textContent = isDark
        ? 'Đây là giao diện ở chế độ TỐI (đang bật).'
        : 'Đây là giao diện ở chế độ SÁNG (đang bật).';
}

const storedTheme = readStoredTheme();
const prefersDark = typeof window.matchMedia === 'function'
    && window.matchMedia('(prefers-color-scheme: dark)').matches;
const initialDark = storedTheme ? storedTheme === 'dark' : prefersDark;

applyTheme(initialDark);

toggleButton.addEventListener('click', () => {
    const nextDark = !document.body.classList.contains('dark-theme');
    applyTheme(nextDark);
    saveStoredTheme(nextDark ? 'dark' : 'light');
});
