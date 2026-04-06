export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        bg: { primary: '#ffffff', secondary: '#f5f5f2', tertiary: '#f0efe9' },
        tx: { primary: '#1a1a18', secondary: '#5f5e5a', tertiary: '#888780' },
        border: { light: 'rgba(0,0,0,0.10)', mid: 'rgba(0,0,0,0.18)' },
        accent: { orange: '#c85a1a', green: '#1D9E75', red: '#e24b4a' },
        blue: { bg: '#e6f1fb', text: '#185fa5' },
        green: { bg: '#eaf3de', text: '#3b6d11' },
        amber: { bg: '#faeeda', text: '#854f0b' },
      },
      fontFamily: {
        serif: ['"DM Serif Display"', 'serif'],
        mono: ['"DM Mono"', 'monospace'],
        sans: ['Pretendard', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      borderRadius: { md: '8px', lg: '12px' },
    },
  },
  plugins: [],
}