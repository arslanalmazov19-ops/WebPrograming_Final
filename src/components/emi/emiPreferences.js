import { useSyncExternalStore } from 'react';

const key = 'engineering-college.emi.v1';
const defaults = { visible: true, animate: true, automaticSpeech: true };
const listeners = new Set();

function readPreferences() {
    try {
        const stored = JSON.parse(window.localStorage.getItem(key));
        return Object.fromEntries(Object.entries(defaults).map(([name, value]) => [
            name, typeof stored?.[name] === 'boolean' ? stored[name] : value
        ]));
    } catch {
        return defaults;
    }
}

let preferences = readPreferences();

function notify() {
    for (const listener of listeners) listener();
}

function onStorage(event) {
    if (event.key !== key && event.key !== null) return;
    preferences = readPreferences();
    notify();
}

function subscribe(listener) {
    if (!listeners.size) window.addEventListener('storage', onStorage);
    listeners.add(listener);
    return () => {
        listeners.delete(listener);
        if (!listeners.size) window.removeEventListener('storage', onStorage);
    };
}

export function updateEmiPreference(name, value) {
    preferences = { ...preferences, [name]: value };
    try {
        window.localStorage.setItem(key, JSON.stringify(preferences));
    } catch {
        // Keep the current settings when storage is unavailable.
    }
    notify();
}

export function useEmiPreferences() {
    return useSyncExternalStore(subscribe, () => preferences);
}
