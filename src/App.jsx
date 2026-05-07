import React, { useMemo, useState } from "react";

export default function IELTSWritingChecker() {
  const [mode, setMode] = useState("task2");
  const [taskQuestion, setTaskQuestion] = useState("");
  const [essay, setEssay] = useState("");
  const [imageName, setImageName] = useState("");
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState(null);

  const wordCount = useMemo(() => {
    return essay.trim() ? essay.trim().split(/\s+/).length : 0;
  }, [essay]);

  function fakeEvaluate() {
    setLoading(true);

    setTimeout(() => {
      setFeedback({
        overall: "6.5",
        criteria: [
          {
            name: mode === "task1" ? "Task Achievement" : "Task Response",
            band: "6.5",
            comment:
              "The response addresses the task, but some ideas need deeper explanation and stronger examples."
          },
          {
            name: "Coherence and Cohesion",
            band: "6.0",
            comment:
              "Paragraphing is clear, but transitions could sound more natural."
          },
          {
            name: "Lexical Resource",
            band: "6.5",
            comment:
              "A good range of vocabulary is used, although some word choices are repetitive."
          },
          {
            name: "Grammatical Range and Accuracy",
            band: "6.0",
            comment:
              "Complex grammar is attempted, but there are noticeable grammatical mistakes."
          }
        ],
        mistakes: [
          {
            original: "students can improve their knowledge in better way",
            better: "students can improve their knowledge more effectively"
          }
        ]
      });

      setLoading(false);
    }, 1000);
  }

  return (
    <div style={{padding:"30px",fontFamily:"Arial",maxWidth:"1200px",margin:"auto"}}>
      <h1>IELTS Writing Examiner</h1>

      <div style={{display:"flex",gap:"10px",marginBottom:"20px"}}>
        <button onClick={() => setMode("task1")}>Task 1</button>
        <button onClick={() => setMode("task2")}>Task 2</button>
      </div>

      {mode === "task1" ? (
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImageName(e.target.files?.[0]?.name || "")}
        />
      ) : (
        <textarea
          placeholder="Paste Task 2 question"
          value={taskQuestion}
          onChange={(e) => setTaskQuestion(e.target.value)}
          style={{width:"100%",height:"120px",marginBottom:"20px"}}
        />
      )}

      {imageName && <p>Uploaded: {imageName}</p>}

      <textarea
        placeholder="Paste your essay"
        value={essay}
        onChange={(e) => setEssay(e.target.value)}
        style={{width:"100%",height:"250px",marginTop:"20px"}}
      />

      <p>Word count: {wordCount}</p>

      <button onClick={fakeEvaluate} style={{padding:"12px 20px"}}>
        {loading ? "Checking..." : "Check my writing"}
      </button>

      {feedback && (
        <div style={{marginTop:"30px"}}>
          <h2>Overall Band: {feedback.overall}</h2>

          {feedback.criteria.map((c) => (
            <div key={c.name} style={{marginBottom:"20px"}}>
              <h3>{c.name} - Band {c.band}</h3>
              <p>{c.comment}</p>
            </div>
          ))}

          <h3>Mistakes</h3>
          {feedback.mistakes.map((m, i) => (
            <div key={i}>
              <p><b>Original:</b> {m.original}</p>
              <p><b>Better:</b> {m.better}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
