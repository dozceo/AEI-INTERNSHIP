import { useEffect, useRef } from 'react';

export function CursorGlow() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let W: number, H: number;
    let mx = -200, my = -200;    // raw mouse
    let cx = -200, cy = -200;    // smoothed cursor head
    const trail: any[] = [];     // star trail particles
    let isDown = false;
    let animationFrameId: number;

    function resize() {
      if (!canvas) return;
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resize);
    resize();

    const onMouseMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      spawnTrailParticle(mx, my);
    };

    const onMouseDown = () => { isDown = true; };
    const onMouseUp = () => { isDown = false; };

    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mousedown', onMouseDown);
    document.addEventListener('mouseup', onMouseUp);

    function spawnTrailParticle(x: number, y: number) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 0.3 + Math.random() * 0.7;
      trail.push({
        x, y,
        vx: Math.cos(angle) * speed * (0.5 + Math.random()),
        vy: Math.sin(angle) * speed * (0.5 + Math.random()) - 0.4,
        life: 1,
        decay: 0.028 + Math.random() * 0.032,
        r: 1 + Math.random() * 2.5,
        hue: 260 + Math.random() * 60,   // violet → cyan range
      });
    }

    function drawBrainNode(x: number, y: number, pressed: boolean) {
      const R = pressed ? 10 : 13;   // core radius
      const arms = 6;                  // neural connections

      ctx!.save();
      ctx!.translate(x, y);

      // ── Outer ambient glow
      const amb = ctx!.createRadialGradient(0, 0, 0, 0, 0, R * 4);
      amb.addColorStop(0, 'rgba(167,139,250,0.18)');
      amb.addColorStop(1, 'rgba(124,58,237,0)');
      ctx!.beginPath();
      ctx!.arc(0, 0, R * 4, 0, Math.PI * 2);
      ctx!.fillStyle = amb;
      ctx!.fill();

      // ── Neural arms (connection lines)
      for (let i = 0; i < arms; i++) {
        const a = (i / arms) * Math.PI * 2 + Date.now() * 0.0004;
        const len = R * (1.8 + Math.sin(Date.now() * 0.002 + i) * 0.4);
        const x2 = Math.cos(a) * len;
        const y2 = Math.sin(a) * len;

        // arm line
        ctx!.beginPath();
        ctx!.moveTo(0, 0);
        ctx!.lineTo(x2, y2);
        const armGrad = ctx!.createLinearGradient(0, 0, x2, y2);
        armGrad.addColorStop(0, 'rgba(167,139,250,0.9)');
        armGrad.addColorStop(1, 'rgba(34,211,238,0)');
        ctx!.strokeStyle = armGrad;
        ctx!.lineWidth = 1.2;
        ctx!.stroke();

        // tiny node at tip
        ctx!.beginPath();
        ctx!.arc(x2, y2, 1.8, 0, Math.PI * 2);
        ctx!.fillStyle = 'rgba(34,211,238,0.9)';
        ctx!.fill();
      }

      // ── Core ring (brain node body)
      const coreGrad = ctx!.createRadialGradient(-R * 0.3, -R * 0.3, 0, 0, 0, R);
      coreGrad.addColorStop(0, pressed ? '#c4b5fd' : '#a78bfa');
      coreGrad.addColorStop(0.6, '#7c3aed');
      coreGrad.addColorStop(1, '#4f46e5');

      ctx!.beginPath();
      ctx!.arc(0, 0, R, 0, Math.PI * 2);
      ctx!.fillStyle = coreGrad;
      ctx!.shadowColor = '#a78bfa';
      ctx!.shadowBlur = pressed ? 24 : 16;
      ctx!.fill();

      // ── Inner shine dot
      ctx!.beginPath();
      ctx!.arc(-R * 0.28, -R * 0.28, R * 0.22, 0, Math.PI * 2);
      ctx!.fillStyle = 'rgba(255,255,255,0.55)';
      ctx!.shadowBlur = 0;
      ctx!.fill();

      // ── Rotating orbit ring
      ctx!.beginPath();
      ctx!.arc(0, 0, R + 4, -Math.PI / 2,
        -Math.PI / 2 + (Date.now() * 0.003 % (Math.PI * 2)));
      ctx!.strokeStyle = 'rgba(34,211,238,0.6)';
      ctx!.lineWidth = 1;
      ctx!.shadowColor = '#22d3ee';
      ctx!.shadowBlur = 6;
      ctx!.stroke();

      ctx!.restore();
    }

    function render() {
      ctx!.clearRect(0, 0, W, H);

      // Smooth cursor tracking
      cx += (mx - cx) * 0.18;
      cy += (my - cy) * 0.18;

      // Update & draw trail
      for (let i = trail.length - 1; i >= 0; i--) {
        const p = trail[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy -= 0.015;       // slight float upward
        p.life -= p.decay;

        if (p.life <= 0) { trail.splice(i, 1); continue; }

        const a = p.life * p.life;   // quadratic fade
        ctx!.beginPath();
        ctx!.arc(p.x, p.y, p.r * p.life, 0, Math.PI * 2);

        // each particle: tiny radial gradient for sparkle effect
        const pg = ctx!.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 2);
        pg.addColorStop(0, `hsla(${p.hue},90%,75%,${a})`);
        pg.addColorStop(1, `hsla(${p.hue},80%,60%,0)`);
        ctx!.fillStyle = pg;
        ctx!.shadowColor = `hsla(${p.hue},90%,70%,${a * 0.6})`;
        ctx!.shadowBlur = 4;
        ctx!.fill();
      }

      // Draw brain-node cursor
      drawBrainNode(cx, cy, isDown);

      animationFrameId = requestAnimationFrame(render);
    }

    render();

    return () => {
      window.removeEventListener('resize', resize);
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mousedown', onMouseDown);
      document.removeEventListener('mouseup', onMouseUp);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-50"
      style={{ mixBlendMode: 'screen' }}
    />
  );
}
