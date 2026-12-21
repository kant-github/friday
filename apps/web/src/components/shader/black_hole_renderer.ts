type BlackHoleRendererOptions = {
    vertex_source: string;
    fragment_source: string;
    min_pixel_scale: number;
    max_pixel_scale: number;
    animate: boolean;
    still_time: number;
    on_first_frame: () => void;
};

export class BlackHoleRenderer {
    private gl: WebGLRenderingContext | null = null;
    private program: WebGLProgram | null = null;
    private buffer: WebGLBuffer | null = null;
    private resolution_location: WebGLUniformLocation | null = null;
    private time_location: WebGLUniformLocation | null = null;
    private frame_id = 0;
    private start_time = 0;
    private visible = true;
    private has_drawn = false;
    private resize_observer: ResizeObserver | null = null;
    private visibility_observer: IntersectionObserver | null = null;
    private readonly handle_context_lost = (event: Event) => {
        event.preventDefault();
        cancelAnimationFrame(this.frame_id);
        this.frame_id = 0;
        this.gl = null;
    };
    private readonly handle_context_restored = () => {
        if (this.setup()) {
            this.handle_resize();
        }
    };

    constructor(
        private readonly canvas: HTMLCanvasElement,
        private readonly options: BlackHoleRendererOptions,
    ) {}

    start() {
        if (!this.setup()) {
            return false;
        }
        this.start_time = performance.now();
        this.canvas.addEventListener(
            "webglcontextlost",
            this.handle_context_lost,
        );
        this.canvas.addEventListener(
            "webglcontextrestored",
            this.handle_context_restored,
        );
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
        this.frame_id = 0;
        this.resize_observer?.disconnect();
        this.visibility_observer?.disconnect();
        this.canvas.removeEventListener(
            "webglcontextlost",
            this.handle_context_lost,
        );
        this.canvas.removeEventListener(
            "webglcontextrestored",
            this.handle_context_restored,
        );
        const gl = this.gl;
        if (gl) {
            gl.deleteBuffer(this.buffer);
            gl.deleteProgram(this.program);
        }
        this.gl = null;
    }

    private setup() {
        const gl = this.canvas.getContext("webgl", {
            antialias: false,
            alpha: true,
            premultipliedAlpha: true,
            preserveDrawingBuffer: false,
        });
        if (!gl) {
            return false;
        }
        const program = this.link(gl);
        if (!program) {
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
        gl.useProgram(program);
        gl.clearColor(0, 0, 0, 0);
        this.gl = gl;
        this.program = program;
        this.buffer = buffer;
        this.resolution_location = gl.getUniformLocation(
            program,
            "u_resolution",
        );
        this.time_location = gl.getUniformLocation(program, "u_time");
        return true;
    }

    private link(gl: WebGLRenderingContext) {
        const vertex = this.compile(
            gl,
            gl.VERTEX_SHADER,
            this.options.vertex_source,
        );
        const fragment = this.compile(
            gl,
            gl.FRAGMENT_SHADER,
            this.options.fragment_source,
        );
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
            console.error(gl.getProgramInfoLog(program));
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

    private pixel_scale() {
        return Math.min(
            this.options.max_pixel_scale,
            Math.max(this.options.min_pixel_scale, window.devicePixelRatio),
        );
    }

    private handle_resize() {
        const scale = this.pixel_scale();
        const width = Math.max(1, Math.round(this.canvas.clientWidth * scale));
        const height = Math.max(
            1,
            Math.round(this.canvas.clientHeight * scale),
        );
        if (this.canvas.width !== width || this.canvas.height !== height) {
            this.canvas.width = width;
            this.canvas.height = height;
        }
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

    private handle_visibility(entries: IntersectionObserverEntry[]) {
        const entry = entries[entries.length - 1];
        this.visible = entry?.isIntersecting ?? true;
        if (this.visible && this.options.animate) {
            this.schedule();
        }
    }

    private schedule() {
        if (this.frame_id || !this.visible || !this.gl) {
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
        gl.clear(gl.COLOR_BUFFER_BIT);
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
