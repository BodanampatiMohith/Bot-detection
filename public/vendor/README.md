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

### 2. Run the bot detection server

```bash
node server.js
```

### 3. Access the admin dashboard

```bash
http://localhost:3000/admin
```

---

## 📚 Documentation

- [GitHub Repository](https://github.com/dobiadi/bot-detect)
- [Demo](https://dobiadi.github.io/bot-detect/)
- [API Documentation](https://github.com/dobiadi/bot-detect/wiki)

---

## 🛠️ Customization

- Configure detection thresholds in `config.json`
- Customize the UI with CSS files
- Add custom traps or challenges

---

## 🚨 Known Issues

- Some bots may not be detected
- False positives in high-traffic scenarios

---

## 📞 Support

- [GitHub Issues](https://github.com/dobiadi/bot-detect/issues)
- [Contact](https://dobiadi.github.io/bot-detect/contact)

---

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
    P
