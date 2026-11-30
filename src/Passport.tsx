import { useEffect, useRef } from "react";
import { Globe2, Sun, ShieldCheck } from "lucide-react";
import type { Society } from "./model";

function Engraving() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const ctx = canvas.current?.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, 600, 600);
    ctx.lineWidth = 1.25;
    // Engraved globe and nested rosettes echo the linework on travel documents.
    ctx.strokeStyle = "rgba(198,223,161,.42)";
    for (let j = 0; j < 42; j++) {
      ctx.beginPath();
      for (let i = 0; i <= 1100; i++) {
        const a = (i * Math.PI) / 550,
          r = 180 + j * 1.4 + Math.sin(20 * a + j * 0.074) * 18;
        const x = 300 + r * Math.cos(a),
          y = 300 + r * Math.sin(a);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    ctx.translate(300, 300);
    ctx.rotate(-0.3);
    for (let i = -8; i <= 8; i++) {
      ctx.beginPath();
      ctx.ellipse(0, 0, Math.max(1, Math.abs(i) * 16), 134, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    for (let i = -6; i <= 6; i++) {
      const y = i * 19,
        w = Math.sqrt(134 ** 2 - y ** 2);
      ctx.beginPath();
      ctx.moveTo(-w, y);
      ctx.quadraticCurveTo(0, y + 18 * (1 - Math.abs(i) / 8), w, y);
      ctx.stroke();
    }
    ctx.setTransform(1, 0, 0, 1, 0, 0);
  }, []);
  return (
    <canvas
      className="engraving"
      ref={canvas}
      width="600"
      height="600"
      aria-hidden="true"
    />
  );
}
export function Passport({ current }: { current: Society }) {
  return (
    <section className="passport">
      <Engraving />
      <div className="passbody">
        <div className="micro passlabel">
          <Globe2 size={17} /> CIVITAS REGISTRY
        </div>
        <div className="passname">Citizen passport</div>
        <div className="verified">
          <ShieldCheck size={14} /> Verified demo member
        </div>
        <div className="passfields">
          <div>
            <small>HOLDER</small>
            <strong>Alexander</strong>
          </div>
          <div>
            <small>MEMBERSHIP</small>
            <strong>
              <Sun size={18} />
              {current.name}
            </strong>
          </div>
        </div>
      </div>
      <div className="mrz" aria-hidden="true">
        CVT&lt;&lt;ALEXANDER&lt;&lt;&lt;{current.name.toUpperCase()}
        &lt;&lt;&lt;2047&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;
      </div>
    </section>
  );
}
