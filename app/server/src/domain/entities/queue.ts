import type { Job } from "./job";

export interface QueueProps {
    id: string;
    unProcessedJobs: Array<Job>;
}

export class Queue {
    #props: QueueProps;

    constructor(arg: QueueProps) {
        this.#props = arg;
    }

    get id() {
        return this.#props.id;
    }

    get unProcessedJob() {
        return this.#props.unProcessedJobs;
    }

    //handle duplicate jobs
    public addJob(job: Job) {
        const isExist = this.#props.unProcessedJobs.find((e) => e.id === job.id);

        if (!isExist) {
            this.#props.unProcessedJobs.push(job);
            return true
        }

        return false
    }
}
