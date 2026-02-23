import React, { useState } from 'react';
import {
    Upload as UploadIcon,
    File,
    Trash2,
    CheckCircle2,
    AlertCircle,
    FileText,
    Search,
    Filter
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { useApp } from '../context/AppContext';

const cn = (...inputs) => twMerge(clsx(inputs));

const Upload = () => {
    const { files, addFile, removeFile } = useApp();
    const [isDragging, setIsDragging] = useState(false);
    const [uploading, setUploading] = useState(false);

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);
        simulateUpload(e.dataTransfer.files[0]);
    };

    const simulateUpload = (file) => {
        if (!file) return;
        setUploading(true);

        setTimeout(() => {
            const newFile = {
                id: Date.now(),
                name: file.name,
                size: (file.size / (1024 * 1024)).toFixed(1) + ' MB',
                date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
                status: 'ready'
            };
            addFile(newFile);
            setUploading(false);
        }, 2000);
    };

    return (
        <div className="space-y-8 max-w-6xl mx-auto">
            <div>
                <h1 className="text-2xl font-bold text-white">File Management</h1>
                <p className="text-slate-400">Upload and manage your documents for AI context and RAG.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Upload Sidebar */}
                <div className="lg:col-span-1 space-y-6">
                    <div
                        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                        onDragLeave={() => setIsDragging(false)}
                        onDrop={handleDrop}
                        className={cn(
                            "relative flex flex-col items-center justify-center rounded-3xl border-2 border-dashed p-10 transition-all duration-300",
                            isDragging
                                ? "border-indigo-500 bg-indigo-500/5 scale-[1.02]"
                                : "border-slate-800 bg-slate-900/30 hover:bg-slate-900/50"
                        )}
                    >
                        <div className="h-16 w-16 rounded-2xl bg-slate-800 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                            {uploading ? (
                                <div className="h-8 w-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
                            ) : (
                                <UploadIcon className="h-8 w-8 text-indigo-400" />
                            )}
                        </div>
                        <div className="text-center">
                            <h3 className="text-sm font-bold text-white">Click or drag to upload</h3>
                            <p className="mt-1 text-xs text-slate-500">PDF, DOCX, TXT up to 20MB</p>
                        </div>
                        <input
                            type="file"
                            className="absolute inset-0 opacity-0 cursor-pointer"
                            onChange={(e) => simulateUpload(e.target.files[0])}
                        />
                    </div>

                    <div className="rounded-2xl bg-slate-900/50 border border-slate-800 p-6 space-y-4">
                        <h4 className="text-sm font-bold text-white flex items-center gap-2">
                            <AlertCircle className="h-4 w-4 text-amber-400" />
                            Storage Insights
                        </h4>
                        <div className="space-y-3">
                            <div className="flex justify-between text-xs">
                                <span className="text-slate-400">Total Files</span>
                                <span className="text-slate-200 font-bold">{files.length}</span>
                            </div>
                            <div className="flex justify-between text-xs">
                                <span className="text-slate-400">Project Space</span>
                                <span className="text-slate-200 font-bold">12.5% used</span>
                            </div>
                            <div className="h-2 w-full rounded-full bg-slate-800">
                                <div className="h-full w-[12.5%] bg-indigo-500 rounded-full"></div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Files List */}
                <div className="lg:col-span-2 space-y-4">
                    <div className="flex items-center justify-between mb-2">
                        <div className="relative">
                            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
                            <input
                                type="text"
                                placeholder="Find a file..."
                                className="bg-slate-900 border border-slate-800 rounded-lg pl-9 pr-4 py-2 text-xs text-slate-300 outline-none focus:ring-1 focus:ring-indigo-500/50 w-64"
                            />
                        </div>
                        <button className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-900 border border-slate-800 text-xs font-bold text-slate-400 hover:text-white transition-colors">
                            <Filter className="h-4 w-4" />
                            Filter
                        </button>
                    </div>

                    <div className="space-y-3">
                        <AnimatePresence mode='popLayout'>
                            {files.map((file) => (
                                <motion.div
                                    key={file.id}
                                    layout
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    className="group flex items-center justify-between p-4 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-slate-700 transition-all"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className="h-12 w-12 rounded-xl bg-slate-800 flex items-center justify-center shrink-0">
                                            <FileText className="h-6 w-6 text-indigo-400" />
                                        </div>
                                        <div>
                                            <h4 className="text-sm font-bold text-slate-200 group-hover:text-white transition-colors">
                                                {file.name}
                                            </h4>
                                            <p className="text-xs text-slate-500">{file.size} • {file.date}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-6">
                                        <div className="hidden md:flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/5 border border-emerald-500/20">
                                            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                                            <span className="text-[10px] uppercase font-bold text-emerald-500 tracking-wider">Ready</span>
                                        </div>
                                        <button
                                            onClick={() => removeFile(file.id)}
                                            className="p-2 text-slate-500 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all translate-x-2 group-hover:translate-x-0"
                                        >
                                            <Trash2 className="h-5 w-5" />
                                        </button>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>

                        {files.length === 0 && (
                            <div className="flex flex-col items-center justify-center py-20 text-center">
                                <div className="h-20 w-20 rounded-full bg-slate-900 flex items-center justify-center mb-4">
                                    <File className="h-10 w-10 text-slate-800" />
                                </div>
                                <h3 className="text-lg font-bold text-slate-600">No files uploaded yet</h3>
                                <p className="text-sm text-slate-600">Start by dropping files into the upload area.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Upload;
