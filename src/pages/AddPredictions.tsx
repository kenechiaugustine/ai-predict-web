import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Database, CheckCircle, AlertCircle } from 'lucide-react';

export default function AddPredictions() {
    const [jsonInput, setJsonInput] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);
    const navigate = useNavigate();

    const handleSave = () => {
        setError('');
        setSuccess(false);

        if (!jsonInput.trim()) {
            setError('Please paste your JSON data first.');
            return;
        }

        try {
            // Validate JSON
            const parsed = JSON.parse(jsonInput);

            if (!Array.isArray(parsed)) {
                throw new Error("JSON must be an array of prediction objects.");
            }

            // Save to localStorage
            localStorage.setItem('ai_predictions', JSON.stringify(parsed));
            setSuccess(true);

            // Redirect after a short delay
            setTimeout(() => navigate('/'), 1500);
        } catch (err: any) {
            setError(err.message || 'Invalid JSON format. Please check your syntax.');
        }
    };

    return (
        <div className="max-w-3xl mx-auto px-4 py-8">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="bg-indigo-600 px-6 py-4 flex items-center">
                    <Database className="text-indigo-200 mr-3 w-6 h-6" />
                    <h1 className="text-xl font-bold text-white">Import Predictions</h1>
                </div>

                <div className="p-6">
                    <p className="text-gray-600 mb-4 text-sm">
                        Paste your AI-generated JSON array below. It will be saved securely in your browser's local storage and displayed on the home page.
                    </p>

                    {error && (
                        <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg flex items-center text-sm">
                            <AlertCircle className="w-5 h-5 mr-2 flex-shrink-0" />
                            {error}
                        </div>
                    )}

                    {success && (
                        <div className="mb-4 p-3 bg-green-50 border border-green-200 text-green-700 rounded-lg flex items-center text-sm">
                            <CheckCircle className="w-5 h-5 mr-2 flex-shrink-0" />
                            Successfully saved! Redirecting to matches...
                        </div>
                    )}

                    <textarea
                        className="w-full h-80 p-4 bg-gray-50 border border-gray-300 rounded-xl font-mono text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-shadow resize-none"
                        placeholder="[{ &#10;  &quot;home&quot;: &quot;Team A&quot;,&#10;  &quot;away&quot;: &quot;Team B&quot;...&#10;}]"
                        value={jsonInput}
                        onChange={(e) => setJsonInput(e.target.value)}
                    />

                    <div className="mt-6 flex justify-end">
                        <button
                            onClick={handleSave}
                            className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2.5 px-6 rounded-lg shadow-sm transition-colors flex items-center"
                        >
                            Save to Local Storage
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}