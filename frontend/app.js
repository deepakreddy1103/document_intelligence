const API_URL = "http://127.0.0.1:8000/ask-recruiter";

const qEl = document.getElementById("question");
const askBtn = document.getElementById("askBtn");
const btnText = askBtn.querySelector(".btnText");
const answerEl = document.getElementById("answer");
const confidenceEl = document.getElementById("confidence");
const scoreEl = document.getElementById("score");
const sourceEl = document.getElementById("source");
const errorEl = document.getElementById("error");
const copyBtn = document.getElementById("copyBtn");
const histList = document.getElementById("histList");
const autoScroll = document.getElementById("autoScroll");

const apiDot = document.getElementById("apiDot");
const apiStatus = document.getElementById("apiStatus");
const themeBtn = document.getElementById("themeBtn");

let history = [];

function setLoading(on){
  askBtn.disabled = on;
  askBtn.classList.toggle("loading", on);
  btnText.textContent = on ? "Asking..." : "Ask";
}

function showError(msg){
  errorEl.textContent = msg;
  errorEl.classList.remove("hidden");
}

function clearError(){
  errorEl.textContent = "";
  errorEl.classList.add("hidden");
}

function setResult({answer, confidence, similarity_score, source_documents}){
  answerEl.textContent = answer ?? "";
  confidenceEl.textContent = confidence ?? "—";
  scoreEl.textContent = (typeof similarity_score === "number") ? similarity_score.toFixed(2) : "—";
  sourceEl.textContent = (source_documents && source_documents.length) ? source_documents.join(", ") : "—";
  copyBtn.disabled = !answer;
  if(autoScroll.checked) answerEl.scrollIntoView({behavior:"smooth", block:"center"});
}

function addHistory(item){
  history = [item, ...history].slice(0, 8);
  renderHistory();
}

function renderHistory(){
  histList.innerHTML = "";
  history.forEach((h) => {
    const div = document.createElement("div");
    div.className = "histItem";
    div.innerHTML = `
      <div class="histQ">${escapeHtml(h.question)}</div>
      <div class="histMeta">Confidence: <b>${escapeHtml(h.confidence)}</b> • Score: <b>${h.score.toFixed(2)}</b> • Source: ${escapeHtml(h.source)}</div>
    `;
    div.onclick = () => {
      qEl.value = h.question;
      setResult({
        answer: h.answer,
        confidence: h.confidence,
        similarity_score: h.score,
        source_documents: [h.source],
      });
      clearError();
    };
    histList.appendChild(div);
  });
}

function escapeHtml(str){
  return String(str).replace(/[&<>"']/g, (m) => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"
  }[m]));
}

async function ask(){
  const question = qEl.value.trim();
  if(!question){
    showError("Type a question first.");
    return;
  }
  clearError();
  setLoading(true);

  try{
    const res = await fetch(API_URL, {
      method: "POST",
      headers: {"Content-Type":"application/json"},
      body: JSON.stringify({question})
    });

    if(!res.ok){
      const text = await res.text();
      throw new Error(`API error ${res.status}: ${text}`);
    }

    const data = await res.json();
    setResult(data);

    addHistory({
      question,
      answer: data.answer || "",
      confidence: data.confidence || "—",
      score: typeof data.similarity_score === "number" ? data.similarity_score : 0,
      source: (data.source_documents && data.source_documents[0]) ? data.source_documents[0] : "—"
    });

  }catch(err){
    showError(err.message || "Something went wrong.");
  }finally{
    setLoading(false);
  }
}

copyBtn.addEventListener("click", async () => {
  try{
    await navigator.clipboard.writeText(answerEl.textContent);
    copyBtn.textContent = "Copied ✓";
    setTimeout(()=> copyBtn.textContent = "Copy", 900);
  }catch{
    showError("Copy failed (browser blocked clipboard).");
  }
});

askBtn.addEventListener("click", ask);
qEl.addEventListener("keydown", (e) => {
  if(e.key === "Enter" && (e.ctrlKey || e.metaKey)){
    ask();
  }
});

document.getElementById("chips").addEventListener("click", (e) => {
  if(e.target.classList.contains("chip")){
    qEl.value = e.target.textContent.trim();
    qEl.focus();
  }
});

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("light");
  themeBtn.textContent = document.body.classList.contains("light") ? "☀️" : "🌙";
});

// API status check
async function ping(){
  try{
    const res = await fetch("http://127.0.0.1:8000/docs", {method:"GET"});
    if(res.ok){
      apiDot.className = "dot ok";
      apiStatus.textContent = "Online (127.0.0.1:8000)";
      return;
    }
    throw new Error("not ok");
  }catch{
    apiDot.className = "dot bad";
    apiStatus.textContent = "Offline (start backend first)";
  }
}
ping();
setInterval(ping, 7000);
