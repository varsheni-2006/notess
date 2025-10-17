import { useState } from 'react';
import './App.css';

function App() {
  const [notes, setNotes] = useState([]);
  const [subject, setSubject] = useState('');
  const [content, setContent] = useState('');

  const addNote = (e) => {
    e.preventDefault();
    if (subject && content) {
      setNotes([...notes, { subject, content }]);
      setSubject('');
      setContent('');
    }
  };

  const updateNote = (index, field, value) => {
    const updatedNotes = [...notes];
    updatedNotes[index][field] = value;
    setNotes(updatedNotes);
  };

  return (
    <>
      <div>
        <h1>My Notes App</h1>
        <form onSubmit={addNote}>
          <input
            type="text"
            placeholder="Type subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            required
          />
          <input
            type="text"
            placeholder="Type content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
          />
          <button type="submit">Add Note</button>
        </form>
        <table border="1" cellPadding="5">
          <thead>
            <tr>
              <th>Subject</th>
              <th>Content</th>
            </tr>
          </thead>
          <tbody>
            {notes.map((note, index) => (
              <tr key={index}>
                <td>
                  <input
                    type="text"
                    value={note.subject}
                    onChange={(e) => updateNote(index, 'subject', e.target.value)}
                  />
                </td>
                <td>
                  <input
                    type="text"
                    value={note.content}
                    onChange={(e) => updateNote(index, 'content', e.target.value)}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default App;
