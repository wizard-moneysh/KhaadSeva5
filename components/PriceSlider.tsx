import React from 'react';

interface PriceSliderProps {
    value: [number, number];
    onChange: (value: [number, number]) => void;
    min?: number;
    max?: number;
}

const PriceSlider: React.FC<PriceSliderProps> = ({ value, onChange, min = 0, max = 100 }) => {
    const handleMinChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newMin = Math.min(Number(e.target.value), value[1] - 1);
        onChange([newMin, value[1]]);
    };

    const handleMaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newMax = Math.max(Number(e.target.value), value[0] + 1);
        onChange([value[0], newMax]);
    };

    return (
        <div className="relative">
            <div className="relative h-1 bg-gray-200 rounded-full">
                <div 
                    className="absolute h-1 bg-primary rounded-full"
                    style={{ left: `${(value[0] / max) * 100}%`, right: `${100 - (value[1] / max) * 100}%` }}
                />
            </div>
            <input
                type="range"
                min={min}
                max={max}
                value={value[0]}
                onChange={handleMinChange}
                className="absolute w-full h-1 bg-transparent appearance-none pointer-events-auto top-0"
                style={{ zIndex: 3 }}
            />
            <input
                type="range"
                min={min}
                max={max}
                value={value[1]}
                onChange={handleMaxChange}
                className="absolute w-full h-1 bg-transparent appearance-none pointer-events-auto top-0"
                style={{ zIndex: 4 }}
            />
             <div className="flex justify-between text-sm text-gray-600 mt-2">
                <span>${value[0]}</span>
                <span>${value[1]}</span>
            </div>
            <style>{`
                input[type=range]::-webkit-slider-thumb {
                    -webkit-appearance: none;
                    pointer-events: all;
                    width: 16px;
                    height: 16px;
                    background-color: #2E7D32;
                    border-radius: 50%;
                    cursor: pointer;
                    position: relative;
                    z-index: 10;
                }
                 input[type=range]::-moz-range-thumb {
                    pointer-events: all;
                    width: 16px;
                    height: 16px;
                    background-color: #2E7D32;
                    border-radius: 50%;
                    cursor: pointer;
                    position: relative;
                    z-index: 10;
                }
            `}</style>
        </div>
    );
};

export default PriceSlider;
