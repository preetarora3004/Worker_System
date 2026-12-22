import { JobStatus } from "../enums/enums";
import type { Worker } from "./worker";

export interface JobProps {
    id: string;
    name: string;
    worker?: Worker;
    isSuccessfull: boolean;
    status: JobStatus;
    createdAt: Date;
}

export class Job {
    #props: JobProps;

    constructor(props: JobProps) {
        this.#props = props;
    }

    get id() {
        return this.#props.id;
    }

    get name() {
        return this.#props.name;
    }

    get isSuccessfull() {
        return this.#props.isSuccessfull;
    }

    set worker(worker: Worker) {
        this.#props.worker = worker;
    }

    get worker(): Worker | null {
        return this.#props.worker ? this.#props.worker : null;
    }

    get status() {
        return this.#props.status;
    }

    get createdAt() {
        return this.#props.createdAt;
    }
}
