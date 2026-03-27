import { useState, useEffect } from 'react';
import "../stylesheets/ExerciseSession.css"

import { API_URL, ESP32_URL } from '../utils/constants';

function ExerciseSession({ userId }) {
    const [isRunning, setIsRunning] = useState(false);
    const [startTime, setStartTime] = useState(null);
    const [currentTime, setCurrentTime] = useState(0);
    const [showConfirmation, setShowConfirmation] = useState(false);
    const [confirmationMessage, setConfirmationMessage] = useState('');
    const [exerciseLevel, setExerciseLevel] = useState(1); 
    const [esp32Connected, setEsp32Connected] = useState(false);

    useEffect(() => {
        checkEsp32Connection();
    }, []);

    useEffect(() => {
        let interval;
        if (isRunning) {
            interval = setInterval(() => {
                setCurrentTime(Math.floor((new Date() - startTime) / 1000));
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [isRunning, startTime]);

    const checkEsp32Connection = async () => {
        try {
            const response = await fetch(`${ESP32_URL}/`);
            if (response.ok) {
                setEsp32Connected(true);
            }
        } catch (error) {
            setEsp32Connected(false);
            console.error("ESP32 connection error:", error);
        }
    };

    const sendToEsp32 = async (level) => {
        if (!esp32Connected) return;
        
        try {
            const response = await fetch(`${ESP32_URL}/message`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
                body: `message=${level}`
            });
            console.log('ESP32 response:', await response.text());
        } catch (error) {
            console.error('Error sending to ESP32:', error);
        }
    };

    const handleStart = () => {
        if(esp32Connected){
        setIsRunning(true);
        setStartTime(new Date());
        setCurrentTime(0);
        setShowConfirmation(false);
        sendToEsp32(exerciseLevel); 
        }
    };

    const handleStop = async () => {
        const endTime = new Date();
        const durationInMs = endTime - startTime;
        const durationInMinutes = durationInMs / (1000 * 60);
        const roundedDuration = Math.round(durationInMinutes * 10) / 10;
        setIsRunning(false);
        sendToEsp32("stop");

        try {
            const response = await fetch(`${API_URL}/patients/${userId}/exercise`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    userId: userId,
                    date: startTime.toISOString(),
                    duration: roundedDuration
                })
            });

            if (!response.ok) {
                throw new Error('Network response was not ok');
            }

            const data = await response.text();
            setConfirmationMessage(`Exercise session saved successfully! Duration: ${formatTime(currentTime)}, Level: ${exerciseLevel}`);
            setShowConfirmation(true);
            console.log('Data sent successfully:', data);
        } catch (error) {
            setConfirmationMessage('Failed to save exercise session. Please try again.');
            setShowConfirmation(true);
            console.error('Error sending data:', error);
        }
    };

    const handleLevelChange = (e) => {
        const newLevel = parseInt(e.target.value);
        setExerciseLevel(newLevel);
        if (isRunning) {
            sendToEsp32(newLevel); 
        }
    };

    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    return (
        <div className='exercise-container'>
            <h2>Begin Rehabilitation Exercises</h2>
            <p>Select a difficulty level (0-10) from the slider below. Begin the session by pressing the <b>Start</b> button.<br></br>When you wish to end the current session or change the intensity, press the <b>Stop</b> button. <br></br>You <b>cannot</b> change the intensity level during exercises, you must start a <b>new session</b> if you wish to do so.</p>
        <div className="exercise-session-container">
            <div className="timer-display">
                {formatTime(currentTime)}
            </div>
            
            <div className="level-selection">
                <label htmlFor="exercise-level">Exercise Level:</label>
                <div className="level-slider-container">
                    <input
                        type="range"
                        id="exercise-level"
                        min="1"
                        max="10"
                        value={exerciseLevel}
                        onChange={handleLevelChange}
                        className="level-slider"
                        disabled={!esp32Connected | isRunning}
                    />
                    <span className="level-value">{exerciseLevel}</span>
                </div>
                {!esp32Connected && (
                    <div className="connection-warning">
                        Warning: ESP32 device not connected
                    </div>
                )}
            </div>

            <div className="button-container">
                {!isRunning ? (
                    <button onClick={handleStart} className="start-button">
                        Start Exercise
                    </button>
                ) : (
                    <button onClick={handleStop} className="stop-button">
                        Stop Exercise
                    </button>
                )}
            </div>

            {showConfirmation && (
                <div className={`confirmation-message ${confirmationMessage.includes('successfully') ? 'success' : 'error'}`}>
                    {confirmationMessage}
                </div>
            )}
        </div>
        </div>
    );
}

export default ExerciseSession;