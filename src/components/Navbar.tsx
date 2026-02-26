import { Link, useLocation } from 'react-router-dom';
import { BrainCircuit, PlusCircle, LayoutGrid } from 'lucide-react';

export default function Navbar() {
    const location = useLocation();

    return (
        <nav className="bg-indigo-600 text-white shadow-md sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    <Link to="/" className="flex items-center space-x-2">
                        <BrainCircuit className="w-8 h-8 text-indigo-200" />
                        <span className="font-bold text-xl tracking-tight">AI Predictor</span>
                    </Link>
                    <div className="flex space-x-4">
                        <Link
                            to="/"
                            className={`flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${location.pathname === '/' ? 'bg-indigo-700' : 'hover:bg-indigo-500'}`}
                        >
                            <LayoutGrid className="w-4 h-4" />
                            <span className="hidden sm:inline">Matches</span>
                        </Link>
                        <Link
                            to="/add"
                            className={`flex items-center space-x-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${location.pathname === '/add' ? 'bg-indigo-700' : 'hover:bg-indigo-500'}`}
                        >
                            <PlusCircle className="w-4 h-4" />
                            <span className="hidden sm:inline">Add JSON</span>
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
}