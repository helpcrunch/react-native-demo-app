import { signal } from "@preact/signals-react";

// Set by the widget's events (components/Helpcrunch.js), read by the menu and the Details screen.
export const isWidgetReady = signal(false);
export const unreadChats = signal(0);
export const lastResult = signal('');
