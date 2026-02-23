import React, { useState } from 'react';
import { toolsData } from '../utils/toolsData';
import ToolCard from '../components/ToolCard';
import { Search, Filter, SlidersHorizontal, ChevronDown } from 'lucide-react';

const Directory = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');

    const categories = ['All', 'Chatbots', 'Image Generation', 'Code Generation', 'Writing Assistants', 'Productivity'];

    const filteredTools = toolsData.filter(tool => {
        const matchesSearch = tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            tool.description.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesCategory = selectedCategory === 'All' || tool.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="pt-24 min-h-screen">
            <header className="section-padding bg-slate-50 border-b border-slate-100">
                <div className="max-w-7xl mx-auto">
                    <h1 className="text-4xl font-bold text-slate-900 mb-8">AI Tool Directory</h1>

                    <div className="flex flex-col lg:flex-row gap-4 items-center">
                        <div className="relative flex-1 w-full">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                            <input
                                type="text"
                                placeholder="Search by name, feature, or use case..."
                                className="w-full bg-white border border-slate-200 rounded-2xl py-4 pl-12 pr-4 outline-none focus:border-indigo-500 shadow-sm"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                        <div className="flex gap-3 w-full lg:w-auto">
                            <div className="relative flex-1 lg:w-48">
                                <select
                                    className="w-full appearance-none bg-white border border-slate-200 rounded-2xl py-4 px-6 pr-12 outline-none focus:border-indigo-500 font-bold text-sm text-slate-700 shadow-sm"
                                    value={selectedCategory}
                                    onChange={(e) => setSelectedCategory(e.target.value)}
                                >
                                    {categories.map(c => <option key={c} value={c}>{c}</option>)}
                                </select>
                                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={18} />
                            </div>
                            <button className="flex items-center gap-2 bg-white border border-slate-200 px-6 py-4 rounded-2xl font-bold text-sm hover:bg-slate-50 transition-colors">
                                <SlidersHorizontal size={18} /> Sort
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            <main className="section-padding max-w-7xl mx-auto min-h-[500px]">
                {filteredTools.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {filteredTools.map(tool => (
                            <ToolCard key={tool.id} tool={tool} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-32">
                        <div className="h-16 w-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-300">
                            <Filter size={32} />
                        </div>
                        <h3 className="text-xl font-bold text-slate-900 mb-2">No tools matching your search</h3>
                        <p className="text-slate-500 font-medium">Try adjusting your filters or search keywords.</p>
                    </div>
                )}
            </main>
        </div>
    );
};

export default Directory;
