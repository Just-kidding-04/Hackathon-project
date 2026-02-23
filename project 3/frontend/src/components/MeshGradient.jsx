import React from 'react';

const MeshGradient = () => {
    return (
        <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-100/50 blur-[120px] rounded-full animate-pulse"></div>
            <div className="absolute bottom-[10%] right-[-5%] w-[35%] h-[35%] bg-violet-100/40 blur-[100px] rounded-full [animation-delay:2s]"></div>
            <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] bg-blue-50/50 blur-[120px] rounded-full [animation-delay:4s]"></div>
        </div>
    );
};

export default MeshGradient;
