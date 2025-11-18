class ListNode(object):
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

class Solution(object):
    def addTwoNumbers(self, l1, l2):
        """
        :type l1: Optional[ListNode]
        :type l2: Optional[ListNode]
        :rtype: Optional[ListNode]
        """
        dummy = ListNode(0)
        current = dummy
        carry = 0

        p1, p2 = l1, l2

        while p1 is not None or p2 is not None or carry:
            x = p1.val if p1 is not None else 0
            y = p2.val if p2 is not None else 0

            total = x + y + carry
            carry = total // 10
            digit = total % 10

            current.next = ListNode(digit)
            current = current.next

            if p1 is not None:
                p1 = p1.next
            if p2 is not None:
                p2 = p2.next

        return dummy.next
