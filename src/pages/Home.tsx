import { useEffect, useState } from 'react';
import { Trophy, Calendar, Clock, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { PredictionData } from '../types';

export default function Home() {
    const [predictions, setPredictions] = useState<PredictionData[]>([]);

    useEffect(() => {
        const data = localStorage.getItem('ai_predictions');
        if (data) {
            try {
                setPredictions(JSON.parse(data));
            } catch (e) {
                console.error("Failed to parse predictions");
            }
        }
    }, []);

    const getConfidenceColor = (confidence: string) => {
        switch (confidence.toLowerCase()) {
            case 'high': return 'bg-emerald-100 text-emerald-800 border-emerald-200';
            case 'medium': return 'bg-amber-100 text-amber-800 border-amber-200';
            case 'low': return 'bg-rose-100 text-rose-800 border-rose-200';
            default: return 'bg-gray-100 text-gray-800 border-gray-200';
        }
    };

    if (predictions.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
                <Trophy className="w-20 h-20 text-gray-300 mb-4" />
                <h2 className="text-2xl font-bold text-gray-700 mb-2">No Predictions Found</h2>
                <p className="text-gray-500 mb-6">You haven't added any AI predictions for today yet.</p>
                <Link to="/add" className="bg-indigo-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-indigo-700 transition">
                    Add Predictions Now
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-8 flex items-center">
                <TrendingUp className="mr-3 text-indigo-600" />
                Today's AI Predictions
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {predictions.map((match, index) => (
                    <div key={index} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow flex flex-col">
                        {/* Header */}
                        <div className="bg-gray-50 px-5 py-3 border-b border-gray-100 flex justify-between items-center">
                            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider truncate mr-2">
                                {match.league}
                            </span>
                            <span className={`text-xs px-2.5 py-1 rounded-full border font-medium capitalize ${getConfidenceColor(match.confidence)}`}>
                                {match.confidence} Risk
                            </span>
                        </div>

                        {/* Match Teams */}
                        <div className="p-5 flex-grow">
                            <div className="flex justify-between items-center mb-6">
                                <div className="text-center w-[40%]">
                                    <h3 className="font-bold text-gray-800 text-sm sm:text-base leading-tight">{match.home}</h3>
                                </div>
                                <div className="w-[20%] text-center text-gray-400 font-bold text-sm">VS</div>
                                <div className="text-center w-[40%]">
                                    <h3 className="font-bold text-gray-800 text-sm sm:text-base leading-tight">{match.away}</h3>
                                </div>
                            </div>

                            {/* Prediction & Odds */}
                            <div className="bg-indigo-50 rounded-xl p-4 mb-4 flex justify-between items-center">
                                <div>
                                    <p className="text-xs text-indigo-400 font-medium uppercase mb-1">Pick</p>
                                    <p className="font-bold text-indigo-900">{match.prediction}</p>
                                </div>
                                <div className="text-right">
                                    <p className="text-xs text-indigo-400 font-medium uppercase mb-1">Odds</p>
                                    <p className="font-bold text-indigo-900 bg-indigo-100 px-2 py-1 rounded">{match.odd.toFixed(2)}</p>
                                </div>
                            </div>

                            {/* Reason */}
                            <div className="text-sm text-gray-600 bg-gray-50 p-3 rounded-lg border border-gray-100 italic line-clamp-3 hover:line-clamp-none transition-all cursor-pointer">
                                "{match.reason}"
                            </div>
                        </div>

                        {/* Footer Date/Time */}
                        <div className="px-5 py-3 bg-white border-t border-gray-100 flex items-center justify-between text-xs text-gray-400">
                            <div className="flex items-center">
                                <Calendar className="w-3.5 h-3.5 mr-1.5" />
                                {match.date}
                            </div>
                            <div className="flex items-center">
                                <Clock className="w-3.5 h-3.5 mr-1.5" />
                                {match.time}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}