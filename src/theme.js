import { extendTheme } from '@chakra-ui/react';

export const theme = extendTheme({
  config: { initialColorMode: 'light', useSystemColorMode: false },
  fonts: {
    heading: `'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif`,
    body: `'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif`,
  },
  colors: {
    brand: {
      50: '#fff1ea', 100: '#ffd9c7', 200: '#ffbb9c', 300: '#f9976b', 400: '#f27a47',
      500: '#e8672c', 600: '#c95120', 700: '#a03f19', 800: '#762e12', 900: '#4d1e0b',
    },
  },
  styles: {
    global: (p) => ({
      body: { bg: p.colorMode === 'dark' ? '#0f1218' : '#f4f5f7', color: p.colorMode === 'dark' ? 'gray.100' : 'gray.800' },
    }),
  },
  components: {
    Button: { defaultProps: { colorScheme: 'brand' } },
  },
});
