import { useState } from "react";

function NotesForm({ addNote }) {
  const [subject, setSubject] = useState("");
  const [topic, setTopic] = useState("");
  const [content, setContent] = useState("");
  const [noteType, setNoteType] = useState("Short Notes");
  const [language, setLanguage] = useState("English");
  const [error, setError] = useState("");

  // Generate notes in different formats
  const formatNotes = () => {
    const lines = content
      .split(".")
      .map((line) => line.trim())
      .filter((line) => line);

    switch (noteType) {
      case "Bullet Points":
        return lines.map((line) => `• ${line}`).join("\n");

      case "Q & A":
        return lines
          .map((line, index) => `Q${index + 1}: What is ${line}?\nA${index + 1}: ${line}.`)
          .join("\n\n");

      case "Detailed Notes":
        return `Subject: ${subject}
Topic: ${topic}
Language: ${language}

${content}`;

      case "Short Notes":
      default:
        return lines.slice(0, 5).join(". ") + ".";
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!subject.trim() || !topic.trim() || !content.trim()) {
      setError("Please fill in all required fields.");
      return;
    }

    setError("");

    const generatedText = formatNotes();

    addNote({
      subject,
      topic,
      noteType,
      language,
      generatedText,
    });

    // Clear form
    setSubject("");
    setTopic("");
    setContent("");
    setNoteType("Short Notes");
    setLanguage("English");
  };

  return (
    <div className="card input-card">
      <h3>Input Details</h3>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Subject Name"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
        />

        <input
          type="text"
          placeholder="Topic / Chapter"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
        />

        <textarea
          rows="6"
          placeholder="Paste your notes, paragraph, or syllabus here..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />

        <select
          value={noteType}
          onChange={(e) => setNoteType(e.target.value)}
        >
          <option>Short Notes</option>
          <option>Detailed Notes</option>
          <option>Bullet Points</option>
          <option>Q & A</option>
        </select>

        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
        >
          <option>English</option>
          <option>Tamil</option>
          <option>English + Tamil</option>
        </select>

        {error && <p className="error">{error}</p>}

        <button type="submit" className="btn-primary full">
          🚀 Generate Notes
        </button>
      </form>
    </div>
  );
}

export default NotesForm;