# React Query Store Example

A minimal React app example showing how to persist API request data using a simple global store (Context + useState), instead of React Query. This prevents requests from being cancelled when navigating between pages.

## Features
- Simple global store with Context API
- Data persists across navigation
- No external state management libraries required

## Usage
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Open your browser at `http://localhost:3000`

## Structure
- `src/store.js`: Simple global store implementation
- `src/Page1.jsx`: Example page with a simulated API request
- `src/Page2.jsx`: Second page for navigation

## License
See [LICENSE](LICENSE) for details.
