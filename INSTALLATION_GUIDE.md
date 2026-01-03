# Lumina Setup & Installation Guide

This guide provides detailed instructions to get the **Lumina Book Marketplace** up and running on your local machine.

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js**: version 18.0.0 or higher.
- **npm**: (usually comes with Node.js) or **Yarn**.
- **Google Gemini API Key**: Required for AI search, analysis, and the Lumina Sage chatbot.

---

## 🚀 Step-by-Step Installation

### 1. Clone the Repository
Open your terminal and run:
```bash
git clone https://github.com/yourusername/lumina-books.git
cd lumina-books
```

### 2. Install Dependencies
Install the required packages using npm:
```bash
npm install
```

### 3. Configure Environment Variables
Lumina requires an API key to communicate with Google Gemini models. 

1. Create a `.env` file in the root directory:
   ```bash
   touch .env
   ```
2. Add your API key to the file:
   ```env
   API_KEY=your_actual_gemini_api_key_here
   ```
   *Note: Never commit your `.env` file to version control.*

### 4. Start the Development Server
Run the following command to start the app in development mode:
```bash
npm start
```
The application will be available at `http://localhost:3000` (or the port specified by your build tool).

---

## 🛠️ Production Build

To create an optimized production build, run:
```bash
npm run build
```
The compiled files will be located in the `dist/` or `build/` directory, ready for deployment to platforms like Vercel, Netlify, or AWS.

---

## 🔑 Obtaining a Gemini API Key

1. Go to [Google AI Studio](https://aistudio.google.com/).
2. Log in with your Google Account.
3. Click on **"Get API key"** in the sidebar.
4. Create a new API key in a new or existing project.
5. Copy the key and add it to your `.env` file as shown in Step 3.

---

## ❓ Troubleshooting

### API Issues
- **Error 403 (Forbidden)**: Ensure your API key is correct and has access to Gemini 3 series models.
- **Rate Limits**: Free tier API keys have rate limits. If you see 429 errors, wait a minute before trying again.

### Styling Issues
- If Tailwind CSS styles aren't appearing, ensure your browser is loading the `index.html` which imports the Tailwind CDN or check if your build process is correctly processing the CSS.

### Google Sign-In
- To use the real Google Login feature, you must replace `YOUR_GOOGLE_CLIENT_ID` in `LoginView.tsx` with a valid Client ID from the [Google Cloud Console](https://console.cloud.google.com/).

---

## 📢 Support
If you encounter any issues not covered in this guide, please open an issue on the GitHub repository.

Happy Reading! 📚