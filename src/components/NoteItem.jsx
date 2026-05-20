function NoteItem({ note, deleteNote }) {
  return (
    <div className="note-item">
      <h4>
        {note.subject} - {note.topic}
      </h4>

      <p>{note.generatedText}</p>

      <button onClick={() => deleteNote(note.id)}>
        🗑️ Delete
      </button>
    </div>
  );
}

export default NoteItem;