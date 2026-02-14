import { useEffect, useRef } from 'react'

const HeartCanvas = ({ k }) => {
    const canvasRef = useRef(null)

    // Heart curve equation
    const heartEquation = (x, k) => {
        const xPow = Math.pow(Math.abs(x), 2 / 3)
        const sqrtPart = Math.sqrt(Math.max(0, 3 - x * x))
        return xPow + 0.9 * Math.sin(k * x) * sqrtPart
    }

    // Draw coordinate system and heart
    const drawHeart = (canvas, ctx, k) => {
        const width = canvas.getBoundingClientRect().width
        const height = canvas.getBoundingClientRect().height

        // Clear canvas
        ctx.clearRect(0, 0, width, height)

        // Set up coordinate transformation
        const scale = Math.min(width, height) / 6
        const centerX = width / 2
        const centerY = height / 2

        // Draw axes
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)'
        ctx.lineWidth = 1

        // X-axis
        ctx.beginPath()
        ctx.moveTo(0, centerY)
        ctx.lineTo(width, centerY)
        ctx.stroke()

        // Y-axis
        ctx.beginPath()
        ctx.moveTo(centerX, 0)
        ctx.lineTo(centerX, height)
        ctx.stroke()

        // Draw axis labels
        ctx.fillStyle = 'rgba(255, 255, 255, 0.5)'
        ctx.font = '14px "Segoe UI"'
        ctx.textAlign = 'center'

        // X-axis numbers
        for (let i = -2; i <= 2; i++) {
            if (i === 0) continue
            const x = centerX + i * scale
            ctx.fillText(i.toString(), x, centerY + 20)

            // Tick marks
            ctx.beginPath()
            ctx.moveTo(x, centerY - 5)
            ctx.lineTo(x, centerY + 5)
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)'
            ctx.stroke()
        }

        // Y-axis numbers
        ctx.textAlign = 'right'
        for (let i = -1; i <= 2; i++) {
            if (i === 0) continue
            const y = centerY - i * scale
            ctx.fillText(i.toString(), centerX - 10, y + 5)

            // Tick marks
            ctx.beginPath()
            ctx.moveTo(centerX - 5, y)
            ctx.lineTo(centerX + 5, y)
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)'
            ctx.stroke()
        }

        // Draw the heart curve
        ctx.strokeStyle = '#ff6b9d'
        ctx.lineWidth = 3
        ctx.shadowColor = '#ff1744'
        ctx.shadowBlur = 10

        // Draw positive y side
        ctx.beginPath()
        let firstPoint = true
        for (let x = -2.5; x <= 2.5; x += 0.01) {
            const y = heartEquation(x, k)
            if (!isNaN(y) && isFinite(y)) {
                const canvasX = centerX + x * scale
                const canvasY = centerY - y * scale

                if (firstPoint) {
                    ctx.moveTo(canvasX, canvasY)
                    firstPoint = false
                } else {
                    ctx.lineTo(canvasX, canvasY)
                }
            }
        }
        ctx.stroke()

        // Draw negative y side (mirror)
        ctx.beginPath()
        firstPoint = true
        for (let x = -2.5; x <= 2.5; x += 0.01) {
            const y = -heartEquation(x, k)
            if (!isNaN(y) && isFinite(y)) {
                const canvasX = centerX + x * scale
                const canvasY = centerY - y * scale

                if (firstPoint) {
                    ctx.moveTo(canvasX, canvasY)
                    firstPoint = false
                } else {
                    ctx.lineTo(canvasX, canvasY)
                }
            }
        }
        ctx.stroke()

        // Reset shadow
        ctx.shadowBlur = 0
    }

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return

        const ctx = canvas.getContext('2d')

        // Set canvas size with high DPI support
        const resizeCanvas = () => {
            const dpr = window.devicePixelRatio || 1
            const rect = canvas.getBoundingClientRect()

            canvas.width = rect.width * dpr
            canvas.height = rect.height * dpr

            ctx.scale(dpr, dpr)

            canvas.style.width = rect.width + 'px'
            canvas.style.height = rect.height + 'px'

            drawHeart(canvas, ctx, k)
        }

        resizeCanvas()
        window.addEventListener('resize', resizeCanvas)

        return () => {
            window.removeEventListener('resize', resizeCanvas)
        }
    }, [k])

    return <canvas ref={canvasRef} id="heartCanvas"></canvas>
}

export default HeartCanvas
