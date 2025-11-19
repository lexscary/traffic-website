export type Vector2 = { x: number; y: number };

export interface Entity {
    id: string;
    position: Vector2;
    velocity: Vector2;
    acceleration: Vector2;
    width: number;
    length: number;
    color: string;
    type: 'car' | 'truck' | 'bus';
}

export interface SimulationConfig {
    targetSpeed: number; // m/s
    spawnRate: number; // vehicles per second
    density: number; // vehicles per km (mock)
    laneCount: number;
    minGap: number; // meters
    reactionTime: number; // seconds
}

export class SimulationEngine {
    entities: Entity[] = [];
    canvas: HTMLCanvasElement;
    ctx: CanvasRenderingContext2D;
    isRunning: boolean = false;
    lastTime: number = 0;
    config: SimulationConfig = {
        targetSpeed: 30,
        spawnRate: 0.5,
        density: 20,
        laneCount: 3,
        minGap: 2,
        reactionTime: 1.5
    };
    spawnTimer: number = 0;

    constructor(canvas: HTMLCanvasElement) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d')!;
        this.resize();
        window.addEventListener('resize', () => this.resize());
    }

    resize() {
        this.canvas.width = this.canvas.parentElement?.clientWidth || window.innerWidth;
        this.canvas.height = this.canvas.parentElement?.clientHeight || window.innerHeight;
    }

    updateConfig(newConfig: Partial<SimulationConfig>) {
        this.config = { ...this.config, ...newConfig };
    }

    addEntity(entity: Entity) {
        this.entities.push(entity);
    }

    spawnEntity() {
        const laneHeight = 80;
        const laneIndex = Math.floor(Math.random() * this.config.laneCount);
        const totalRoadHeight = laneHeight * this.config.laneCount;
        const roadTop = (this.canvas.height / 2) - (totalRoadHeight / 2);
        const yPos = roadTop + (laneIndex * laneHeight) + (laneHeight / 2);

        const id = Math.random().toString(36).substr(2, 9);
        this.addEntity({
            id,
            position: { x: -50, y: yPos },
            velocity: { x: this.config.targetSpeed * 0.8, y: 0 }, // Start slightly slower
            acceleration: { x: 0, y: 0 },
            width: 20,
            length: 40,
            color: `hsl(${Math.random() * 360}, 70%, 50%)`,
            type: 'car'
        });
    }

    update(dt: number) {
        // Spawning Logic
        this.spawnTimer += dt;
        if (this.spawnTimer > (1 / this.config.spawnRate)) {
            this.spawnEntity();
            this.spawnTimer = 0;
        }

        // Physics Update (IDM)
        // Sort entities by x position (descending) to easily find leaders
        this.entities.sort((a, b) => b.position.x - a.position.x);

        this.entities.forEach((entity, index) => {
            // Find leader in the same lane
            let leader: Entity | null = null;
            // Look ahead in the sorted array (which means looking at lower indices since we sorted desc)
            for (let i = index - 1; i >= 0; i--) {
                const potentialLeader = this.entities[i];
                // Check if in same lane (approximate by y position)
                if (Math.abs(potentialLeader.position.y - entity.position.y) < 10) {
                    leader = potentialLeader;
                    break;
                }
            }

            // IDM Parameters
            const v = entity.velocity.x;
            const v0 = this.config.targetSpeed;
            const T = this.config.reactionTime;
            const s0 = this.config.minGap;
            const a = 1.5; // Max acceleration m/s^2
            const b = 2.0; // Comfortable deceleration m/s^2
            const delta = 4;

            let s = 1000; // Default large gap if no leader
            let dv = 0;

            if (leader) {
                s = leader.position.x - entity.position.x - leader.length;
                dv = v - leader.velocity.x;
            }

            // Desired gap s*
            // s* = s0 + v*T + (v*dv) / (2*sqrt(a*b))
            const sStar = s0 + (v * T) + ((v * dv) / (2 * Math.sqrt(a * b)));

            // Acceleration
            // acc = a * [1 - (v/v0)^delta - (s*/s)^2]
            let acceleration = a * (1 - Math.pow(v / v0, delta) - Math.pow(sStar / s, 2));

            // Apply acceleration
            entity.acceleration.x = acceleration;

            // Update physics
            entity.velocity.x += entity.acceleration.x * dt;
            if (entity.velocity.x < 0) entity.velocity.x = 0; // No reversing

            entity.position.x += entity.velocity.x * dt;
            entity.position.y += entity.velocity.y * dt;

            // Remove entities that have gone off screen
            if (entity.position.x > this.canvas.width + 100) {
                this.entities = this.entities.filter(e => e.id !== entity.id);
            }
        });
    }

    draw() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        // Draw Road
        const laneHeight = 80;
        const totalRoadHeight = laneHeight * this.config.laneCount;
        const roadTop = (this.canvas.height / 2) - (totalRoadHeight / 2);

        this.ctx.fillStyle = '#1a1a1a';
        this.ctx.fillRect(0, roadTop, this.canvas.width, totalRoadHeight);

        // Draw Markings
        this.ctx.strokeStyle = '#555';
        this.ctx.setLineDash([20, 20]);

        for (let i = 1; i < this.config.laneCount; i++) {
            this.ctx.beginPath();
            this.ctx.moveTo(0, roadTop + (i * laneHeight));
            this.ctx.lineTo(this.canvas.width, roadTop + (i * laneHeight));
            this.ctx.stroke();
        }

        // Draw Entities
        this.entities.forEach(entity => {
            this.ctx.save();
            this.ctx.translate(entity.position.x, entity.position.y);
            // Rotate based on velocity
            const angle = Math.atan2(entity.velocity.y, entity.velocity.x);
            this.ctx.rotate(angle);

            // Glow effect
            this.ctx.shadowBlur = 15;
            this.ctx.shadowColor = entity.color;

            this.ctx.fillStyle = entity.color;
            this.ctx.fillRect(-entity.length / 2, -entity.width / 2, entity.length, entity.width);

            this.ctx.restore();
        });
    }

    loop(timestamp: number) {
        if (!this.isRunning) return;

        const dt = (timestamp - this.lastTime) / 1000;
        this.lastTime = timestamp;

        this.update(dt);
        this.draw();

        requestAnimationFrame((t) => this.loop(t));
    }

    start() {
        if (this.isRunning) return;
        this.isRunning = true;
        this.lastTime = performance.now();
        requestAnimationFrame((t) => this.loop(t));
    }

    stop() {
        this.isRunning = false;
    }
}
