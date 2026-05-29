import axios from "axios";
import { useCallback, useEffect, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import "./App.css";
import { getEmbedding } from "./embeddings";
import {
  CRISIS_KEYWORDS,
  CRISIS_RESPONSE,
  MENTAL_HEALTH_DOCS,
  SYSTEM_PROMPT,
} from "./ragData";
// ─── Constants ────────────────────────────────────────────────────────────────
const GENERATE_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${import.meta.env.VITE_API_GENERATIVE_LANGUAGE_CLIENT}`;

// ─── Local TF-IDF RAG (no embedding API needed) ───────────────────────────────


  // Count document frequency


  

 

function cosineSimilarity(a, b) {
  let dot = 0;
  let normA = 0;
  let normB = 0;

  for (let i = 0; i < a.length; i++) {
    dot += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }

  if (normA === 0 || normB === 0) return 0;

  return dot / (
    Math.sqrt(normA) *
    Math.sqrt(normB)
  );
}
async function retrieveTopK(
  query,
  docEmbeddings,
  docs,
  k
) {
  const queryEmbedding =
    await getEmbedding(query);

  const scored = docs.map((doc, index) => ({
    ...doc,
    score: cosineSimilarity(
      queryEmbedding,
      docEmbeddings[index]
    ),
  }));

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, k);
}



function isCrisis(text) {
  const lower = text.toLowerCase();
  return CRISIS_KEYWORDS.some((kw) => lower.includes(kw));
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [chatHistory, setChatHistory] = useState([]);
  const [question, setQuestion] = useState("");
  const [generatingAnswer, setGeneratingAnswer] = useState(false);

  // TF-IDF index (built synchronously — no API calls)
  const [docEmbeddings, setDocEmbeddings] = useState([]);
  const [indexReady, setIndexReady] = useState(false);

  const [topK, setTopK] = useState(3);
  const [temperature, setTemperature] = useState(0.7);
  const [showControls, setShowControls] = useState(false);

  const chatContainerRef = useRef(null);
  const textareaRef = useRef(null);

  // ── Initialize embeddings on mount (network call to embedding API) ────────────────────
  useEffect(() => {

    async function initializeEmbeddings() {

      const embeddings =
        await Promise.all(
          MENTAL_HEALTH_DOCS.map(
            (doc) =>
              getEmbedding(doc.text)
          )
        );

      setDocEmbeddings(
        embeddings
      );

      setIndexReady(true);
    }

    initializeEmbeddings();

  }, []);

  // ── Scroll to bottom ──────────────────────────────────────────────────────
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [chatHistory, generatingAnswer]);

  // ── Send message ──────────────────────────────────────────────────────────
  const generateAnswer = useCallback(
    async (e) => {
      e?.preventDefault();
      const q = question.trim();
      if (!q || generatingAnswer) return;
      if (!indexReady) return;

      setGeneratingAnswer(true);
      setQuestion("");
      setChatHistory((prev) => [...prev, { role: "user", content: q }]);

      // Crisis detection
      if (isCrisis(q)) {
        setChatHistory((prev) => [
          ...prev,
          { role: "assistant", content: CRISIS_RESPONSE, isCrisis: true },
        ]);
        setGeneratingAnswer(false);
        return;
      }

      try {
        // TF-IDF retrieval (local, no API)
        const topDocs =
          await retrieveTopK(
            q,
            docEmbeddings,
            MENTAL_HEALTH_DOCS,
            topK
          );
        const retrievedTopics = [...new Set(topDocs.map((d) => d.topic))];
        const contextBlock = topDocs
          .map((d) => `[Topic: ${d.topic}]\n${d.text}`)
          .join("\n\n---\n\n");

        const recentHistory =
          chatHistory
            .slice(-6)
            .map(
              (msg) =>
                `${msg.role}: ${msg.content}`
            )
            .join("\n");

        const fullPrompt = `${SYSTEM_PROMPT}

RELEVANT KNOWLEDGE BASE CONTEXT:
${contextBlock}

CONVERSATION HISTORY:
${recentHistory}

STUDENT'S MESSAGE: ${q}

Please respond warmly and helpfully, drawing on the context above where relevant.`;

        const response = await axios.post(GENERATE_URL, {
          contents: [{ parts: [{ text: fullPrompt }] }],
          generationConfig: { temperature, maxOutputTokens: 1024 },
        });

        const answer = response.data.candidates[0].content.parts[0].text;
        setChatHistory((prev) => [
          ...prev,
          { role: "assistant", content: answer, topics: retrievedTopics },
        ]);
      } catch (err) {
        console.error(err);
        setChatHistory((prev) => [
          ...prev,
          {
            role: "assistant",
            content:
              "I'm sorry, I had trouble connecting right now. Please try again in a moment — I'm here for you.",
          },
        ]);
      }

      setGeneratingAnswer(false);
    },
    [question, generatingAnswer, indexReady, chatHistory, docEmbeddings, topK, temperature]
  );

  const suggestions = [
    "I've been feeling really anxious about exams",
    "How do I manage stress during deadlines?",
    "I feel lonely since starting university",
    "I can't sleep because of worrying",
  ];

  return (
    <div className="app-shell">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-logo">
          <div className="logo-mark">MB</div>
          <span className="logo-text">MindBridge</span>
        </div>

        <p className="sidebar-tagline">
          A safe space for student mental health support
        </p>

        <div className="index-card">
          <div className="status-dot ready" />
          <span className="status-text">
            Knowledge base ready — {MENTAL_HEALTH_DOCS.length} articles indexed
          </span>
        </div>

        <div className="topics-section">
          <p className="section-label">Topics I can help with</p>
          <div className="topic-chips">
            {[
              "Academic Stress","Anxiety","Depression","Sleep",
              "Loneliness","Burnout","Self-Care","Crisis Support",
              "Counseling","Identity",
            ].map((t) => (
              <span key={t} className="topic-chip">{t}</span>
            ))}
          </div>
        </div>

        <div className="controls-section">
          <button
            className="controls-toggle"
            onClick={() => setShowControls((v) => !v)}
          >
            ⚙ Experiment Controls {showControls ? "▲" : "▼"}
          </button>

          {showControls && (
            <div className="controls-panel">
              <div className="control-row">
                <label className="control-label">
                  Retrieved chunks (K)
                  <span className="control-value">{topK}</span>
                </label>
                <input
                  type="range" min={1} max={8} step={1} value={topK}
                  onChange={(e) => setTopK(Number(e.target.value))}
                  className="control-slider"
                />
                <div className="control-hint">Higher K = more context, potentially noisier</div>
              </div>

              <div className="control-row">
                <label className="control-label">
                  Temperature
                  <span className="control-value">{temperature.toFixed(1)}</span>
                </label>
                <input
                  type="range" min={0} max={1} step={0.1} value={temperature}
                  onChange={(e) => setTemperature(Number(e.target.value))}
                  className="control-slider"
                />
                <div className="control-hint">0 = focused · 1 = creative</div>
              </div>
            </div>
          )}
        </div>

        <div className="crisis-footer">
          <p className="crisis-label">In immediate crisis?</p>
          <p className="crisis-number">🆘 Samaritans: 116 123</p>
          <p className="crisis-number">💬 Text SHOUT to 85258</p>
          <p className="crisis-number">🇺🇸 988 Lifeline (US)</p>
        </div>
      </aside>

      {/* Main chat */}
      <main className="chat-main">
        <div className="chat-messages" ref={chatContainerRef}>
          {chatHistory.length === 0 ? (
            <div className="welcome-screen">
              <div className="welcome-inner">
                <div className="welcome-icon">🌿</div>
                <h2 className="welcome-title">Hi, I'm MindBridge</h2>
                <p className="welcome-sub">
                  I'm here to support your mental wellbeing with evidence-based
                  information and a listening ear. Everything you share is private.
                </p>
                <div className="suggestions-grid">
                  {suggestions.map((s) => (
                    <button
                      key={s}
                      className="suggestion-btn"
                      onClick={() => {
                        setQuestion(s);
                        textareaRef.current?.focus();
                      }}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="messages-list">
              {chatHistory.map((msg, i) => (
                <div
                  key={i}
                  className={`message-wrap ${msg.role === "user" ? "user-wrap" : "assistant-wrap"}`}
                >
                  {msg.role === "assistant" && <div className="avatar">MB</div>}
                  <div
                    className={`bubble ${msg.role === "user" ? "user-bubble" : "assistant-bubble"} ${msg.isCrisis ? "crisis-bubble" : ""}`}
                  >
                    <ReactMarkdown>{msg.content}</ReactMarkdown>
                    {msg.topics && msg.topics.length > 0 && (
                      <div className="retrieved-topics">
                        <span className="retrieved-label">Sources:</span>
                        {msg.topics.map((t) => (
                          <span key={t} className="retrieved-chip">{t}</span>
                        ))}
                      </div>
                    )}
                  </div>
                  {msg.role === "user" && <div className="avatar user-avatar">You</div>}
                </div>
              ))}
              {generatingAnswer && (
                <div className="message-wrap assistant-wrap">
                  <div className="avatar">MB</div>
                  <div className="bubble assistant-bubble thinking-bubble">
                    <span className="dot" />
                    <span className="dot" />
                    <span className="dot" />
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="input-area">
          <form className="input-form" onSubmit={generateAnswer}>
            <textarea
              ref={textareaRef}
              className="chat-input"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Share what's on your mind…"
              rows={2}
              disabled={generatingAnswer}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  generateAnswer(e);
                }
              }}
            />
            <button
              type="submit"
              className="send-btn"
              disabled={generatingAnswer || !question.trim()}
            >
              Send
            </button>
          </form>
          <p className="input-disclaimer">
            MindBridge provides information and support — not a substitute for
            professional mental health care. If you're in crisis, please call a helpline.
          </p>
        </div>
      </main>
    </div>
  );
}