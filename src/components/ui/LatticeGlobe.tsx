import React, { useEffect, useRef } from 'react';

const LatticeGlobe: React.FC = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let width = 600;
        let height = 600;
        canvas.width = width;
        canvas.height = height;

        // Configuration
        const GLOBE_RADIUS = 220;
        const DOT_RADIUS = 1.5;
        const DOT_COUNT = 450;
        const CONNECTION_DISTANCE = 45;
        const ROTATION_SPEED = 0.002;
        const PACKET_CHANCE = 0.005;

        // State
        let rotation = 0;

        interface Point {
            x: number; y: number; z: number;
            originalX: number; originalY: number; originalZ: number;
            pulse: number;
            pulseSpeed: number;
            connections: number[];
        }

        interface Packet {
            fromIdx: number;
            toIdx: number;
            progress: number;
            speed: number;
        }

        const points: Point[] = [];
        let packets: Packet[] = [];

        // Initialize Fibonacci Sphere
        const phi = Math.PI * (3 - Math.sqrt(5));
        for (let i = 0; i < DOT_COUNT; i++) {
            const y = 1 - (i / (DOT_COUNT - 1)) * 2;
            const radius = Math.sqrt(1 - y * y);
            const theta = phi * i;

            const x = Math.cos(theta) * radius;
            const z = Math.sin(theta) * radius;

            points.push({
                x: 0, y: 0, z: 0,
                originalX: x * GLOBE_RADIUS,
                originalY: y * GLOBE_RADIUS,
                originalZ: z * GLOBE_RADIUS,
                pulse: Math.random() * Math.PI * 2,
                pulseSpeed: 0.02 + Math.random() * 0.03,
                connections: []
            });
        }

        // Pre-calculate connections
        for (let i = 0; i < DOT_COUNT; i++) {
            for (let j = i + 1; j < DOT_COUNT; j++) {
                const dx = points[i].originalX - points[j].originalX;
                const dy = points[i].originalY - points[j].originalY;
                const dz = points[i].originalZ - points[j].originalZ;
                const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

                if (dist < CONNECTION_DISTANCE * 1.2) {
                    points[i].connections.push(j);
                    points[j].connections.push(i);
                }
            }
        }

        const animate = () => {
            ctx.clearRect(0, 0, width, height);
            rotation += ROTATION_SPEED;

            const cx = width / 2;
            const cy = height / 2;

            // 1. Project Points
            points.forEach(p => {
                const x1 = p.originalX * Math.cos(rotation) - p.originalZ * Math.sin(rotation);
                const z1 = p.originalX * Math.sin(rotation) + p.originalZ * Math.cos(rotation);

                const tilt = 0.3;
                const y2 = p.originalY * Math.cos(tilt) - z1 * Math.sin(tilt);
                const z2 = p.originalY * Math.sin(tilt) + z1 * Math.cos(tilt);

                const scale = 400 / (400 + z2);
                p.x = x1 * scale + cx;
                p.y = y2 * scale + cy;
                p.z = z2;
                p.pulse += p.pulseSpeed;
            });

            // 2. Draw Connections (Enhanced Visibility)
            ctx.lineWidth = 1.0; // Thicker lines
            points.forEach((p, i) => {
                if (p.z < -50) return;

                const depthAlpha = ((p.z + GLOBE_RADIUS) / (2 * GLOBE_RADIUS));

                p.connections.forEach(neighborIdx => {
                    const neighbor = points[neighborIdx];
                    if (neighborIdx > i) {
                        const dist = Math.hypot(p.x - neighbor.x, p.y - neighbor.y);
                        if (dist < CONNECTION_DISTANCE * 1.5) {
                            // Increased opacity
                            ctx.strokeStyle = `rgba(255, 255, 255, ${0.3 * depthAlpha})`;
                            ctx.beginPath();
                            ctx.moveTo(p.x, p.y);
                            ctx.lineTo(neighbor.x, neighbor.y);
                            ctx.stroke();
                        }
                    }
                });
            });

            // 3. Manage & Draw Packets
            if (Math.random() < PACKET_CHANCE * 3) {
                const startIdx = Math.floor(Math.random() * points.length);
                const startPoint = points[startIdx];
                if (startPoint.connections.length > 0 && startPoint.z > 0) {
                    const endIdx = startPoint.connections[Math.floor(Math.random() * startPoint.connections.length)];
                    packets.push({
                        fromIdx: startIdx,
                        toIdx: endIdx,
                        progress: 0,
                        speed: 0.05 + Math.random() * 0.05
                    });
                }
            }

            for (let i = packets.length - 1; i >= 0; i--) {
                const pkt = packets[i];
                pkt.progress += pkt.speed;

                if (pkt.progress >= 1) {
                    packets.splice(i, 1);
                    if (Math.random() > 0.5) {
                        const nextStart = points[pkt.toIdx];
                        if (nextStart.connections.length > 0) {
                            const nextEnd = nextStart.connections[Math.floor(Math.random() * nextStart.connections.length)];
                            packets.push({
                                fromIdx: pkt.toIdx,
                                toIdx: nextEnd,
                                progress: 0,
                                speed: pkt.speed
                            });
                        }
                    }
                    continue;
                }

                const p1 = points[pkt.fromIdx];
                const p2 = points[pkt.toIdx];

                const curX = p1.x + (p2.x - p1.x) * pkt.progress;
                const curY = p1.y + (p2.y - p1.y) * pkt.progress;
                const curZ = p1.z + (p2.z - p1.z) * pkt.progress;

                if (curZ > -50) {
                    const size = 2.5 * (400 / (400 + curZ)); // Larger packets
                    const alpha = ((curZ + GLOBE_RADIUS) / (2 * GLOBE_RADIUS));

                    ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
                    ctx.shadowBlur = 15; // Brighter glow
                    ctx.shadowColor = "white";
                    ctx.beginPath();
                    ctx.arc(curX, curY, size, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.shadowBlur = 0;
                }
            }

            // 4. Draw Nodes (Enhanced Brightness)
            points.forEach(p => {
                const scale = 400 / (400 + p.z);
                const size = DOT_RADIUS * scale;
                const depthAlpha = ((p.z + GLOBE_RADIUS) / (2 * GLOBE_RADIUS));

                // Brighter base node
                ctx.fillStyle = `rgba(255, 255, 255, ${depthAlpha * 0.8})`;
                ctx.beginPath();
                ctx.arc(p.x, p.y, size, 0, Math.PI * 2);
                ctx.fill();

                // Enhanced Pulse
                const pulseVal = (Math.sin(p.pulse) + 1) / 2;
                if (pulseVal > 0.9) {
                    const ringSize = size * (1 + (pulseVal - 0.9) * 20);
                    const ringAlpha = (1 - (pulseVal - 0.9) * 10) * depthAlpha;

                    ctx.strokeStyle = `rgba(255, 255, 255, ${ringAlpha})`;
                    ctx.lineWidth = 1.5; // Thicker pulse
                    ctx.beginPath();
                    ctx.arc(p.x, p.y, ringSize, 0, Math.PI * 2);
                    ctx.stroke();
                }
            });

            requestAnimationFrame(animate);
        };

        const animId = requestAnimationFrame(animate);

        return () => {
            cancelAnimationFrame(animId);
        };
    }, []);

    return (
        <div className="relative w-full h-full flex items-center justify-center">
            <canvas ref={canvasRef} className="w-[600px] h-[600px]" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-white/10 blur-3xl rounded-full pointer-events-none" />
        </div>
    );
};

export default LatticeGlobe;
