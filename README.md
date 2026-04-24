# Dev Console

A minimalist terminal-style interface built with vanilla JavaScript, HTML, and CSS. This interactive console provides a retro command-line experience in the browser, featuring project showcase functionality and basic calculator capabilities.

## 🌟 Features

- **Terminal Interface**: Authentic command-line experience with prompt and input handling
- **Command System**: Multiple built-in commands for interaction
- **Project Showcase**: Display portfolio projects with demo and GitHub links
- **Calculator**: Built-in expression evaluator
- **Command History**: Navigate through previous commands with arrow keys
- **Responsive Design**: Clean, monospace font styling with dark theme
- **Real-time Input Styling**: Dynamic highlighting of user input

## 🛠️ Tech Stack

- **HTML5**: Semantic markup for terminal structure
- **CSS3**: Custom styling with dark theme and monospace typography
- **Vanilla JavaScript**: DOM manipulation and event handling (no frameworks)

## 🚀 Getting Started

### Prerequisites

- Modern web browser with JavaScript enabled
- Local web server (optional, for local development)

### Installation

1. Clone or download the project files:
   ```bash
   git clone <repository-url>
   cd dev-console
   ```

2. Open `index.html` in your web browser:
   ```bash
   # Using Python (if available)
   python -m http.server 8000

   # Or simply open index.html directly in browser
   ```

## 📜 Available Commands

| Command | Description |
|---------|-------------|
| `help` | Display available commands |
| `about` | Show application information |
| `projects` | List portfolio projects with demo and GitHub links |
| `calc <expression>` | Evaluate mathematical expressions |
| `clear` | Clear the terminal output |

### Command Examples

```bash
> help
Commands: help, about, projects, calc, clear

> calc 2 + 2 * 3
8

> projects
Portfolio
    Demo: https://abrg2.github.io/portfolio
    GitHub: https://github.com/abrg2/portfolio

CV
    Demo: https://abrg2.github.io/cv
    GitHub: https://github.com/abrg2/cv
...
```

## 🏗️ Project Structure

```
dev-console/
├── index.html      # Main HTML structure
├── style.css       # Terminal styling and theme
└── script.js       # Core functionality and commands
```

## 🎨 Customization

### Adding New Commands

To add new commands, modify the `handleCommand()` function in `script.js`:

```javascript
case "yourcommand":
    // Your command logic here
    printHTML("Command executed!");
    break;
```

### Updating Projects

Edit the `repos` array in `script.js` to add or modify projects:

```javascript
const repos = [
    {
        name: "Your Project",
        demo: "https://your-demo-url.com",
        github: "https://github.com/username/repo"
    }
    // Add more projects...
]
```

### Styling

Customize the appearance by modifying `style.css`:
- Change color scheme in the `:root` variables
- Adjust font family or size
- Modify terminal dimensions

## 🌐 Browser Compatibility

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+