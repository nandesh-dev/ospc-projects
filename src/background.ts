import {
  EffectComposer,
  OutputPass,
  RenderPass,
  UnrealBloomPass,
} from "three/examples/jsm/Addons.js";

import {
  BufferGeometry,
  Color,
  Float32BufferAttribute,
  PerspectiveCamera,
  Points as ThreePoints,
  PointsMaterial,
  Scene,
  WebGLRenderer,
  type ColorRepresentation,
  Vector2,
  Group,
} from "three";
import { ScrollHandler } from "./scroll";

class Renderer {
  private composer: EffectComposer;
  private webGLRenderer: WebGLRenderer;

  public scene: Scene;
  public camera: PerspectiveCamera;

  constructor() {
    this.scene = new Scene();
    this.scene.background = new Color("black");

    this.camera = new PerspectiveCamera(
      75,
      window.innerWidth / (3 * window.innerHeight),
      0.1,
      3000,
    );

    this.camera.position.z = 1400;
    this.camera.position.y = -700;

    this.webGLRenderer = new WebGLRenderer({
      canvas: document.getElementById("webgl-renderer") as HTMLCanvasElement,
    });

    this.composer = new EffectComposer(this.webGLRenderer);
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    this.composer.addPass(new UnrealBloomPass(new Vector2(1, 1), 1, 1, 0.1));
    this.composer.addPass(new OutputPass());

    this.updateSize();
    window.addEventListener("resize", () => this.updateSize());
  }

  public render() {
    this.composer.render();
  }

  private updateSize() {
    const height =
      window.innerWidth > window.innerHeight
        ? 3 * window.innerHeight
        : 2 * window.innerHeight;
    this.composer.setSize(window.innerWidth, height);
    this.webGLRenderer.setSize(window.innerWidth, height);

    this.camera.aspect = window.innerWidth / height;
    this.camera.updateProjectionMatrix();
  }
}

const renderer = new Renderer();

class Points extends ThreePoints {
  constructor(vertices: number[], size: number, color: ColorRepresentation) {
    const geometry = new BufferGeometry();
    geometry.setAttribute("position", new Float32BufferAttribute(vertices, 3));

    const material = new PointsMaterial({ size, color });

    super(geometry, material);
  }
}

class StarLine extends Group {
  constructor() {
    super();

    let vertices = [];
    for (let i = 0; i < 2000; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = Math.pow(Math.random(), 1) * 200;

      const y = 1200 * (1 - 2 * Math.random());

      vertices.push(Math.cos(angle) * radius, y, Math.sin(angle) * radius);
    }
    this.add(new Points(vertices, 4, "white"));

    vertices = [];
    for (let i = 0; i < 1000; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = Math.pow(Math.random(), 1) * 300;

      const y = 1200 * (1 - 2 * Math.random());

      vertices.push(Math.cos(angle) * radius, y, Math.sin(angle) * radius);
    }
    this.add(new Points(vertices, 4, "white"));

    vertices = [];
    for (let i = 0; i < 4000; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = Math.pow(Math.random(), 3) * 800;

      const y = 1200 * (1 - 2 * Math.random());

      vertices.push(Math.cos(angle) * radius, y, Math.sin(angle) * radius);
    }
    this.add(new Points(vertices, 4, "lightblue"));

    vertices = [];
    for (let i = 0; i < 4000; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = Math.pow(Math.random(), 6) * 800;

      const y = 1200 * (1 - 2 * Math.random());

      vertices.push(Math.cos(angle) * radius, y, Math.sin(angle) * radius);
    }
    this.add(new Points(vertices, 4, "pink"));
  }
}

const starLine = new StarLine();
renderer.scene.add(starLine);
starLine.rotateZ(0.9);

const TARGET_STARLINE_VELOCITY = 0.0001;
let starLineVelocity = 0;

new ScrollHandler(window, {
  onScroll: ({ deltaY }) => {
    starLineVelocity += deltaY * 0.000001 * 100;
    starLineVelocity =
      Math.sign(starLineVelocity) * Math.min(Math.abs(starLineVelocity), 0.001);
  },
});

let previousRenderTimestamp = Date.now();
function animate() {
  const currentTimestamp = Date.now();
  const deltaTime = currentTimestamp - previousRenderTimestamp;
  previousRenderTimestamp = currentTimestamp;

  starLine.rotateY(starLineVelocity * deltaTime);

  starLineVelocity -=
    (starLineVelocity - TARGET_STARLINE_VELOCITY) * 0.001 * deltaTime;

  renderer.render();
  requestAnimationFrame(animate);
}

animate();
