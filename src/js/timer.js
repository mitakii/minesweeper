
export class Timer {
    constructor() {
        this.startTime = 0;
        this.interval = null;
    }

    start() {
        if (this.interval)
            return;
        this.startTime = performance.now();
        this.interval = setInterval(() => {
            const elapsed = performance.now() - this.startTime;
            document.getElementById("currentTimer").textContent = (elapsed / 1000).toFixed(3);
        }, 10);
    }

    stop() {
        if(this.interval)
            clearInterval(this.interval);
        this.interval = null;
    }

    reset() {
        this.stop();
        document.getElementById("currentTimer").textContent = "0.000";
    }
}
