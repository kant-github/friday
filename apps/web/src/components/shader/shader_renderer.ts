type ShaderRendererOptions = {
    vertex_source: string;
    fragment_source: string;
    source_fragment_source: string;
    pixel_scale: number;
    source_scale: number;
    max_source_size: number;
    animate: boolean;
    still_time: number;
    on_first_frame: () => void;
};

export class ShaderRenderer {
    private gl: WebGLRenderingContext | null = null;
    private program: WebGLProgram | null = null;
    private source_program: WebGLProgram | null = null;
    private source_texture: WebGLTexture | null = null;
    private source_framebuffer: WebGLFramebuffer | null = null;
    private buffer: WebGLBuffer | null = null;
    private resolution_location: WebGLUniformLocation | null = null;
    private time_location: WebGLUniformLocation | null = null;
    private source_resolution_location: WebGLUniformLocation | null = null;
    private frame_id = 0;
    private start_time = 0;
    private visible = true;
    private has_drawn = false;
    private resize_observer: ResizeObserver | null = null;
    private visibility_observer: IntersectionObserver | null = null;

    constructor(
        private readonly canvas: HTMLCanvasElement,
        private readonly options: ShaderRendererOptions,
    ) {}

    start() {
        if (!this.setup()) {
            return false;
        }
        this.start_time = performance.now();
        this.resize_observer = new ResizeObserver(() => this.handle_resize());
        this.resize_observer.observe(this.canvas);
        this.visibility_observer = new IntersectionObserver((entries) =>
            this.handle_visibility(entries),
        );
        this.visibility_observer.observe(this.canvas);
        this.handle_resize();
        return true;
    }

    dispose() {
        cancelAnimationFrame(this.frame_id);
        this.resize_observer?.disconnect();
        this.visibility_observer?.disconnect();
        const gl = this.gl;
        if (gl) {
            gl.deleteBuffer(this.buffer);
            gl.deleteTexture(this.source_texture);
            gl.deleteFramebuffer(this.source_framebuffer);
            gl.deleteProgram(this.program);
            gl.deleteProgram(this.source_program);
        }
        this.gl = null;
    }

    private setup() {
        const gl = this.canvas.getContext("webgl", {
            antialias: false,
            alpha: false,
            preserveDrawingBuffer: false,
        });
        if (!gl) {
            return false;
        }
        const program = this.link(gl, this.options.fragment_source);
        const source_program = this.link(
            gl,
            this.options.source_fragment_source,
        );
        if (!program || !source_program) {
            return false;
        }
        const buffer = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        gl.bufferData(
            gl.ARRAY_BUFFER,
            new Float32Array([-1, -1, 3, -1, -1, 3]),
            gl.STATIC_DRAW,
        );
        gl.enableVertexAttribArray(0);
        gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
        const source_texture = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, source_texture);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        this.gl = gl;
        this.program = program;
        this.source_program = source_program;
        this.buffer = buffer;
        this.source_texture = source_texture;
        this.source_framebuffer = gl.createFramebuffer();
        this.resolution_location = gl.getUniformLocation(
            program,
            "u_resolution",
        );
        this.time_location = gl.getUniformLocation(program, "u_time");
        this.source_resolution_location = gl.getUniformLocation(
            source_program,
            "u_resolution",
        );
        gl.useProgram(program);
        gl.uniform1i(gl.getUniformLocation(program, "u_source"), 0);
        return true;
    }

    private link(gl: WebGLRenderingContext, fragment_source: string) {
        const vertex = this.compile(
            gl,
            gl.VERTEX_SHADER,
            this.options.vertex_source,
        );
        const fragment = this.compile(gl, gl.FRAGMENT_SHADER, fragment_source);
        if (!vertex || !fragment) {
            return null;
        }
        const program = gl.createProgram();
        gl.attachShader(program, vertex);
        gl.attachShader(program, fragment);
        gl.bindAttribLocation(program, 0, "a_position");
        gl.linkProgram(program);
        gl.deleteShader(vertex);
        gl.deleteShader(fragment);
        if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
            gl.deleteProgram(program);
            return null;
        }
        return program;
    }

    private compile(gl: WebGLRenderingContext, type: number, source: string) {
        const shader = gl.createShader(type);
        if (!shader) {
            return null;
        }
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
            console.error(gl.getShaderInfoLog(shader));
            gl.deleteShader(shader);
            return null;
        }
        return shader;
    }

    private handle_resize() {
        const width = Math.max(
            1,
            Math.round(this.canvas.clientWidth * this.options.pixel_scale),
        );
        const height = Math.max(
            1,
            Math.round(this.canvas.clientHeight * this.options.pixel_scale),
        );
        if (this.canvas.width !== width || this.canvas.height !== height) {
            this.canvas.width = width;
            this.canvas.height = height;
        }
        this.paint_source();
        this.draw(this.current_time());
        if (this.options.animate) {
            this.schedule();
        }
    }

    private current_time() {
        if (!this.options.animate) {
            return this.options.still_time;
        }
        const elapsed = (performance.now() - this.start_time) / 1000;
        return this.options.still_time + elapsed;
    }

    private paint_source() {
        const gl = this.gl;
        if (!gl) {
            return;
        }
        const longest = Math.max(this.canvas.width, this.canvas.height);
        const scale = Math.min(
            this.options.source_scale,
            this.options.max_source_size / longest,
        );
        const width = Math.max(1, Math.round(this.canvas.width * scale));
        const height = Math.max(1, Math.round(this.canvas.height * scale));
        gl.bindTexture(gl.TEXTURE_2D, this.source_texture);
        gl.texImage2D(
            gl.TEXTURE_2D,
            0,
            gl.RGBA,
            width,
            height,
            0,
            gl.RGBA,
            gl.UNSIGNED_BYTE,
            null,
        );
        gl.bindFramebuffer(gl.FRAMEBUFFER, this.source_framebuffer);
        gl.framebufferTexture2D(
            gl.FRAMEBUFFER,
            gl.COLOR_ATTACHMENT0,
            gl.TEXTURE_2D,
            this.source_texture,
            0,
        );
        gl.viewport(0, 0, width, height);
        gl.useProgram(this.source_program);
        gl.uniform2f(this.source_resolution_location, width, height);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        gl.useProgram(this.program);
    }

    private handle_visibility(entries: IntersectionObserverEntry[]) {
        const entry = entries[entries.length - 1];
        this.visible = entry?.isIntersecting ?? true;
        if (this.visible && this.options.animate) {
            this.schedule();
        }
    }

    private schedule() {
        if (this.frame_id || !this.visible) {
            return;
        }
        this.frame_id = requestAnimationFrame(() => this.tick());
    }

    private tick() {
        this.frame_id = 0;
        this.draw(this.current_time());
        this.schedule();
    }

    private draw(time: number) {
        const gl = this.gl;
        if (!gl) {
            return;
        }
        gl.viewport(0, 0, this.canvas.width, this.canvas.height);
        gl.uniform2f(
            this.resolution_location,
            this.canvas.width,
            this.canvas.height,
        );
        gl.uniform1f(this.time_location, time);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        if (!this.has_drawn) {
            this.has_drawn = true;
            this.options.on_first_frame();
        }
    }
}
