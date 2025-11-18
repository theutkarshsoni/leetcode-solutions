class ListNode(object):
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

class SolutionOptimized(object):
    def addTwoNumbers(self, l1, l2):
        """
        :type l1: Optional[ListNode]
        :type l2: Optional[ListNode]
        :rtype: Optional[ListNode]
        """
    current1 = l1
    sum1 = 0
    i = 0
    while current1 is not None:
        sum1 += current1.val * (10 ** i)
        current1 = current1.next
        i += 1

    current2 = l2
    sum2 = 0
    j = 0
    while current2 is not None:
        sum2 += current2.val * (10 ** j)
        current2 = current2.next
        j += 1

    total = sum1 + sum2
    l3 = None
    tail = None

    if total == 0:
        return ListNode(0)

    while total > 0:
        newVal = total % 10
        total //= 10 
        newNode = ListNode(newVal)
        if l3 is None:
            l3 = newNode
            tail = newNode
        else:
            tail.next = newNode
            tail = newNode

    return l3