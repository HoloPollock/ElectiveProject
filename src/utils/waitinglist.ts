export class WaitingList {
    private readonly list_capacity: number; //max amount of people per cohort
    private cohorts: number[];
    private total_waiting = 0; //allow for accessing total in cnstant time

    constructor(capacity = 10) {
        if (!Number.isInteger(capacity) || capacity < 1){
            throw new Error("Capacity must be a positive integer")
        }
        this.list_capacity = capacity
        this.cohorts = []
    }

    add(new_cohort_count: number): void {
        // add validation that input is a number
        this.validateCount(new_cohort_count, "add");

        
        if (new_cohort_count === 0) {
            return
        }

        this.total_waiting += new_cohort_count

        let remaining = new_cohort_count

        //check in current cohort isn't full if it isnt fill that up first
        if (this.cohorts.length > 0 && this.cohorts[0]! < this.list_capacity) {
            const space_remaining = this.list_capacity - this.cohorts[0]!;
            const to_add = Math.min(space_remaining, remaining);

            this.cohorts[0]! += to_add;
            remaining -= to_add
        }

        //given the number of people added figure out number of full cohorts we are creating
         const full_cohorts = Math.floor(remaining / this.list_capacity)
         //then figure out the partial cohort size
         const partial = remaining % this.list_capacity

         //based on the number of full cohorts add that many to this list
         for (let i = 0; i < full_cohorts; i++){
            this.cohorts.unshift(this.list_capacity)
         }
         //if there is a partial cohort add that
         if(partial > 0){
            this.cohorts.unshift(partial)
         }
    }

    take(count: number): number {
        this.validateCount(count, "take");
        //if we asked to remove more creators then in queue remove the most possible
        const actual_taken = Math.min(count, this.total_waiting);

        if (actual_taken === 0) {
            return 0;
        }

        this.total_waiting -= actual_taken;
        let remaining = actual_taken;

        //this section makes sure we remove the oldest cohorts first to maintain FIFO order
        while (remaining > 0 && this.cohorts.length > 0) {
            const oldest_index = this.cohorts.length - 1;
            const oldest_count = this.cohorts[oldest_index]!;

            if (oldest_count > remaining) {
                this.cohorts[oldest_index] = oldest_count - remaining;
                remaining = 0;
            } else {
                // if we are removing a whole cohort make sure to remove that from the queue
                remaining -= oldest_count;
                this.cohorts.pop();
            }
        }

        return actual_taken;

}
    total(): number{
        const readonly_total = this.total_waiting
        return readonly_total;
    }

    // make sure the state is only readonly
    state(): readonly number[] {
        const  readonly_clone: readonly number[] = [...this.cohorts];
        return readonly_clone;
    }

    private validateCount(count: number, action: "add" | "take"): void {
      if (!Number.isInteger(count) || count < 0) {
        throw new Error(`${action} count must be a non-negative integer`);
      }
      }
}
