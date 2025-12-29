# 🚀 Project Name – YouTube Affiliate Finder (Template)

A tool for analyzing YouTube channels using the **YouTube Data API v3**.  
Designed for affiliate marketing, influencer discovery, and data‑driven outreach workflows.

---

## 📦 Dependencies

### 1. Visual Studio Code
Download: https://code.visualstudio.com/Download

### 2. Node.js (including npm)
Download (LTS recommended): https://nodejs.org/en/download

#### 2.1 Nodemodules to download:

```bash
npm install express
npm install node-fetch
npm install dotenv
```


### 3. WYSIWYG HTML Designer Addon (VS Code Extension)
Extension page:  
https://marketplace.visualstudio.com/items?itemName=node-projects.vscode-designer-addon

### 4. YouTube Data API v3 – API Key
Google Cloud Console:  
https://console.cloud.google.com

**How to create an API key:**
1. Create a new project  
2. Enable **YouTube Data API v3**  
3. Go to **APIs & Services → Credentials**  
4. Generate an **API Key**  
5. Add it to your `.env` file (see below)

---

## 🛠 Installation

```bash
# Clone the repository
git clone <repo-url>

# Navigate into the project
cd project-name

# Install dependencies
npm install
```

## Directory Structure

```

project-name/
│
├── node_modules/          # Installed npm dependencies
│
├── GUI.html               # Frontend interface (filters, results, UI)
│
├── BackEnd.js             # Express server + YouTube API logic
│
├── .env                   # Stores your YouTube API key
│
├── package.json           # Project metadata + scripts
|
├── package-lock.json      # Locks the exact versions installed (auto‑generated) 
│
└── README.md              # Documentation

```