import { JobStatus } from "../enums/enums";
import type { Job } from "./job";

interface DLQProps {
    id: string;
    failedJobs: Array<Job>;
}

export class DLQ {
    #props: DLQProps;
    constructor(arg: DLQProps) {
        this.#props = arg;
    }

    get id() {
        return this.#props.id;
    }

    get failedJobs() {
        return this.#props.failedJobs;
    }

    set insertFailedJobs(job: Job) {
        if (job.status === JobStatus.FAILED) {
            this.#props.failedJobs.push(job);
        }
    }
}
