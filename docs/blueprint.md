# **App Name**: PerspectivePilot

## Core Features:

- Emotion-Based News Recommendation: Analyze user reading history and sentiment patterns to infer emotional state and recommend calming, motivational, or balanced news articles accordingly. Limit high-negative news if the user appears emotionally vulnerable.
- Bias & Credibility Scoring: Assign each article a bias score (left/neutral/right), a credibility score (0-100) based on publisher reliability, sentiment extremism, and cross-source verification. Display score badges alongside each article.
- Multi-View News Comparison: For a selected news topic, show the same story from three different perspectives: left-leaning, neutral, and right-leaning sources, displayed in a side-by-side view.
- Voice-Based Personalized News Feed: Provide a 'Listen to this Article' button. Use text-to-speech to support at least English and Hindi voice output for personalized news.
- User Login and Interest Tracking: Enable user login via email/password and track user interests by storing read articles and categories. The read articles are saved into SQLite database.
- Dashboard with Recommendations: Develop a dashboard displaying the recommended news feed. Clicking on an article opens it, showing credibility scores, multi-view comparison, and voice playback options.
- Bias Analyzer Tool: Implement an AI tool that assists in determining bias by comparing how different sources report the same fact, with the sources selected for comparison chosen based on bias ratings from prior steps.

## Style Guidelines:

- Primary color: Calm blue (#64B5F6) to evoke trust and reliability.
- Background color: Light gray (#F5F5F5), subtly desaturated from the primary, to ensure comfortable reading.
- Accent color: Soft orange (#FFAB40) for interactive elements like 'Listen' buttons and score badges.
- Body and headline font: 'PT Sans', a humanist sans-serif, provides a modern and warm feel, suitable for both headlines and body text.
- Use simple, clear icons to represent news categories and credibility scores, ensuring they are easily understandable at a glance.
- Design a clean, mobile-friendly layout with a focus on readability. Employ clear visual hierarchy to guide users through the news feed and comparison views.
- Incorporate subtle transitions and animations to enhance user engagement without distracting from the content, such as smooth scrolling and fade-in effects.