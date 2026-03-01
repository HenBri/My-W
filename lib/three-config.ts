// Three.js configuration to prevent SSR issues and optimize performance
import { WebGLRenderer } from 'three';

export function optimizeThreeRenderer(renderer: WebGLRenderer) {
  // Disable extensions that might cause SSR issues
  renderer.xr.enabled = false;
  
  // Optimize for mobile
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  
  // Enable antialiasing
  renderer.antialias = true;
}

// Prevent Three.js from logging warnings in production
if (typeof window !== 'undefined' && process.env.NODE_ENV === 'production') {
  console.warn = () => {};
}
