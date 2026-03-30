'use client';

import { useState } from 'react';

export default function GlossaryPage() {
  const [topic, setTopic] = useState('');
  const [material, setMaterial] = useState('');
  const [count, setCount] = useState('20');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);

  async function generate(e: React.FormEvent) {
    e.preventDefault();
    if (!topic.trim()) return;
    setLoading(true);
    setOutput('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'deepseek-chat',
          messages: [
            {
              role: 'user',
              content: `You are an expert educator and subject matter specialist. Build a comprehensive glossary for the following topic.

**Topic:** ${topic}
${material ? `**Source Material:**\n${material}` : ''}
**Number of Terms:** ${count}

Generate a comprehensive glossary including:

## Glossary: ${topic}

### A–Z Terminology

**Term:** [Clear, concise definition in 1-2 sentences]
*Example:* [Real-world or academic example]
*Related Terms:* [cross-references to related glossary entries]
*Category:* [e.g., Foundational, Advanced, Theory, Practical]

[Repeat for all ${count} terms]

### Foundational Concepts (Top 5)
[List the 5 most essential terms every learner must know first]

### Common Misconceptions
- [Misconception] — [Correction]
[3-4 common mistakes students make]

### Topic Map
[Show how the key concepts connect to each other]

Format everything in clean markdown. Terms should be alphabetized.`
            }
          ],
          max_tokens: 3000,
          temperature: 0.7,
        }),
      });
      const data = await res.json();
      setOutput(data.content || data.error || 'Generation failed.');
    } catch (err: unknown) {
      setOutput('Error: ' + String(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <div className="inline-block text-5xl mb-4">📚</div>
          <h1 className="text-4xl font-bold text-violet-400 mb-2">Glossary Builder</h1>
          <p className="text-gray-400">Generate comprehensive terminology dictionaries for any subject</p>
        </div>

        <form onSubmit={generate} className="bg-gray-900/60 border border-gray-800 rounded-2xl p-6 space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Topic or Subject</label>
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g., Quantum Mechanics, Marketing Strategy, Constitutional Law"
              className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-violet-500/60 focus:border-violet-500 transition"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Course Material (optional)</label>
            <textarea
              value={material}
              onChange={(e) => setMaterial(e.target.value)}
              placeholder="Paste relevant course notes, textbook excerpts, or lecture content to inform the glossary..."
              rows={5}
              className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-violet-500/60 focus:border-violet-500 transition resize-y"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Number of Terms</label>
            <select
              value={count}
              onChange={(e) => setCount(e.target.value)}
              className="w-full bg-gray-800/60 border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-violet-500/60 focus:border-violet-500 transition"
            >
              <option value="10">10 terms</option>
              <option value="20">20 terms</option>
              <option value="30">30 terms</option>
              <option value="50">50 terms</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-violet-600 hover:bg-violet-500 disabled:bg-violet-800 disabled:cursor-not-allowed text-white font-semibold py-3 px-6 rounded-xl transition duration-200"
          >
            {loading ? 'Building Glossary...' : 'Generate Glossary'}
          </button>
        </form>

        {output && (
          <div className="mt-8 bg-gray-900/60 border border-gray-800 rounded-2xl p-6">
            <h2 className="text-lg font-semibold text-violet-400 mb-4">Generated Glossary</h2>
            <pre className="whitespace-pre-wrap text-gray-300 text-sm font-mono leading-relaxed bg-gray-950/50 rounded-xl p-4 overflow-x-auto">{output}</pre>
          </div>
        )}
      </div>
    </div>
  );
}
