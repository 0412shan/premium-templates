# How to Run Presenton

This guide provides step-by-step instructions on how to set up and run Presenton locally on your machine.

## Prerequisites

Before you begin, ensure you have the following software installed:

1.  **Node.js & npm**: Required for the frontend.
    *   Download: [Node.js Official Website](https://nodejs.org/) (Version 18+ recommended)
2.  **Python**: Required for the backend.
    *   Download: [Python Official Website](https://www.python.org/) (Version 3.11+ recommended)
3.  **uv** (Python Package Manager): Used for faster Python dependency management.
    *   Installation:
        *   **Windows (PowerShell)**: `powershell -c "irm https://astral.sh/uv/install.ps1 | iex"`
        *   **macOS/Linux**: `curl -LsSf https://astral.sh/uv/install.sh | sh`
4.  **Git**: Required to clone the repository.
    *   Download: [Git Official Website](https://git-scm.com/)

---

## Installation

1.  **Clone the Repository**
    Open your terminal or command prompt and run:
    ```bash
    git clone https://github.com/king0980692/presenton.git
    cd presenton
    ```

    *Note: If you are using the specific feature branch for premium templates, switch to it:*
    ```bash
    git checkout feature/premium-templates
    ```

2.  **Install Dependencies**
    The startup script will automatically handle dependency installation. However, if you want to install them manually:

    *   **Backend (Python)**:
        ```bash
        cd servers/fastapi
        uv sync
        ```
    *   **Frontend (Next.js)**:
        ```bash
        cd servers/nextjs
        npm install
        ```

---

## Running the Application

We provide automated scripts to start all necessary services (Frontend, Backend, and MCP Server) with a single command.

### Windows
1.  Open **PowerShell** in the project root directory.
2.  Run the startup script:
    ```powershell
    .\start.ps1
    ```

### macOS / Linux
1.  Open **Terminal** in the project root directory.
2.  Make the script executable (only needed once):
    ```bash
    chmod +x start.sh
    ```
3.  Run the startup script:
    ```bash
    ./start.sh
    ```

---

## Accessing the Application

Once the script is running, you can access the services at the following URLs:

*   **Frontend (UI)**: [http://localhost:11001](http://localhost:11001)
    *   *Note: This is where you create and view presentations.*
*   **Backend API**: [http://localhost:11003](http://localhost:11003)
*   **API Documentation**: [http://localhost:11003/docs](http://localhost:11003/docs)
*   **MCP Server**: [http://localhost:9001](http://localhost:9001)

---

## Features & Usage

### 1. Select Presentation Style (New!)
On the upload page ([http://localhost:11001/upload](http://localhost:11001/upload)), you can now click the **"Select Style"** button to choose from a variety of premium templates before generating your presentation.

**Available Styles:**
*   **Tech SaaS**: Modern, dark-mode tech aesthetic.
*   **Real Estate**: Elegant, image-heavy luxury style.
*   **Global Logistics**: Professional, map-centric design.
*   **Hospitality**: Warm, welcoming high-end hotel vibe.
*   **Agri-Food**: Organic, earth-toned sustainable look.

### 2. Generate Presentation
1.  Enter your topic or upload a document (PDF/DOCX).
2.  Select your desired number of slides and language.
3.  Click **Next** to generate the outline.
4.  Review the outline and click **Generate** to create the slides.

---

## Troubleshooting

*   **Port Conflicts**: If the script fails to start, ensure ports `11001`, `11003`, or `9001` are not being used by other applications.
*   **Dependency Errors**: If you encounter errors about missing modules, try deleting the `node_modules` folder in `servers/nextjs` or the `.venv` folder in `servers/fastapi` and re-running the start script.
*   **Permission Denied (Windows)**: You might need to allow script execution in PowerShell by running `Set-ExecutionPolicy RemoteSigned -Scope CurrentUser`.

Ollama URL configured in script: `http://llm.leonthepro.space` (Default for this setup)
