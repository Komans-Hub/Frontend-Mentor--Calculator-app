# Calculator App

A modern, fully-functional calculator application built with React and Vite. Features multiple themes, keyboard support, and a clean, responsive user interface.

 ## Features

- ✨ **Three Beautiful Themes** - Switch between light, dark, and custom color schemes
- ⌨️ **Keyboard Support** - Input numbers and operators using your physical keyboard
- 🎨 **Responsive Design** - Works seamlessly on desktop and mobile devices
- 🔢 **Advanced Display** - Numbers formatted with thousands separators for better readability
- ➕ **Full Operations** - Addition, subtraction, multiplication, and division
- 🎯 **Instant Feedback** - Real-time calculation display with error handling
- ⚡ **Fast & Lightweight** - Built with Vite for instant page loads and hot module reloading

## Tech Stack

- **React 19** - Modern UI library with hooks
- **Vite** - Next-generation frontend build tool
- **Tailwind CSS** - Utility-first CSS framework
- **React Context API** - State management for themes

## Project Structure

```
src/
├── components/          # React components
│   ├── App.jsx         # Main app wrapper
│   ├── Button.jsx      # Calculator button component
│   ├── CalculatorApp.jsx # Main calculator container
│   ├── Display.jsx      # Display/output screen
│   ├── Header.jsx       # Header with branding
│   ├── Keypad.jsx       # Button grid layout
│   └── ThemeSwitcher.jsx # Theme selector
├── context/            # React context providers
│   └── ThemeContext.jsx # Theme state management
├── hooks/              # Custom React hooks
│   ├── useCalculator.js # Calculator logic
│   └── useKeyboard.js  # Keyboard event handling
├── index.css           # Global styles
├── main.jsx            # App entry point
└── themes.js           # Theme configurations
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd calculator-app
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## Available Scripts

- **`npm run dev`** - Start development server with hot module reloading
- **`npm run build`** - Build for production
- **`npm run preview`** - Preview the production build locally
- **`npm run lint`** - Run ESLint to check code quality

## Usage

### Using the Calculator

1. **Enter Numbers** - Click buttons or type on your keyboard (0-9, .)
2. **Choose Operator** - Click +, -, ×, or / (or type +, -, *, /)
3. **Get Result** - Click = or press Enter to calculate
4. **Clear** - Click RESET to clear all, or DEL to remove the last digit

### Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `0-9` | Enter digits |
| `.` | Decimal point |
| `+` `-` `*` `/` | Operators |
| `Enter` `=` | Calculate result |
| `Backspace` | Delete last digit |
| `c` or `C` | Clear/Reset |

### Switching Themes

Click the theme switcher in the header or use arrow keys to cycle through the three available themes.

## Component Overview

### Calculator Logic
The `useCalculator` hook manages all computation:
- Stores current input, operator, and previous value
- Handles decimal input validation
- Performs arithmetic operations
- Formats display with thousands separators
- Handles error cases (division by zero)

### Theme System
The `ThemeContext` provides:
- Three pre-configured color schemes
- Easy theme switching
- Persistent theme colors across components
- Smooth transitions between themes

### Keyboard Integration
The `useKeyboard` hook captures physical keyboard input and maps it to calculator operations for a complete user experience.

## Development

### Code Quality

The project uses ESLint for code consistency. Run the linter with:
```bash
npm run lint
```

### Styling

Tailwind CSS is configured for styling. Custom themes are defined in `src/themes.js` and consumed via React Context.

### Building for Production

Create an optimized production build:
```bash
npm run build
```

The build output will be in the `dist` directory.

## Browser Support

Works on all modern browsers that support ES6+ JavaScript and CSS Grid/Flexbox.

## Future Enhancements

- Scientific calculator mode
- Calculation history
- Export/import calculations
- Advanced operations (square root, percentage, etc.)
- Dark/light mode persistence
- Progressive Web App (PWA) features

## License

This project is open source and available under the MIT License.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

Built with ❤️ using React and Vite
