import React, { useRef, useEffect, useState } from 'react';
import { Play, Pause, RotateCcw, Sliders, Activity, Info, Sparkles, HelpCircle } from 'lucide-react';

// Define 3D Point Interface
interface Point3D {
  x: number;
  y: number;
  z: number;
  color: string;
  size: number;
  type: 'dna-l' | 'dna-r' | 'dna-bridge' | 'grid' | 'star' | 'ct-ring' | 'chem-node' | 'wave' | 'nucleus';
  pulse?: number;
  bridgeId?: number;
}

// Visual color themes available
const themeColors = {
  cyan: {
    primary: '#06b6d4',
    secondary: '#14b8a6',
    glow: 'rgba(6, 182, 212, 0.4)',
    trace: '#0891b2',
    name: 'NEON CYAN'
  },
  emerald: {
    primary: '#10b981',
    secondary: '#059669',
    glow: 'rgba(16, 185, 129, 0.4)',
    trace: '#0d9488',
    name: 'EMERALD GREEN'
  },
  crimson: {
    primary: '#ef4444',
    secondary: '#f43f5e',
    glow: 'rgba(239, 68, 68, 0.4)',
    trace: '#e11d48',
    name: 'CRIMSON RED'
  },
  violet: {
    primary: '#8b5cf6',
    secondary: '#a855f7',
    glow: 'rgba(139, 92, 246, 0.4)',
    trace: '#7c3aed',
    name: 'VIOLET PURPLE'
  }
};

export default function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  
  // Simulation configuration state
  const [activeTab, setActiveTab] = useState<'dna' | 'ct' | 'hematology' | 'molecule'>('dna');
  const [colorTheme, setColorTheme] = useState<keyof typeof themeColors>('cyan');
  const [rotationSpeed, setRotationSpeed] = useState<number>(1.2);
  const [particleScale, setParticleScale] = useState<number>(1.2);
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [showMetrics, setShowMetrics] = useState<boolean>(true);

  // Interaction tracking state
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [dragTipVisible, setDragTipVisible] = useState<boolean>(true);

  // Refs for tracking values inside the 60fps high-perf animation loop
  const activeTabRef = useRef(activeTab);
  const colorThemeRef = useRef(colorTheme);
  const rotationSpeedRef = useRef(rotationSpeed);
  const particleScaleRef = useRef(particleScale);
  const autoRotateRef = useRef(autoRotate);

  // Mouse & Touch Interaction Refs for 3D Drag Rotation with Momentum
  const isDragging = useRef<boolean>(false);
  const dragStart = useRef({ x: 0, y: 0 });
  const angleYOffset = useRef<number>(0);
  const angleXOffset = useRef<number>(0);
  const velocityY = useRef<number>(0);
  const velocityX = useRef<number>(0);
  const localMouse = useRef({ x: 0, y: 0, active: false });

  // Update refs when state changes to avoid re-initializing useEffect
  useEffect(() => {
    activeTabRef.current = activeTab;
    colorThemeRef.current = colorTheme;
    rotationSpeedRef.current = rotationSpeed;
    particleScaleRef.current = particleScale;
    autoRotateRef.current = autoRotate;
  }, [activeTab, colorTheme, rotationSpeed, particleScale, autoRotate]);

  // Handle Drag Start
  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    isDragging.current = true;
    dragStart.current = { x: e.clientX, y: e.clientY };
    setDragTipVisible(false); // Hide instructions once user interacts
  };

  // Handle Dragging / Mouse Tracking
  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    localMouse.current = { x, y, active: true };
    setIsHovered(true);

    if (!isDragging.current) return;

    const dx = e.clientX - dragStart.current.x;
    const dy = e.clientY - dragStart.current.y;

    // Apply incremental offsets
    angleYOffset.current += dx * 0.006;
    angleXOffset.current += dy * 0.006;

    // Calculate momentary velocity for inertia
    velocityY.current = dx * 0.005;
    velocityX.current = dy * 0.005;

    dragStart.current = { x: e.clientX, y: e.clientY };
  };

  // Handle Drag End
  const handleMouseUpOrLeave = () => {
    isDragging.current = false;
    localMouse.current.active = false;
    setIsHovered(false);
  };

  // Handle Mobile Touch Drag
  const handleTouchStart = (e: React.TouchEvent<HTMLCanvasElement>) => {
    if (e.touches.length === 1) {
      isDragging.current = true;
      dragStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      setDragTipVisible(false);
    }
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.touches[0].clientX - rect.left;
    const y = e.touches[0].clientY - rect.top;
    localMouse.current = { x, y, active: true };

    if (!isDragging.current || e.touches.length !== 1) return;

    const dx = e.touches[0].clientX - dragStart.current.x;
    const dy = e.touches[0].clientY - dragStart.current.y;

    angleYOffset.current += dx * 0.008;
    angleXOffset.current += dy * 0.008;

    velocityY.current = dx * 0.006;
    velocityX.current = dy * 0.006;

    dragStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };

  // Reset 3D camera angles smoothly
  const handleResetCamera = () => {
    velocityY.current = 0;
    velocityX.current = 0;
    
    // Smooth transition ref back to 0
    let steps = 25;
    const interval = setInterval(() => {
      angleYOffset.current *= 0.8;
      angleXOffset.current *= 0.8;
      steps--;
      if (steps <= 0) {
        angleYOffset.current = 0;
        angleXOffset.current = 0;
        clearInterval(interval);
      }
    }, 15);
  };

  // Core 3D engine projection and draw loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 550);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 550);

    const handleResize = () => {
      if (!canvas || !canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth || 550;
      height = canvas.height = canvas.parentElement.clientHeight || 550;
    };
    window.addEventListener('resize', handleResize);

    // 3D Engine Constants
    const focalLength = 350;
    let time = 0;

    // Point cloud container
    let points: Point3D[] = [];

    // Helper: Dynamic particle cloud generator based on active model tab
    const rebuildPoints = (tab: string, theme: keyof typeof themeColors) => {
      const pts: Point3D[] = [];
      const colors = themeColors[theme];

      // Standard background starfield (shared across all tabs for deep parallax 3D space)
      for (let i = 0; i < 70; i++) {
        pts.push({
          x: (Math.random() - 0.5) * 650,
          y: (Math.random() - 0.5) * 550,
          z: (Math.random() - 0.5) * 500,
          color: Math.random() > 0.6 ? colors.glow : 'rgba(255, 255, 255, 0.15)',
          size: Math.random() * 1.5 + 0.8,
          type: 'star'
        });
      }

      if (tab === 'dna') {
        // --- 1. DOUBLE HELIX ---
        const numDnaPoints = 48;
        for (let i = 0; i < numDnaPoints; i++) {
          const t = (i / numDnaPoints) * Math.PI * 4.5; // 2.25 turns
          const y = (i - numDnaPoints / 2) * 8.5; // vertical layout

          // Strand Left
          pts.push({
            x: Math.cos(t) * 55,
            y: y,
            z: Math.sin(t) * 55,
            color: colors.primary,
            size: 4,
            type: 'dna-l',
            bridgeId: i
          });

          // Strand Right (180 deg shifted)
          pts.push({
            x: Math.cos(t + Math.PI) * 55,
            y: y,
            z: Math.sin(t + Math.PI) * 55,
            color: colors.secondary,
            size: 4,
            type: 'dna-r',
            bridgeId: i
          });
        }

        // Messenger particles flowing up inside the double helix center core
        for (let i = 0; i < 30; i++) {
          pts.push({
            x: (Math.random() - 0.5) * 12,
            y: (Math.random() - 0.5) * 220,
            z: (Math.random() - 0.5) * 12,
            color: '#fbbf24', // golden nucleotides
            size: 2,
            type: 'wave',
            pulse: Math.random() * Math.PI * 2
          });
        }
      } 
      else if (tab === 'ct') {
        // --- 2. 3D MRI SCANNER CARDIOID HEART ---
        // Generates an intricate 3D hollow heart mathematically out of 280 points
        for (let u = 0; u < Math.PI * 2; u += 0.16) {
          for (let v = -Math.PI; v < Math.PI; v += 0.32) {
            const r_u = 16 * Math.pow(Math.sin(u), 3);
            const px = r_u * Math.cos(v) * 5.5;
            const py = -(13 * Math.cos(u) - 5 * Math.cos(2*u) - 2 * Math.cos(3*u) - Math.cos(4*u)) * 5.5 - 20;
            const pz = r_u * Math.sin(v) * 5.5;

            pts.push({
              x: px,
              y: py,
              z: pz,
              color: colors.primary,
              size: 2.5,
              type: 'ct-ring',
              pulse: u
            });
          }
        }

        // Add 3 outer scanner diagnostic tracking bands
        const trackingDots = 24;
        for (let r = 0; r < 2; r++) {
          const radius = 130 + r * 20;
          const yOffset = -40 + r * 45;
          for (let i = 0; i < trackingDots; i++) {
            const theta = (i / trackingDots) * Math.PI * 2;
            pts.push({
              x: Math.cos(theta) * radius,
              y: yOffset,
              z: Math.sin(theta) * radius,
              color: colors.secondary,
              size: 1.5,
              type: 'star',
              pulse: theta
            });
          }
        }
      } 
      else if (tab === 'hematology') {
        // --- 3. INTELLIGENT CENTRIFUGE ---
        const numArms = 6;
        for (let arm = 0; arm < numArms; arm++) {
          const angle = (arm / numArms) * Math.PI * 2;

          // Arms structural beams
          for (let d = 15; d < 80; d += 12) {
            pts.push({
              x: Math.cos(angle) * d,
              y: -30,
              z: Math.sin(angle) * d,
              color: 'rgba(255, 255, 255, 0.2)',
              size: 1.5,
              type: 'star'
            });
          }

          // Tube bucket structures
          const tx = Math.cos(angle) * 85;
          const tz = Math.sin(angle) * 85;
          for (let h = -15; h < 35; h += 7) {
            pts.push({
              x: tx + Math.cos(angle + Math.PI/2) * 10 * (h > 15 ? (35-h)/20 : 1),
              y: -30 + h,
              z: tz + Math.sin(angle + Math.PI/2) * 10 * (h > 15 ? (35-h)/20 : 1),
              color: colors.secondary,
              size: 2.2,
              type: 'chem-node',
              pulse: arm
            });
          }
        }

        // Separating cellular red blood cells at the bottom (outer ring)
        for (let i = 0; i < 40; i++) {
          const angle = Math.random() * Math.PI * 2;
          const radius = 100 + Math.random() * 25;
          pts.push({
            x: Math.cos(angle) * radius,
            y: 20 + (Math.random() - 0.5) * 20,
            z: Math.sin(angle) * radius,
            color: '#ef4444', // Red Cells
            size: 3.2,
            type: 'star',
            pulse: angle
          });
        }

        // Plasma molecules floating on the inner bands
        for (let i = 0; i < 25; i++) {
          const angle = Math.random() * Math.PI * 2;
          const radius = 50 + Math.random() * 25;
          pts.push({
            x: Math.cos(angle) * radius,
            y: -50 + (Math.random() - 0.5) * 20,
            z: Math.sin(angle) * radius,
            color: '#fbbf24', // Gold Plasma
            size: 3.8,
            type: 'star',
            pulse: angle
          });
        }
      } 
      else if (tab === 'molecule') {
        // --- 4. BOHR ATOMIC MODEL ---
        // Dense atomic core nucleus
        const numNucleus = 24;
        for (let i = 0; i < numNucleus; i++) {
          const theta = Math.random() * Math.PI * 2;
          const phi = Math.acos(Math.random() * 2 - 1);
          const r = Math.random() * 11 + 3;

          pts.push({
            x: r * Math.sin(phi) * Math.cos(theta),
            y: r * Math.sin(phi) * Math.sin(theta) - 20,
            z: r * Math.cos(phi),
            color: i % 2 === 0 ? colors.primary : colors.secondary,
            size: 5.5,
            type: 'nucleus',
            pulse: i
          });
        }

        // Tilted orbit ellipses
        const orbitsList = [
          { rx: 115, ry: 40, rotX: 0.8, rotZ: 0.3 },
          { rx: 100, ry: 95, rotX: -0.6, rotZ: 0.75 },
          { rx: 125, ry: 50, rotX: 0.25, rotZ: -0.8 }
        ];

        orbitsList.forEach((orb, index) => {
          // Orbit path dots
          for (let i = 0; i < 36; i++) {
            const theta = (i / 36) * Math.PI * 2;
            const px = Math.cos(theta) * orb.rx;
            const py = Math.sin(theta) * orb.ry - 20;
            const pz = 0;

            // Tilt transformation in 3D
            const py1 = py * Math.cos(orb.rotX) - pz * Math.sin(orb.rotX);
            const pz1 = py * Math.sin(orb.rotX) + pz * Math.cos(orb.rotX);
            const px2 = px * Math.cos(orb.rotZ) - py1 * Math.sin(orb.rotZ);
            const py2 = px * Math.sin(orb.rotZ) + py1 * Math.cos(orb.rotZ);

            pts.push({
              x: px2,
              y: py2,
              z: pz1,
              color: 'rgba(255, 255, 255, 0.1)',
              size: 1.2,
              type: 'star'
            });
          }

          // Orbital electrons themselves
          pts.push({
            x: 0,
            y: 0,
            z: 0,
            color: '#38bdf8', // Blue energy
            size: 5.2,
            type: 'dna-bridge', // dynamic animated orbital tracker
            bridgeId: index
          });
        });
      }

      return pts;
    };

    // Initialize points list
    points = rebuildPoints(activeTabRef.current, colorThemeRef.current);

    // Watcher to rebuild points if tab or theme switches
    let prevTab = activeTabRef.current;
    let prevTheme = colorThemeRef.current;

    // Draw Loop
    const draw = () => {
      // Rebuild points if states changed
      if (activeTabRef.current !== prevTab || colorThemeRef.current !== prevTheme) {
        points = rebuildPoints(activeTabRef.current, colorThemeRef.current);
        prevTab = activeTabRef.current;
        prevTheme = colorThemeRef.current;
      }

      time += 0.01 * rotationSpeedRef.current;

      ctx.clearRect(0, 0, width, height);

      // Deep space sci-fi background inside the canvas container
      const bgGrad = ctx.createRadialGradient(width / 2, height / 2, 60, width / 2, height / 2, width * 0.9);
      bgGrad.addColorStop(0, '#040815');
      bgGrad.addColorStop(1, '#020306');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Background HUD Digital Grid
      ctx.strokeStyle = 'rgba(6, 182, 212, 0.03)';
      ctx.lineWidth = 1;
      const gSize = 40;
      for (let x = 0; x < width; x += gSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Smooth inertia rotation updates when dragging stops
      if (!isDragging.current) {
        angleYOffset.current += velocityY.current;
        angleXOffset.current += velocityX.current;
        velocityY.current *= 0.95; // Damping friction
        velocityX.current *= 0.95;
      }

      // Calculate combined rotation angles
      const baseAngleY = autoRotateRef.current ? time * 0.4 : 0;
      const baseAngleX = autoRotateRef.current ? time * 0.2 : 0;

      const finalAngleY = baseAngleY + angleYOffset.current;
      const finalAngleX = baseAngleX + angleXOffset.current;

      const centerX = width / 2;
      const centerY = height / 2;

      // Project all 3D points to 2D screen coordinate space
      const projected = points.map((p) => {
        let rx = p.x;
        let ry = p.y;
        let rz = p.z;

        // Custom real-time coordinate simulations (not static)
        if (p.type === 'wave') {
          // Floating rising messenger particles in DNA
          ry = p.y - (time * 60) % 200;
          if (ry < -110) ry += 220;
          rx = p.x + Math.sin(time * 3 + p.pulse!) * 10;
          rz = p.z + Math.cos(time * 3 + p.pulse!) * 10;
        } 
        else if (p.type === 'dna-bridge' && activeTabRef.current === 'molecule') {
          // Rapid electron orbital paths
          const orbitsList = [
            { rx: 115, ry: 40, rotX: 0.8, rotZ: 0.3 },
            { rx: 100, ry: 95, rotX: -0.6, rotZ: 0.75 },
            { rx: 125, ry: 50, rotX: 0.25, rotZ: -0.8 }
          ];
          const orb = orbitsList[p.bridgeId!];
          const theta = time * (4.5 + p.bridgeId! * 1.5);
          
          const ex = Math.cos(theta) * orb.rx;
          const ey = Math.sin(theta) * orb.ry - 20;
          const ez = 0;

          const ey1 = ey * Math.cos(orb.rotX) - ez * Math.sin(orb.rotX);
          const ez1 = ey * Math.sin(orb.rotX) + ez * Math.cos(orb.rotX);
          
          rx = ex * Math.cos(orb.rotZ) - ey1 * Math.sin(orb.rotZ);
          ry = ex * Math.sin(orb.rotZ) + ey1 * Math.cos(orb.rotZ);
          rz = ez1;
        }

        // Apply 3D Rotation Matrix Y-axis
        let x1 = rx * Math.cos(finalAngleY) - rz * Math.sin(finalAngleY);
        let z1 = rx * Math.sin(finalAngleY) + rz * Math.cos(finalAngleY);

        // Apply 3D Rotation Matrix X-axis
        let y2 = ry * Math.cos(finalAngleX) - z1 * Math.sin(finalAngleX);
        let z2 = ry * Math.sin(finalAngleX) + z1 * Math.cos(finalAngleX);

        // Float / breath hover drift
        y2 += Math.sin(time * 1.5 + p.y * 0.01) * 6;

        // Perspective scaling factor
        const distance = 350;
        const scale = focalLength / (focalLength + z2 + distance);
        let px = centerX + x1 * scale;
        let py = centerY + y2 * scale;

        // --- 3D HOVER MAGNETISM RIPPLE FORCE-FIELD ---
        // If mouse is active on the canvas, apply dynamic vortex + repulsion ripples
        if (localMouse.current.active) {
          const dx = px - localMouse.current.x;
          const dy = py - localMouse.current.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 85 && dist > 1) {
            const force = (85 - dist) / 85;
            // Vortex orbital vector
            const vx = -dy / dist * 16 * force;
            const vy = dx / dist * 16 * force;
            // Repulsion drift vector
            const rx_drift = dx / dist * 14 * force;
            const ry_drift = dy / dist * 14 * force;

            px += vx + rx_drift;
            py += vy + ry_drift;
          }
        }

        return {
          px,
          py,
          scale,
          z: z2,
          orig: { ...p, x: rx, y: ry, z: rz }
        };
      });

      // Sort points from back to front (Painter's Algorithm) for 3D depth consistency
      projected.sort((a, b) => b.z - a.z);

      // --- DRAW 1. DNA CONNECTION RUNGS ---
      if (activeTabRef.current === 'dna') {
        const dnaPoints = projected.filter(p => p.orig.type === 'dna-l' || p.orig.type === 'dna-r');
        const numBridges = 48;

        for (let b = 0; b < numBridges; b++) {
          const leftNode = dnaPoints.find(p => p.orig.type === 'dna-l' && p.orig.bridgeId === b);
          const rightNode = dnaPoints.find(p => p.orig.type === 'dna-r' && p.orig.bridgeId === b);

          if (leftNode && rightNode) {
            ctx.beginPath();
            ctx.moveTo(leftNode.px, leftNode.py);
            ctx.lineTo(rightNode.px, rightNode.py);

            const colors = themeColors[colorThemeRef.current];
            const grad = ctx.createLinearGradient(leftNode.px, leftNode.py, rightNode.px, rightNode.py);
            grad.addColorStop(0, colors.primary + '60');
            grad.addColorStop(0.5, 'rgba(255, 255, 255, 0.15)');
            grad.addColorStop(1, colors.secondary + '60');

            ctx.strokeStyle = grad;
            ctx.lineWidth = Math.max(0.6, 1.6 * leftNode.scale);
            ctx.stroke();

            // Intermittent nucleotide labels
            if (b % 6 === 0) {
              ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
              ctx.font = '7px monospace';
              const midX = (leftNode.px + rightNode.px) / 2;
              const midY = (leftNode.py + rightNode.py) / 2;
              const bases = ['C-G', 'T-A', 'A-T', 'G-C'];
              ctx.fillText(bases[b % 4], midX + 6, midY - 2);
            }
          }
        }
      }

      // --- DRAW 2. CT SCAN LINE SWEEP ---
      let scanY = 0;
      if (activeTabRef.current === 'ct') {
        // Animate a scanning laser plane up and down
        scanY = centerY + Math.sin(time * 1.8) * 115;
        
        ctx.strokeStyle = themeColors[colorThemeRef.current].primary + '55';
        ctx.lineWidth = 1.2;
        ctx.shadowColor = themeColors[colorThemeRef.current].primary;
        ctx.shadowBlur = 15;
        
        ctx.beginPath();
        ctx.moveTo(centerX - 160, scanY);
        ctx.lineTo(centerX + 160, scanY);
        ctx.stroke();
        ctx.shadowBlur = 0; // Reset
      }

      // --- DRAW 3. PROJECTED 3D NODE CLOUDS ---
      projected.forEach((p) => {
        const colors = themeColors[colorThemeRef.current];
        let size = Math.max(0.6, p.orig.size * p.scale * particleScaleRef.current);
        let color = p.orig.color;
        let alpha = Math.min(1.0, Math.max(0.12, (focalLength - p.z) / (focalLength * 1.4)));

        // Laser sweep highlighted nodes inside Heart MRI
        if (activeTabRef.current === 'ct' && p.orig.type === 'ct-ring') {
          const dy = Math.abs(p.py - scanY);
          if (dy < 12) {
            // Scanner intersects this node: light it up white-hot!
            size *= (1.5 + (12 - dy) * 0.08);
            color = '#ffffff';
            alpha = 1.0;
            
            // Draw secondary outer diagnostic scan marker
            ctx.beginPath();
            ctx.arc(p.px, p.py, size * 2.2, 0, Math.PI * 2);
            ctx.strokeStyle = colors.primary + '40';
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }

        // Nucleus pulsing effect in Bohr Model
        if (p.orig.type === 'nucleus') {
          const pulseFactor = Math.sin(time * 4 + p.orig.pulse!) * 0.15 + 1.0;
          size *= pulseFactor;
        }

        ctx.beginPath();
        ctx.arc(p.px, p.py, size, 0, Math.PI * 2);

        ctx.fillStyle = color;
        ctx.shadowColor = color;
        // Glow only for key elements
        ctx.shadowBlur = (p.orig.type === 'star') ? 0 : 7;
        ctx.globalAlpha = alpha;
        ctx.fill();
        ctx.globalAlpha = 1.0;
        ctx.shadowBlur = 0;

        // Ring orbit indicators for centrifuges / chemistry nodes
        if (p.orig.type === 'chem-node' && (p.orig.pulse! + Math.floor(time * 2.5)) % 6 === 0) {
          ctx.beginPath();
          ctx.arc(p.px, p.py, size * 2.4, 0, Math.PI * 2);
          ctx.strokeStyle = colors.primary + '50';
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      });

      // --- DRAW 4. OVERLAY DIGITAL SCI-FI HUD telemetry ---
      const drawDigitalHUD = (ctx: CanvasRenderingContext2D, w: number, h: number, t: number) => {
        // Holographic Target Crosshair Centered
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
        ctx.beginPath();
        ctx.arc(centerX, centerY, 18, 0, Math.PI * 2);
        ctx.moveTo(centerX - 35, centerY); ctx.lineTo(centerX + 35, centerY);
        ctx.moveTo(centerX, centerY - 35); ctx.lineTo(centerX, centerY + 35);
        ctx.stroke();

        // 1. Digital Heart / Wave monitor on bottom center-right
        const waveW = Math.min(220, w * 0.38);
        const startX = w - waveW - 25;
        const startY = h - 55;

        ctx.strokeStyle = themeColors[colorThemeRef.current].primary + '50';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(startX, startY);

        for (let x = 0; x < waveW; x++) {
          let val = 0;
          const cycle = (x + t * 95) % 110;
          if (cycle > 12 && cycle < 20) {
            val = Math.sin((cycle - 12) / 8 * Math.PI) * 4; // P-wave
          } else if (cycle >= 22 && cycle < 25) {
            val = -(cycle - 22) * 5; // Q
          } else if (cycle >= 25 && cycle < 29) {
            val = 26 - (cycle - 27) * 16; // R-Spike
          } else if (cycle >= 29 && cycle < 32) {
            val = -10 + (cycle - 29) * 3.5; // S
          } else if (cycle >= 42 && cycle < 56) {
            val = Math.sin((cycle - 42) / 14 * Math.PI) * 7.5; // T-wave
          }
          ctx.lineTo(startX + x, startY - val);
        }
        ctx.stroke();

        // Green live status dot
        ctx.fillStyle = '#10b981';
        ctx.beginPath();
        ctx.arc(startX - 10, startY - 26, 3, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = themeColors[colorThemeRef.current].primary;
        ctx.font = '9px "JetBrains Mono", monospace';
        ctx.fillText('ECG_SURVEILLANCE: ACTIVE', startX, startY - 22);

        ctx.fillStyle = '#ffffff';
        ctx.fillText('72 BPM', startX + waveW - 40, startY - 22);

        // 2. Animated micro diagnostic statistics in top left
        ctx.fillStyle = '#ffffff';
        ctx.font = '12px "Space Grotesk", sans-serif';
        ctx.fillText('TEZTZONE CORE DIAGNOSTICS v3.2', 25, 40);

        ctx.font = '8px "JetBrains Mono", monospace';
        ctx.fillStyle = themeColors[colorThemeRef.current].primary;
        ctx.fillText('TELEMETRY STATUS: CRYPTOGRAPHIC LINK OK', 25, 55);

        // Micro readout parameters
        ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
        ctx.fillText(`CAM_3D_ROT_X: ${finalAngleX.toFixed(4)} RAD`, 25, 70);
        ctx.fillText(`CAM_3D_ROT_Y: ${finalAngleY.toFixed(4)} RAD`, 25, 82);
        ctx.fillText(`ACTIVE_MODEL: ${activeTabRef.current.toUpperCase()}`, 25, 94);
        ctx.fillText(`RENDER_ACCENT: ${themeColors[colorThemeRef.current].name}`, 25, 106);
      };

      drawDigitalHUD(ctx, width, height, time);

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []); // Run once on mount, sizing handles resize internally

  return (
    <div className="relative w-full h-full bg-[#030712] rounded-3xl overflow-hidden border border-slate-800 shadow-2xl flex flex-col group/canvas">
      {/* 3D Canvas element - grabs grab cursor */}
      <div className="relative flex-1 min-h-[360px] cursor-grab active:cursor-grabbing overflow-hidden">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full block"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUpOrLeave}
          onMouseLeave={handleMouseUpOrLeave}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleMouseUpOrLeave}
        />

        {/* Dynamic visual instruction popup (Fades out when dragging) */}
        {dragTipVisible && (
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-slate-950/80 backdrop-blur-md border border-white/10 px-4 py-2.5 rounded-xl text-[10px] font-mono text-cyan-400 pointer-events-none text-center shadow-2xl animate-pulse flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 animate-spin text-amber-400" />
            <span>Click & Drag to Rotate in 3D Space</span>
          </div>
        )}

        {/* Mini telemetry floating metrics (Optional Toggle) */}
        {showMetrics && (
          <div className="absolute top-6 right-6 glass-dark px-4 py-3.5 rounded-2xl text-[9px] text-slate-300 font-mono backdrop-blur-md border border-white/10 flex flex-col gap-2 pointer-events-none hidden md:flex min-w-[170px]">
            <div className="flex justify-between items-center pb-1 border-b border-white/5">
              <span className="text-[10px] font-bold text-white flex items-center gap-1">
                <Activity className="w-3 h-3 text-cyan-400" /> SYSTEM READOUT
              </span>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">CENTRIFUGE RATE:</span>
              <span className="text-cyan-400 font-bold">14,280 RPM</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">DNA TRANSCRIPTION:</span>
              <span className="text-emerald-400 font-bold">SECURE</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">MRI MAGNETICS:</span>
              <span className="text-cyan-400 font-bold">3.0 TESLA</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">THERMAL COLD-CHAIN:</span>
              <span className="text-emerald-400 font-bold">-4.0°C</span>
            </div>
          </div>
        )}
      </div>

      {/* Futuristic control selector for 3D simulation */}
      <div className="p-6 bg-slate-950/90 border-t border-slate-900/80 flex flex-col gap-4 relative z-20 backdrop-blur-md">
        
        {/* Row 1: Model Tab Selector */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-cyan-400" />
            <span className="text-cyan-400 font-mono tracking-wider uppercase text-[10px] font-bold">ACTIVE DIAGNOSTIC MODEL:</span>
          </div>
          <div className="flex flex-wrap gap-1.5 w-full md:w-auto">
            <button
              onClick={() => setActiveTab('dna')}
              className={`flex-1 md:flex-none px-3 py-1.5 rounded-xl transition-all duration-300 font-mono text-[10px] font-bold cursor-pointer border ${
                activeTab === 'dna'
                  ? 'bg-cyan-500 text-slate-950 border-cyan-400 shadow-lg shadow-cyan-500/10'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              🧬 DNA Helix
            </button>
            <button
              onClick={() => setActiveTab('ct')}
              className={`flex-1 md:flex-none px-3 py-1.5 rounded-xl transition-all duration-300 font-mono text-[10px] font-bold cursor-pointer border ${
                activeTab === 'ct'
                  ? 'bg-cyan-500 text-slate-950 border-cyan-400 shadow-lg shadow-cyan-500/10'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              🌀 Heart MRI
            </button>
            <button
              onClick={() => setActiveTab('hematology')}
              className={`flex-1 md:flex-none px-3 py-1.5 rounded-xl transition-all duration-300 font-mono text-[10px] font-bold cursor-pointer border ${
                activeTab === 'hematology'
                  ? 'bg-cyan-500 text-slate-950 border-cyan-400 shadow-lg shadow-cyan-500/10'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              🔬 Centrifuge
            </button>
            <button
              onClick={() => setActiveTab('molecule')}
              className={`flex-1 md:flex-none px-3 py-1.5 rounded-xl transition-all duration-300 font-mono text-[10px] font-bold cursor-pointer border ${
                activeTab === 'molecule'
                  ? 'bg-cyan-500 text-slate-950 border-cyan-400 shadow-lg shadow-cyan-500/10'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              ⛓️ Atomic Bohr
            </button>
          </div>
        </div>

        {/* Row 2: Sliders & Color Themes & Controls */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 pt-1.5 border-t border-slate-900/60">
          
          {/* Sliders panel */}
          <div className="md:col-span-5 flex flex-col gap-3">
            {/* Speed slider */}
            <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
              <span className="flex items-center gap-1"><Sliders className="w-3 h-3 text-cyan-500" /> AUTO ROTATION VELOCITY:</span>
              <span className="text-cyan-400 font-bold">{rotationSpeed.toFixed(1)}x</span>
            </div>
            <input
              type="range"
              min="0.0"
              max="3.0"
              step="0.1"
              value={rotationSpeed}
              onChange={(e) => setRotationSpeed(parseFloat(e.target.value))}
              className="w-full accent-cyan-500 h-1 bg-slate-900 rounded-lg cursor-pointer"
            />

            {/* Thickness / Particle Scale slider */}
            <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
              <span className="flex items-center gap-1"><Sliders className="w-3 h-3 text-cyan-500" /> SPECTROSCOPIC THICKNESS:</span>
              <span className="text-cyan-400 font-bold">{particleScale.toFixed(1)}x</span>
            </div>
            <input
              type="range"
              min="0.5"
              max="2.5"
              step="0.1"
              value={particleScale}
              onChange={(e) => setParticleScale(parseFloat(e.target.value))}
              className="w-full accent-cyan-500 h-1 bg-slate-900 rounded-lg cursor-pointer"
            />
          </div>

          {/* Theme Selector panel */}
          <div className="md:col-span-4 flex flex-col gap-2 md:pl-4">
            <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">NEON LUMINESCENCE CHROMATOGRAPHY:</span>
            <div className="flex gap-2">
              <button
                onClick={() => setColorTheme('cyan')}
                className={`w-6 h-6 rounded-full bg-cyan-500 border-2 transition-all duration-300 cursor-pointer ${
                  colorTheme === 'cyan' ? 'border-white scale-110 shadow-lg shadow-cyan-500/25' : 'border-transparent hover:scale-105'
                }`}
                title="Neon Cyan"
              />
              <button
                onClick={() => setColorTheme('emerald')}
                className={`w-6 h-6 rounded-full bg-emerald-500 border-2 transition-all duration-300 cursor-pointer ${
                  colorTheme === 'emerald' ? 'border-white scale-110 shadow-lg shadow-emerald-500/25' : 'border-transparent hover:scale-105'
                }`}
                title="Emerald Green"
              />
              <button
                onClick={() => setColorTheme('crimson')}
                className={`w-6 h-6 rounded-full bg-rose-500 border-2 transition-all duration-300 cursor-pointer ${
                  colorTheme === 'crimson' ? 'border-white scale-110 shadow-lg shadow-rose-500/25' : 'border-transparent hover:scale-105'
                }`}
                title="Crimson Red"
              />
              <button
                onClick={() => setColorTheme('violet')}
                className={`w-6 h-6 rounded-full bg-violet-500 border-2 transition-all duration-300 cursor-pointer ${
                  colorTheme === 'violet' ? 'border-white scale-110 shadow-lg shadow-violet-500/25' : 'border-transparent hover:scale-105'
                }`}
                title="Violet Purple"
              />
            </div>
            <span className="text-[9px] font-mono text-cyan-400 font-bold uppercase tracking-widest mt-1">
              {themeColors[colorTheme].name} ACTIVATED
            </span>
          </div>

          {/* Action triggers */}
          <div className="md:col-span-3 flex flex-row md:flex-col justify-end gap-2.5 items-end">
            <button
              onClick={() => setAutoRotate(!autoRotate)}
              className={`w-full py-2 px-3 rounded-xl font-mono text-[10px] font-bold flex items-center justify-center gap-1.5 border cursor-pointer transition-all ${
                autoRotate
                  ? 'bg-amber-500/10 border-amber-500/30 text-amber-400 hover:bg-amber-500/20'
                  : 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800'
              }`}
            >
              {autoRotate ? (
                <>
                  <Pause className="w-3.5 h-3.5" /> Pause AutoSpin
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 animate-pulse" /> Resume AutoSpin
                </>
              )}
            </button>

            <button
              onClick={handleResetCamera}
              className="w-full py-2 px-3 bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-300 hover:text-white rounded-xl font-mono text-[10px] font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-all"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Align Camera
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
