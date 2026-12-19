import type { Config } from "tailwindcss";

export default {
	darkMode: ["class"],
	content: [
		"./pages/**/*.{ts,tsx}",
		"./components/**/*.{ts,tsx}",
		"./app/**/*.{ts,tsx}",
		"./src/**/*.{ts,tsx}",
	],
	prefix: "",
	theme: {
		container: {
			center: true,
			padding: '2rem',
			screens: {
				'2xl': '1400px'
			}
		},
		extend: {
			colors: {
				ink: {
					DEFAULT: 'hsl(var(--ink) / <alpha-value>)',
					raised: 'hsl(var(--ink-raised) / <alpha-value>)',
					surface: 'hsl(var(--ink-surface) / <alpha-value>)',
				},
				line: 'hsl(var(--line) / <alpha-value>)',
				cream: {
					DEFAULT: 'hsl(var(--cream) / <alpha-value>)',
					soft: 'hsl(var(--cream-soft) / <alpha-value>)',
					muted: 'hsl(var(--cream-muted) / <alpha-value>)',
				},
				ember: {
					DEFAULT: 'hsl(var(--ember) / <alpha-value>)',
					hover: 'hsl(var(--ember-hover) / <alpha-value>)',
				},
				border: 'hsl(var(--border) / <alpha-value>)',
				input: 'hsl(var(--input) / <alpha-value>)',
				ring: 'hsl(var(--ring) / <alpha-value>)',
				background: 'hsl(var(--background) / <alpha-value>)',
				foreground: 'hsl(var(--foreground) / <alpha-value>)',
				primary: {
					DEFAULT: 'hsl(var(--primary) / <alpha-value>)',
					foreground: 'hsl(var(--primary-foreground) / <alpha-value>)',
					glow: 'hsl(var(--primary-glow) / <alpha-value>)'
				},
				secondary: {
					DEFAULT: 'hsl(var(--secondary) / <alpha-value>)',
					foreground: 'hsl(var(--secondary-foreground) / <alpha-value>)'
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive) / <alpha-value>)',
					foreground: 'hsl(var(--destructive-foreground) / <alpha-value>)'
				},
				muted: {
					DEFAULT: 'hsl(var(--muted) / <alpha-value>)',
					foreground: 'hsl(var(--muted-foreground) / <alpha-value>)'
				},
				accent: {
					DEFAULT: 'hsl(var(--accent) / <alpha-value>)',
					foreground: 'hsl(var(--accent-foreground) / <alpha-value>)'
				},
				popover: {
					DEFAULT: 'hsl(var(--popover) / <alpha-value>)',
					foreground: 'hsl(var(--popover-foreground) / <alpha-value>)'
				},
				card: {
					DEFAULT: 'hsl(var(--card) / <alpha-value>)',
					foreground: 'hsl(var(--card-foreground) / <alpha-value>)'
				},
				sidebar: {
					DEFAULT: 'hsl(var(--sidebar-background) / <alpha-value>)',
					foreground: 'hsl(var(--sidebar-foreground) / <alpha-value>)',
					primary: 'hsl(var(--sidebar-primary) / <alpha-value>)',
					'primary-foreground': 'hsl(var(--sidebar-primary-foreground) / <alpha-value>)',
					accent: 'hsl(var(--sidebar-accent) / <alpha-value>)',
					'accent-foreground': 'hsl(var(--sidebar-accent-foreground) / <alpha-value>)',
					border: 'hsl(var(--sidebar-border) / <alpha-value>)',
					ring: 'hsl(var(--sidebar-ring) / <alpha-value>)'
				}
			},
			fontFamily: {
				sans: 'var(--font-sans)',
				mono: 'var(--font-mono)',
			},
			fontSize: {
				display: ['var(--text-display)', { lineHeight: '0.9', letterSpacing: 'var(--track-display)', fontWeight: '600' }],
				h1: ['var(--text-h1)', { lineHeight: '0.98', letterSpacing: 'var(--track-heading)', fontWeight: '600' }],
				h2: ['var(--text-h2)', { lineHeight: '1.05', letterSpacing: 'var(--track-heading)', fontWeight: '600' }],
				h3: ['var(--text-h3)', { lineHeight: '1.15', letterSpacing: 'var(--track-heading)', fontWeight: '500' }],
				lead: ['var(--text-lead)', { lineHeight: '1.5' }],
				small: ['var(--text-small)', { lineHeight: '1.55' }],
				mono: ['var(--text-mono)', { lineHeight: '1.5', letterSpacing: '0' }],
			},
			spacing: {
				gutter: 'var(--gutter)',
				section: 'var(--section-y)',
			},
			maxWidth: {
				page: 'var(--content-max)',
				measure: 'var(--measure)',
			},
			screens: {
				'3xl': '1920px',
			},
			transitionDuration: {
				micro: 'var(--dur-micro)',
				ui: 'var(--dur-ui)',
				reveal: 'var(--dur-reveal)',
				signature: 'var(--dur-signature)',
			},
			transitionTimingFunction: {
				out: 'var(--ease-out)',
				expo: 'var(--ease-expo)',
				standard: 'var(--ease-standard)',
				inout: 'var(--ease-inout)',
			},
			backgroundImage: {
				'gradient-primary': 'var(--gradient-primary)',
				'gradient-subtle': 'var(--gradient-subtle)',
				'gradient-card': 'var(--gradient-card)',
			},
			boxShadow: {
				'elegant': 'var(--shadow-elegant)',
				'card': 'var(--shadow-card)',
				'glow': 'var(--shadow-glow)',
			},
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)'
			},
			keyframes: {
				'accordion-down': {
					from: { height: '0' },
					to: { height: 'var(--radix-accordion-content-height)' }
				},
				'accordion-up': {
					from: { height: 'var(--radix-accordion-content-height)' },
					to: { height: '0' }
				},
				'fade-in': {
					'0%': { opacity: '0', transform: 'translateY(20px)' },
					'100%': { opacity: '1', transform: 'translateY(0)' }
				},
				'fade-in-up': {
					'0%': { opacity: '0', transform: 'translateY(30px)' },
					'100%': { opacity: '1', transform: 'translateY(0)' }
				},
				'scale-in': {
					'0%': { opacity: '0', transform: 'scale(0.95)' },
					'100%': { opacity: '1', transform: 'scale(1)' }
				},
				'glow-pulse': {
					'0%, 100%': { boxShadow: 'var(--shadow-glow)' },
					'50%': { boxShadow: '0 0 50px hsl(var(--ember) / 0.3)' }
				},
				'float': {
					'0%, 100%': { transform: 'translateY(0)' },
					'50%': { transform: 'translateY(-10px)' }
				}
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out',
				'fade-in': 'fade-in 0.6s ease-out',
				'fade-in-up': 'fade-in-up 0.8s ease-out',
				'scale-in': 'scale-in 0.4s ease-out',
				'glow-pulse': 'glow-pulse 2s ease-in-out infinite',
				'float': 'float 3s ease-in-out infinite'
			}
		}
	},
	plugins: [require("tailwindcss-animate")],
} satisfies Config;
