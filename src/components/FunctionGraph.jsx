import { useEffect, useRef } from 'react';

const FunctionGraph = ({ 
  func, 
  title = "", 
  color = "#3b82f6",
  xMin = -10, 
  xMax = 10, 
  yMin = -10, 
  yMax = 10,
  gridColor = "#e5e7eb",
  axisColor = "#000000",
  showGrid = true
}) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const width = canvas.width;
    const height = canvas.height;

    // Limpiar canvas
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, width, height);

    // Escala
    const scaleX = width / (xMax - xMin);
    const scaleY = height / (yMax - yMin);

    // Convertir coordenadas matemáticas a canvas
    const toCanvasX = (x) => (x - xMin) * scaleX;
    const toCanvasY = (y) => height - (y - yMin) * scaleY;

    // Dibujar grid
    if (showGrid) {
      ctx.strokeStyle = gridColor;
      ctx.lineWidth = 0.5;

      // Líneas verticales
      for (let x = Math.ceil(xMin); x <= xMax; x++) {
        if (x === 0) continue;
        ctx.beginPath();
        ctx.moveTo(toCanvasX(x), 0);
        ctx.lineTo(toCanvasX(x), height);
        ctx.stroke();
      }

      // Líneas horizontales
      for (let y = Math.ceil(yMin); y <= yMax; y++) {
        if (y === 0) continue;
        ctx.beginPath();
        ctx.moveTo(0, toCanvasY(y));
        ctx.lineTo(width, toCanvasY(y));
        ctx.stroke();
      }
    }

    // Dibujar ejes
    ctx.strokeStyle = axisColor;
    ctx.lineWidth = 2;

    // Eje X
    if (yMin <= 0 && yMax >= 0) {
      ctx.beginPath();
      ctx.moveTo(0, toCanvasY(0));
      ctx.lineTo(width, toCanvasY(0));
      ctx.stroke();

      // Flechas eje X
      ctx.beginPath();
      ctx.moveTo(width - 10, toCanvasY(0) - 5);
      ctx.lineTo(width, toCanvasY(0));
      ctx.lineTo(width - 10, toCanvasY(0) + 5);
      ctx.stroke();
    }

    // Eje Y
    if (xMin <= 0 && xMax >= 0) {
      ctx.beginPath();
      ctx.moveTo(toCanvasX(0), 0);
      ctx.lineTo(toCanvasX(0), height);
      ctx.stroke();

      // Flechas eje Y
      ctx.beginPath();
      ctx.moveTo(toCanvasX(0) - 5, 10);
      ctx.lineTo(toCanvasX(0), 0);
      ctx.lineTo(toCanvasX(0) + 5, 10);
      ctx.stroke();
    }

    // Etiquetas de ejes
    ctx.fillStyle = axisColor;
    ctx.font = '12px Arial';
    ctx.textAlign = 'center';

    // Etiquetas eje X
    for (let x = Math.ceil(xMin); x <= xMax; x++) {
      if (x === 0) continue;
      const canvasX = toCanvasX(x);
      const canvasY = toCanvasY(0);
      if (canvasY >= 0 && canvasY <= height) {
        ctx.fillText(x.toString(), canvasX, canvasY + 15);
      }
    }

    // Etiquetas eje Y
    ctx.textAlign = 'right';
    for (let y = Math.ceil(yMin); y <= yMax; y++) {
      if (y === 0) continue;
      const canvasX = toCanvasX(0);
      const canvasY = toCanvasY(y);
      if (canvasX >= 0 && canvasX <= width) {
        ctx.fillText(y.toString(), canvasX - 5, canvasY + 4);
      }
    }

    // Dibujar función
    ctx.strokeStyle = color;
    ctx.lineWidth = 3;
    ctx.beginPath();

    let started = false;
    const step = (xMax - xMin) / 500; // Más puntos para suavidad

    for (let x = xMin; x <= xMax; x += step) {
      try {
        const y = func(x);
        
        // Verificar si el valor es válido
        if (!isFinite(y) || isNaN(y)) continue;
        
        // Verificar si está en el rango visible
        if (y < yMin - 10 || y > yMax + 10) {
          started = false;
          continue;
        }

        const canvasX = toCanvasX(x);
        const canvasY = toCanvasY(y);

        if (!started) {
          ctx.moveTo(canvasX, canvasY);
          started = true;
        } else {
          ctx.lineTo(canvasX, canvasY);
        }
      } catch (e) {
        started = false;
      }
    }

    ctx.stroke();

    // Título
    if (title) {
      ctx.fillStyle = color;
      ctx.font = 'bold 16px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(title, width / 2, 25);
    }

  }, [func, xMin, xMax, yMin, yMax, color, title, gridColor, axisColor, showGrid]);

  return (
    <div className="bg-white rounded-xl shadow-lg p-4 border-2 border-gray-200">
      <canvas 
        ref={canvasRef} 
        width={600} 
        height={400}
        className="w-full h-auto"
      />
    </div>
  );
};

export default FunctionGraph;
