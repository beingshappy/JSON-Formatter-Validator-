import { useState } from 'react';
import { Copy, Check, AlertCircle, FileJson } from 'lucide-react';

function App() {
  const [input, setInput] = useState('');
  const [formatted, setFormatted] = useState('');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const handleFormat = (value: string) => {
    setInput(value);

    if (!value.trim()) {
      setFormatted('');
      setError('');
      return;
    }

    try {
      const parsed = JSON.parse(value);
      const beautified = JSON.stringify(parsed, null, 2);
      setFormatted(beautified);
      setError('');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Invalid JSON');
      setFormatted('');
    }
  };

  const handleCopy = async () => {
    if (formatted) {
      await navigator.clipboard.writeText(formatted);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <header className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <FileJson className="w-8 h-8 text-slate-700" />
            <h1 className="text-3xl font-bold text-slate-900">JSON Formatter</h1>
          </div>
          <p className="text-slate-600">Validate and beautify your JSON data</p>
        </header>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
            <div className="bg-slate-50 border-b border-slate-200 px-4 py-3">
              <h2 className="font-semibold text-slate-700">Input</h2>
            </div>
            <textarea
              value={input}
              onChange={(e) => handleFormat(e.target.value)}
              placeholder="Paste your JSON here..."
              className="w-full h-[500px] p-4 font-mono text-sm text-slate-800 focus:outline-none resize-none"
            />
          </div>

          <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
            <div className="bg-slate-50 border-b border-slate-200 px-4 py-3 flex items-center justify-between">
              <h2 className="font-semibold text-slate-700">Output</h2>
              {formatted && (
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-100 rounded-md transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      Copy
                    </>
                  )}
                </button>
              )}
            </div>

            {error ? (
              <div className="p-4">
                <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-red-900 mb-1">Invalid JSON</h3>
                    <p className="text-sm text-red-700">{error}</p>
                  </div>
                </div>
              </div>
            ) : formatted ? (
              <pre className="w-full h-[500px] p-4 overflow-auto">
                <code className="font-mono text-sm text-slate-800">
                  {formatted.split('\n').map((line, i) => (
                    <div key={i} className="hover:bg-slate-50">
                      {line}
                    </div>
                  ))}
                </code>
              </pre>
            ) : (
              <div className="flex items-center justify-center h-[500px] text-slate-400">
                <div className="text-center">
                  <FileJson className="w-12 h-12 mx-auto mb-2 opacity-50" />
                  <p>Formatted JSON will appear here</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {formatted && (
          <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-3">
            <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
            <p className="text-sm text-green-800">
              <span className="font-semibold">Valid JSON</span> — Successfully parsed and formatted
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
