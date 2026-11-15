// Links between the Ems apps. Override at build time with VITE_TOWN_URL / VITE_MEALS_URL if the hosts change.
export const TOWN_URL = (import.meta.env.VITE_TOWN_URL || 'https://emstown.onrender.com') + '?from=nook'; // opens the game with the car parked at EmsNook
export const MEALS_URL = import.meta.env.VITE_MEALS_URL || 'https://emsmeals.onrender.com';
