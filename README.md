# 🤖 My First AI Project

Welcome to my first AI project! This project is part of my journey into understanding Artificial Intelligence and learning how AI applications work.

## 🧠 Core AI Concepts

Before building an AI application, let's understand three important concepts:

### 1. Model 🧠

An **AI Model** is a program trained on large amounts of data to learn patterns and relationships. It uses what it has learned to understand inputs and generate outputs, such as answers, predictions, or images.

### 2. Inference Runtime ⚙️

**Inference Runtime** is the software that runs a trained AI model. It takes input, processes it using the model, and generates an output, such as an answer or prediction.

### 3. SDK 🛠️

**SDK (Software Development Kit)** is a collection of tools, libraries, and functions that helps developers build applications and integrate external services easily. It saves developers from writing everything from scratch.

---

## 🔄 How They Work Together

| Component | Responsibility |
|:---|:---|
| 🧠 Model | Contains learned knowledge (parameters). |
| ⚙️ Inference Runtime | Runs the model and generates responses. |
| 🛠️ SDK | Helps the application communicate with the AI service. |

---

## 🛠️ How I Built This Project

I built this project using **JavaScript, Node.js, OpenAI SDK, and Groq's inference API**.

Here are the steps I followed:

### Step 1: Create a Groq Account

- Created an account on [Groq](https://console.groq.com/).
- Generated an API key to access Groq's inference API.

### Step 2: Initialize the Node.js Project

Created a project folder and initialized Node.js using:

```bash
npm init
```

This generated a `package.json` file to manage project configuration and dependencies.

### Step 3: Install Dependencies

Installed the required npm packages:

```bash
npm install openai dotenv
```

- **openai:** OpenAI SDK, used as the communication interface with Groq's OpenAI-compatible API.
- **dotenv:** Used to load environment variables from the `.env` file.

### Step 4: Configure Environment Variables

Created a `.env` file in the project root and stored my Groq API key:

```env
GROQ_API_KEY=your_groq_api_key
```

This helps keep sensitive API credentials separate from the application source code.

### Step 5: Configure the OpenAI SDK

Created an `index.js` file and used the OpenAI SDK to connect to Groq's inference API.

```javascript
const OpenAI = require("openai");
require("dotenv").config();

const client = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
});
```

### Step 6: Add the Start Script

Added a start script inside `package.json`:

```json
"scripts": {
  "start": "node index.js"
}
```

This allows me to run the application using the npm start command.

### Step 7: Run the Project

Finally, executed:

```bash
npm start
```

This runs the `index.js` file and starts the Node.js application.

---

## 🎯 Learning Goal

My goal is to understand AI fundamentals, explore AI integration using JavaScript and Node.js, and gradually build more advanced AI-powered applications.

**Learning one step at a time! 🚀**

![alt text](<Screenshot 2026-12-05 at 3.11.14 PM.png>)




![alt text](<Screenshot 2026-12-05 at 2.44.44 PM.png>)