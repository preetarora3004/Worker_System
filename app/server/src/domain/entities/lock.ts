import type { Job } from "./job";
import type { Worker } from "./worker";

interface LockProps {
    id: string;
    isActive: boolean;
    worker: Worker;
    job: Job;
    expiry: Date;
}

export class Lock {
    #props: LockProps;

    constructor(arg: LockProps) {
        this.#props = arg;
    }

    get id() {
        return this.#props.id;
    }

    get isActive() {
        return this.#props.isActive;
    }

    get worker() {
        return this.#props.worker;
    }

    get job() {
        return this.#props.job;
    }

    get expiry() {
        return this.#props.expiry;
    }

    set renewal(date: Date) {
        if (date > this.#props.expiry) {
            this.#props.expiry = date;
        }
    }
}
