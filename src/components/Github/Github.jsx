import React, { useState, useEffect } from "react";
import { useLoaderData } from "react-router-dom";

function Github() {
    const initialData = useLoaderData();
    const [githubData, setGithubData] = useState(initialData || {});
    const [isLoading, setIsLoading] = useState(!initialData);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            setIsLoading(true);
            setError(null);
            try {
                const response = await fetch('https://api.github.com/users/anandbhalerao18');
                if (!response.ok) {
                    throw new Error(`GitHub API error: ${response.status}`);
                }
                const data = await response.json();
                setGithubData(data);
            } catch (err) {
                setError(err.message);
                console.error("Failed to fetch GitHub data:", err);
            } finally {
                setIsLoading(false);
            }
        };

        if (!initialData) {
            fetchData();
        }
    }, [initialData]);

    if (isLoading) {
        return (
            <div className="flex justify-center items-center p-8">
                <div className="animate-pulse bg-gray-800 rounded-xl p-8 w-full max-w-2xl text-center">
                    <div className="h-8 bg-gray-700 rounded w-3/4 mx-auto mb-4"></div>
                    <div className="h-4 bg-gray-700 rounded w-1/2 mx-auto mb-6"></div>
                    <div className="grid grid-cols-3 gap-4">
                        {[...Array(3)].map((_, i) => (
                            <div key={i} className="h-20 bg-gray-700 rounded-lg"></div>
                        ))}
                    </div>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="bg-gradient-to-br from-red-900/50 to-gray-900 rounded-xl p-8 max-w-2xl mx-auto text-center border border-red-800/50">
                <div className="text-red-400 text-2xl mb-4">⚠️ Error</div>
                <p className="text-gray-300 mb-6">{error}</p>
                <button 
                    onClick={() => window.location.reload()}
                    className="px-6 py-2 bg-gray-700 hover:bg-gray-600 rounded-md text-white transition-colors"
                >
                    Retry
                </button>
            </div>
        );
    }

    return (
        <div className="bg-gradient-to-br from-gray-800 via-gray-800/90 to-gray-900 rounded-xl shadow-2xl border border-gray-700/50 p-8 max-w-2xl mx-auto my-8 transition-all duration-300 hover:shadow-orange-500/10">
            <div className="flex flex-col md:flex-row items-center gap-8">
                {/* Profile Image */}
                <div className="relative group">
                    <div className="absolute -inset-1 bg-gradient-to-r from-orange-500 to-pink-600 rounded-full blur opacity-75 group-hover:opacity-100 transition-opacity"></div>
                    <img 
                        src={githubData.avatar_url} 
                        alt={`${githubData.name || githubData.login}'s GitHub profile`}
                        className="relative z-10 w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-gray-800 object-cover shadow-lg group-hover:scale-105 transition-transform"
                    />
                </div>

                {/* Profile Info */}
                <div className="flex-1 space-y-4 text-center md:text-left">
                    <div className="flex flex-col md:flex-row md:items-center gap-3 justify-center md:justify-start">
                        <svg 
                            className="w-8 h-8 text-white hidden md:block" 
                            fill="currentColor" 
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                        >
                            <path 
                                fillRule="evenodd" 
                                d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" 
                                clipRule="evenodd" 
                            />
                        </svg>
                        <div>
                            <h2 className="text-2xl font-bold text-white">
                                {githubData.name || githubData.login}
                            </h2>
                            {githubData.login && (
                                <p className="text-gray-400 text-sm">@{githubData.login}</p>
                            )}
                        </div>
                    </div>

                    {githubData.bio && (
                        <p className="text-gray-300 italic">"{githubData.bio}"</p>
                    )}

                    <div className="grid grid-cols-3 gap-3 pt-2">
                        <StatCard 
                            value={githubData.followers} 
                            label="Followers" 
                            color="from-orange-500 to-amber-500"
                        />
                        <StatCard 
                            value={githubData.following} 
                            label="Following" 
                            color="from-purple-500 to-pink-500"
                        />
                        <StatCard 
                            value={githubData.public_repos} 
                            label="Repos" 
                            color="from-blue-500 to-cyan-500"
                        />
                    </div>

                    <div className="pt-4">
                        <a 
                            href={githubData.html_url} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-orange-600 to-pink-600 rounded-lg text-white font-medium hover:from-orange-700 hover:to-pink-700 transition-all duration-300 shadow-lg hover:shadow-orange-500/30 hover:-translate-y-0.5"
                        >
                            View GitHub Profile
                            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"></path>
                            </svg>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}

// Reusable StatCard component
function StatCard({ value, label, color }) {
    return (
        <div className={`bg-gradient-to-br ${color} p-3 rounded-lg shadow-md`}>
            <div className="text-white/80 text-xs font-medium uppercase tracking-wider">{label}</div>
            <div className="text-2xl font-bold text-white">{value}</div>
        </div>
    );
}

export default Github;

export const githubInfoLoader = async () => {
    try {
        const response = await fetch('https://api.github.com/users/anandbhalerao18', {
            headers: {
                'Accept': 'application/vnd.github.v3+json'
            }
        });
        
        if (!response.ok) {
            throw new Error(`GitHub API error: ${response.status}`);
        }
        
        return await response.json();
    } catch (error) {
        console.error("Loader error:", error);
        return null; // Let component handle the fallback
    }
};