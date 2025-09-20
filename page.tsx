'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import * as THREE from 'three';

// Define types
type Shape = 'cube' | 'sphere' | 'both' | 'torus' | 'pyramid' | 'cylinder';
type Template = 'portfolio' | 'dashboard' | 'ecommerce' | 'game' | 'app' | 'custom';
type Theme = 'matrix' | 'neon' | 'cyberpunk' | 'aurora' | 'sunset' | 'ocean' | 'forest' | 'cosmic' | 'fire' | 'ice';
type AnimationStyle = 'smooth' | 'bounce' | 'elastic' | 'linear';
type MaterialType = 'standard' | 'glass' | 'crystal' | 'platinum' | 'gold' | 'chrome' | 'diamond' | 'holographic' | 'neon' | 'plasma';

// Template definitions
const templates = {
  portfolio: {
    name: 'Portfolio Website',
    description: 'Modern portfolio with animations and responsive design',
    prompt: 'Create a modern portfolio website with hero section, projects gallery, and contact form'
  },
  dashboard: {
    name: 'Analytics Dashboard',
    description: 'Data visualization dashboard with charts and metrics',
    prompt: 'Build an analytics dashboard with charts, data tables, and real-time metrics'
  },
  ecommerce: {
    name: 'E-commerce Platform',
    description: 'Online store with product catalog and shopping cart',
    prompt: 'Design an e-commerce platform with product listings, cart functionality, and checkout'
  },
  game: {
    name: 'Web Game',
    description: 'Interactive browser-based game with canvas rendering',
    prompt: 'Create a simple web game using HTML5 canvas with player controls and scoring'
  },
  app: {
    name: 'Web Application',
    description: 'Full-stack web application with authentication',
    prompt: 'Build a web application with user authentication, database integration, and REST API'
  },
  custom: {
    name: 'Custom',
    description: 'Enter your own requirements',
    prompt: ''
  }
};

// Theme definitions with premium 3D simulation effects
const themes = {
  matrix: {
    name: 'Matrix',
    background: 'linear-gradient(135deg, #000000, #001100)',
    primary: '#00ff00',
    secondary: '#00cc00',
    accent: '#00ff88',
    material: 'holographic',
    lighting: {
      ambient: { color: 0x001100, intensity: 0.4 },
      directional: { color: 0x00ff00, intensity: 1.2 },
      point: { color: 0x00ff88, intensity: 0.8 },
      rim: { color: 0x00ff00, intensity: 0.6 }
    },
    particles: { color: 0x00ff00, speed: 1.5, size: 0.03 },
    fog: { color: 0x001100, density: 0.02 },
    description: 'Digital rain holographic effects'
  },
  neon: {
    name: 'Neon Lights',
    background: 'linear-gradient(135deg, #0a0a0a, #1a0033)',
    primary: '#ff00ff',
    secondary: '#00ffff',
    accent: '#ffff00',
    material: 'neon',
    lighting: {
      ambient: { color: 0x1a0033, intensity: 0.3 },
      directional: { color: 0xff00ff, intensity: 1.5 },
      point: { color: 0x00ffff, intensity: 1.0 },
      rim: { color: 0xffff00, intensity: 0.8 }
    },
    particles: { color: 0xff00ff, speed: 2.0, size: 0.04 },
    fog: { color: 0x1a0033, density: 0.015 },
    description: 'Vibrant neon glow effects'
  },
  cyberpunk: {
    name: 'Cyberpunk',
    background: 'linear-gradient(135deg, #1a0033, #330066)',
    primary: '#ff0080',
    secondary: '#8080ff',
    accent: '#ff8000',
    material: 'chrome',
    lighting: {
      ambient: { color: 0x1a0033, intensity: 0.5 },
      directional: { color: 0xff0080, intensity: 1.8 },
      point: { color: 0x8080ff, intensity: 1.2 },
      rim: { color: 0xff8000, intensity: 1.0 }
    },
    particles: { color: 0xff0080, speed: 1.8, size: 0.035 },
    fog: { color: 0x1a0033, density: 0.025 },
    description: 'Futuristic chrome surfaces'
  },
  aurora: {
    name: 'Aurora Borealis',
    background: 'linear-gradient(135deg, #001122, #003366)',
    primary: '#00ffff',
    secondary: '#ff00ff',
    accent: '#80ff00',
    material: 'crystal',
    lighting: {
      ambient: { color: 0x001122, intensity: 0.6 },
      directional: { color: 0x00ffff, intensity: 1.4 },
      point: { color: 0xff00ff, intensity: 0.9 },
      rim: { color: 0x80ff00, intensity: 0.7 }
    },
    particles: { color: 0x00ffff, speed: 1.2, size: 0.025 },
    fog: { color: 0x001122, density: 0.018 },
    description: 'Crystal refraction effects'
  },
  sunset: {
    name: 'Sunset',
    background: 'linear-gradient(135deg, #330000, #663300)',
    primary: '#ff6600',
    secondary: '#ffcc00',
    accent: '#ff0066',
    material: 'gold',
    lighting: {
      ambient: { color: 0x330000, intensity: 0.7 },
      directional: { color: 0xff6600, intensity: 2.0 },
      point: { color: 0xffcc00, intensity: 1.1 },
      rim: { color: 0xff0066, intensity: 0.9 }
    },
    particles: { color: 0xff6600, speed: 0.8, size: 0.04 },
    fog: { color: 0x330000, density: 0.03 },
    description: 'Golden metallic surfaces'
  },
  ocean: {
    name: 'Ocean Depths',
    background: 'linear-gradient(135deg, #000033, #0066cc)',
    primary: '#00ccff',
    secondary: '#0066ff',
    accent: '#66ccff',
    material: 'glass',
    lighting: {
      ambient: { color: 0x000033, intensity: 0.5 },
      directional: { color: 0x00ccff, intensity: 1.3 },
      point: { color: 0x0066ff, intensity: 1.0 },
      rim: { color: 0x66ccff, intensity: 0.8 }
    },
    particles: { color: 0x00ccff, speed: 1.0, size: 0.03 },
    fog: { color: 0x000033, density: 0.035 },
    description: 'Translucent glass effects'
  },
  forest: {
    name: 'Forest',
    background: 'linear-gradient(135deg, #001100, #003300)',
    primary: '#66ff00',
    secondary: '#00cc00',
    accent: '#ccff00',
    material: 'platinum',
    lighting: {
      ambient: { color: 0x001100, intensity: 0.6 },
      directional: { color: 0x66ff00, intensity: 1.6 },
      point: { color: 0x00cc00, intensity: 1.1 },
      rim: { color: 0xccff00, intensity: 0.8 }
    },
    particles: { color: 0x66ff00, speed: 0.9, size: 0.028 },
    fog: { color: 0x001100, density: 0.022 },
    description: 'Platinum metallic finish'
  },
  cosmic: {
    name: 'Cosmic',
    background: 'linear-gradient(135deg, #000011, #110033)',
    primary: '#cc00ff',
    secondary: '#6600ff',
    accent: '#ffcc00',
    material: 'diamond',
    lighting: {
      ambient: { color: 0x000011, intensity: 0.4 },
      directional: { color: 0xcc00ff, intensity: 1.7 },
      point: { color: 0x6600ff, intensity: 1.3 },
      rim: { color: 0xffcc00, intensity: 1.0 }
    },
    particles: { color: 0xcc00ff, speed: 2.2, size: 0.02 },
    fog: { color: 0x000011, density: 0.012 },
    description: 'Diamond dispersion effects'
  },
  fire: {
    name: 'Fire',
    background: 'linear-gradient(135deg, #330000, #660000)',
    primary: '#ff3300',
    secondary: '#ff9900',
    accent: '#ffff00',
    material: 'plasma',
    lighting: {
      ambient: { color: 0x330000, intensity: 0.8 },
      directional: { color: 0xff3300, intensity: 2.2 },
      point: { color: 0xff9900, intensity: 1.4 },
      rim: { color: 0xffff00, intensity: 1.1 }
    },
    particles: { color: 0xff3300, speed: 2.5, size: 0.045 },
    fog: { color: 0x330000, density: 0.04 },
    description: 'Plasma energy fields'
  },
  ice: {
    name: 'Ice',
    background: 'linear-gradient(135deg, #001133, #003366)',
    primary: '#99ccff',
    secondary: '#66ffff',
    accent: '#ffffff',
    material: 'crystal',
    lighting: {
      ambient: { color: 0x001133, intensity: 0.7 },
      directional: { color: 0x99ccff, intensity: 1.5 },
      point: { color: 0x66ffff, intensity: 1.2 },
      rim: { color: 0xffffff, intensity: 0.9 }
    },
    particles: { color: 0x99ccff, speed: 0.7, size: 0.025 },
    fog: { color: 0x001133, density: 0.028 },
    description: 'Ice crystal refraction'
  }
};

// 3D Scene Component with Premium Materials
const ThreeDScene: React.FC<{
  shape: Shape;
  codeFiles: { html: string; css: string; js: string };
  theme: Theme;
  rotationSpeed: number;
  autoRotate: boolean;
  wireframe: boolean;
  animationStyle: AnimationStyle;
  glowIntensity: number;
  particleCount: number;
  showGrid: boolean;
  showShadows: boolean;
  cameraDistance: number;
  shapeSize: number;
  particleSpeed: number;
  backgroundColor: string;
  codeFontSize: number;
  codeLineHeight: number;
  ambientOcclusion: boolean;
  reflections: boolean;
  fogEnabled: boolean;
  fogDensity: number;
  materialType: MaterialType;
  subsurfaceScattering: boolean;
  iridescence: boolean;
  metalness: number;
  roughness: number;
  transmission: number;
  thickness: number;
  ior: number;
  specularIntensity: number;
  specularColor: string;
  emissiveIntensity: number;
  clearcoat: number;
  clearcoatRoughness: number;
  sheen: number;
  sheenRoughness: number;
  sheenColor: string;
}> = ({ 
  shape, 
  codeFiles, 
  theme, 
  rotationSpeed, 
  autoRotate, 
  wireframe, 
  animationStyle, 
  glowIntensity, 
  particleCount, 
  showGrid, 
  showShadows, 
  cameraDistance, 
  shapeSize, 
  particleSpeed, 
  backgroundColor, 
  codeFontSize, 
  codeLineHeight, 
  ambientOcclusion, 
  reflections, 
  fogEnabled, 
  fogDensity, 
  materialType, 
  subsurfaceScattering, 
  iridescence, 
  metalness, 
  roughness, 
  transmission, 
  thickness, 
  ior, 
  specularIntensity, 
  specularColor, 
  emissiveIntensity, 
  clearcoat, 
  clearcoatRoughness, 
  sheen, 
  sheenRoughness, 
  sheenColor 
}) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene>();
  const rendererRef = useRef<THREE.WebGLRenderer>();
  const cameraRef = useRef<THREE.PerspectiveCamera>();
  const cubeRef = useRef<THREE.Mesh>();
  const sphereRef = useRef<THREE.Mesh>();
  const torusRef = useRef<THREE.Mesh>();
  const pyramidRef = useRef<THREE.Mesh>();
  const cylinderRef = useRef<THREE.Mesh>();
  const animationRef = useRef<number>();
  const gridRef = useRef<THREE.GridHelper>();
  const particlesRef = useRef<THREE.Points>();
  const mouseRef = useRef({ x: 0, y: 0 });
  const isDraggingRef = useRef(false);
  const cameraDistanceRef = useRef(cameraDistance[0]);

  // Create ultra-high resolution code texture with console quality
  const createCodeTexture = (code: string, color: string): THREE.CanvasTexture => {
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    if (!context) return new THREE.CanvasTexture();

    // Ultra-high resolution for perfect quality
    canvas.width = 2048;
    canvas.height = 2048;
    
    // Console-quality background with subtle gradient
    const gradient = context.createLinearGradient(0, 0, canvas.width, canvas.height);
    gradient.addColorStop(0, '#ffffff');
    gradient.addColorStop(1, '#f8f9fa');
    context.fillStyle = gradient;
    context.fillRect(0, 0, canvas.width, canvas.height);
    
    // Ultra-fine grid pattern for high-end displays
    context.strokeStyle = '#e9ecef';
    context.lineWidth = 0.25;
    for (let i = 0; i < canvas.width; i += 16) {
      context.beginPath();
      context.moveTo(i, 0);
      context.lineTo(i, canvas.height);
      context.stroke();
    }
    for (let i = 0; i < canvas.height; i += 16) {
      context.beginPath();
      context.moveTo(0, i);
      context.lineTo(canvas.width, i);
      context.stroke();
    }
    
    // Console-quality text rendering with perfect clarity
    context.textBaseline = 'top';
    context.textAlign = 'left';
    
    const lines = code.split('\n').slice(0, 80);
    lines.forEach((line, index) => {
      // Enhanced syntax highlighting for white background
      let shadowColor = '#000000';
      let fillColor = '#000000';
      
      if (line.includes('function') || line.includes('class') || line.includes('const') || line.includes('let') || line.includes('var')) {
        shadowColor = '#0066cc';
        fillColor = '#0066cc';
      } else if (line.includes('return') || line.includes('if') || line.includes('else') || line.includes('for') || line.includes('while')) {
        shadowColor = '#00aa44';
        fillColor = '#00aa44';
      } else if (line.includes('<') && line.includes('>')) {
        shadowColor = '#cc6600';
        fillColor = '#cc6600';
      } else if (line.includes('{') || line.includes('}')) {
        shadowColor = '#6644cc';
        fillColor = '#6644cc';
      } else if (line.includes('//') || line.includes('/*') || line.includes('*/')) {
        shadowColor = '#666666';
        fillColor = '#666666';
      } else if (line.includes('"') || line.includes("'")) {
        shadowColor = '#cc0000';
        fillColor = '#cc0000';
      } else if (line.match(/\d+/)) {
        shadowColor = '#cc6600';
        fillColor = '#cc6600';
      }
      
      // Console-quality font rendering with anti-aliasing
      context.font = `bold ${codeFontSize}px "Fira Code", "Consolas", "Monaco", monospace`;
      context.shadowColor = shadowColor;
      context.shadowBlur = 2;
      context.fillStyle = fillColor;
      context.fillText(line, 30, 30 + index * codeLineHeight);
    });
    
    // Reset shadow
    context.shadowBlur = 0;
    
    return new THREE.CanvasTexture(canvas);
  };

  // Create dramatic material system with vastly different visual effects
  const createPremiumMaterial = (texture: THREE.Texture, color: string): THREE.Material => {
    const themeConfig = themes[theme];
    const baseColor = new THREE.Color(color);
    const emissiveColor = new THREE.Color(themeConfig.primary);
    
    switch (materialType) {
      case 'standard':
        return new THREE.MeshPhysicalMaterial({
          map: texture,
          roughness: roughness,
          metalness: metalness,
          specularIntensity: specularIntensity,
          specularColor: new THREE.Color(specularColor),
          clearcoat: clearcoat,
          clearcoatRoughness: clearcoatRoughness,
          sheen: sheen,
          sheenRoughness: sheenRoughness,
          sheenColor: new THREE.Color(sheenColor),
          envMapIntensity: 1,
          wireframe
        });
        
      case 'glass':
        return new THREE.MeshPhysicalMaterial({
          map: texture,
          transparent: true,
          transmission: 0.9,
          thickness: 1.5,
          roughness: 0.1,
          metalness: 0.1,
          ior: 1.5,
          specularIntensity: 1,
          specularColor: new THREE.Color(0xffffff),
          clearcoat: 1,
          clearcoatRoughness: 0,
          envMapIntensity: 2,
          wireframe
        });
        
      case 'crystal':
        return new THREE.MeshPhysicalMaterial({
          map: texture,
          transparent: true,
          transmission: 0.95,
          thickness: 2.5,
          roughness: 0,
          metalness: 0,
          ior: 2.4,
          specularIntensity: 1,
          specularColor: new THREE.Color(0xffffff),
          clearcoat: 1,
          clearcoatRoughness: 0,
          envMapIntensity: 3,
          wireframe,
          iridescence: true,
          iridescenceIOR: 2.4,
          iridescenceThicknessRange: [100, 500]
        });
        
      case 'platinum':
        return new THREE.MeshPhysicalMaterial({
          map: texture,
          metalness: 1,
          roughness: 0.15,
          specularIntensity: 1,
          specularColor: new THREE.Color(0xc0c0c0),
          clearcoat: 0.8,
          clearcoatRoughness: 0.1,
          sheen: 0.5,
          sheenRoughness: 0.3,
          sheenColor: new THREE.Color(0xe5e5e5),
          envMapIntensity: 1.5,
          wireframe
        });
        
      case 'gold':
        return new THREE.MeshPhysicalMaterial({
          map: texture,
          metalness: 1,
          roughness: 0.2,
          specularIntensity: 1,
          specularColor: new THREE.Color(0xffd700),
          clearcoat: 0.3,
          clearcoatRoughness: 0.2,
          sheen: 0.8,
          sheenRoughness: 0.2,
          sheenColor: new THREE.Color(0xffed4e),
          envMapIntensity: 2,
          wireframe
        });
        
      case 'chrome':
        return new THREE.MeshPhysicalMaterial({
          map: texture,
          metalness: 1,
          roughness: 0,
          specularIntensity: 1,
          specularColor: new THREE.Color(0xffffff),
          clearcoat: 1,
          clearcoatRoughness: 0,
          envMapIntensity: 2.5,
          wireframe
        });
        
      case 'diamond':
        return new THREE.MeshPhysicalMaterial({
          map: texture,
          transparent: true,
          transmission: 0.98,
          thickness: 3,
          roughness: 0,
          metalness: 0,
          ior: 2.42,
          specularIntensity: 1,
          specularColor: new THREE.Color(0xffffff),
          clearcoat: 1,
          clearcoatRoughness: 0,
          envMapIntensity: 4,
          wireframe,
          iridescence: true,
          iridescenceIOR: 2.42,
          iridescenceThicknessRange: [200, 800]
        });
        
      case 'holographic':
        return new THREE.MeshPhysicalMaterial({
          map: texture,
          transparent: true,
          transmission: 0.7,
          thickness: 1,
          roughness: 0.3,
          metalness: 0.5,
          ior: 1.8,
          specularIntensity: 1,
          specularColor: new THREE.Color(specularColor),
          clearcoat: 0.8,
          clearcoatRoughness: 0.1,
          sheen: 0.6,
          sheenRoughness: 0.2,
          sheenColor: new THREE.Color(sheenColor),
          envMapIntensity: 2,
          wireframe,
          iridescence: true,
          iridescenceIOR: 2.0,
          iridescenceThicknessRange: [300, 600],
          emissive: emissiveColor,
          emissiveIntensity: 0.3
        });
        
      case 'neon':
        return new THREE.MeshPhysicalMaterial({
          map: texture,
          emissive: emissiveColor,
          emissiveIntensity: 2,
          roughness: 0.4,
          metalness: 0.2,
          specularIntensity: 0.5,
          specularColor: new THREE.Color(specularColor),
          clearcoat: 0.3,
          clearcoatRoughness: 0.3,
          sheen: 0.8,
          sheenRoughness: 0.2,
          sheenColor: new THREE.Color(sheenColor),
          envMapIntensity: 0.8,
          wireframe,
          transparent: true,
          opacity: 0.9
        });
        
      case 'plasma':
        return new THREE.MeshPhysicalMaterial({
          map: texture,
          emissive: emissiveColor,
          emissiveIntensity: 3,
          transparent: true,
          transmission: 0.4,
          thickness: 1.5,
          roughness: 0.2,
          metalness: 0.8,
          ior: 2.0,
          specularIntensity: 1.5,
          specularColor: new THREE.Color(specularColor),
          clearcoat: 0.6,
          clearcoatRoughness: 0.1,
          sheen: 1,
          sheenRoughness: 0,
          sheenColor: new THREE.Color(sheenColor),
          envMapIntensity: 1.5,
          wireframe,
          opacity: 0.8
        });
        
      default:
        return new THREE.MeshPhysicalMaterial({
          map: texture,
          roughness: roughness,
          metalness: metalness,
          specularIntensity: specularIntensity,
          specularColor: new THREE.Color(specularColor),
          clearcoat: clearcoat,
          clearcoatRoughness: clearcoatRoughness,
          sheen: sheen,
          sheenRoughness: sheenRoughness,
          sheenColor: new THREE.Color(sheenColor),
          envMapIntensity: 1,
          wireframe
        });
    }
  };

  // Dramatic animation functions with unique visual effects
  const animateSmooth = (object: THREE.Object3D, time: number) => {
    object.rotation.x += 0.005 * (10 / rotationSpeed);
    object.rotation.y += 0.01 * (10 / rotationSpeed);
    
    // Gentle floating effect
    object.position.y = Math.sin(time * 0.001) * 0.2;
  };

  const animateBounce = (object: THREE.Object3D, time: number) => {
    object.rotation.x += 0.005 * (10 / rotationSpeed);
    object.rotation.y += 0.01 * (10 / rotationSpeed);
    
    // Dramatic bouncing effect
    object.position.y = Math.abs(Math.sin(time * 0.003)) * 1.5;
    
    // Scaling effect on bounce
    const scale = 1 + Math.sin(time * 0.003) * 0.3;
    object.scale.set(scale, scale, scale);
  };

  const animateElastic = (object: THREE.Object3D, time: number) => {
    object.rotation.x += 0.005 * (10 / rotationSpeed);
    object.rotation.y += 0.01 * (10 / rotationSpeed);
    
    // Elastic deformation effect
    const elasticX = 1 + Math.sin(time * 0.004) * 0.4;
    const elasticY = 1 + Math.cos(time * 0.004) * 0.4;
    const elasticZ = 1 + Math.sin(time * 0.002) * 0.2;
    object.scale.set(elasticX, elasticY, elasticZ);
    
    // Wobble effect
    object.rotation.z = Math.sin(time * 0.005) * 0.2;
  };

  const animateLinear = (object: THREE.Object3D, time: number) => {
    // Fast, precise rotation
    object.rotation.x += 0.02 * (10 / rotationSpeed);
    object.rotation.y += 0.02 * (10 / rotationSpeed);
    
    // Sharp, angular movement
    object.position.x = Math.sin(time * 0.002) * 0.5;
    object.position.z = Math.cos(time * 0.002) * 0.5;
  };

  // Create dramatic particle system with theme integration
  const createParticleSystem = (count: number): THREE.Points => {
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const sizes = new Float32Array(count);

    const themeConfig = themes[theme];
    const baseColor = new THREE.Color(themeConfig.particles.color);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20;

      // Theme-based color variation
      const colorVariation = new THREE.Color();
      colorVariation.setHSL(
        baseColor.getHSL({}).h + (Math.random() - 0.5) * 0.1,
        baseColor.getHSL({}).s + (Math.random() - 0.5) * 0.2,
        baseColor.getHSL({}).l + (Math.random() - 0.5) * 0.3
      );

      colors[i * 3] = colorVariation.r;
      colors[i * 3 + 1] = colorVariation.g;
      colors[i * 3 + 2] = colorVariation.b;

      sizes[i] = themeConfig.particles.size * (0.5 + Math.random() * 0.5);
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

    const material = new THREE.PointsMaterial({
      size: themeConfig.particles.size,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true
    });

    return new THREE.Points(geometry, material);
  };

  useEffect(() => {
    if (!mountRef.current) return;

    // Initialize scene with theme-based background
    const scene = new THREE.Scene();
    const themeConfig = themes[theme];
    scene.background = new THREE.Color(backgroundColor);
    if (fogEnabled) {
      scene.fog = new THREE.FogExp2(themeConfig.fog.color, fogDensity);
    }
    sceneRef.current = scene;

    // Initialize camera
    const camera = new THREE.PerspectiveCamera(
      75,
      mountRef.current.clientWidth / mountRef.current.clientHeight,
      0.1,
      1000
    );
    camera.position.z = cameraDistance;
    cameraRef.current = camera;

    // Initialize premium renderer
    const renderer = new THREE.WebGLRenderer({ 
      antialias: true, 
      alpha: true,
      antialias: ambientOcclusion,
      powerPreference: "high-performance"
    });
    renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = showShadows;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    mountRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Add grid if enabled - theme-based colors
    if (showGrid) {
      const grid = new THREE.GridHelper(10, 40, new THREE.Color(themeConfig.primary), new THREE.Color(themeConfig.secondary));
      scene.add(grid);
      gridRef.current = grid;
    }

    // Dramatic theme-based lighting system that transforms the entire scene
    const ambientLight = new THREE.AmbientLight(
      themeConfig.lighting.ambient.color, 
      themeConfig.lighting.ambient.intensity * glowIntensity
    );
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(
      themeConfig.lighting.directional.color, 
      themeConfig.lighting.directional.intensity * glowIntensity
    );
    directionalLight.position.set(5, 5, 5);
    directionalLight.castShadow = showShadows;
    directionalLight.shadow.mapSize.width = 4096;
    directionalLight.shadow.mapSize.height = 4096;
    directionalLight.shadow.camera.near = 0.1;
    directionalLight.shadow.camera.far = 50;
    directionalLight.shadow.camera.left = -10;
    directionalLight.shadow.camera.right = 10;
    directionalLight.shadow.camera.top = 10;
    directionalLight.shadow.camera.bottom = -10;
    scene.add(directionalLight);

    const directionalLight2 = new THREE.DirectionalLight(
      themeConfig.lighting.point.color, 
      themeConfig.lighting.point.intensity * glowIntensity * 0.8
    );
    directionalLight2.position.set(-5, -5, -5);
    directionalLight2.castShadow = showShadows;
    scene.add(directionalLight2);

    const pointLight = new THREE.PointLight(
      themeConfig.lighting.point.color, 
      themeConfig.lighting.point.intensity * glowIntensity, 
      100
    );
    pointLight.position.set(0, 0, 10);
    pointLight.castShadow = showShadows;
    scene.add(pointLight);

    const pointLight2 = new THREE.PointLight(
      themeConfig.secondary, 
      themeConfig.lighting.point.intensity * glowIntensity * 0.6, 
      100
    );
    pointLight2.position.set(-10, 10, 10);
    scene.add(pointLight2);

    const pointLight3 = new THREE.PointLight(
      themeConfig.accent, 
      themeConfig.lighting.point.intensity * glowIntensity * 0.6, 
      100
    );
    pointLight3.position.set(10, -10, 10);
    scene.add(pointLight3);

    const rimLight = new THREE.PointLight(
      themeConfig.lighting.rim.color, 
      themeConfig.lighting.rim.intensity * glowIntensity, 
      100
    );
    rimLight.position.set(0, 0, -10);
    scene.add(rimLight);

    // Create ultra-high quality code textures with theme colors
    const htmlTexture = createCodeTexture(codeFiles.html, themeConfig.primary);
    const cssTexture = createCodeTexture(codeFiles.css, themeConfig.secondary);
    const jsTexture = createCodeTexture(codeFiles.js, themeConfig.accent);

    // Create dramatic materials with theme integration
    const materials = [
      createPremiumMaterial(htmlTexture, themeConfig.primary),
      createPremiumMaterial(cssTexture, themeConfig.secondary),
      createPremiumMaterial(jsTexture, themeConfig.accent),
      createPremiumMaterial(htmlTexture, themeConfig.primary),
      createPremiumMaterial(cssTexture, themeConfig.secondary),
      createPremiumMaterial(jsTexture, themeConfig.accent)
    ];

    // Create shapes based on selection
    const combinedCode = `${codeFiles.html}\n\n${codeFiles.css}\n\n${codeFiles.js}`;
    
    // Cube with dramatic geometry variations
    if (shape === 'cube' || shape === 'both') {
      const cubeGeometry = new THREE.BoxGeometry(2 * shapeSize, 2 * shapeSize, 2 * shapeSize);
      
      // Enhanced cube with beveled edges
      if (materialType === 'chrome' || materialType === 'diamond') {
        const bevelSize = 0.1 * shapeSize;
        const bevelSegments = 8;
        // Add bevel effect by modifying vertices
        const positions = cubeGeometry.attributes.position;
        for (let i = 0; i < positions.count; i++) {
          const x = positions.getX(i);
          const y = positions.getY(i);
          const z = positions.getZ(i);
          
          // Apply bevel to edges
          if (Math.abs(x) > 0.9 * shapeSize || Math.abs(y) > 0.9 * shapeSize || Math.abs(z) > 0.9 * shapeSize) {
            const length = Math.sqrt(x*x + y*y + z*z);
            const scale = 1 + bevelSize * (1 - Math.abs(x) / (shapeSize * Math.sqrt(3)));
            positions.setXYZ(i, x * scale, y * scale, z * scale);
          }
        }
        positions.needsUpdate = true;
      }
      
      const cube = new THREE.Mesh(cubeGeometry, materials);
      cube.position.x = shape === 'both' ? -1.5 * shapeSize : 0;
      cube.castShadow = showShadows;
      cube.receiveShadow = showShadows;
      scene.add(cube);
      cubeRef.current = cube;
    }

    // Sphere with enhanced geometry
    if (shape === 'sphere' || shape === 'both') {
      let sphereGeometry;
      
      // Different sphere geometries based on material type
      if (materialType === 'crystal' || materialType === 'diamond') {
        // Faceted sphere for crystal materials
        sphereGeometry = new THREE.IcosahedronGeometry(1.2 * shapeSize, 2);
      } else if (materialType === 'plasma' || materialType === 'neon') {
        // High-poly sphere for energy materials
        sphereGeometry = new THREE.SphereGeometry(1.2 * shapeSize, 128, 128);
      } else {
        // Standard sphere
        sphereGeometry = new THREE.SphereGeometry(1.2 * shapeSize, 64, 64);
      }
      
      const sphereMaterial = createPremiumMaterial(
        createCodeTexture(combinedCode, themeConfig.primary), 
        themeConfig.primary
      );
      const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
      sphere.position.x = shape === 'both' ? 1.5 * shapeSize : 0;
      sphere.castShadow = showShadows;
      sphere.receiveShadow = showShadows;
      scene.add(sphere);
      sphereRef.current = sphere;
    }

    // Torus with dynamic geometry
    if (shape === 'torus') {
      let torusGeometry;
      
      // Different torus geometries based on material
      if (materialType === 'holographic' || materialType === 'neon') {
        // Thin, glowing torus
        torusGeometry = new THREE.TorusGeometry(1.5 * shapeSize, 0.2 * shapeSize, 48, 200);
      } else if (materialType === 'platinum' || materialType === 'gold') {
        // Thick, substantial torus
        torusGeometry = new THREE.TorusGeometry(1.5 * shapeSize, 0.8 * shapeSize, 16, 100);
      } else {
        // Standard torus
        torusGeometry = new THREE.TorusGeometry(1.5 * shapeSize, 0.5 * shapeSize, 32, 200);
      }
      
      const torusMaterial = createPremiumMaterial(
        createCodeTexture(combinedCode, themeConfig.primary), 
        themeConfig.primary
      );
      const torus = new THREE.Mesh(torusGeometry, torusMaterial);
      torus.castShadow = showShadows;
      torus.receiveShadow = showShadows;
      scene.add(torus);
      torusRef.current = torus;
    }

    // Pyramid with enhanced geometry
    if (shape === 'pyramid') {
      let pyramidGeometry;
      
      // Different pyramid geometries based on theme
      if (theme === 'egyptian' || materialType === 'gold') {
        // Classic Egyptian pyramid
        pyramidGeometry = new THREE.ConeGeometry(1.5 * shapeSize, 2.5 * shapeSize, 4);
      } else if (theme === 'cyberpunk' || materialType === 'chrome') {
        // Sharp, angular pyramid
        pyramidGeometry = new THREE.ConeGeometry(1.2 * shapeSize, 2 * shapeSize, 4);
        // Sharpen the apex
        const positions = pyramidGeometry.attributes.position;
        for (let i = 0; i < positions.count; i++) {
          if (positions.getY(i) > 1.8 * shapeSize) {
            positions.setY(i, 2.2 * shapeSize);
          }
        }
        positions.needsUpdate = true;
      } else {
        // Standard pyramid
        pyramidGeometry = new THREE.ConeGeometry(1.5 * shapeSize, 2 * shapeSize, 4);
      }
      
      const pyramidMaterial = createPremiumMaterial(
        createCodeTexture(combinedCode, themeConfig.secondary), 
        themeConfig.secondary
      );
      const pyramid = new THREE.Mesh(pyramidGeometry, pyramidMaterial);
      pyramid.castShadow = showShadows;
      pyramid.receiveShadow = showShadows;
      scene.add(pyramid);
      pyramidRef.current = pyramid;
    }

    // Cylinder with enhanced geometry
    if (shape === 'cylinder') {
      let cylinderGeometry;
      
      // Different cylinder geometries based on material
      if (materialType === 'glass' || materialType === 'crystal') {
        // Elegant, thin cylinder
        cylinderGeometry = new THREE.CylinderGeometry(0.8 * shapeSize, 0.8 * shapeSize, 2.5 * shapeSize, 48);
      } else if (materialType === 'plasma' || materialType === 'neon') {
        // Energy core cylinder
        cylinderGeometry = new THREE.CylinderGeometry(1 * shapeSize, 1.2 * shapeSize, 2 * shapeSize, 32);
      } else {
        // Standard cylinder
        cylinderGeometry = new THREE.CylinderGeometry(1 * shapeSize, 1 * shapeSize, 2 * shapeSize, 32);
      }
      
      const cylinderMaterial = createPremiumMaterial(
        createCodeTexture(combinedCode, themeConfig.accent), 
        themeConfig.accent
      );
      const cylinder = new THREE.Mesh(cylinderGeometry, cylinderMaterial);
      cylinder.castShadow = showShadows;
      cylinder.receiveShadow = showShadows;
      scene.add(cylinder);
      cylinderRef.current = cylinder;
    }

    // Add particle system
    if (particleCount > 0) {
      const particles = createParticleSystem(particleCount);
      scene.add(particles);
      particlesRef.current = particles;
    }

    // Mouse interaction with zoom
    const handleMouseDown = () => {
      isDraggingRef.current = true;
    };

    const handleMouseUp = () => {
      isDraggingRef.current = false;
    };

    const handleMouseMove = (event: MouseEvent) => {
      if (!mountRef.current) return;
      
      const rect = mountRef.current.getBoundingClientRect();
      mouseRef.current.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouseRef.current.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

      if (isDraggingRef.current) {
        const rotationSpeed = 0.02;
        if (cubeRef.current) {
          cubeRef.current.rotation.y += mouseRef.current.x * rotationSpeed;
          cubeRef.current.rotation.x += mouseRef.current.y * rotationSpeed;
        }
        if (sphereRef.current) {
          sphereRef.current.rotation.y += mouseRef.current.x * rotationSpeed;
          sphereRef.current.rotation.x += mouseRef.current.y * rotationSpeed;
        }
        if (torusRef.current) {
          torusRef.current.rotation.y += mouseRef.current.x * rotationSpeed;
          torusRef.current.rotation.x += mouseRef.current.y * rotationSpeed;
        }
        if (pyramidRef.current) {
          pyramidRef.current.rotation.y += mouseRef.current.x * rotationSpeed;
          pyramidRef.current.rotation.x += mouseRef.current.y * rotationSpeed;
        }
        if (cylinderRef.current) {
          cylinderRef.current.rotation.y += mouseRef.current.x * rotationSpeed;
          cylinderRef.current.rotation.x += mouseRef.current.y * rotationSpeed;
        }
      }
    };

    const handleWheel = (event: WheelEvent) => {
      // Only prevent default if we're actually handling the zoom
      if (Math.abs(event.deltaY) > 0) {
        event.preventDefault();
      }
      
      // Simple, reliable zoom
      const zoomAmount = event.deltaY * 0.005; // Slower zoom for better control
      cameraDistanceRef.current += zoomAmount;
      
      // Safe zoom range
      cameraDistanceRef.current = Math.max(3, Math.min(15, cameraDistanceRef.current));
      
      if (cameraRef.current) {
        cameraRef.current.position.z = cameraDistanceRef.current;
        // Don't modify near plane dynamically to avoid rendering issues
      }
    };

    mountRef.current.addEventListener('mousedown', handleMouseDown);
    mountRef.current.addEventListener('wheel', handleWheel);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('mousemove', handleMouseMove);

    // Enhanced animation loop with dramatic effects
    let startTime = Date.now();
    const animate = () => {
      animationRef.current = requestAnimationFrame(animate);
      
      const currentTime = Date.now() - startTime;
      const animateFunc = {
        smooth: animateSmooth,
        bounce: animateBounce,
        elastic: animateElastic,
        linear: animateLinear
      }[animationStyle];

      if (autoRotate) {
        if (cubeRef.current) animateFunc(cubeRef.current, currentTime);
        if (sphereRef.current) animateFunc(sphereRef.current, currentTime);
        if (torusRef.current) animateFunc(torusRef.current, currentTime);
        if (pyramidRef.current) animateFunc(pyramidRef.current, currentTime);
        if (cylinderRef.current) animateFunc(cylinderRef.current, currentTime);
      }

      // Dramatic particle animation with theme-based effects
      if (particlesRef.current) {
        particlesRef.current.rotation.y += 0.001 * particleSpeed * themes[theme].particles.speed;
        particlesRef.current.rotation.x += 0.0005 * particleSpeed * themes[theme].particles.speed;
        
        // Pulsing effect based on glow intensity
        const scale = 1 + Math.sin(currentTime * 0.002) * 0.1 * glowIntensity;
        particlesRef.current.scale.set(scale, scale, scale);
      }

      // Dynamic lighting effects
      if (glowIntensity > 0.5) {
        const intensity = themeConfig.lighting.point.intensity * glowIntensity * (1 + Math.sin(currentTime * 0.003) * 0.3);
        if (pointLight) pointLight.intensity = intensity;
      }

      renderer.render(scene, camera);
    };
    animate();

    // Handle resize
    const handleResize = () => {
      if (!mountRef.current || !camera || !renderer) return;
      camera.aspect = mountRef.current.clientWidth / mountRef.current.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('mousemove', handleMouseMove);
      if (mountRef.current) {
        mountRef.current.removeEventListener('mousedown', handleMouseDown);
      }
      if (mountRef.current && renderer) {
        mountRef.current.removeChild(renderer.domElement);
      }
      renderer?.dispose();
    };
  }, [shape, codeFiles, theme, rotationSpeed, autoRotate, wireframe, animationStyle, glowIntensity, particleCount, showGrid, showShadows, cameraDistance, shapeSize, particleSpeed, backgroundColor, codeFontSize, codeLineHeight, ambientOcclusion, reflections, fogEnabled, fogDensity, materialType, subsurfaceScattering, iridescence, metalness, roughness, transmission, thickness, ior, specularIntensity, specularColor, emissiveIntensity, clearcoat, clearcoatRoughness, sheen, sheenRoughness, sheenColor]);

  return <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />;
};

export default function CodeVisualization3D() {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState<Template>('portfolio');
  const [selectedTheme, setSelectedTheme] = useState<Theme>('ocean');
  const [shape, setShape] = useState<Shape>('both');
  const [rotationSpeed, setRotationSpeed] = useState([10]);
  const [autoRotate, setAutoRotate] = useState(true);
  const [wireframe, setWireframe] = useState(false);
  const [animationStyle, setAnimationStyle] = useState<AnimationStyle>('smooth');
  const [glowIntensity, setGlowIntensity] = useState([0.5]);
  const [particleCount, setParticleCount] = useState([50]);
  const [showGrid, setShowGrid] = useState(true);
  const [showShadows, setShowShadows] = useState(true);
  const [cameraDistance, setCameraDistance] = useState([6]);
  const [shapeSize, setShapeSize] = useState([1]);
  const [particleSpeed, setParticleSpeed] = useState([1]);
  const [backgroundColor, setBackgroundColor] = useState('#ffffff');
  const [codeFontSize, setCodeFontSize] = useState([14]);
  const [codeLineHeight, setCodeLineHeight] = useState([18]);
  const [ambientOcclusion, setAmbientOcclusion] = useState(true);
  const [reflections, setReflections] = useState(true);
  const [fogEnabled, setFogEnabled] = useState(false);
  const [fogDensity, setFogDensity] = useState([0.01]);
  const [materialType, setMaterialType] = useState<MaterialType>('standard');
  const [subsurfaceScattering, setSubsurfaceScattering] = useState(false);
  const [iridescence, setIridescence] = useState(false);
  const [metalness, setMetalness] = useState([0.5]);
  const [roughness, setRoughness] = useState([0.5]);
  const [transmission, setTransmission] = useState([0]);
  const [thickness, setThickness] = useState([0.5]);
  const [ior, setIor] = useState([1.5]);
  const [specularIntensity, setSpecularIntensity] = useState([1]);
  const [specularColor, setSpecularColor] = useState('#ffffff');
  const [emissiveIntensity, setEmissiveIntensity] = useState([0.2]);
  const [clearcoat, setClearcoat] = useState([0]);
  const [clearcoatRoughness, setClearcoatRoughness] = useState([0]);
  const [sheen, setSheen] = useState([0]);
  const [sheenRoughness, setSheenRoughness] = useState([0]);
  const [sheenColor, setSheenColor] = useState('#ffffff');
  const [codeFiles, setCodeFiles] = useState({
    html: '<!-- HTML will be generated here -->',
    css: '/* CSS will be generated here */',
    js: '// JavaScript will be generated here'
  });

  // Sample code for initial display
  const sampleCode = {
    html: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>3D Code Visualization</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <div id="app">
        <header>
            <h1>3D Code Visualization</h1>
        </header>
        <main>
            <section class="hero">
                <canvas id="canvas"></canvas>
            </section>
        </main>
    </div>
    <script src="app.js"></script>
</body>
</html>`,
    css: `* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: 'Inter', sans-serif;
    background: #0f172a;
    color: #e2e8f0;
    overflow: hidden;
}

.hero {
    height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
}

#canvas {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
}`,
    js: `// 3D Visualization Engine
class Visualization3D {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.particles = [];
        this.init();
    }

    init() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
        
        // Create particle system
        for (let i = 0; i < 100; i++) {
            this.particles.push({
                x: Math.random() * this.canvas.width,
                y: Math.random() * this.canvas.height,
                z: Math.random() * 1000,
                vx: (Math.random() - 0.5) * 2,
                vy: (Math.random() - 0.5) * 2,
                color: \`hsl(\${Math.random() * 60 + 200}, 70%, 60%)\`
            });
        }
        
        this.animate();
    }

    animate() {
        this.ctx.fillStyle = 'rgba(15, 23, 42, 0.1)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.particles.forEach(particle => {
            particle.x += particle.vx;
            particle.y += particle.vy;
            
            if (particle.x < 0 || particle.x > this.canvas.width) particle.vx *= -1;
            if (particle.y < 0 || particle.y > this.canvas.height) particle.vy *= -1;
            
            this.ctx.fillStyle = particle.color;
            this.ctx.beginPath();
            this.ctx.arc(particle.x, particle.y, 2, 0, Math.PI * 2);
            this.ctx.fill();
        });
        
        requestAnimationFrame(() => this.animate());
    }
}

// Initialize when DOM loads
document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('canvas');
    if (canvas) {
        new Visualization3D(canvas);
    }
});`
  };

  useEffect(() => {
    setCodeFiles(sampleCode);
  }, []);

  const handleGenerate = async () => {
    if (isGenerating) return;
    
    setIsGenerating(true);
    
    try {
      const response = await fetch('/api/generate-code', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          prompt: selectedTemplate === 'custom' ? prompt : templates[selectedTemplate].prompt 
        }),
      });

      if (response.ok) {
        const generatedCode = await response.json();
        setCodeFiles({
          html: generatedCode.html || sampleCode.html,
          css: generatedCode.css || sampleCode.css,
          js: generatedCode.js || sampleCode.js
        });
      }
    } catch (error) {
      console.error('Generation failed:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleTemplateChange = (template: Template) => {
    setSelectedTemplate(template);
    if (template !== 'custom') {
      setPrompt(templates[template].prompt);
    }
  };

  return (
    <div className="min-h-screen p-4" style={{ background: '#ffffff' }}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-light mb-4 text-gray-900 tracking-wide">
            3D CODE VISUALIZATION
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Generate and visualize code in true 3D space with interactive rendering
          </p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 mb-8">
          {/* Controls Panel */}
          <Card className="bg-white border-gray-200 shadow-lg lg:col-span-1">
            <CardHeader>
              <CardTitle className="text-gray-900 text-sm font-light tracking-wide">
                ADVANCED CONTROLS
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6 max-h-[800px] overflow-y-auto">
              {/* Template Section */}
              <div>
                <Label className="text-gray-700 text-xs uppercase tracking-wide mb-2 block">
                  Template
                </Label>
                <Select value={selectedTemplate} onValueChange={handleTemplateChange}>
                  <SelectTrigger className="bg-gray-50 border-gray-300 text-gray-800 text-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(templates).map(([key, template]) => (
                      <SelectItem key={key} value={key} className="text-gray-800">
                        {template.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <p className="text-gray-500 text-xs mt-1">
                  {templates[selectedTemplate].description}
                </p>
              </div>

              {selectedTemplate === 'custom' && (
                <div>
                  <Label className="text-gray-700 text-xs uppercase tracking-wide mb-2 block">
                    Custom Prompt
                  </Label>
                  <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="Describe the code you want to generate..."
                    className="w-full p-3 bg-gray-50 border border-gray-300 text-gray-800 text-xs rounded-md resize-none h-20"
                  />
                </div>
              )}

              {/* Theme Section */}
              <div>
                <Label className="text-gray-700 text-xs uppercase tracking-wide mb-2 block">
                  Theme
                </Label>
                <Select value={selectedTheme} onValueChange={(value: Theme) => setSelectedTheme(value)}>
                  <SelectTrigger className="bg-gray-50 border-gray-300 text-gray-800 text-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(themes).map(([key, theme]) => (
                      <SelectItem key={key} value={key} className="text-gray-800">
                        {theme.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <p className="text-gray-500 text-xs mt-1">
                  {themes[selectedTheme].description}
                </p>
              </div>

              {/* Shape Section */}
              <div>
                <Label className="text-gray-700 text-xs uppercase tracking-wide mb-2 block">
                  3D Shape
                </Label>
                <Select value={shape} onValueChange={(value: Shape) => setShape(value)}>
                  <SelectTrigger className="bg-gray-50 border-gray-300 text-gray-800 text-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="cube" className="text-gray-800">Cube</SelectItem>
                    <SelectItem value="sphere" className="text-gray-800">Sphere</SelectItem>
                    <SelectItem value="both" className="text-gray-800">Both</SelectItem>
                    <SelectItem value="torus" className="text-gray-800">Torus</SelectItem>
                    <SelectItem value="pyramid" className="text-gray-800">Pyramid</SelectItem>
                    <SelectItem value="cylinder" className="text-gray-800">Cylinder</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Material Type Section */}
              <div>
                <Label className="text-gray-700 text-xs uppercase tracking-wide mb-2 block">
                  Premium Material
                </Label>
                <Select value={materialType} onValueChange={(value: MaterialType) => setMaterialType(value)}>
                  <SelectTrigger className="bg-gray-50 border-gray-300 text-gray-800 text-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="standard" className="text-gray-800">Standard</SelectItem>
                    <SelectItem value="glass" className="text-gray-800">Glass</SelectItem>
                    <SelectItem value="crystal" className="text-gray-800">Crystal</SelectItem>
                    <SelectItem value="platinum" className="text-gray-800">Platinum</SelectItem>
                    <SelectItem value="gold" className="text-gray-800">Gold</SelectItem>
                    <SelectItem value="chrome" className="text-gray-800">Chrome</SelectItem>
                    <SelectItem value="diamond" className="text-gray-800">Diamond</SelectItem>
                    <SelectItem value="holographic" className="text-gray-800">Holographic</SelectItem>
                    <SelectItem value="neon" className="text-gray-800">Neon</SelectItem>
                    <SelectItem value="plasma" className="text-gray-800">Plasma</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Animation Controls */}
              <div>
                <Label className="text-gray-700 text-xs uppercase tracking-wide mb-2 block">
                  Animation Style
                </Label>
                <Select value={animationStyle} onValueChange={(value: AnimationStyle) => setAnimationStyle(value)}>
                  <SelectTrigger className="bg-gray-50 border-gray-300 text-gray-800 text-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="smooth" className="text-gray-800">Smooth</SelectItem>
                    <SelectItem value="bounce" className="text-gray-800">Bounce</SelectItem>
                    <SelectItem value="elastic" className="text-gray-800">Elastic</SelectItem>
                    <SelectItem value="linear" className="text-gray-800">Linear</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Sliders */}
              <div className="space-y-4">
                <div>
                  <Label className="text-gray-700 text-xs uppercase tracking-wide mb-2 block">
                    Rotation Speed: {rotationSpeed[0]}s
                  </Label>
                  <Slider
                    value={rotationSpeed}
                    onValueChange={setRotationSpeed}
                    max={30}
                    min={1}
                    step={1}
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label className="text-gray-700 text-xs uppercase tracking-wide mb-2 block">
                    Glow Intensity: {glowIntensity[0].toFixed(1)}
                  </Label>
                  <Slider
                    value={glowIntensity}
                    onValueChange={setGlowIntensity}
                    max={2}
                    min={0}
                    step={0.1}
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label className="text-gray-700 text-xs uppercase tracking-wide mb-2 block">
                    Particle Count: {particleCount[0]}
                  </Label>
                  <Slider
                    value={particleCount}
                    onValueChange={setParticleCount}
                    max={200}
                    min={0}
                    step={10}
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label className="text-gray-700 text-xs uppercase tracking-wide mb-2 block">
                    Camera Distance: {cameraDistance[0]}
                  </Label>
                  <Slider
                    value={cameraDistance}
                    onValueChange={setCameraDistance}
                    max={15}
                    min={3}
                    step={0.5}
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label className="text-gray-700 text-xs uppercase tracking-wide mb-2 block">
                    Shape Size: {shapeSize[0].toFixed(1)}
                  </Label>
                  <Slider
                    value={shapeSize}
                    onValueChange={setShapeSize}
                    max={3}
                    min={0.5}
                    step={0.1}
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label className="text-gray-700 text-xs uppercase tracking-wide mb-2 block">
                    Particle Speed: {particleSpeed[0].toFixed(1)}
                  </Label>
                  <Slider
                    value={particleSpeed}
                    onValueChange={setParticleSpeed}
                    max={5}
                    min={0}
                    step={0.1}
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label className="text-gray-700 text-xs uppercase tracking-wide mb-2 block">
                    Code Font Size: {codeFontSize[0]}px
                  </Label>
                  <Slider
                    value={codeFontSize}
                    onValueChange={setCodeFontSize}
                    max={24}
                    min={8}
                    step={1}
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label className="text-gray-700 text-xs uppercase tracking-wide mb-2 block">
                    Code Line Height: {codeLineHeight[0]}px
                  </Label>
                  <Slider
                    value={codeLineHeight}
                    onValueChange={setCodeLineHeight}
                    max={30}
                    min={12}
                    step={1}
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label className="text-gray-700 text-xs uppercase tracking-wide mb-2 block">
                    Background Color
                  </Label>
                  <Input
                    type="color"
                    value={backgroundColor}
                    onChange={(e) => setBackgroundColor(e.target.value)}
                    className="w-full h-8 bg-gray-50 border-gray-300"
                  />
                </div>

                {fogEnabled && (
                  <div>
                    <Label className="text-gray-700 text-xs uppercase tracking-wide mb-2 block">
                      Fog Density: {fogDensity[0].toFixed(3)}
                    </Label>
                    <Slider
                      value={fogDensity}
                      onValueChange={setFogDensity}
                      max={0.1}
                      min={0.001}
                      step={0.001}
                      className="mt-2"
                    />
                  </div>
                )}
              </div>

              {/* Advanced Material Properties */}
              <div className="space-y-4">
                <div className="text-gray-700 text-xs uppercase tracking-wide mb-2 font-semibold">
                  Advanced Material Properties
                </div>
                
                <div>
                  <Label className="text-gray-700 text-xs uppercase tracking-wide mb-2 block">
                    Metalness: {metalness[0].toFixed(2)}
                  </Label>
                  <Slider
                    value={metalness}
                    onValueChange={setMetalness}
                    max={1}
                    min={0}
                    step={0.01}
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label className="text-gray-700 text-xs uppercase tracking-wide mb-2 block">
                    Roughness: {roughness[0].toFixed(2)}
                  </Label>
                  <Slider
                    value={roughness}
                    onValueChange={setRoughness}
                    max={1}
                    min={0}
                    step={0.01}
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label className="text-gray-700 text-xs uppercase tracking-wide mb-2 block">
                    Transmission: {transmission[0].toFixed(2)}
                  </Label>
                  <Slider
                    value={transmission}
                    onValueChange={setTransmission}
                    max={1}
                    min={0}
                    step={0.01}
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label className="text-gray-700 text-xs uppercase tracking-wide mb-2 block">
                    Thickness: {thickness[0].toFixed(2)}
                  </Label>
                  <Slider
                    value={thickness}
                    onValueChange={setThickness}
                    max={2}
                    min={0}
                    step={0.01}
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label className="text-gray-700 text-xs uppercase tracking-wide mb-2 block">
                    IOR: {ior[0].toFixed(2)}
                  </Label>
                  <Slider
                    value={ior}
                    onValueChange={setIor}
                    max={3}
                    min={1}
                    step={0.01}
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label className="text-gray-700 text-xs uppercase tracking-wide mb-2 block">
                    Specular Intensity: {specularIntensity[0].toFixed(2)}
                  </Label>
                  <Slider
                    value={specularIntensity}
                    onValueChange={setSpecularIntensity}
                    max={2}
                    min={0}
                    step={0.01}
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label className="text-gray-700 text-xs uppercase tracking-wide mb-2 block">
                    Emissive Intensity: {emissiveIntensity[0].toFixed(2)}
                  </Label>
                  <Slider
                    value={emissiveIntensity}
                    onValueChange={setEmissiveIntensity}
                    max={2}
                    min={0}
                    step={0.01}
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label className="text-gray-700 text-xs uppercase tracking-wide mb-2 block">
                    Clearcoat: {clearcoat[0].toFixed(2)}
                  </Label>
                  <Slider
                    value={clearcoat}
                    onValueChange={setClearcoat}
                    max={1}
                    min={0}
                    step={0.01}
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label className="text-gray-700 text-xs uppercase tracking-wide mb-2 block">
                    Sheen: {sheen[0].toFixed(2)}
                  </Label>
                  <Slider
                    value={sheen}
                    onValueChange={setSheen}
                    max={1}
                    min={0}
                    step={0.01}
                    className="mt-2"
                  />
                </div>
              </div>

              {/* Advanced Toggle Switches */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label className="text-gray-700 text-xs uppercase tracking-wide">
                    Auto Rotate
                  </Label>
                  <Switch
                    checked={autoRotate}
                    onCheckedChange={setAutoRotate}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <Label className="text-gray-700 text-xs uppercase tracking-wide">
                    Wireframe
                  </Label>
                  <Switch
                    checked={wireframe}
                    onCheckedChange={setWireframe}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <Label className="text-gray-700 text-xs uppercase tracking-wide">
                    Show Grid
                  </Label>
                  <Switch
                    checked={showGrid}
                    onCheckedChange={setShowGrid}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <Label className="text-gray-700 text-xs uppercase tracking-wide">
                    Show Shadows
                  </Label>
                  <Switch
                    checked={showShadows}
                    onCheckedChange={setShowShadows}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <Label className="text-gray-700 text-xs uppercase tracking-wide">
                    Ambient Occlusion
                  </Label>
                  <Switch
                    checked={ambientOcclusion}
                    onCheckedChange={setAmbientOcclusion}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <Label className="text-gray-700 text-xs uppercase tracking-wide">
                    Reflections
                  </Label>
                  <Switch
                    checked={reflections}
                    onCheckedChange={setReflections}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <Label className="text-gray-700 text-xs uppercase tracking-wide">
                    Fog Effect
                  </Label>
                  <Switch
                    checked={fogEnabled}
                    onCheckedChange={setFogEnabled}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <Label className="text-gray-700 text-xs uppercase tracking-wide">
                    Subsurface Scattering
                  </Label>
                  <Switch
                    checked={subsurfaceScattering}
                    onCheckedChange={setSubsurfaceScattering}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <Label className="text-gray-700 text-xs uppercase tracking-wide">
                    Iridescence
                  </Label>
                  <Switch
                    checked={iridescence}
                    onCheckedChange={setIridescence}
                  />
                </div>
              </div>

              {/* Generate Button */}
              <Button 
                onClick={handleGenerate}
                disabled={isGenerating}
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white text-xs uppercase tracking-wide transition-all transform hover:scale-105"
              >
                {isGenerating ? 'GENERATING...' : 'GENERATE CODE'}
              </Button>
            </CardContent>
          </Card>

          {/* 3D Visualization */}
          <div className="lg:col-span-3">
            <Card className="bg-white border-gray-200 shadow-lg h-[600px]">
              <CardContent className="p-0 h-full">
                <ThreeDScene
                  shape={shape}
                  codeFiles={codeFiles}
                  theme={selectedTheme}
                  rotationSpeed={rotationSpeed[0]}
                  autoRotate={autoRotate}
                  wireframe={wireframe}
                  animationStyle={animationStyle}
                  glowIntensity={glowIntensity[0]}
                  particleCount={particleCount[0]}
                  showGrid={showGrid}
                  showShadows={showShadows}
                  cameraDistance={cameraDistance[0]}
                  shapeSize={shapeSize[0]}
                  particleSpeed={particleSpeed[0]}
                  backgroundColor={backgroundColor}
                  codeFontSize={codeFontSize[0]}
                  codeLineHeight={codeLineHeight[0]}
                  ambientOcclusion={ambientOcclusion}
                  reflections={reflections}
                  fogEnabled={fogEnabled}
                  fogDensity={fogDensity[0]}
                  materialType={materialType}
                  subsurfaceScattering={subsurfaceScattering}
                  iridescence={iridescence}
                  metalness={metalness[0]}
                  roughness={roughness[0]}
                  transmission={transmission[0]}
                  thickness={thickness[0]}
                  ior={ior[0]}
                  specularIntensity={specularIntensity[0]}
                  specularColor={specularColor}
                  emissiveIntensity={emissiveIntensity[0]}
                  clearcoat={clearcoat[0]}
                  clearcoatRoughness={clearcoatRoughness[0]}
                  sheen={sheen[0]}
                  sheenRoughness={sheenRoughness[0]}
                  sheenColor={sheenColor}
                />
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Code Display - Console Quality */}
        <Card className="bg-slate-900 border-slate-800">
          <CardHeader>
            <CardTitle className="text-white text-sm font-light tracking-wide flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              CONSOLE OUTPUT
              <span className="text-slate-500 text-xs ml-auto">2048x2048px • HDR</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="html" className="w-full">
              <TabsList className="bg-slate-800 border border-slate-700">
                <TabsTrigger value="html" className="text-slate-300 data-[state=active]:text-white data-[state=active]:bg-slate-700">
                  HTML
                </TabsTrigger>
                <TabsTrigger value="css" className="text-slate-300 data-[state=active]:text-white data-[state=active]:bg-slate-700">
                  CSS
                </TabsTrigger>
                <TabsTrigger value="js" className="text-slate-300 data-[state=active]:text-white data-[state=active]:bg-slate-700">
                  JAVASCRIPT
                </TabsTrigger>
              </TabsList>
              
              <TabsContent value="html" className="mt-4">
                <div className="bg-black border border-slate-700 rounded-lg overflow-hidden">
                  <div className="bg-slate-900 px-4 py-2 border-b border-slate-700 flex items-center gap-2">
                    <span className="text-green-400 text-xs font-mono">index.html</span>
                    <span className="text-slate-500 text-xs">• UTF-8</span>
                    <span className="text-slate-500 text-xs ml-auto">Line 1-50</span>
                  </div>
                  <pre className="bg-black p-6 overflow-x-auto text-xs text-slate-300 font-mono max-h-96 overflow-y-auto leading-relaxed">
                    <code className="text-green-400">{codeFiles.html}</code>
                  </pre>
                </div>
              </TabsContent>
              
              <TabsContent value="css" className="mt-4">
                <div className="bg-black border border-slate-700 rounded-lg overflow-hidden">
                  <div className="bg-slate-900 px-4 py-2 border-b border-slate-700 flex items-center gap-2">
                    <span className="text-blue-400 text-xs font-mono">styles.css</span>
                    <span className="text-slate-500 text-xs">• UTF-8</span>
                    <span className="text-slate-500 text-xs ml-auto">Line 1-50</span>
                  </div>
                  <pre className="bg-black p-6 overflow-x-auto text-xs text-slate-300 font-mono max-h-96 overflow-y-auto leading-relaxed">
                    <code className="text-blue-400">{codeFiles.css}</code>
                  </pre>
                </div>
              </TabsContent>
              
              <TabsContent value="js" className="mt-4">
                <div className="bg-black border border-slate-700 rounded-lg overflow-hidden">
                  <div className="bg-slate-900 px-4 py-2 border-b border-slate-700 flex items-center gap-2">
                    <span className="text-yellow-400 text-xs font-mono">app.js</span>
                    <span className="text-slate-500 text-xs">• UTF-8</span>
                    <span className="text-slate-500 text-xs ml-auto">Line 1-50</span>
                  </div>
                  <pre className="bg-black p-6 overflow-x-auto text-xs text-slate-300 font-mono max-h-96 overflow-y-auto leading-relaxed">
                    <code className="text-yellow-400">{codeFiles.js}</code>
                  </pre>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}