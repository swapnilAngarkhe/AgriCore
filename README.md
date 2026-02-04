# Farmer Support Platform

A comprehensive web-based platform empowering farmers through AI-driven support, government scheme information, peer-to-peer knowledge sharing, and disease prediction tools.

## 🚀 Features

- **AI Farming Assistant**: Instant answers to farming queries with voice input (Speech-to-Text) and audio responses (Text-to-Speech).
- **Disease Predictor**: AI-powered image analysis for 5 major crops (Rice, Wheat, Corn, Potato, Tomato) with treatment recommendations.
- **Farmers Community**: Peer-to-peer query system where farmers can ask for help and share expert knowledge.
- **Government Schemes**: Detailed portal for subsidies, insurance, and credit programs including PM-KISAN and e-NAM.
- **Analytics Dashboard**: Interactive map showing farmer distribution across India and platform usage statistics.
- **Secure Authentication**: Integrated with Supabase for Email, Google, and Phone-based login.

## 🛠️ Tech Stack

- **Frontend**: React.js 18, Vite
- **Styling**: Tailwind CSS (Premium Design System)
- **Database/Auth**: Supabase (PostgreSQL, Realtime, Storage)
- **Maps**: Leaflet / React-Leaflet
- **Charts**: Recharts
- **Voice**: Web Speech API
- **Icons**: Lucide React

## 📦 Setup Instructions

1. **Clone the project** and navigate to the directory:
   ```bash
   cd farmer-platform
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   - Rename `.env.example` to `.env`
   - Fill in your Supabase Project URL and Anon Key.
   - (Optional) Add AI API keys if replacing mock logic with live APIs.

4. **Database Setup**:
   - Refer to `src/utils/supabaseClient.js` for the table schemas.
   - Create the required tables (`users`, `queries`, `responses`, `chat_messages`, `government_schemes`) in your Supabase SQL Editor.
   - Enable Row Level Security (RLS) policies as documented in the file.

5. **Run the development server**:
   ```bash
   npm run dev
   ```

## 🏗️ Folder Structure

- `src/components/`: Reusable UI components (Navbar, Sidebar, ChatBot, Analytics, etc.)
- `src/pages/`: Main page views (HomePage, FarmersChat, etc.)
- `src/hooks/`: Custom hooks for Auth and Global State
- `src/utils/`: Supabase client config and helper functions
- `src/styles/`: Global CSS and Tailwind custom components

## 📄 License

This project is built for the Farmer Empowerment Initiative.
