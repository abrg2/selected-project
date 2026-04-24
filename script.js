const input = document.getElementById("input");
const output = document.getElementById("output");

const repos = [
    {
        name: "Selected Project",
        demo: "https://abrg2.github.io/selected-project",
        github: "https://github.com/abrg2/selected-project"
    },
    {
        name: "Portfolio",
        demo: "https://abrg2.github.io/portfolio",
        github: "https://github.com/abrg2/portfolio"
    },
    {
        name: "CV",
        demo: "https://abrg2.github.io/cv",
        github: "https://github.com/abrg2/cv"
    },
    {
        name: "Munamii Cakery",
        demo: "https://abrg2.github.io/munamii-cakery",
        github: "https://github.com/abrg2/munamii-cakery"
    }
]

let history = [];
let historyIndex = -1;

let hasGreeted = false;

function greet() {
    printHTML("Console v1.0");
    printHTML("Type 'help' for commands.");
    printHTML("");
    hasGreeted = true;
}

/* function print(text) {
    const line = document.createElement("div");
    line.textContent = text;
    output.appendChild(line);
} */

function printHTML(html) {
    const line = document.createElement("div");
    line.innerHTML = html;
    output.appendChild(line);
}

function printUrl(url) {
    const line = document.createElement("div");
    const link = document.createElement("a");
    link.href = url;
    link.textContent = url;
    link.target = "_blank";
    line.appendChild(link);
    output.appendChild(line);
}

function printSuccess(text) {
    const line = document.createElement("div");
    line.textContent = text;
    line.style.color = "green";
    output.appendChild(line);
}

function printError(text) {
    const line = document.createElement("div");
    line.textContent = text;
    line.style.color = "red";
    output.appendChild(line);
}

function handleCommand(cmd) {
    const parts = cmd.split(" ");

    switch(parts[0]) {
        case "help":
            printHTML("Commands: help, about, projects, calc, clear");
            break;

        case "about":
            printHTML("Terminal interface Copyright (c) 2026 Andreas G.");
            break;

        case "projects":
            repos.forEach((project, index) => {
                // Project name
                printHTML(`<strong>${project.name}</strong>`);
                
                // Demo link
                const demoLink = document.createElement("a");
                demoLink.href = project.demo;
                demoLink.textContent = `Demo: ${project.demo}`;
                demoLink.target = "_blank";
                demoLink.style.marginLeft = "4ch";
                demoLink.style.display = "block";
                output.appendChild(demoLink);
                
                // GitHub link
                const githubLink = document.createElement("a");
                githubLink.href = project.github;
                githubLink.textContent = `GitHub: ${project.github}`;
                githubLink.target = "_blank";
                githubLink.style.marginLeft = "2ch";
                githubLink.style.display = "block";
                output.appendChild(githubLink);
                
                printHTML("<br>");
                
                // Add spacing between projects
                if (index < repos.length - 1) {
                    printHTML("");
                }
            });
            break;

        case "calc":
            try {
                const expression = parts.slice(1).join(" ");
                printHTML(eval(expression));
            } catch {
                printHTML("Invalid expression");
            }
            break;

        case "clear":
            output.innerHTML = "";
            break;

        default:
            if (cmd.trim() !== "") {
                printError("Unknown command");
            }
    }
}

/* input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        const cmd = input.value;
        // print("> " + cmd);
        printHTML(`<span class="prompt">&gt;</span> <span class="user" style="color: #65ce73;">${cmd}</span>`);
        handleCommand(cmd);
        input.value = "";
    }
}); */

input.addEventListener("keydown", (e) => {

    if (e.key === "Enter") {
        const cmd = input.value.trim();

        if (cmd !== "") {
            history.push(cmd);
            historyIndex = history.length;
        }

        printHTML(`<span class="prompt">&gt;</span> <span class="user">${cmd}</span>`);
        handleCommand(cmd);

        input.value = "";
        updateStyledInput();

        input.focus();
    }

    // ↑ history back
    if (e.key === "ArrowUp") {
        if (historyIndex > 0) {
            historyIndex--;
            input.value = history[historyIndex];
            updateStyledInput();
        }
        e.preventDefault();
    }

    // ↓ history forward
    if (e.key === "ArrowDown") {
        if (historyIndex < history.length - 1) {
            historyIndex++;
            input.value = history[historyIndex];
        } else {
            historyIndex = history.length;
            input.value = "";
        }
        updateStyledInput();
        e.preventDefault();
    }
});

function updateStyledInput() {
    const value = input.value;
    document.getElementById("styled-input").textContent = value;
}

input.addEventListener("input", updateStyledInput);

document.addEventListener("click", () => {
    input.focus();
});

window.onload = () => {
    input.focus();

    if (!hasGreeted) {
        greet();
    }
};