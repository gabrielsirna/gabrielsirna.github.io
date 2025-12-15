// Minimal OGL implementation for Galaxy effect

// Color class
class Color {
  constructor(r = 0, g = 0, b = 0) {
    this.r = r;
    this.g = g;
    this.b = b;
  }
}

// Renderer class
class Renderer {
  constructor(options = {}) {
    this.canvas = document.createElement('canvas');
    this.gl = this.canvas.getContext('webgl', {
      alpha: options.alpha || false,
      antialias: options.antialias || true,
      premultipliedAlpha: options.premultipliedAlpha || false
    });
    
    if (!this.gl) {
      throw new Error('WebGL not supported');
    }
    
    // Set default clear color
    this.gl.clearColor(0, 0, 0, 1);
    this.gl.enable(this.gl.DEPTH_TEST);
  }
  
  setSize(width, height) {
    this.canvas.width = width;
    this.canvas.height = height;
    this.canvas.style.width = width + 'px';
    this.canvas.style.height = height + 'px';
    this.gl.viewport(0, 0, width, height);
  }
  
  render(options = {}) {
    const { scene } = options;
    this.gl.clear(this.gl.COLOR_BUFFER_BIT | this.gl.DEPTH_BUFFER_BIT);
    
    if (scene) {
      scene.draw();
    }
  }
}

// Program class for shaders
class Program {
  constructor(gl, options = {}) {
    this.gl = gl;
    this.uniforms = options.uniforms || {};
    
    // Create shader program
    this.program = this.createProgram(options.vertex, options.fragment);
    
    // Get attribute locations
    this.attributes = {};
    const numAttributes = gl.getProgramParameter(this.program, gl.ACTIVE_ATTRIBUTES);
    for (let i = 0; i < numAttributes; i++) {
      const info = gl.getActiveAttrib(this.program, i);
      this.attributes[info.name] = gl.getAttribLocation(this.program, info.name);
    }
    
    // Get uniform locations
    this.uniformLocations = {};
    for (const name in this.uniforms) {
      this.uniformLocations[name] = gl.getUniformLocation(this.program, name);
    }
  }
  
  createShader(type, source) {
    const shader = this.gl.createShader(type);
    this.gl.shaderSource(shader, source);
    this.gl.compileShader(shader);
    
    if (!this.gl.getShaderParameter(shader, this.gl.COMPILE_STATUS)) {
      console.error('Shader compile error:', this.gl.getShaderInfoLog(shader));
      this.gl.deleteShader(shader);
      return null;
    }
    
    return shader;
  }
  
  createProgram(vertexSource, fragmentSource) {
    const vertexShader = this.createShader(this.gl.VERTEX_SHADER, vertexSource);
    const fragmentShader = this.createShader(this.gl.FRAGMENT_SHADER, fragmentSource);
    
    const program = this.gl.createProgram();
    this.gl.attachShader(program, vertexShader);
    this.gl.attachShader(program, fragmentShader);
    this.gl.linkProgram(program);
    
    if (!this.gl.getProgramParameter(program, this.gl.LINK_STATUS)) {
      console.error('Program link error:', this.gl.getProgramInfoLog(program));
      return null;
    }
    
    return program;
  }
  
  use() {
    this.gl.useProgram(this.program);
    
    // Set uniforms
    for (const name in this.uniforms) {
      const uniform = this.uniforms[name];
      const location = this.uniformLocations[name];
      
      if (location === null) continue;
      
      if (uniform.value instanceof Float32Array) {
        if (uniform.value.length === 2) {
          this.gl.uniform2fv(location, uniform.value);
        } else if (uniform.value.length === 3) {
          this.gl.uniform3fv(location, uniform.value);
        } else if (uniform.value.length === 4) {
          this.gl.uniform4fv(location, uniform.value);
        }
      } else if (uniform.value instanceof Color) {
        this.gl.uniform3f(location, uniform.value.r, uniform.value.g, uniform.value.b);
      } else if (typeof uniform.value === 'number') {
        this.gl.uniform1f(location, uniform.value);
      } else if (typeof uniform.value === 'boolean') {
        this.gl.uniform1i(location, uniform.value ? 1 : 0);
      }
    }
  }
}

// Triangle geometry for fullscreen quad
class Triangle {
  constructor(gl) {
    this.gl = gl;
    
    // Create triangle vertices that cover the entire screen
    const vertices = new Float32Array([
      -1, -1,  0, 0,  // bottom left
       3, -1,  2, 0,  // bottom right (extended)
      -1,  3,  0, 2   // top left (extended)
    ]);
    
    this.buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, this.buffer);
    gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);
    
    this.count = 3;
  }
  
  bind(program) {
    this.gl.bindBuffer(this.gl.ARRAY_BUFFER, this.buffer);
    
    // Position attribute
    if (program.attributes.position !== undefined) {
      this.gl.enableVertexAttribArray(program.attributes.position);
      this.gl.vertexAttribPointer(program.attributes.position, 2, this.gl.FLOAT, false, 16, 0);
    }
    
    // UV attribute
    if (program.attributes.uv !== undefined) {
      this.gl.enableVertexAttribArray(program.attributes.uv);
      this.gl.vertexAttribPointer(program.attributes.uv, 2, this.gl.FLOAT, false, 16, 8);
    }
  }
}

// Mesh class to combine geometry and program
class Mesh {
  constructor(gl, options = {}) {
    this.gl = gl;
    this.geometry = options.geometry;
    this.program = options.program;
  }
  
  draw() {
    this.program.use();
    this.geometry.bind(this.program);
    this.gl.drawArrays(this.gl.TRIANGLES, 0, this.geometry.count);
  }
}

// Export classes
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { Renderer, Program, Mesh, Color, Triangle };
} else {
  window.OGL = { Renderer, Program, Mesh, Color, Triangle };
}