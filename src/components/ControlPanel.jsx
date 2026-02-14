const ControlPanel = ({ k, setK }) => {
    const handleSliderChange = (e) => {
        setK(parseFloat(e.target.value))
    }

    // Calculate gauge fill percentage
    const gaugePercentage = k / 500
    const dashOffset = 251.2 * (1 - gaugePercentage)

    return (
        <div className="controls">
            <div className="equation">
                <p>y = x<sup>2/3</sup> + 0.9 sin(kx) √(3 - x²)</p>
            </div>

            <div className="slider-container">
                <label htmlFor="kSlider">
                    <span>Paramètre k :</span>
                    <span className="k-value">{k.toFixed(2)}</span>
                </label>
                <input
                    type="range"
                    id="kSlider"
                    min="0"
                    max="500"
                    step="0.01"
                    value={k}
                    onChange={handleSliderChange}
                    className="slider"
                />
                <div className="range-labels">
                    <span>0</span>
                    <span>500</span>
                </div>
            </div>

            <div className="gauge-container">
                <svg className="gauge" viewBox="0 0 200 120">
                    {/* Gauge background arc */}
                    <path
                        d="M 20 100 A 80 80 0 0 1 180 100"
                        fill="none"
                        stroke="#2a2a2a"
                        strokeWidth="15"
                        strokeLinecap="round"
                    />
                    {/* Gauge foreground arc */}
                    <path
                        d="M 20 100 A 80 80 0 0 1 180 100"
                        fill="none"
                        stroke="url(#gaugeGradient)"
                        strokeWidth="15"
                        strokeLinecap="round"
                        strokeDasharray="251.2"
                        strokeDashoffset={dashOffset}
                        style={{ transition: 'stroke-dashoffset 0.3s ease' }}
                    />
                    {/* Gradient definition */}
                    <defs>
                        <linearGradient id="gaugeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" style={{ stopColor: '#ff6b9d', stopOpacity: 1 }} />
                            <stop offset="100%" style={{ stopColor: '#ff1744', stopOpacity: 1 }} />
                        </linearGradient>
                    </defs>
                    {/* Center text */}
                    <text x="100" y="95" textAnchor="middle" className="gauge-text">
                        {k.toFixed(2)}
                    </text>
                </svg>
            </div>
        </div>
    )
}

export default ControlPanel
