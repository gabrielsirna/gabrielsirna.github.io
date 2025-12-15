// Animation utilities and effects
class AnimationEngine {
  constructor() {
    this.observers = [];
    this.setupIntersectionObserver();
  }
  
  setupIntersectionObserver() {
    // Intersection Observer for scroll animations
    this.scrollObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = parseFloat(entry.target.dataset.delay) || 0;
            setTimeout(() => {
              entry.target.classList.add('animate');
            }, delay * 100);
            this.scrollObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      }
    );
    
    // Observe all elements with animate-on-scroll class
    document.addEventListener('DOMContentLoaded', () => {
      this.observeScrollElements();
    });
  }
  
  observeScrollElements() {
    const elements = document.querySelectorAll('.animate-on-scroll');
    elements.forEach((el) => {
      this.scrollObserver.observe(el);
    });
  }
  
  // Ripple effect for buttons
  createRipple(event) {
    const button = event.currentTarget;
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    const ripple = document.createElement('span');
    ripple.className = 'ripple';
    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    
    button.appendChild(ripple);
    
    // Remove ripple after animation
    setTimeout(() => {
      ripple.remove();
    }, 600);
  }
  
  // Add magnetic effect to navigation links
  addMagneticEffect(element, strength = 0.3) {
    let isHovering = false;
    
    element.addEventListener('mouseenter', () => {
      isHovering = true;
    });
    
    element.addEventListener('mouseleave', () => {
      isHovering = false;
      element.style.transform = 'translate3d(0, 0, 0)';
    });
    
    element.addEventListener('mousemove', (e) => {
      if (!isHovering) return;
      
      const rect = element.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      
      const deltaX = (e.clientX - centerX) * strength;
      const deltaY = (e.clientY - centerY) * strength;
      
      element.style.transform = `translate3d(${deltaX}px, ${deltaY}px, 0)`;
    });
  }
  
  // Glitch text effect
  addGlitchEffect(element, options = {}) {
    const text = element.textContent;
    const chars = 'abcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=[]{}|;:,.<>?';
    
    const glitchDuration = options.duration || 50;
    const glitchIntensity = options.intensity || 0.1;
    
    element.addEventListener('mouseenter', () => {
      let iterations = 0;
      const maxIterations = text.length;
      
      const glitchInterval = setInterval(() => {
        element.textContent = text
          .split('')
          .map((char, index) => {
            if (index < iterations) {
              return text[index];
            }
            return Math.random() < glitchIntensity 
              ? chars[Math.floor(Math.random() * chars.length)]
              : char;
          })
          .join('');
        
        if (iterations >= maxIterations) {
          clearInterval(glitchInterval);
          element.textContent = text;
        }
        
        iterations += 1 / 3;
      }, glitchDuration);
    });
  }
  
  // Parallax effect
  addParallaxEffect(element, speed = 0.5) {
    let ticking = false;
    
    const updateParallax = () => {
      const scrollTop = window.pageYOffset;
      const rate = scrollTop * speed;
      element.style.transform = `translate3d(0, ${rate}px, 0)`;
      ticking = false;
    };
    
    const requestTick = () => {
      if (!ticking) {
        requestAnimationFrame(updateParallax);
        ticking = true;
      }
    };
    
    window.addEventListener('scroll', requestTick);
  }
  
  // Smooth scroll to element
  smoothScrollTo(target, duration = 1000) {
    const startPosition = window.pageYOffset;
    const targetElement = typeof target === 'string' 
      ? document.querySelector(target)
      : target;
    
    if (!targetElement) return;
    
    const targetPosition = targetElement.offsetTop - 80; // Account for fixed header
    const distance = targetPosition - startPosition;
    let startTime = null;
    
    const animation = (currentTime) => {
      if (startTime === null) startTime = currentTime;
      const timeElapsed = currentTime - startTime;
      const progress = Math.min(timeElapsed / duration, 1);
      
      // Easing function (ease-out)
      const ease = 1 - Math.pow(1 - progress, 3);
      
      window.scrollTo(0, startPosition + distance * ease);
      
      if (timeElapsed < duration) {
        requestAnimationFrame(animation);
      }
    };
    
    requestAnimationFrame(animation);
  }
  
  // Typewriter effect
  typewriterEffect(element, text, speed = 50) {
    element.textContent = '';
    let i = 0;
    
    const typeInterval = setInterval(() => {
      if (i < text.length) {
        element.textContent += text.charAt(i);
        i++;
      } else {
        clearInterval(typeInterval);
      }
    }, speed);
  }
  
  // Stagger animation for elements
  staggerAnimation(elements, animationClass, delay = 100) {
    elements.forEach((element, index) => {
      setTimeout(() => {
        element.classList.add(animationClass);
      }, index * delay);
    });
  }
  
  // Loading animation
  showLoading(element) {
    element.classList.add('loading');
  }
  
  hideLoading(element) {
    element.classList.remove('loading');
  }
  
  // Bounce attention effect
  bounceAttention(element) {
    element.style.animation = 'none';
    element.offsetHeight; // Trigger reflow
    element.style.animation = 'bounce 1s ease-in-out';
  }
  
  // Shake effect for form validation
  shakeElement(element) {
    element.style.animation = 'none';
    element.offsetHeight;
    element.style.animation = 'shake 0.5s ease-in-out';
    
    setTimeout(() => {
      element.style.animation = '';
    }, 500);
  }
  
  // Cleanup observers
  destroy() {
    if (this.scrollObserver) {
      this.scrollObserver.disconnect();
    }
    this.observers.forEach(observer => {
      if (observer.disconnect) observer.disconnect();
    });
  }
}

// CSS keyframes for additional animations (injected into head)
const additionalCSS = `
@keyframes shake {
  0%, 100% { transform: translateX(0); }
  10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
  20%, 40%, 60%, 80% { transform: translateX(5px); }
}

@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
}

@keyframes glow-pulse {
  0%, 100% { box-shadow: 0 0 20px rgba(108, 99, 255, 0.3); }
  50% { box-shadow: 0 0 30px rgba(108, 99, 255, 0.6); }
}

@keyframes text-shimmer {
  0% { background-position: -200% center; }
  100% { background-position: 200% center; }
}

.text-shimmer {
  background: linear-gradient(
    90deg,
    transparent 30%,
    rgba(255, 255, 255, 0.3) 50%,
    transparent 70%
  );
  background-size: 200% auto;
  background-clip: text;
  -webkit-background-clip: text;
  animation: text-shimmer 2s linear infinite;
}

.float-animation {
  animation: float 3s ease-in-out infinite;
}

.glow-pulse {
  animation: glow-pulse 2s ease-in-out infinite;
}
`;

// Inject CSS
if (typeof document !== 'undefined') {
  const styleSheet = document.createElement('style');
  styleSheet.textContent = additionalCSS;
  document.head.appendChild(styleSheet);
}

// Export
if (typeof module !== 'undefined' && module.exports) {
  module.exports = AnimationEngine;
} else {
  window.AnimationEngine = AnimationEngine;
}