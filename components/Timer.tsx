import React, { useState, useEffect, useRef } from 'react';

const WORKOUT_DURATION = 40 * 60; // 40 minutes in seconds

const formatTime = (seconds: number): string => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
};

export const Timer: React.FC = () => {
    const [timeRemaining, setTimeRemaining] = useState(WORKOUT_DURATION);
    const [isActive, setIsActive] = useState(false);
    const [isFinished, setIsFinished] = useState(false);
    const intervalRef = useRef<number | null>(null);

    useEffect(() => {
        if (isActive && !isFinished) {
            intervalRef.current = window.setInterval(() => {
                setTimeRemaining(time => {
                    if (time > 1) {
                        return time - 1;
                    } else {
                        setIsActive(false);
                        setIsFinished(true);
                        if (intervalRef.current) {
                            clearInterval(intervalRef.current);
                        }
                        return 0;
                    }
                });
            }, 1000);
        } else {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        }

        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        };
    }, [isActive, isFinished]);

    const handleToggle = () => {
        if (isFinished) {
           handleReset();
        } else {
            setIsActive(!isActive);
        }
    };
    
    const handleReset = () => {
        setIsActive(false);
        setIsFinished(false);
        setTimeRemaining(WORKOUT_DURATION);
        if (intervalRef.current) {
            clearInterval(intervalRef.current);
        }
    };


    const buttonClasses = `fixed bottom-6 right-6 w-20 h-20 rounded-full flex items-center justify-center text-white shadow-2xl
                         focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-pink-50 focus:ring-pink-500
                         transform transition-all duration-300 hover:scale-105`;
    
    const finishedClasses = isFinished ? 'bg-green-500 animate-pulse-timer' : 'bg-pink-500';

    return (
        <button onClick={handleToggle} onDoubleClick={handleReset} className={`${buttonClasses} ${finishedClasses}`} aria-label="Workout Timer">
            {isFinished ? (
                 <i className="fa-solid fa-check text-3xl"></i>
            ) : isActive ? (
                <div className="text-2xl font-mono font-semibold">{formatTime(timeRemaining)}</div>
            ) : (
                <i className="fa-solid fa-play text-3xl"></i>
            )}
        </button>
    )
}