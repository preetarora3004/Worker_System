import { Queue, type QueueProps } from "../../domain/entities/queue";
import { Job, type JobProps } from "../../domain/entities/job";

export class QueueService {
    #queue: Queue;

    constructor(queueId: string) {
        this.#queue = new Queue({ id: queueId, unProcessedJobs: new Array<Job>() });
    }

    async insertJob(arg: JobProps) {
        const job = new Job(arg);
        const added = this.#queue.addJob(job);

        if (!added) {
            throw Error("Job already added");
        }

        return true;
    }
}
