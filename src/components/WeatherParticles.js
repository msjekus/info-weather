import { useEffect, useRef } from "react";

const WeatherParticles = ({ weatherEffect }) => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas || !weatherEffect || weatherEffect === "default" || weatherEffect === "clear-day") {
            return;
        }

        const ctx = canvas.getContext("2d");
        let animationFrameId;
        let width = (canvas.width = canvas.offsetWidth);
        let height = (canvas.height = canvas.offsetHeight);

        const handleResize = () => {
            if (!canvas) return;
            width = canvas.width = canvas.offsetWidth;
            height = canvas.height = canvas.offsetHeight;
        };

        window.addEventListener("resize", handleResize);

        const randomBetween = (min, max) => min + Math.random() * (max - min);

        let items = [];

        if (weatherEffect === "rain") {
            items = Array.from({ length: 130 }).map(() => ({
                x: randomBetween(0, width),
                y: randomBetween(0, height),
                len: randomBetween(10, 22),
                speedY: randomBetween(11, 20),
                speedX: randomBetween(1.5, 3.5),
                alpha: randomBetween(0.25, 0.65),
                lineWidth: randomBetween(1, 2),
            }));
        } else if (weatherEffect === "snow") {
            items = Array.from({ length: 100 }).map(() => ({
                x: randomBetween(0, width),
                y: randomBetween(0, height),
                r: randomBetween(1.8, 5.2),
                speedY: randomBetween(1.1, 3.4),
                drift: randomBetween(-0.7, 0.9),
                swayPhase: randomBetween(0, Math.PI * 2),
                swaySpeed: randomBetween(0.015, 0.035),
                alpha: randomBetween(0.35, 0.9),
            }));
        } else if (weatherEffect === "fog" || weatherEffect === "clouds") {
            const count = weatherEffect === "fog" ? 26 : 16;
            items = Array.from({ length: count }).map(() => ({
                x: randomBetween(-150, width + 150),
                y: randomBetween(0, height),
                r: randomBetween(90, 210),
                speedX: randomBetween(0.25, weatherEffect === "fog" ? 0.7 : 1.2),
                alpha: weatherEffect === "fog" ? randomBetween(0.06, 0.16) : randomBetween(0.04, 0.11),
            }));
        } else if (weatherEffect === "clear-night") {
            items = Array.from({ length: 65 }).map(() => ({
                x: randomBetween(0, width),
                y: randomBetween(0, height * 0.75),
                r: randomBetween(0.9, 2.4),
                phase: randomBetween(0, Math.PI * 2),
                twinkleSpeed: randomBetween(0.02, 0.05),
                baseAlpha: randomBetween(0.25, 0.85),
            }));
        }

        const render = () => {
            ctx.clearRect(0, 0, width, height);

            if (weatherEffect === "rain") {
                for (const d of items) {
                    ctx.beginPath();
                    ctx.strokeStyle = `rgba(207, 230, 255, ${d.alpha})`;
                    ctx.lineWidth = d.lineWidth;
                    ctx.moveTo(d.x, d.y);
                    ctx.lineTo(d.x + d.speedX * 1.4, d.y + d.len);
                    ctx.stroke();

                    d.x += d.speedX;
                    d.y += d.speedY;

                    if (d.y > height || d.x > width + 20) {
                        d.x = randomBetween(-40, width);
                        d.y = randomBetween(-30, -5);
                    }
                }
            } else if (weatherEffect === "snow") {
                for (const s of items) {
                    s.swayPhase += s.swaySpeed;
                    const swayX = Math.sin(s.swayPhase) * 0.6;

                    ctx.beginPath();
                    ctx.fillStyle = `rgba(255, 255, 255, ${s.alpha})`;
                    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
                    ctx.fill();

                    s.x += s.drift + swayX;
                    s.y += s.speedY;

                    if (s.y > height + 10) {
                        s.y = -10;
                        s.x = randomBetween(0, width);
                    }
                    if (s.x > width + 10) s.x = -10;
                    if (s.x < -10) s.x = width + 10;
                }
            } else if (weatherEffect === "fog" || weatherEffect === "clouds") {
                for (const c of items) {
                    const grad = ctx.createRadialGradient(c.x, c.y, c.r * 0.1, c.x, c.y, c.r);
                    grad.addColorStop(0, `rgba(241, 245, 249, ${c.alpha})`);
                    grad.addColorStop(1, "rgba(241, 245, 249, 0)");

                    ctx.fillStyle = grad;
                    ctx.beginPath();
                    ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
                    ctx.fill();

                    c.x += c.speedX;
                    if (c.x - c.r > width) {
                        c.x = -c.r;
                        c.y = randomBetween(0, height);
                    }
                }
            } else if (weatherEffect === "clear-night") {
                for (const star of items) {
                    star.phase += star.twinkleSpeed;
                    const alpha = star.baseAlpha * (0.5 + 0.5 * Math.sin(star.phase));

                    ctx.fillStyle = `rgba(255, 251, 235, ${alpha})`;
                    ctx.beginPath();
                    ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
                    ctx.fill();
                }
            }

            animationFrameId = requestAnimationFrame(render);
        };

        render();

        return () => {
            cancelAnimationFrame(animationFrameId);
            window.removeEventListener("resize", handleResize);
        };
    }, [weatherEffect]);

    if (!weatherEffect || weatherEffect === "default" || weatherEffect === "clear-day") {
        return null;
    }

    return <canvas ref={canvasRef} className="tsparticles-canvas" />;
};

export default WeatherParticles;
