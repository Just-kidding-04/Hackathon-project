import React, { createContext, useContext, useState, useEffect } from 'react';
import { getStorage, setStorage } from '../utils/storage';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
    const [messages, setMessages] = useState(getStorage('genai_messages', [
        { role: 'assistant', content: 'Welcome to GenAI SaaS! I am your personal AI assistant. You can ask me questions about your uploaded documents or general topics.' }
    ]));

    const [files, setFiles] = useState(getStorage('genai_files', [
        { id: 1, name: 'annual_report_2023.pdf', size: '2.4 MB', date: 'Feb 12, 2024', status: 'ready' },
        { id: 2, name: 'product_roadmap.docx', size: '1.1 MB', date: 'Feb 14, 2024', status: 'ready' },
    ]));

    const [stats, setStats] = useState(getStorage('genai_stats', {
        totalPrompts: 1284,
        filesProcessed: 42,
        apiUsage: 84,
        successRate: 99.9
    }));

    const addMessage = (message) => {
        setMessages(prev => {
            const newMessages = [...prev, message];
            setStorage('genai_messages', newMessages);

            if (message.role === 'user') {
                updateStat('totalPrompts', stats.totalPrompts + 1);
            }
            return newMessages;
        });
    };

    const addFile = (file) => {
        setFiles(prev => {
            const newFiles = [file, ...prev];
            setStorage('genai_files', newFiles);
            updateStat('filesProcessed', stats.filesProcessed + 1);
            return newFiles;
        });
    };

    const removeFile = (id) => {
        setFiles(prev => {
            const newFiles = prev.filter(f => f.id !== id);
            setStorage('genai_files', newFiles);
            return newFiles;
        });
    };

    const updateStat = (key, value) => {
        setStats(prev => {
            const newStats = { ...prev, [key]: value };
            setStorage('genai_stats', newStats);
            return newStats;
        });
    };

    return (
        <AppContext.Provider value={{
            messages,
            addMessage,
            files,
            addFile,
            removeFile,
            stats,
            updateStat
        }}>
            {children}
        </AppContext.Provider>
    );
};

export const useApp = () => {
    const context = useContext(AppContext);
    if (!context) {
        throw new Error('useApp must be used within an AppProvider');
    }
    return context;
};
