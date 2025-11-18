class ListNodeNew {
    val: number
    next: ListNodeNew | null
    constructor(val?: number, next?: ListNodeNew | null) {
        this.val = (val===undefined ? 0 : val)
        this.next = (next===undefined ? null : next)
    }
}

function addTwoNumbersOptimized(l1: ListNodeNew | null, l2: ListNodeNew | null): ListNodeNew | null {
    const dummy = new ListNodeNew(0);
    let current: ListNodeNew | null = dummy;
    let carry = 0;

    let p1: ListNodeNew | null = l1;
    let p2: ListNodeNew | null = l2;

    while (p1 !== null || p2 !== null || carry !== 0) {
        const x = p1 ? p1.val : 0;
        const y = p2 ? p2.val : 0;

        const total = x + y + carry;
        carry = Math.floor(total / 10);
        const digit = total % 10;

        current.next = new ListNodeNew(digit);
        current = current.next;

        if (p1) p1 = p1.next;
        if (p2) p2 = p2.next;
    }

    return dummy.next;
}