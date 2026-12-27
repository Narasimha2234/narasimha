/** The little app in the first screen: what can be changed, and what it can be changed to. */
export const skies = {
  ember: { sky: '#FF5A36', fg: '#121212', sun: '#F5EBDD' },
  cream: { sky: '#F5EBDD', fg: '#121212', sun: '#FF5A36' },
  night: { sky: '#23305a', fg: '#F5EBDD', sun: '#FF5A36' },
};

export const options = {
  color: ['ember', 'cream', 'night'],
  greeting: ['Namaste', 'Hello', 'Hola', 'Bonjour'],
  size: [72, 48],
  round: [28, 8],
} as const;

export type Key = keyof typeof options;
export type Hello = { [K in Key]: (typeof options)[K][number] } & { hi: number };

export const start: Hello = { color: 'ember', greeting: 'Namaste', size: 72, round: 28, hi: 1 };
