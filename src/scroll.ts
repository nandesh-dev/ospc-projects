type ScrollEventData = {
  deltaY: number;
  velocityY: number;
  direction: -1 | 0 | 1;
  originalEvent: Event;
};

type ScrollHandlerOptions = {
  preventDefault?: boolean;
  onScroll: (data: ScrollEventData) => void;
};

export class ScrollHandler {
  private target: HTMLElement | Window;
  private opts: ScrollHandlerOptions;

  private lastTouchY: number | null = null;
  private lastTime: number = performance.now();

  constructor(
    target: HTMLElement | Window = window,
    options: ScrollHandlerOptions,
  ) {
    this.target = target;
    this.opts = {
      preventDefault: false,
      ...options,
    };

    this.handleWheel = this.handleWheel.bind(this);
    this.handleTouchStart = this.handleTouchStart.bind(this);
    this.handleTouchMove = this.handleTouchMove.bind(this);
    this.handleKeyDown = this.handleKeyDown.bind(this);

    this.addListeners();
  }

  private addListeners() {
    const passive = !this.opts.preventDefault;

    this.target.addEventListener("wheel", this.handleWheel as EventListener, {
      passive,
    });

    this.target.addEventListener(
      "touchstart",
      this.handleTouchStart as EventListener,
      {
        passive: true,
      },
    );

    this.target.addEventListener(
      "touchmove",
      this.handleTouchMove as EventListener,
      {
        passive,
      },
    );

    window.addEventListener("keydown", this.handleKeyDown);
  }

  destroy() {
    this.target.removeEventListener("wheel", this.handleWheel as EventListener);
    this.target.removeEventListener(
      "touchstart",
      this.handleTouchStart as EventListener,
    );
    this.target.removeEventListener(
      "touchmove",
      this.handleTouchMove as EventListener,
    );
    window.removeEventListener("keydown", this.handleKeyDown);
  }

  private emit(dy: number, e: Event) {
    const now = performance.now();
    const dt = now - this.lastTime || 16;

    const velocityY = dy / dt;

    this.lastTime = now;

    this.opts.onScroll({
      deltaY: dy,
      velocityY,
      direction: Math.sign(dy) as -1 | 0 | 1,
      originalEvent: e,
    });
  }

  private handleWheel(e: WheelEvent) {
    if (this.opts.preventDefault) e.preventDefault();
    this.emit(e.deltaY, e);
  }

  private handleTouchStart(e: TouchEvent) {
    this.lastTouchY = e.touches[0].clientY;
  }

  private handleTouchMove(e: TouchEvent) {
    if (this.lastTouchY == null) return;

    const currentY = e.touches[0].clientY;
    const dy = this.lastTouchY - currentY;

    this.lastTouchY = currentY;

    if (this.opts.preventDefault) e.preventDefault();
    this.emit(dy, e);
  }

  private handleKeyDown(e: KeyboardEvent) {
    let dy = 0;

    switch (e.key) {
      case "ArrowUp":
        dy = -40;
        break;
      case "ArrowDown":
        dy = 40;
        break;
      case "PageUp":
        dy = -window.innerHeight;
        break;
      case "PageDown":
        dy = window.innerHeight;
        break;
      case "Home":
        dy = -Infinity;
        break;
      case "End":
        dy = Infinity;
        break;
      case " ":
        dy = e.shiftKey ? -window.innerHeight : window.innerHeight;
        break;
      default:
        return;
    }

    this.emit(dy, e);
  }
}
