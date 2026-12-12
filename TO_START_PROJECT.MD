# How to Start the RHLBD Project Locally

### 1. Start Laragon
1. Open Laragon.
2. Click **Start All**.
3. Make sure MySQL is running.

### 2. Open the Project
Open VS Code and open your project folder from Desktop:

```text
C:\Users\YourUsername\Desktop\rhlbd
```

### 3. Start Laravel Backend
Open the first VS Code terminal and run:

```bash
php artisan serve
```
Keep this terminal running.

### 4. Start React Frontend
Open a second terminal (click the + icon) and run:

```bash
npm run dev
```

Keep this terminal running too.

### 5. Open the Website

Open your browser:

http://127.0.0.1:8000

### Important
- Always start Laragon first.
- Keep both terminals running.
- Don't close the terminals while using the project.

### Git: work on `newupdate`, not `main`
Pushing to `main` deploys straight to the live site rhlbd.com.
After cloning, run this once so git warns you before any push to `main`:

```bash
git config core.hooksPath .githooks
```

**That's it! RHLBD is ready to use.**