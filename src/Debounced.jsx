import React, { useState, useEffect } from 'react';

const suggestions = [
  'apple',
  'banana',
  'grape',
  'orange',
  'pineapple',
  'peach',
  'mango',
  'melon',
];

export default function DebouncedInput() {
  const [input, setInput] = useState('');
  const [filtered, setFiltered] = useState([]);
  const [debouncedInput, setDebouncedInput] = useState('');

  // Debounce effect
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedInput(input);
    }, 500); // 500ms delay

    return () => {
      clearTimeout(handler); // Cancel previous timer if input changes
    };
  }, [input]);

  // Filter suggestions based on debounced input
  useEffect(() => {
    if (debouncedInput) {
      const result = suggestions.filter((item) =>
        item.toLowerCase().includes(debouncedInput.toLowerCase())
      );
      setFiltered(result);
    } else {
      setFiltered([]);
    }
  }, [debouncedInput]);

  return (
    <div style={{ maxWidth: '300px', margin: '1rem auto' }}>
      <input
        type="text"
        placeholder="Type fruit name..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        style={{ width: '100%', padding: '8px' }}
      />
      <ul>
        {filtered.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
