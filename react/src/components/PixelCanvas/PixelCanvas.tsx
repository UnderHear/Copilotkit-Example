import { useAgentContext, useFrontendTool } from "@copilotkit/react-core";
import { Application, Graphics } from "pixi.js";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { z } from "zod";
import "./PixelCanvas.css";

const size = 32;
const backgroundColor = "#202020";
const gridColor = "#353535";
const coordinate = z.number().int().min(0).max(size - 1);
const pixel = z.object({
  x: coordinate,
  y: coordinate,
  color: z.string().regex(/^#[0-9a-fA-F]{6}$/),
});
type Pixel = z.infer<typeof pixel>;

function drawGrid(grid: Graphics, side: number) {
  grid.clear();
  for (let i = 0; i <= size; i++) {
    // 用整像素宽的矩形画线，最右和最下的边线留在画布内。
    const pos = Math.min(Math.round(i * side / size), side - 1);
    grid.rect(pos, 0, 1, side);
    grid.rect(0, pos, side, 1);
  }
  grid.fill(gridColor);
}

export function PixelCanvas() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [scene, setScene] = useState<{ app: Application; pixelLayer: Graphics }>();
  const [color, setColor] = useState("#2563eb");
  const [pixels, setPixels] = useState<Record<string, string>>({});
  const last = useRef<Pixel | null>(null);

  function drawPixels(changes: Pixel[]) {
    setPixels((current) => {
      const next = { ...current };
      for (const { x, y, color } of changes) {
        const key = `${x},${y}`;
        if (color.toLowerCase() === backgroundColor) delete next[key];
        else next[key] = color;
      }
      return next;
    });
  }

  useAgentContext({
    description: `左侧像素画板，键为 x,y，值为颜色，未列出的格子为深灰色 ${backgroundColor}。`,
    value: pixels,
  });
  useFrontendTool({
    name: "drawPixels",

    description: `
      在左侧 32×32 画板上批量绘画或修改。
      左上角为 (0,0)，向右和向下递增到 31。
      颜色用 #RRGGBB，#202020 擦除。
      仅提交变化的像素。
    `,

    parameters: z.object({
      pixels: z.array(pixel),
    }),

    handler: async ({ pixels }) => {
      drawPixels(pixels);

      return `已绘制 ${pixels.length} 个像素`;
    },
  });

  useEffect(() => {
    const element = canvas.current!;
    const instance = new Application();
    let disposed = false;
    let observer: ResizeObserver | undefined;
    const side = element.clientWidth || size;
    const ready = instance.init({
      canvas: element,
      width: side,
      height: side,
      background: backgroundColor,
      autoStart: false,
    });
    ready.then(() => {
      if (disposed) return;
      const pixelLayer = new Graphics();
      const gridLayer = new Graphics();
      instance.stage.addChild(pixelLayer, gridLayer);
      pixelLayer.scale.set(side / size);
      drawGrid(gridLayer, side);
      setScene({ app: instance, pixelLayer });

      observer = new ResizeObserver(() => {
        const width = element.clientWidth;
        if (!width || width === instance.screen.width) return;
        instance.renderer.resize(width, width);
        pixelLayer.scale.set(width / size);
        drawGrid(gridLayer, width);
        instance.render();
      });
      observer.observe(element);
    });
    return () => {
      disposed = true;
      observer?.disconnect();
      ready.then(() => instance.destroy(false, { children: true }));
    };
  }, []);

  useEffect(() => {
    if (!scene) return;
    const { app, pixelLayer } = scene;
    pixelLayer.clear();
    for (const [key, color] of Object.entries(pixels)) {
      const [x, y] = key.split(",").map(Number);
      pixelLayer.rect(x, y, 1, 1).fill(color);
    }
    app.render();
  }, [scene, pixels]);

  function paint(event: PointerEvent<HTMLCanvasElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = Math.floor((event.clientX - rect.left) * size / rect.width);
    const y = Math.floor((event.clientY - rect.top) * size / rect.height);
    if (x < 0 || x >= size || y < 0 || y >= size) {
      last.current = null;
      return;
    }

    // 快速拖动时补齐两个采样点之间的格子。
    const start = last.current ?? { x, y };
    const dx = x - start.x;
    const dy = y - start.y;
    const steps = Math.max(Math.abs(dx), Math.abs(dy), 1);
    const line = [];
    for (let i = 1; i <= steps; i++) {
      line.push({
        x: Math.round(start.x + dx * i / steps),
        y: Math.round(start.y + dy * i / steps),
        color,
      });
    }
    drawPixels(line);
    last.current = { x, y, color };
  }

  return (
    <div className="pixel-canvas">
      <div className="pixel-toolbar">
        <strong>像素画板</strong>
        <span>32 × 32</span>
        <label>画笔 <input type="color" value={color} onChange={(e) => setColor(e.target.value)} /></label>
        <button onClick={() => setPixels({})}>清空</button>
      </div>
      <canvas
        ref={canvas}
        aria-label="像素画板"
        onPointerDown={(e) => {
          if (e.button !== 0 || !e.isPrimary) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          last.current = null;
          paint(e);
        }}
        onPointerMove={(e) => {
          if (e.isPrimary && e.buttons === 1 && e.currentTarget.hasPointerCapture(e.pointerId)) paint(e);
        }}
      />
    </div>
  );
}
