const c = {
      darkMode: 'class',
      theme: {
        extend: {
          fontFamily: {
            display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
            sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
            mono: ['"JetBrains Mono"', 'monospace'],
          },
          colors: {
            emerald: {
              DEFAULT: '#3B82F6',
              light: '#60A5FA',
              dark: '#1D4ED8',
              soft: 'rgba(59, 130, 246, 0.12)',
            },
            accent: {
              DEFAULT: '#3B82F6',
              light: '#60A5FA',
              dark: '#1D4ED8',
            },
            amberwarm: {
              DEFAULT: '#F59E0B',
              soft: 'rgba(245, 158, 11, 0.12)',
            }
          }
        }
      }
    };
module.exports = { ...c, content: ["./index.html"] };
