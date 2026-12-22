import { WorkerStatus } from "../enums/enums";
import { Job } from "./job";

interface WorkerProps {
    id: string;
    jobs: Array<Job>;
    status: WorkerStatus;
    updatedAt: Date;
}

export class Worker {
    #props: WorkerProps;

    constructor(props: WorkerProps) {
        this.#props = props;
    }

    get id() {
        return this.#props.id;
    }

    get jobs(): Array<Job> {
        return this.#props.jobs;
    }

    get status() {
        return this.#props.status;
    }

    set status(status: WorkerStatus) {
        this.#props.status = status;
        return;
    }

    set jobs(job: Job) {
        this.#props.jobs.push(job);
        return;
    }
}
