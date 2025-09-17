# AI Image Generator Interface

A modern, responsive React application that simulates an AI image generator with a polished UI. Users can input prompts, generate images using mock data, view generation history, and manage their creations.

**Demo**: https://anastasiasokolova.github.io/ai-image-generator-v1/


## Technical Stack

- **React 18** with functional components and hooks
- **React Context API** for state management
- **CSS Modules** for scoped styling
- **Create React App** for build tooling

## Project Structure

```
src/
├── components/
│   ├── PromptForm/           # Textarea input and generate button
│   ├── ImageDisplay/         # Main image display with overlay
│   ├── HistoryAccordion/     # Collapsible history with thumbnails
│   └── index.js              # Barrel exports
├── context/
│   ├── GeneratorContext.js   # Global state and mock API
│   └── index.js              # Barrel exports
├── icons/
│   ├── Spinner.jsx           # Animated loading spinner
│   └── index.js              # Barrel exports
├── App.js                    # Main application component
├── App.module.css           # Main layout styles
└── index.css                # Global styles
```

## Getting Started

### Prerequisites
- Node.js 18 or higher
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ai-image-generator-v1
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm start
   ```

4. **Open in browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Usage

### Desktop
1. Enter a prompt in the textarea (minimum 3 characters)
2. Click "Generate" to create an image (2-second mock delay)
3. View the generated image with prompt and timestamp overlay
4. Click "Generation History" to expand/collapse history
5. Click any thumbnail to load it as the current image
6. Click the ✕ button on thumbnails to remove from history


## Available Scripts

- `npm start` - Runs development server
- `npm run build` - Builds for production

