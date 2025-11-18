class ListNode {
    val: number
    next: ListNode | null
    constructor(val?: number, next?: ListNode | null) {
        this.val = (val===undefined ? 0 : val)
        this.next = (next===undefined ? null : next)
    }
}

function addTwoNumbers(l1: ListNode | null, l2: ListNode | null): ListNode | null { 
    let current1 = l1; 
    let sum1:number = 0; 
    let i:number = 0; 
    while (current1 !== null) { 
        sum1 += current1.val*(10**i); 
        current1 = current1.next; i++; 
    } 
    let current2 = l2; 
    let sum2:number = 0; 
    let j:number = 0; 
    while (current2 !== null) {
        sum2 += current2.val*(10**j); 
        current2 = current2.next; 
        j++; 
    } 
    let total = sum1 + sum2; 
    let l3: ListNode | null = null; 
    let tail: ListNode | null = null; 
    if (total === 0) { 
        return new ListNode(0); 
    } 
    while (total>0) { 
        let newVal = total % 10; 
        total = Math.floor(total / 10); 
        const newNode = new ListNode(newVal); 
        if (!l3) { 
            l3 = newNode; 
            tail = newNode; 
        } else { 
            tail!.next = newNode; 
            tail = newNode; 
        } 
    } 
    return l3; 
};