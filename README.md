# Bot Detection with AI

A demo-ready bot detection system that combines behavioral analysis, invisible traps, and AI-powered scoring to distinguish between human users and automated bots. It runs locally for demos and can be deployed on serverless platforms like Vercel, while keeping human-facing feedback simple and non-technical.

## 🌟 Features

- **🎯 Multi-Layer Detection**: Combines randomized CAPTCHA, invisible traps, and automation heuristics
- **🤖 AI-Powered Scoring**: Machine learning-based risk assessment with configurable thresholds
- **🎨 Professional UI**: Clean white/purple/black SaaS design with responsive layout
- **📊 Admin Dashboard**: Real-time monitoring with detailed access logs and analytics
- **🔒 Privacy-First**: Minimal fingerprinting, no external services required
- **🛡️ Bot Simulation**: Built-in Selenium, Puppeteer, and Playwright attack scripts for testing

## 🏗️ Architecture Overview

```mermaid
graph TB
    A[User Browser] --> B[Client Detection Layer]
    B --> C[Behavioral Analysis]
    B --> D[Invisible Traps]
    B --> E[Bot-Detect Library]
    
    C --> F[Mouse Movement Tracking]
    C --> G[Keystroke Dynamics]
    C --> H[Timing Analysis]
    
    D --> I[Honeypot Fields]
    D --> J[Hidden Elements]
    
    E --> K[Automation Detection]
    E --> L[WebDriver Detection]
    E --> M[Headless Browser Detection]
    
    F --> N[AI Scoring Engine]
    G --> N
    H --> N
    I --> N
    J --> N
    K --> N
    L --> N
    M --> N
    
    N --> O[Decision Engine]
    O --> P[Accept/Reject]
    
    P --> Q[Access Logs]
    P --> R[User Feedback]
    
    Q --> S[Admin Dashboard]
```

## 🚀 Quick Start

# Mohit's Bot Detection with AI

A modern, demo-ready bot detection system that combines behavioral analysis, invisible traps, and AI-powered scoring to distinguish between human users and automated bots. Runs locally for demos and can be deployed on serverless platforms like Vercel, with a professional UI and real-time admin dashboard.

---

## ⭐ Features

- **Multi-Layer Detection:** Randomized CAPTCHA, invisible traps, and automation heuristics
- **AI-Powered Scoring:** Machine learning-based risk assessment with configurable thresholds
- **Professional UI:** Clean SaaS design, responsive layout
- **Admin Dashboard:** Real-time monitoring, detailed access logs, analytics
- **Privacy-First:** Minimal fingerprinting, no external services required
- **Bot Simulation:** Built-in Selenium, Puppeteer, and Playwright attack scripts for testing

---

## 🚀 Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Start the server

```bash
npm start
```

Visit [http://localhost:3000](http://localhost:3000) for the login page.  
Visit [http://localhost:3000/admin.html](http://localhost:3000/admin.html) for the admin dashboard.

---

## 🤖 Run Bot Attacks

- Go to the **Admin Dashboard**
- Click the **"Run Bot Attacks"** button to simulate automated attacks
- All attempts are logged and displayed permanently

---

## 🛡️ Architecture

```mermaid
graph TB
      A[User Browser] --> B[Client Detection Layer]
      B --> C[Behavioral Analysis]
      B --> D[Invisible Traps]
      B --> E[Bot-Detect Library]
      C --> F[Mouse Movement Tracking]
      C --> G[Keystroke Dynamics]
      C --> H[Timing Analysis]
      D --> I[Honeypot Fields]
      D --> J[Hidden Elements]
      E --> K[Automation Detection]
      E --> L[WebDriver Detection]
      E --> M[Headless Browser Detection]
      F --> N[AI Scoring Engine]
      G --> N
      H --> N
      I --> N
      J --> N
      K --> N
      L --> N
      M --> N
      N --> O[Decision Engine]
      O --> P[Accept/Reject]
      P --> Q[Access Logs]
      P --> R[User Feedback]
      Q --> S[Admin Dashboard]
```

---

## 🟣 Deploying to Vercel

1. Push your code to GitHub
2. Deploy via [Vercel](https://vercel.com/new)
3. **Set environment variable:**  
    `ALLOW_BOT_RUN=true`  
    (in Vercel dashboard → Project → Settings → Environment Variables)

See `VERCEL_DEPLOYMENT.md` for full deployment instructions.

---

## 🧪 Bot Simulation Scripts

- Run all bots:  
   `npm run bot:all`
- Or individually:  
   `npm run bot:puppeteer`  
   `npm run bot:playwright`  
   `npm run bot:selenium`

---

## 📄 License

MIT

---

## Author

[Bodanampati Mohith](https://github.com/BodanampatiMohith)
```bash
BOT_TARGET_URL="https://your-project.vercel.app" npm run bot:all
```

Optional tuning:
- `BOT_TIMEOUT_MS=60000` to increase wait time
- `BOT_HEADLESS=false` to watch the bots run visually

## 📁 Project Structure

```mermaid
graph LR
    A[Root] --> B[bots/]
    A --> C[public/]
    A --> D[server/]
    A --> E[storage/]
    A --> F[vendor/]
    A --> G[api/]
    
    B --> B1[selenium.js]
    B --> B2[puppeteer.js]
    B --> B3[playwright.js]
    B --> B4[run-all.js]
    
    C --> C1[index.html]
    C --> C2[admin.html]
    C --> C3[app.js]
    C --> C4[styles.css]
    C --> C5[vendor/]
    
    D --> D1[index.js]
    D --> D2[app.js]
    D --> D3[aiScoring.js]
    D --> D4[logger.js]
    
    E --> E1[access_log.csv]
    
    F --> F1[bot-detect/]

    G --> G1["[...path].js"]
```

### Directory Details

- **`bots/`** - Automated attack scripts using popular automation frameworks
- **`public/`** - Frontend assets including login UI, admin dashboard, and client-side detection
- **`server/`** - Express.js backend with AI scoring, decision engine, and logging
- **`api/`** - Serverless entrypoint for Vercel (`api/[...path].js`)
- **`storage/`** - CSV access logs (git-ignored for privacy)
- **`vendor/`** - Third-party libraries including bot-detect

## 🔍 Detection Pipeline

```mermaid
flowchart TD
    A[Login Attempt] --> B[Client-Side Collection]
    B --> C{Behavioral Analysis}
    B --> D{Invisible Traps}
    B --> E{Bot-Detect Scan}
    
    C --> C1[Mouse Patterns]
    C --> C2[Typing Rhythm]
    C --> C3[Timing Metrics]
    
    D --> D1[Honeypot Click]
    D --> D2[Hidden Field]
    D --> D3[Trap Interaction]
    
    E --> E1[WebDriver Check]
    E --> E2[Headless Detection]
    E --> E3[Automation Flags]
    
    C1 --> F[AI Scoring]
    C2 --> F
    C3 --> F
    D1 --> F
    D2 --> F
    D3 --> F
    E1 --> F
    E2 --> F
    E3 --> F
    
    F --> G{Risk Score >= 0.6?}
    G -->|Yes| H[REJECTED]
    G -->|No| I[ACCEPTED]
    
    H --> J[Log Attempt]
    I --> J
    J --> K[Update Dashboard]
```

## 📊 Detection Features

### Behavioral Analysis
- **Mouse Movement**: Track movement patterns, velocity, and natural vs robotic motion
- **Keystroke Dynamics**: Analyze typing rhythm, speed variations, and pause patterns
- **Timing Metrics**: Measure time to first click, form completion time, and interaction delays

### Invisible Traps
- **Honeypot Fields**: Hidden form fields that bots typically fill
- **Trap Elements**: Invisible buttons and links designed to catch automated interactions
- **CSS Traps**: Elements positioned off-screen or with zero opacity

### Automation Detection
- **WebDriver Detection**: Identify Selenium, Puppeteer, and Playwright automation
- **Headless Browser Flags**: Detect headless Chrome, Firefox, and WebKit
- **Plugin/Language Checks**: Verify browser fingerprint authenticity

### AI Scoring Engine
- **Multi-Feature Analysis**: Combines all signals into a unified risk score
- **Configurable Thresholds**: Adjustable sensitivity levels (default: 0.6)
- **Reason Generation**: Human-readable explanations for detection decisions

## 📈 Admin Dashboard Features

- **Real-time Statistics**: Live counts of accepted vs rejected attempts
- **Detailed Logs**: Comprehensive CSV export with all detection metrics
- **Visual Analytics**: Color-coded decisions and score visualizations
- **Filtering Options**: Sort by timestamp, decision, username, or risk factors

## 🔧 Configuration

### Thresholds
```javascript
const SCORE_THRESHOLD = 0.6;      // AI risk score threshold
const CAPTCHA_THRESHOLD = 0.6;     // CAPTCHA anomaly threshold
```

### Environment Variables
- `BOT_TARGET_URL` to point bot scripts at a deployed site.
- `BOT_TIMEOUT_MS` to increase bot wait time.
- `BOT_HEADLESS=false` to run bots in visible mode.
- `LOG_PATH` or `LOG_DIR` to control where CSV logs are written.

### Detection Features
The AI scoring engine analyzes:
- **CAPTCHA Metrics**: Challenge type, time to solve, retries, and answer match
- **Behavioral Signals**: Mouse movements, keystrokes, typing patterns
- **Automation Flags**: WebDriver, headless UA, missing plugins/languages
- **Trap Interactions**: Honeypot clicks, hidden field triggers

## 📝 Logging Format

Every login attempt is logged to `storage/access_log.csv` with:

```csv
timestamp,username,decision,label,reason,reasonSummary,aiScore,behaviorScore,automationScore,automationFlags,
botDetectDecision,botSignalCount,botDetectFlags,webdriver,headlessUA,pluginsLength,languagesLength,captchaScore,
captchaChallengeType,captchaTimeToSolveMs,captchaAttempts,captchaHoneypotTriggered,captchaActivationDelayMs,
captchaVerifiedClient,trapClicked,timeToFirstClickMs,timeToSubmitMs,mouseMoveCount,keystrokeCount,
typingDurationMs,typingCps,userAgent,platform,language,timezone
```

**Note**: `storage/*.csv` files are git-ignored to protect user privacy.

## 🛡️ Security & Privacy

- **Human-Friendly Messages**: Non-technical feedback that doesn't expose detection logic
- **Admin-Only Details**: Internal scoring and technical reasons restricted to logs
- **Local-First Operation**: No cloud services or external API calls required
- **Minimal Fingerprinting**: Privacy-conscious data collection (UA, platform, language, timezone)
- **No PII Storage**: Username sanitization and no personal information retention

## 🧪 Testing & Development

### Bot Simulation Scripts
Each bot script demonstrates different attack vectors:
- **Selenium**: Traditional WebDriver automation
- **Puppeteer**: Headless Chrome automation
- **Playwright**: Cross-browser automation framework

### Manual Testing
1. Start the server: `npm start`
2. Open http://localhost:3000 in a regular browser (should be accepted)
3. Run bot scripts (should be rejected)
4. Monitor results in admin dashboard

### Bot Testing (Local + Deployed)
Run bots from your local machine and target localhost or a deployed URL using `BOT_TARGET_URL`.

## ☁️ Vercel Deployment Notes
- API routes are handled by `api/[...path].js`, so `/api/login` and `/api/logs` work on Vercel.
- Logs are written to `/tmp/access_log.csv` in serverless environments (ephemeral). For persistence, set `LOG_PATH` or wire to external storage.
- The UI in `public/` is served automatically by Vercel.
- Run bots from your local machine using `BOT_TARGET_URL` to hit your deployed site.

## 🚀 Production Considerations

For production deployment, consider:
- **Admin Authentication**: Add access control to `/admin.html` and `/api/logs`
- **Rate Limiting**: Implement IP-based request throttling
- **CSRF Protection**: Add anti-CSRF tokens for form submissions
- **HTTPS**: Enable SSL/TLS for secure communication
- **Database**: Replace CSV logging with proper database storage
- **Scaling**: Consider load balancing for high-traffic scenarios

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -m 'Add feature description'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **[bot-detect](https://github.com/AudriusVaskevicius/bot-detect)** - JavaScript bot detection library
- **Express.js** - Web framework for Node.js
- **Playwright, Puppeteer, Selenium** - Browser automation frameworks (for testing)

## 📞 Support

For questions, issues, or contributions:
- Create an issue on GitHub
- Check the existing documentation
- Review the bot simulation examples

---

**⚠️ Disclaimer**: This is a demo project for educational purposes. For production use, implement proper authentication, security hardening, and compliance measures.
