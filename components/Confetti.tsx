import React from 'react';

export const Confetti: React.FC = () => {
    const confettiPieces = Array.from({ length: 50 }).map((_, i) => {
        const style = {
            left: `${Math.random() * 100}vw`,
            animationDelay: `${Math.random() * 2}s`,
            animationDuration: `${2 + Math.random() * 2}s`,
            backgroundColor: ['#ffc0cb', '#ffb6c1', '#ff69b4', '#ff1493', '#db7093'][Math.floor(Math.random() * 5)],
        };
        const size = Math.random() * 8 + 4;
        return (
            <div
                key={i}
                className="confetti absolute top-0 w-2 h-4 rounded-full"
                style={{ ...style, width: `${size}px`, height: `${size * 2}px` }}
            />
        );
    });

    return (
        <div className="celebration-overlay fixed inset-0 w-full h-full flex items-center justify-center pointer-events-none z-50">
            <div className="absolute inset-0 w-full h-full overflow-hidden">
                {confettiPieces}
            </div>
            <h2 className="celebration-message text-5xl md:text-7xl font-bold text-white text-center drop-shadow-lg p-4 bg-pink-500/50 rounded-2xl">
                Day Complete!
            </h2>
        </div>
    );
};
