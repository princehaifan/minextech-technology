import React, { useEffect, useRef, useState } from 'react';
import { Button } from './Button';
import { ArrowRight, Zap, Shield, Brain } from 'lucide-react';

interface HeroProps {
  onCtaClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onCtaClick }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    const particleCount = 60;
    const connectionDistance = 150;
    const mouseDistance = 200;

    // Helper to get color based on theme - simple check
    const getThemeColors = () => {
      const isDark = document.documentElement.classList.contains('dark');
      return {
        particle: isDark ? 'rgba(100, 200, 255, 0.5)' : 'rgba(32, 146, 233, 0.4)',
        line: isDark ? 'rgba(100, 200, 255, 0.15)' : 'rgba(32, 146, 233, 0.1)',
      };
    };

    class Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      baseX: number;
      baseY: number;
      
      constructor(w: number, h: number) {
        this.x = Math.random() * w;
        this.y = Math.random() * h;
        this.baseX = this.x;
        this.baseY = this.y;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.size = Math.random() * 2 + 1;
      }

      update(width: number, height: number, mouseX: number, mouseY: number) {
        // Simple movement
        this.x += this.vx;
        this.y += this.vy;

        // Bounce off edges
        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;

        // Mouse interaction
        const dx = mouseX - this.x;
        const dy = mouseY - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < mouseDistance) {
            const forceDirectionX = dx / distance;
            const forceDirectionY = dy / distance;
            const force = (mouseDistance - distance) / mouseDistance;
            const directionX = forceDirectionX * force * 3;
            const directionY = forceDirectionY * force * 3;
            
            // Gently move away from mouse
            this.x -= directionX;
            this.y -= directionY;
        }
      }

      draw(ctx: CanvasRenderingContext2D, color: string) {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
      }
    }

    const init = () => {
      particles = [];
      const { width, height } = canvas.getBoundingClientRect();
      // Set actual canvas size to match display size for sharp rendering
      canvas.width = width;
      canvas.height = height;
      
      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle(width, height));
      }
    };

    const animate = () => {
      const { width, height } = canvas.getBoundingClientRect();
      ctx.clearRect(0, 0, width, height);
      
      const colors = getThemeColors();

      // Update and draw particles
      particles.forEach((particle, index) => {
        particle.update(width, height, mousePos.x, mousePos.y);
        particle.draw(ctx, colors.particle);

        // Draw connections
        for (let j = index; j < particles.length; j++) {
          const dx = particles[index].x - particles[j].x;
          const dy = particles[index].y - particles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < connectionDistance) {
            ctx.beginPath();
            ctx.strokeStyle = colors.line;
            ctx.lineWidth = 1;
            ctx.moveTo(particles[index].x, particles[index].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    init();
    animate();

    const handleResize = () => init();
    window.addEventListener('resize', handleResize);
    // Observe class changes for dark mode update
    const observer = new MutationObserver(() => {
        // Colors are fetched in animate loop, so just triggering re-render/logic isn't strictly needed 
        // but can be good if we cached colors. We fetch in loop so it's dynamic.
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      observer.disconnect();
    };
  }, [mousePos]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (canvasRef.current) {
      const rect = canvasRef.current.getBoundingClientRect();
      setMousePos({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      });
    }
  };

  return (
    <section 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden min-h-[90vh] flex items-center"
    >
      {/* Dynamic Canvas Background */}
      <canvas 
        ref={canvasRef} 
        className="absolute inset-0 w-full h-full opacity-60 dark:opacity-40 transition-opacity duration-1000"
      />
      
      {/* Cinematic Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gray-50/50 to-gray-50 dark:via-[#071426]/50 dark:to-[#071426] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(7,20,38,0.4)_100%)] dark:bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.8)_100%)] pointer-events-none" />
      
      {/* Content */}
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="max-w-2xl relative">
            <div className="absolute -left-20 -top-20 w-60 h-60 bg-brand-2/20 rounded-full blur-[80px] pointer-events-none animate-pulse-slow"></div>
            
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/50 dark:bg-white/5 backdrop-blur-md border border-brand-2/20 text-brand-2 dark:text-blue-400 text-xs font-bold uppercase tracking-wide mb-6 shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              Accepting New Projects for Q1 2026
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-6 leading-[1.05]">
              Enterprise systems that{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-blue-400 to-purple-600 animate-gradient-x bg-[length:200%_200%]">
                scale securely
              </span>
            </h1>
            
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 leading-relaxed max-w-lg">
              We solve your toughest ICT performance problems using modern engineering, AI-driven insights, and secure architectures.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Button onClick={onCtaClick} className="w-full sm:w-auto shadow-xl shadow-brand-2/20">
                Request a Proposal <ArrowRight size={18} className="ml-2" />
              </Button>
              <Button variant="secondary" className="w-full sm:w-auto backdrop-blur-sm" onClick={() => document.getElementById('services')?.scrollIntoView({behavior: 'smooth'})}>
                Explore Services
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-6 border-t border-gray-200 dark:border-white/10 pt-8 backdrop-blur-sm rounded-xl">
              <div className="group cursor-default">
                <div className="flex items-center gap-2 text-gray-900 dark:text-white font-bold mb-1 group-hover:text-brand-2 transition-colors">
                  <Zap size={18} className="text-brand-2" /> Performance
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400">Optimized for peak loads</p>
              </div>
              <div className="group cursor-default">
                <div className="flex items-center gap-2 text-gray-900 dark:text-white font-bold mb-1 group-hover:text-brand-2 transition-colors">
                  <Shield size={18} className="text-brand-2" /> Secure
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400">Privacy-first design</p>
              </div>
              <div className="group cursor-default">
                <div className="flex items-center gap-2 text-gray-900 dark:text-white font-bold mb-1 group-hover:text-brand-2 transition-colors">
                  <Brain size={18} className="text-brand-2" /> AI & ML
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400">Automated insights</p>
              </div>
            </div>
          </div>

          <div className="relative animate-float">
            <div className="absolute -inset-1 bg-gradient-to-r from-brand-2 to-purple-600 rounded-3xl blur opacity-30 dark:opacity-40 animate-pulse-slow"></div>
            <div className="relative glass-card rounded-3xl p-8 shadow-2xl overflow-hidden">
              
              {/* Decorative grid pattern inside card */}
              <div className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05] bg-[linear-gradient(rgba(0,0,0,1)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,1)_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none"></div>

              <div className="relative z-10">
                <div className="flex justify-between items-start mb-8">
                  <div>
                    <div className="text-brand-2 dark:text-blue-400 font-bold text-sm uppercase tracking-wide mb-1 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-brand-2 rounded-full"></span>
                      Record-Setting Delivery
                    </div>
                    <div className="text-3xl font-extrabold text-gray-900 dark:text-white tracking-tight">MVP in 30 Days</div>
                    <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">Or we waive our commission on phase 1*</div>
                  </div>
                  <div className="flex -space-x-3">
                    <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-white/10 border-2 border-white dark:border-[#112233] flex items-center justify-center font-bold text-xs shadow-md">G</div>
                    <div className="w-10 h-10 rounded-full bg-gray-200 dark:bg-white/20 border-2 border-white dark:border-[#112233] flex items-center justify-center font-bold text-xs shadow-md">F</div>
                    <div className="w-10 h-10 rounded-full bg-brand-2 border-2 border-white dark:border-[#112233] flex items-center justify-center font-bold text-xs text-white shadow-md">+5</div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="bg-white/50 dark:bg-black/40 rounded-xl p-4 border border-gray-100 dark:border-white/5">
                    <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Time-to-production</div>
                    <div className="text-2xl font-bold text-gray-900 dark:text-white">4 Weeks</div>
                  </div>
                  <div className="bg-white/50 dark:bg-black/40 rounded-xl p-4 border border-gray-100 dark:border-white/5">
                    <div className="text-xs text-gray-500 dark:text-gray-400 mb-1">Avg. Performance Uplift</div>
                    <div className="text-2xl font-bold text-green-500">+42%</div>
                  </div>
                </div>

                <div className="space-y-3">
                  <Button onClick={onCtaClick} className="w-full">Apply to Work With Us</Button>
                  <p className="text-center text-xs text-gray-400">*Terms apply. Subject to scoping.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};