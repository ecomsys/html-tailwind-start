/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./*.html",
        "./src/**/*.{js,ts}"
    ],

    theme: {
        container: {
            center: true,     // центрируем контейнер

            // padding: '1rem',  // можно оставить только одно значение для всех скринов
            padding: {
                DEFAULT: '1rem',
                sm: '1rem',
                md: '2rem',
                lg: '3rem',
                xl: '4rem',
                '2xl': '5rem',
            },
            screens: {
                sm: '40rem',
                md: '48rem',
                lg: '64rem',
                xl: '80rem',
                '2xl': '90rem',
                '3xl': '117.5rem',
            },
        },

        extend: {
            colors: {    // задаем палитру цветов из макета. Испрользовать например text-primary, bg-seconadry и т.д.
                primary: '#3b82f6',
                secondary: '#64748b',
                accent: '#22c55e',
                dark: '#0f172a',
                light: '#f8fafc',
            },

            fontFamily: {
                sans: ['Inter', 'sans-serif'],   // font-sans это будет шрифт Inter
            },

            fontSize: {
                'xs': ['0.75rem', '1rem'],  // [ fonsize, lineheight ]
                'sm': ['0.875rem', '1.25rem'],
                'base': ['1rem', '1.5rem'],
                'lg': ['1.125rem', '1.75rem'],
                'xl': ['1.25rem', '1.75rem'],
                '2xl': ['1.5rem', '2rem'],
                '3xl': ['1.875rem', '2.25rem'],
            },

            spacing: {
                '18': '4.5rem', // расширение стандартных значений если нужно например mt-18 => 4.5rem (4.5rem)
                '22': '5.5rem',
                '26': '6.5rem',
            },

            borderRadius: {   // задаем свои радиусы по макету для брекпоинтов
                'xl': '1rem',
                '2xl': '1.5rem',
            },

            boxShadow: {      // кастомные тени для блоков например shadow-card
                card: '0 0.625rem 1.5625rem rgba(0,0,0,0.05)',
            },
        },
    },

    plugins: [],
}