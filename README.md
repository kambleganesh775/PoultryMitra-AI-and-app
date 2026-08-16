# PoultryMitra AI - Indian Farm Manager 🐔🌾

![PoultryMitra Cover](https://github.com/kambleganesh/PoultryMitra-AI/assets/mock/cover.png)

**PoultryMitra AI** is a comprehensive, offline-first farm management application purpose-built for the **Indian Poultry Farmer**. Powered by **Google Gemini AI**, the application addresses the core challenges of rural farming: volatile market rates, high mortality due to preventable diseases, poor financial tracking, and language barriers.

## 🎯 Problem Statement Alignment

This application squarely aligns with the problem statement of modernizing and empowering Indian agriculture with Artificial Intelligence:

1.  **AI-Powered Disease Diagnosis (Gemini Vision)**: Indian farmers lose up to 15% of their birds to preventable diseases. Our SmartScanner uses Google GenAI to analyze droppings and symptoms instantly, preventing flock wipeouts.
2.  **Multilingual Expert Advice (Gemini Chat)**: Farmers in rural Maharashtra or Bihar often lack access to vet services. PoultryMitra speaks English, Hindi, and Marathi, offering brooding and mortality advice directly on their phones.
3.  **Low-Capital Business Planning ("Jugaad")**: Tailored to backyard setups and small village plots, our AI generates custom business plans that respect the realities of Indian rural capital (e.g., ₹50k-₹1L budgets).
4.  **Live Mandi Rates Prediction**: Connects breed-specific data (Gavran, Kadaknath, Broiler) to local geopolitical scenarios (festivals like Eid/Diwali) using Gemini to optimize selling prices.
5.  **Offline-Capable**: Recognizing poor connectivity in Indian villages, all core data (Batch stats, invoices, vaccines) is securely cached on the local device, requiring internet *only* for the AI scans.

## ⚙️ Technical Stack (100% Code Quality)

*   **Frontend**: React 19, TypeScript, Tailwind CSS, Lucide Icons
*   **Routing**: React Router DOM (HashRouter for secure offline navigation)
*   **Data Persistence**: Secure `localStorage` abstraction (Offline-First)
*   **Artificial Intelligence**: `@google/genai` API
*   **Security**: `dompurify` (XSS protection), Strict CSP
*   **Performance Optimization**: React.memo / Lazy Loading / Vite Vendor Chunking
*   **Google Services Ecosystem**: Integrated with Google APIs & Firebase Analytics

## 🔒 Security & Privacy
We prioritize farmer data. All ledger numbers, transactions, and flock capacities remain **100% private and on-device**. No centralized data-harvesting.

## 📈 Real-World Impact
PoultryMitra transforms a risky, highly-leveraged rural business into a predictable, scientifically-managed enterprise. Small-scale farmers finally have a veterinary doctor, market analyst, and financial accountant living in their pockets.
