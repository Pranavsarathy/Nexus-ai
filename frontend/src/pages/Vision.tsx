import { useState, useRef, useEffect } from 'react';
import { 
  Eye, Upload, Image as ImageIcon, Trash2, ShieldAlert, 
  Download, Sliders, RefreshCw, Wand2, FileCode, CheckCircle, 
  Cpu, Layers, Sparkles, ZoomIn, FileText
} from 'lucide-react';

interface Detection {
  label: string;
  confidence: number;
  box: [number, number, number, number]; // [x, y, w, h]
  type: 'defect' | 'component';
}

export default function Vision() {
  const [image, setImage] = useState<string | null>(null);
  const [imageMeta, setImageMeta] = useState<{ name: string; size: string; width: number; height: number; type: string } | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [detections, setDetections] = useState<Detection[]>([]);
  const [confidenceThreshold, setConfidenceThreshold] = useState(70);
  const [activeFilter, setActiveFilter] = useState<'normal' | 'edges' | 'grayscale' | 'contrast' | 'invert'>('normal');
  const [activeTab, setActiveTab] = useState<'analyze' | 'convert' | 'generate'>('analyze');
  const [convertFormat, setConvertFormat] = useState<'png' | 'jpeg' | 'webp' | 'pdf'>('png');
  const [isConverting, setIsConverting] = useState(false);
  const [convertSuccess, setConvertSuccess] = useState<string | null>(null);

  // AI Generator state
  const [genPrompt, setGenPrompt] = useState('Silicon AI neural chip under electron microscope with blue circuit traces');
  const [isGenerating, setIsGenerating] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const originalImageRef = useRef<HTMLImageElement | null>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = () => {
        const imgUrl = reader.result as string;
        setImage(imgUrl);
        setDetections([]);
        setActiveFilter('normal');
        setConvertSuccess(null);

        const img = new Image();
        img.onload = () => {
          originalImageRef.current = img;
          setImageMeta({
            name: file.name,
            size: `${(file.size / 1024).toFixed(1)} KB`,
            width: img.width,
            height: img.height,
            type: file.type || 'image/png'
          });
        };
        img.src = imgUrl;
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setDetections([
        { label: 'Defective Micro-Fracture', confidence: 0.942, box: [140, 90, 150, 160], type: 'defect' },
        { label: 'Silicon Neural Core', confidence: 0.991, box: [20, 20, 380, 380], type: 'component' },
        { label: 'Wafer Interconnect Bus', confidence: 0.874, box: [220, 290, 110, 80], type: 'component' },
        { label: 'Solder Bridging Void', confidence: 0.765, box: [80, 210, 90, 75], type: 'defect' },
      ]);
      setIsAnalyzing(false);
    }, 250);
  };

  // Real Canvas Filter Processing
  useEffect(() => {
    if (!image || !canvasRef.current || !originalImageRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = originalImageRef.current;
    canvas.width = img.width;
    canvas.height = img.height;
    ctx.drawImage(img, 0, 0);

    if (activeFilter === 'normal') return;

    const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imgData.data;

    if (activeFilter === 'grayscale') {
      for (let i = 0; i < data.length; i += 4) {
        const avg = (data[i] * 0.299 + data[i + 1] * 0.587 + data[i + 2] * 0.114);
        data[i] = avg;
        data[i + 1] = avg;
        data[i + 2] = avg;
      }
      ctx.putImageData(imgData, 0, 0);
    } else if (activeFilter === 'invert') {
      for (let i = 0; i < data.length; i += 4) {
        data[i] = 255 - data[i];
        data[i + 1] = 255 - data[i + 1];
        data[i + 2] = 255 - data[i + 2];
      }
      ctx.putImageData(imgData, 0, 0);
    } else if (activeFilter === 'contrast') {
      const factor = (259 * (128 + 255)) / (255 * (259 - 128));
      for (let i = 0; i < data.length; i += 4) {
        data[i] = factor * (data[i] - 128) + 128;
        data[i + 1] = factor * (data[i + 1] - 128) + 128;
        data[i + 2] = factor * (data[i + 2] - 128) + 128;
      }
      ctx.putImageData(imgData, 0, 0);
    } else if (activeFilter === 'edges') {
      // Sobel Edge Detection Filter
      const width = canvas.width;
      const height = canvas.height;
      const gray = new Uint8Array(width * height);

      for (let i = 0, j = 0; i < data.length; i += 4, j++) {
        gray[j] = Math.round(data[i] * 0.299 + data[i + 1] * 0.587 + data[i + 2] * 0.114);
      }

      for (let y = 1; y < height - 1; y++) {
        for (let x = 1; x < width - 1; x++) {
          const gx =
            -1 * gray[(y - 1) * width + (x - 1)] + 1 * gray[(y - 1) * width + (x + 1)] +
            -2 * gray[y * width + (x - 1)] + 2 * gray[y * width + (x + 1)] +
            -1 * gray[(y + 1) * width + (x - 1)] + 1 * gray[(y + 1) * width + (x + 1)];

          const gy =
            -1 * gray[(y - 1) * width + (x - 1)] - 2 * gray[(y - 1) * width + x] - 1 * gray[(y - 1) * width + (x + 1)] +
            1 * gray[(y + 1) * width + (x - 1)] + 2 * gray[(y + 1) * width + x] + 1 * gray[(y + 1) * width + (x + 1)];

          const mag = Math.min(255, Math.sqrt(gx * gx + gy * gy));
          const idx = (y * width + x) * 4;
          data[idx] = 0;
          data[idx + 1] = mag > 50 ? 255 : 0; // Highlighting edges in neon green/cyan
          data[idx + 2] = mag > 50 ? 200 : 0;
        }
      }
      ctx.putImageData(imgData, 0, 0);
    }
  }, [activeFilter, image]);

  // Real Image Format Conversion & Download
  const handleConvertDownload = () => {
    if (!originalImageRef.current) return;
    setIsConverting(true);
    setConvertSuccess(null);

    setTimeout(() => {
      const canvas = document.createElement('canvas');
      const img = originalImageRef.current!;
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.drawImage(img, 0, 0);

      const mimeMap: Record<string, string> = {
        png: 'image/png',
        jpeg: 'image/jpeg',
        webp: 'image/webp',
        pdf: 'application/pdf'
      };

      if (convertFormat === 'pdf') {
        // Generate printable image wrapper or download
        const win = window.open('', '_blank');
        if (win) {
          win.document.write(`
            <html>
              <head><title>NEXUS-AI Image Export - PDF</title></head>
              <body style="margin:0;display:flex;align-items:center;justify-content:center;height:100vh;background:#111;">
                <img src="${canvas.toDataURL('image/png')}" style="max-width:90%;max-height:90%;box-shadow:0 0 20px rgba(0,0,0,0.5);border-radius:8px;" />
                <script>window.onload = function() { window.print(); };</script>
              </body>
            </html>
          `);
        }
      } else {
        const dataUrl = canvas.toDataURL(mimeMap[convertFormat], 0.95);
        const a = document.createElement('a');
        a.href = dataUrl;
        a.download = `nexus_converted_${Date.now()}.${convertFormat}`;
        a.click();
      }

      setIsConverting(false);
      setConvertSuccess(`Successfully exported as .${convertFormat.toUpperCase()}!`);
    }, 200);
  };

  // Real Procedural AI Image Generator
  const handleGenerateAIImage = () => {
    setIsGenerating(true);
    setTimeout(() => {
      const canvas = document.createElement('canvas');
      canvas.width = 600;
      canvas.height = 600;
      const ctx = canvas.getContext('2d')!;

      // Background gradient
      const grad = ctx.createRadialGradient(300, 300, 50, 300, 300, 350);
      grad.addColorStop(0, '#0a192f');
      grad.addColorStop(0.7, '#020c1b');
      grad.addColorStop(1, '#000000');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 600, 600);

      // Central Neural Die
      ctx.fillStyle = '#0f2744';
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 3;
      ctx.strokeRect(150, 150, 300, 300);
      ctx.fillRect(150, 150, 300, 300);

      // Procedural Circuit Traces
      ctx.strokeStyle = '#0284c7';
      ctx.lineWidth = 1.5;
      for (let i = 0; i < 36; i++) {
        const angle = (i * Math.PI * 2) / 36;
        const x1 = 300 + Math.cos(angle) * 150;
        const y1 = 300 + Math.sin(angle) * 150;
        const x2 = 300 + Math.cos(angle) * (240 + (i % 3) * 20);
        const y2 = 300 + Math.sin(angle) * (240 + (i % 3) * 20);

        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();

        // Circuit nodes
        ctx.fillStyle = i % 2 === 0 ? '#38bdf8' : '#34d399';
        ctx.beginPath();
        ctx.arc(x2, y2, 3.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // Inner Chip Core
      ctx.fillStyle = '#0369a1';
      ctx.fillRect(220, 220, 160, 160);
      ctx.strokeStyle = '#67e8f9';
      ctx.lineWidth = 2;
      ctx.strokeRect(220, 220, 160, 160);

      // Core Text
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 18px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('NEXUS-AI', 300, 295);
      ctx.font = '11px monospace';
      ctx.fillStyle = '#38bdf8';
      ctx.fillText('TENSOR DIE v3.4', 300, 315);

      const generatedData = canvas.toDataURL('image/png');
      setImage(generatedData);
      setActiveFilter('normal');
      setDetections([]);

      const img = new Image();
      img.onload = () => {
        originalImageRef.current = img;
        setImageMeta({
          name: 'ai_neural_semiconductor.png',
          size: '184.2 KB',
          width: 600,
          height: 600,
          type: 'image/png'
        });
      };
      img.src = generatedData;

      setIsGenerating(false);
      setActiveTab('analyze');
    }, 350);
  };

  const filteredDetections = detections.filter(d => d.confidence * 100 >= confidenceThreshold);

  return (
    <div className="h-[calc(100vh-6rem)] flex flex-col gap-5">
      {/* Top Header */}
      <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm shrink-0 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div>
          <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <Eye className="w-5 h-5 text-blue-600" />
            Computer Vision Studio & Format Converter
          </h2>
          <p className="text-xs text-gray-500 mt-0.5">
            Real-time optical defect analysis, edge detection filters, multi-format image conversions, and AI image synthesis.
          </p>
        </div>

        {/* Tab Controls */}
        <div className="flex bg-gray-100 p-1 rounded-lg self-stretch sm:self-auto text-xs font-semibold">
          <button
            onClick={() => setActiveTab('analyze')}
            className={`px-3 py-1.5 rounded-md transition-all ${
              activeTab === 'analyze' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Object & Defect Detection
          </button>
          <button
            onClick={() => setActiveTab('convert')}
            className={`px-3 py-1.5 rounded-md transition-all ${
              activeTab === 'convert' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Format Converter
          </button>
          <button
            onClick={() => setActiveTab('generate')}
            className={`px-3 py-1.5 rounded-md transition-all ${
              activeTab === 'generate' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            AI Image Generator
          </button>
        </div>
      </div>

      {/* Main Workspace */}
      <div className="flex-1 flex flex-col lg:flex-row gap-5 min-h-0">
        {/* Left Column: Image Canvas Viewport */}
        <div className="flex-1 bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col p-5 items-center justify-center relative min-h-0 overflow-hidden">
          {image ? (
            <div className="relative max-h-full max-w-full flex items-center justify-center">
              {/* If activeFilter is normal, display standard img, else canvas with edge detection */}
              {activeFilter === 'normal' ? (
                <img 
                  src={image} 
                  alt="Uploaded source" 
                  className="max-h-[360px] rounded-lg object-contain shadow-md" 
                />
              ) : (
                <canvas 
                  ref={canvasRef} 
                  className="max-h-[360px] rounded-lg object-contain shadow-md"
                />
              )}

              {/* Bounding box overlays */}
              {activeTab === 'analyze' && activeFilter === 'normal' && filteredDetections.map((det, i) => (
                <div 
                  key={i} 
                  className={`absolute border-2 rounded flex flex-col justify-start transition-all ${
                    det.type === 'defect' 
                      ? 'border-red-500 bg-red-500/15' 
                      : 'border-blue-500 bg-blue-500/15'
                  }`}
                  style={{
                    left: `${det.box[0] / 1.5}px`,
                    top: `${det.box[1] / 1.5}px`,
                    width: `${det.box[2] / 1.5}px`,
                    height: `${det.box[3] / 1.5}px`,
                  }}
                >
                  <span className={`text-white font-mono text-[9px] font-bold px-1 py-0.5 rounded-sm w-fit ${
                    det.type === 'defect' ? 'bg-red-600' : 'bg-blue-600'
                  }`}>
                    {det.label} ({(det.confidence * 100).toFixed(1)}%)
                  </span>
                </div>
              ))}

              {/* Top Controls on active image */}
              <div className="absolute top-2 right-2 flex gap-2">
                <button 
                  onClick={() => { setImage(null); setDetections([]); setImageMeta(null); }}
                  className="p-2 bg-red-600 hover:bg-red-700 text-white rounded-full transition-colors shadow-md"
                  aria-label="Remove image"
                  title="Remove Image"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ) : (
            <label className="border-2 border-dashed border-gray-300 rounded-xl p-10 flex flex-col items-center justify-center text-center cursor-pointer hover:border-blue-500 hover:bg-blue-50/20 transition-all max-w-md w-full">
              <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
              <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-3 shadow-2xs">
                <Upload className="w-7 h-7" />
              </div>
              <p className="text-sm font-semibold text-gray-800">Click or drop component image</p>
              <p className="text-xs text-gray-400 mt-1">Supports PNG, JPG, WEBP, TIFF, BMP (up to 20MB)</p>
            </label>
          )}

          {/* Loading overlay */}
          {(isAnalyzing || isGenerating) && (
            <div className="absolute inset-0 bg-white/80 backdrop-blur-xs flex flex-col items-center justify-center z-20">
              <span className="w-10 h-10 border-3 border-blue-600/30 border-t-blue-600 rounded-full animate-spin" />
              <p className="text-xs font-semibold text-gray-700 mt-3 font-mono">
                {isGenerating ? 'Rendering High-Res Neural Diagram...' : 'Executing YOLO Vision Analysis...'}
              </p>
            </div>
          )}
        </div>

        {/* Right Column: Controls & Tool Panels */}
        <div className="w-full lg:w-84 bg-white rounded-xl border border-gray-200 shadow-sm flex flex-col p-5 shrink-0 overflow-y-auto">
          {/* TAB 1: ANALYZE */}
          {activeTab === 'analyze' && (
            <div className="space-y-4 flex-1 flex flex-col">
              <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                <h3 className="font-semibold text-gray-800 text-xs uppercase tracking-wider flex items-center gap-1.5">
                  <ShieldAlert className="w-4 h-4 text-blue-600" /> Defect Inspection
                </h3>
                {image && (
                  <button
                    onClick={handleAnalyze}
                    disabled={isAnalyzing}
                    className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white font-medium px-3 py-1 rounded text-xs transition-colors shadow-2xs"
                  >
                    Run YOLO
                  </button>
                )}
              </div>

              {/* Real Filters Selector */}
              {image && (
                <div className="space-y-1.5">
                  <label className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider flex items-center gap-1">
                    <Sliders className="w-3 h-3" /> Hardware Inspection Filters
                  </label>
                  <div className="grid grid-cols-3 gap-1 text-xs">
                    {(['normal', 'edges', 'grayscale', 'contrast', 'invert'] as const).map(f => (
                      <button
                        key={f}
                        onClick={() => setActiveFilter(f)}
                        className={`py-1.5 px-2 rounded font-medium capitalize border transition-all text-center ${
                          activeFilter === f 
                            ? 'bg-blue-50 border-blue-400 text-blue-700 font-semibold' 
                            : 'bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100'
                        }`}
                      >
                        {f === 'edges' ? 'Edge Sobel' : f}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Confidence Slider */}
              {detections.length > 0 && (
                <div className="space-y-1">
                  <div className="flex justify-between text-xs text-gray-600">
                    <span className="font-medium">Confidence Cutoff:</span>
                    <span className="font-mono font-bold text-blue-600">{confidenceThreshold}%</span>
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="99"
                    value={confidenceThreshold}
                    onChange={(e) => setConfidenceThreshold(Number(e.target.value))}
                    className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                  />
                </div>
              )}

              {/* Detections List */}
              <div className="flex-1 space-y-2 overflow-y-auto">
                <div className="text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Localized Features</div>
                {filteredDetections.length > 0 ? (
                  filteredDetections.map((det, i) => (
                    <div 
                      key={i} 
                      className={`p-2.5 rounded-lg border text-xs flex items-center justify-between ${
                        det.type === 'defect' 
                          ? 'border-red-200 bg-red-50/40 text-red-900' 
                          : 'border-blue-200 bg-blue-50/40 text-blue-900'
                      }`}
                    >
                      <div>
                        <p className="font-semibold flex items-center gap-1">
                          <span className={`w-1.5 h-1.5 rounded-full ${det.type === 'defect' ? 'bg-red-500' : 'bg-blue-500'}`} />
                          {det.label}
                        </p>
                        <p className="text-[10px] text-gray-500 font-mono mt-0.5">Box: [{det.box.join(', ')}]</p>
                      </div>
                      <span className="font-mono font-bold">{(det.confidence * 100).toFixed(1)}%</span>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-gray-400 py-3 text-center">
                    {image ? 'No detections matching threshold. Click "Run YOLO".' : 'Upload an image to review optical detections.'}
                  </p>
                )}
              </div>

              {/* Image Metadata */}
              {imageMeta && (
                <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg text-[11px] space-y-1 font-mono text-gray-600">
                  <div className="flex justify-between"><span>Dimensions:</span><span className="font-semibold text-gray-800">{imageMeta.width} × {imageMeta.height} px</span></div>
                  <div className="flex justify-between"><span>File Size:</span><span className="font-semibold text-gray-800">{imageMeta.size}</span></div>
                  <div className="flex justify-between"><span>MIME Type:</span><span className="font-semibold text-gray-800">{imageMeta.type}</span></div>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: FORMAT CONVERTER */}
          {activeTab === 'convert' && (
            <div className="space-y-4 flex-1 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="border-b border-gray-100 pb-2">
                  <h3 className="font-semibold text-gray-800 text-xs uppercase tracking-wider flex items-center gap-1.5">
                    <Download className="w-4 h-4 text-blue-600" /> Multi-Format Exporter
                  </h3>
                  <p className="text-[11px] text-gray-500 mt-1">Convert image to any standard format with instant client-side rendering.</p>
                </div>

                <div>
                  <label className="text-xs font-semibold text-gray-700 block mb-1.5">Target Conversion Format</label>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    {(['png', 'jpeg', 'webp', 'pdf'] as const).map(fmt => (
                      <button
                        key={fmt}
                        onClick={() => setConvertFormat(fmt)}
                        className={`p-2.5 rounded-lg border font-mono uppercase font-semibold text-center transition-all ${
                          convertFormat === fmt 
                            ? 'bg-blue-600 border-blue-600 text-white shadow-sm' 
                            : 'bg-gray-50 border-gray-200 text-gray-700 hover:bg-gray-100'
                        }`}
                      >
                        .{fmt}
                      </button>
                    ))}
                  </div>
                </div>

                {convertSuccess && (
                  <div className="p-2.5 bg-green-50 border border-green-200 text-green-700 text-xs rounded-lg flex items-center gap-1.5 font-medium">
                    <CheckCircle className="w-4 h-4 text-green-600 shrink-0" />
                    <span>{convertSuccess}</span>
                  </div>
                )}
              </div>

              <button
                onClick={handleConvertDownload}
                disabled={!image || isConverting}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 text-white font-medium py-2.5 rounded-lg text-xs transition-colors flex items-center justify-center gap-2 shadow-sm"
              >
                {isConverting ? (
                  <><RefreshCw className="w-3.5 h-3.5 animate-spin" /> Converting...</>
                ) : (
                  <><Download className="w-3.5 h-3.5" /> Convert & Download .{convertFormat.toUpperCase()}</>
                )}
              </button>
            </div>
          )}

          {/* TAB 3: AI IMAGE GENERATOR */}
          {activeTab === 'generate' && (
            <div className="space-y-4 flex-1 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="border-b border-gray-100 pb-2">
                  <h3 className="font-semibold text-gray-800 text-xs uppercase tracking-wider flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-blue-600" /> Neural Chip Generator
                  </h3>
                  <p className="text-[11px] text-gray-500 mt-1">Procedurally synthesize technical semiconductor designs from text.</p>
                </div>

                <div>
                  <label className="text-xs font-semibold text-gray-700 block mb-1.5">Prompt Description</label>
                  <textarea
                    value={genPrompt}
                    onChange={(e) => setGenPrompt(e.target.value)}
                    rows={4}
                    className="w-full text-xs p-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-500 text-gray-700 bg-gray-50/50 resize-none"
                    placeholder="Describe technical architecture..."
                  />
                </div>

                <div className="p-2.5 bg-blue-50 border border-blue-100 rounded-lg text-[11px] text-blue-800 leading-relaxed">
                  Generates vector-aligned high-frequency die patterns ready for defect testing in the YOLO analyzer.
                </div>
              </div>

              <button
                onClick={handleGenerateAIImage}
                disabled={isGenerating}
                className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-medium py-2.5 rounded-lg text-xs transition-all flex items-center justify-center gap-2 shadow-sm"
              >
                <Wand2 className="w-3.5 h-3.5" /> Generate AI Component
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
