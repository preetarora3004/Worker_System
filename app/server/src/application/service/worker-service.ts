import type { Worker } from "../../domain/entities/worker";
import { WorkerStatus } from "../../domain/enums/enums";

export class WorkerService {
    #workers: Map<string, { worker: Worker }>;

    constructor() {
        this.#workers = new Map<string, { worker: Worker }>();
    }

    async #getIdleWorker(): Promise<Worker | null> {
        for (const idx of this.#workers.values()) {
            if (idx.worker.status === WorkerStatus.IDLE) {
                return idx.worker;
            }
        }

        return null;
    }

    async getActiveJob() {

    }
}
