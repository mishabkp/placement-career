import type { CodeChallenge } from './codeChallenges';

export const HARD_EXTRA_CHALLENGES: CodeChallenge[] = [
  // H1. Trapping Rain Water
  {
    id: 'trapping-rain-water',
    title: 'Trapping Rain Water',
    category: 'Two Pointers',
    companies: ['Google', 'Amazon', 'Meta', 'Goldman Sachs'],
    difficulty: 'Hard',
    xp: 150,
    solved: false,
    desc: 'Given `n` non-negative integers representing an elevation map where the width of each bar is `1`, compute how much water it can trap after raining.',
    constraints: ['1 <= height.length <= 2 * 10^4'],
    examples: [
      { input: 'height = [0,1,0,2,1,0,1,3,2,1,2,1]', output: '6' },
      { input: 'height = [4,2,0,3,2,5]', output: '9' },
    ],
    starterCode: {
      javascript: `function trap(height) {\n  // Return total trapped rainwater\n}`,
      python: `def trap(height: list[int]) -> int:\n    pass`,
      cpp: `class Solution {\npublic:\n    int trap(vector<int>& height) {\n        return 0;\n    }\n};`,
      java: `class Solution {\n    public int trap(int[] height) {\n        return 0;\n    }\n}`,
    },
    solutionCode: {
      javascript: `function trap(height) {\n  let l = 0, r = height.length - 1, leftMax = 0, rightMax = 0, water = 0;\n  while (l < r) {\n    if (height[l] < height[r]) {\n      leftMax = Math.max(leftMax, height[l]);\n      water += leftMax - height[l++];\n    } else {\n      rightMax = Math.max(rightMax, height[r]);\n      water += rightMax - height[r--];\n    }\n  }\n  return water;\n}`,
      python: `def trap(height: list[int]) -> int:\n    l, r = 0, len(height) - 1\n    lmax = rmax = water = 0\n    while l < r:\n        if height[l] < height[r]:\n            lmax = max(lmax, height[l]); water += lmax - height[l]; l += 1\n        else:\n            rmax = max(rmax, height[r]); water += rmax - height[r]; r -= 1\n    return water`,
      cpp: `class Solution {\npublic:\n    int trap(vector<int>& height) {\n        int l = 0, r = height.size() - 1, lmax = 0, rmax = 0, water = 0;\n        while (l < r) {\n            if (height[l] < height[r]) { lmax = max(lmax, height[l]); water += lmax - height[l++]; }\n            else { rmax = max(rmax, height[r]); water += rmax - height[r--]; }\n        }\n        return water;\n    }\n};`,
      java: `class Solution {\n    public int trap(int[] height) {\n        int l = 0, r = height.length - 1, lmax = 0, rmax = 0, water = 0;\n        while (l < r) {\n            if (height[l] < height[r]) { lmax = Math.max(lmax, height[l]); water += lmax - height[l++]; }\n            else { rmax = Math.max(rmax, height[r]); water += rmax - height[r--]; }\n        }\n        return water;\n    }\n}`,
    },
    functionName: 'trap',
    testCases: [
      { id: 1, input: 'height = [0,1,0,2,1,0,1,3,2,1,2,1]', expectedOutput: '6', rawInput: [[0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]], rawExpected: 6 },
      { id: 2, input: 'height = [4,2,0,3,2,5]', expectedOutput: '9', rawInput: [[4, 2, 0, 3, 2, 5]], rawExpected: 9 },
    ],
    visualSteps: [
      { stepNumber: 1, description: 'Init two pointers on [4,2,0,3,2,5]: l=0 (4), r=5 (5). leftMax=4.', arrayState: [4, 2, 0, 3, 2, 5], activeIndices: [0, 5], pointers: { l: 0, r: 5 }, variables: { leftMax: 4, water: 0 } },
      { stepNumber: 2, description: 'At l=1 (2) -> +2; at l=2 (0) -> +4 (water=6).', arrayState: [4, 2, 0, 3, 2, 5], activeIndices: [1, 2], pointers: { l: 2, r: 5 }, variables: { water: 6 } },
      { stepNumber: 3, description: 'At l=3 (3) -> +1; at l=4 (2) -> +2. Total trapped = 9!', arrayState: [4, 2, 0, 3, 2, 5], activeIndices: [3, 4], variables: { water: 9 } },
    ],
    aiHints: ['Move the pointer with the smaller bar height inward, accumulating (maxSeen - height[ptr]).'],
    complexity: { time: 'O(N)', space: 'O(1)', approach: 'Two-pointer boundary water accumulation.' },
  },

  // H2. First Missing Positive
  {
    id: 'first-missing-positive',
    title: 'First Missing Positive',
    category: 'Arrays & Hashing',
    companies: ['Amazon', 'Microsoft', 'Google', 'Atlassian'],
    difficulty: 'Hard',
    xp: 150,
    solved: false,
    desc: 'Given an unsorted integer array `nums`, return the smallest missing positive integer in `O(N)` time and `O(1)` auxiliary space.',
    constraints: ['1 <= nums.length <= 10^5'],
    examples: [
      { input: 'nums = [3, 4, -1, 1]', output: '2' },
      { input: 'nums = [7, 8, 9, 11, 12]', output: '1' },
    ],
    starterCode: {
      javascript: `function firstMissingPositive(nums) {\n  // Return smallest missing positive integer\n}`,
      python: `def firstMissingPositive(nums: list[int]) -> int:\n    pass`,
      cpp: `class Solution {\npublic:\n    int firstMissingPositive(vector<int>& nums) {\n        return 1;\n    }\n};`,
      java: `class Solution {\n    public int firstMissingPositive(int[] nums) {\n        return 1;\n    }\n}`,
    },
    solutionCode: {
      javascript: `function firstMissingPositive(nums) {\n  const n = nums.length;\n  for (let i = 0; i < n; i++) {\n    while (nums[i] >= 1 && nums[i] <= n && nums[nums[i] - 1] !== nums[i]) {\n      const target = nums[i] - 1;\n      [nums[i], nums[target]] = [nums[target], nums[i]];\n    }\n  }\n  for (let i = 0; i < n; i++) if (nums[i] !== i + 1) return i + 1;\n  return n + 1;\n}`,
      python: `def firstMissingPositive(nums: list[int]) -> int:\n    n = len(nums)\n    for i in range(n):\n        while 1 <= nums[i] <= n and nums[nums[i] - 1] != nums[i]:\n            t = nums[i] - 1\n            nums[i], nums[t] = nums[t], nums[i]\n    for i in range(n):\n        if nums[i] != i + 1: return i + 1\n    return n + 1`,
      cpp: `class Solution {\npublic:\n    int firstMissingPositive(vector<int>& nums) {\n        int n = nums.size();\n        for (int i = 0; i < n; i++)\n            while (nums[i] >= 1 && nums[i] <= n && nums[nums[i] - 1] != nums[i])\n                swap(nums[i], nums[nums[i] - 1]);\n        for (int i = 0; i < n; i++) if (nums[i] != i + 1) return i + 1;\n        return n + 1;\n    }\n};`,
      java: `class Solution {\n    public int firstMissingPositive(int[] nums) {\n        int n = nums.length;\n        for (int i = 0; i < n; i++) {\n            while (nums[i] >= 1 && nums[i] <= n && nums[nums[i] - 1] != nums[i]) {\n                int t = nums[i] - 1, tmp = nums[i]; nums[i] = nums[t]; nums[t] = tmp;\n            }\n        }\n        for (int i = 0; i < n; i++) if (nums[i] != i + 1) return i + 1;\n        return n + 1;\n    }\n}`,
    },
    functionName: 'firstMissingPositive',
    testCases: [
      { id: 1, input: 'nums = [3, 4, -1, 1]', expectedOutput: '2', rawInput: [[3, 4, -1, 1]], rawExpected: 2 },
      { id: 2, input: 'nums = [7, 8, 9, 11, 12]', expectedOutput: '1', rawInput: [[7, 8, 9, 11, 12]], rawExpected: 1 },
      { id: 3, input: 'nums = [1, 2, 0]', expectedOutput: '3', rawInput: [[1, 2, 0]], rawExpected: 3 },
    ],
    visualSteps: [
      { stepNumber: 1, description: 'Cyclic-sort each value v in [1..n] into index v - 1.', arrayState: [3, 4, -1, 1], activeIndices: [0, 2], variables: { placing: 3 } },
      { stepNumber: 2, description: 'After swaps: 1 sits at idx 0, 3 at idx 2, 4 at idx 3.', arrayState: [1, -1, 3, 4], activeIndices: [0, 2, 3] },
      { stepNumber: 3, description: 'Scan left-to-right: index 1 holds -1 != 2 -> First Missing Positive = 2!', arrayState: [1, -1, 3, 4], activeIndices: [1], variables: { missing: 2 } },
    ],
    aiHints: ['Place every number x in [1, n] at index x - 1 via cyclic swaps.'],
    complexity: { time: 'O(N)', space: 'O(1)', approach: 'In-place Cyclic Sort.' },
  },

  // H3. Median of Two Sorted Arrays
  {
    id: 'median-two-sorted-arrays',
    title: 'Median of Two Sorted Arrays',
    category: 'Binary Search',
    companies: ['Google', 'Amazon', 'Apple', 'Microsoft'],
    difficulty: 'Hard',
    xp: 170,
    solved: false,
    desc: 'Given two sorted arrays `nums1` and `nums2` of size `m` and `n`, return the median of the two sorted arrays in `O(log(min(m, n)))` time.',
    constraints: ['0 <= m, n <= 1000', 'm + n >= 1'],
    examples: [
      { input: 'nums1 = [1, 3], nums2 = [2]', output: '2' },
      { input: 'nums1 = [1, 2], nums2 = [3, 4]', output: '2.5' },
    ],
    starterCode: {
      javascript: `function findMedianSortedArrays(nums1, nums2) {\n  // Return median\n}`,
      python: `def findMedianSortedArrays(nums1: list[int], nums2: list[int]) -> float:\n    pass`,
      cpp: `class Solution {\npublic:\n    double findMedianSortedArrays(vector<int>& nums1, vector<int>& nums2) {\n        return 0.0;\n    }\n};`,
      java: `class Solution {\n    public double findMedianSortedArrays(int[] nums1, int[] nums2) {\n        return 0.0;\n    }\n}`,
    },
    solutionCode: {
      javascript: `function findMedianSortedArrays(nums1, nums2) {\n  let A = nums1, B = nums2;\n  if (A.length > B.length) [A, B] = [B, A];\n  const m = A.length, n = B.length, half = Math.floor((m + n + 1) / 2);\n  let l = 0, r = m;\n  while (l <= r) {\n    const i = Math.floor((l + r) / 2), j = half - i;\n    const Aleft = i > 0 ? A[i - 1] : -Infinity, Aright = i < m ? A[i] : Infinity;\n    const Bleft = j > 0 ? B[j - 1] : -Infinity, Bright = j < n ? B[j] : Infinity;\n    if (Aleft <= Bright && Bleft <= Aright) {\n      if ((m + n) % 2 === 1) return Math.max(Aleft, Bleft);\n      return (Math.max(Aleft, Bleft) + Math.min(Aright, Bright)) / 2;\n    } else if (Aleft > Bright) r = i - 1;\n    else l = i + 1;\n  }\n  return 0;\n}`,
      python: `def findMedianSortedArrays(nums1: list[int], nums2: list[int]) -> float:\n    A, B = nums1, nums2\n    if len(A) > len(B): A, B = B, A\n    m, n = len(A), len(B)\n    half = (m + n + 1) // 2\n    l, r = 0, m\n    while l <= r:\n        i = (l + r) // 2; j = half - i\n        Al = A[i-1] if i > 0 else float('-inf'); Ar = A[i] if i < m else float('inf')\n        Bl = B[j-1] if j > 0 else float('-inf'); Br = B[j] if j < n else float('inf')\n        if Al <= Br and Bl <= Ar:\n            if (m + n) % 2: return float(max(Al, Bl))\n            return (max(Al, Bl) + min(Ar, Br)) / 2.0\n        elif Al > Br: r = i - 1\n        else: l = i + 1\n    return 0.0`,
      cpp: `class Solution {\npublic:\n    double findMedianSortedArrays(vector<int>& A, vector<int>& B) {\n        if (A.size() > B.size()) return findMedianSortedArrays(B, A);\n        int m = A.size(), n = B.size(), l = 0, r = m, half = (m + n + 1) / 2;\n        while (l <= r) {\n            int i = (l + r) / 2, j = half - i;\n            int Al = i > 0 ? A[i-1] : INT_MIN, Ar = i < m ? A[i] : INT_MAX;\n            int Bl = j > 0 ? B[j-1] : INT_MIN, Br = j < n ? B[j] : INT_MAX;\n            if (Al <= Br && Bl <= Ar) {\n                if ((m + n) % 2) return max(Al, Bl);\n                return (max(Al, Bl) + min(Ar, Br)) / 2.0;\n            } else if (Al > Br) r = i - 1; else l = i + 1;\n        }\n        return 0.0;\n    }\n};`,
      java: `class Solution {\n    public double findMedianSortedArrays(int[] A, int[] B) {\n        if (A.length > B.length) return findMedianSortedArrays(B, A);\n        int m = A.length, n = B.length, l = 0, r = m, half = (m + n + 1) / 2;\n        while (l <= r) {\n            int i = (l + r) / 2, j = half - i;\n            int Al = i > 0 ? A[i-1] : Integer.MIN_VALUE, Ar = i < m ? A[i] : Integer.MAX_VALUE;\n            int Bl = j > 0 ? B[j-1] : Integer.MIN_VALUE, Br = j < n ? B[j] : Integer.MAX_VALUE;\n            if (Al <= Br && Bl <= Ar) {\n                if ((m + n) % 2 == 1) return Math.max(Al, Bl);\n                return (Math.max(Al, Bl) + Math.min(Ar, Br)) / 2.0;\n            } else if (Al > Br) r = i - 1; else l = i + 1;\n        }\n        return 0.0;\n    }\n}`,
    },
    functionName: 'findMedianSortedArrays',
    testCases: [
      { id: 1, input: 'nums1 = [1, 3], nums2 = [2]', expectedOutput: '2', rawInput: [[1, 3], [2]], rawExpected: 2 },
      { id: 2, input: 'nums1 = [1, 2], nums2 = [3, 4]', expectedOutput: '2.5', rawInput: [[1, 2], [3, 4]], rawExpected: 2.5 },
    ],
    visualSteps: [
      { stepNumber: 1, description: 'Binary search partition cut i in smaller array A=[1, 2], B=[3, 4].', arrayState: [1, 2, 3, 4], activeIndices: [0, 1], pointers: { i: 2, j: 0 } },
      { stepNumber: 2, description: 'Verify Aleft(2) <= Bright(3) and Bleft(-INF) <= Aright(INF).', arrayState: [1, 2, 3, 4], activeIndices: [1, 2], variables: { leftMax: 2, rightMin: 3 } },
      { stepNumber: 3, description: 'Even total length -> median = (2 + 3) / 2 = 2.5!', arrayState: [1, 2, 3, 4], activeIndices: [1, 2], variables: { median: 2.5 } },
    ],
    aiHints: ['Binary search the partition index on the shorter array so left halves hold half of total elements.'],
    complexity: { time: 'O(log(min(M, N)))', space: 'O(1)', approach: 'Partition Binary Search.' },
  },

  // H4. Largest Rectangle in Histogram
  {
    id: 'largest-rectangle-histogram',
    title: 'Largest Rectangle in Histogram',
    category: 'Stacks & Queues',
    companies: ['Google', 'Amazon', 'Meta', 'Microsoft'],
    difficulty: 'Hard',
    xp: 160,
    solved: false,
    desc: 'Given an array of integers `heights` representing the histogram bar heights (width 1 each), return the area of the largest rectangle in the histogram.',
    constraints: ['1 <= heights.length <= 10^5'],
    examples: [
      { input: 'heights = [2, 1, 5, 6, 2, 3]', output: '10' },
    ],
    starterCode: {
      javascript: `function largestRectangleArea(heights) {\n  // Return max rectangle area\n}`,
      python: `def largestRectangleArea(heights: list[int]) -> int:\n    pass`,
      cpp: `class Solution {\npublic:\n    int largestRectangleArea(vector<int>& heights) {\n        return 0;\n    }\n};`,
      java: `class Solution {\n    public int largestRectangleArea(int[] heights) {\n        return 0;\n    }\n}`,
    },
    solutionCode: {
      javascript: `function largestRectangleArea(heights) {\n  const st = [];\n  let maxArea = 0;\n  for (let i = 0; i <= heights.length; i++) {\n    const h = i === heights.length ? 0 : heights[i];\n    while (st.length && heights[st[st.length - 1]] > h) {\n      const height = heights[st.pop()];\n      const width = st.length ? i - st[st.length - 1] - 1 : i;\n      maxArea = Math.max(maxArea, height * width);\n    }\n    st.push(i);\n  }\n  return maxArea;\n}`,
      python: `def largestRectangleArea(heights: list[int]) -> int:\n    st, best = [], 0\n    for i in range(len(heights) + 1):\n        h = 0 if i == len(heights) else heights[i]\n        while st and heights[st[-1]] > h:\n            height = heights[st.pop()]\n            width = i - st[-1] - 1 if st else i\n            best = max(best, height * width)\n        st.append(i)\n    return best`,
      cpp: `class Solution {\npublic:\n    int largestRectangleArea(vector<int>& heights) {\n        stack<int> st; int best = 0, n = heights.size();\n        for (int i = 0; i <= n; i++) {\n            int h = (i == n) ? 0 : heights[i];\n            while (!st.empty() && heights[st.top()] > h) {\n                int height = heights[st.top()]; st.pop();\n                int width = st.empty() ? i : i - st.top() - 1;\n                best = max(best, height * width);\n            }\n            st.push(i);\n        }\n        return best;\n    }\n};`,
      java: `class Solution {\n    public int largestRectangleArea(int[] heights) {\n        Deque<Integer> st = new ArrayDeque<>(); int best = 0, n = heights.length;\n        for (int i = 0; i <= n; i++) {\n            int h = (i == n) ? 0 : heights[i];\n            while (!st.isEmpty() && heights[st.peek()] > h) {\n                int height = heights[st.pop()];\n                int width = st.isEmpty() ? i : i - st.peek() - 1;\n                best = Math.max(best, height * width);\n            }\n            st.push(i);\n        }\n        return best;\n    }\n}`,
    },
    functionName: 'largestRectangleArea',
    testCases: [
      { id: 1, input: 'heights = [2, 1, 5, 6, 2, 3]', expectedOutput: '10', rawInput: [[2, 1, 5, 6, 2, 3]], rawExpected: 10 },
      { id: 2, input: 'heights = [2, 4]', expectedOutput: '4', rawInput: [[2, 4]], rawExpected: 4 },
    ],
    visualSteps: [
      { stepNumber: 1, description: 'Monotonic increasing stack holds indices of [1, 5, 6].', arrayState: [2, 1, 5, 6, 2, 3], activeIndices: [1, 2, 3], stackOrMapState: ['idx 1 (1)', 'idx 2 (5)', 'idx 3 (6)'] },
      { stepNumber: 2, description: 'Bar 2 at index 4 pops 6 (area 6*1=6) and pops 5 (width 2 -> area 5*2=10!).', arrayState: [2, 1, 5, 6, 2, 3], activeIndices: [2, 3], variables: { maxArea: 10 } },
      { stepNumber: 3, description: 'Sentinel 0 flushes stack; maximum rectangle area remains 10!', arrayState: [2, 1, 5, 6, 2, 3], activeIndices: [2, 3], variables: { maxArea: 10 } },
    ],
    aiHints: ['Use a monotonic increasing stack of bar indices and append a trailing 0-height sentinel.'],
    complexity: { time: 'O(N)', space: 'O(N)', approach: 'Monotonic Increasing Stack.' },
  },

  // H5. Sliding Window Maximum
  {
    id: 'sliding-window-maximum',
    title: 'Sliding Window Maximum',
    category: 'Sliding Window',
    companies: ['Amazon', 'Google', 'Microsoft', 'PhonePe'],
    difficulty: 'Hard',
    xp: 155,
    solved: false,
    desc: 'Given an integer array `nums` and a sliding window of size `k` moving left to right, return the max element in every window.',
    constraints: ['1 <= nums.length <= 10^5', '1 <= k <= nums.length'],
    examples: [
      { input: 'nums = [1,3,-1,-3,5,3,6,7], k = 3', output: '[3,3,5,5,6,7]' },
    ],
    starterCode: {
      javascript: `function maxSlidingWindow(nums, k) {\n  // Return array of window maximums\n}`,
      python: `def maxSlidingWindow(nums: list[int], k: int) -> list[int]:\n    pass`,
      cpp: `class Solution {\npublic:\n    vector<int> maxSlidingWindow(vector<int>& nums, int k) {\n        return {};\n    }\n};`,
      java: `class Solution {\n    public int[] maxSlidingWindow(int[] nums, int k) {\n        return new int[0];\n    }\n}`,
    },
    solutionCode: {
      javascript: `function maxSlidingWindow(nums, k) {\n  const dq = [], res = [];\n  for (let i = 0; i < nums.length; i++) {\n    if (dq.length && dq[0] <= i - k) dq.shift();\n    while (dq.length && nums[dq[dq.length - 1]] <= nums[i]) dq.pop();\n    dq.push(i);\n    if (i >= k - 1) res.push(nums[dq[0]]);\n  }\n  return res;\n}`,
      python: `def maxSlidingWindow(nums: list[int], k: int) -> list[int]:\n    from collections import deque\n    dq, res = deque(), []\n    for i, x in enumerate(nums):\n        if dq and dq[0] <= i - k: dq.popleft()\n        while dq and nums[dq[-1]] <= x: dq.pop()\n        dq.append(i)\n        if i >= k - 1: res.append(nums[dq[0]])\n    return res`,
      cpp: `class Solution {\npublic:\n    vector<int> maxSlidingWindow(vector<int>& nums, int k) {\n        deque<int> dq; vector<int> res;\n        for (int i = 0; i < (int)nums.size(); i++) {\n            if (!dq.empty() && dq.front() <= i - k) dq.pop_front();\n            while (!dq.empty() && nums[dq.back()] <= nums[i]) dq.pop_back();\n            dq.push_back(i);\n            if (i >= k - 1) res.push_back(nums[dq.front()]);\n        }\n        return res;\n    }\n};`,
      java: `class Solution {\n    public int[] maxSlidingWindow(int[] nums, int k) {\n        Deque<Integer> dq = new ArrayDeque<>();\n        int[] res = new int[nums.length - k + 1];\n        for (int i = 0; i < nums.length; i++) {\n            if (!dq.isEmpty() && dq.peekFirst() <= i - k) dq.pollFirst();\n            while (!dq.isEmpty() && nums[dq.peekLast()] <= nums[i]) dq.pollLast();\n            dq.addLast(i);\n            if (i >= k - 1) res[i - k + 1] = nums[dq.peekFirst()];\n        }\n        return res;\n    }\n}`,
    },
    functionName: 'maxSlidingWindow',
    testCases: [
      { id: 1, input: 'nums = [1,3,-1,-3,5,3,6,7], k = 3', expectedOutput: '[3,3,5,5,6,7]', rawInput: [[1, 3, -1, -3, 5, 3, 6, 7], 3], rawExpected: [3, 3, 5, 5, 6, 7] },
      { id: 2, input: 'nums = [1], k = 1', expectedOutput: '[1]', rawInput: [[1], 1], rawExpected: [1] },
    ],
    visualSteps: [
      { stepNumber: 1, description: 'Window [1, 3, -1]: monotonic deque keeps [idx 1 (3), idx 2 (-1)] -> max 3.', arrayState: [1, 3, -1, -3, 5, 3, 6, 7], activeIndices: [0, 1, 2], stackOrMapState: [3, -1] },
      { stepNumber: 2, description: '5 arrives at index 4: evicts smaller tail values -> deque [5] -> max 5.', arrayState: [1, 3, -1, -3, 5, 3, 6, 7], activeIndices: [4], stackOrMapState: [5] },
      { stepNumber: 3, description: 'Slide to end -> window maximums = [3, 3, 5, 5, 6, 7].', arrayState: [3, 3, 5, 5, 6, 7], activeIndices: [0, 1, 2, 3, 4, 5] },
    ],
    aiHints: ['Maintain a decreasing monotonic deque of indices; front is always the window maximum.'],
    complexity: { time: 'O(N)', space: 'O(K)', approach: 'Monotonic Deque Sliding Window.' },
  },

  // H6. Minimum Window Substring
  {
    id: 'min-window-substring',
    title: 'Minimum Window Substring',
    category: 'Sliding Window',
    companies: ['Meta', 'Amazon', 'Google', 'Uber'],
    difficulty: 'Hard',
    xp: 165,
    solved: false,
    desc: 'Given strings `s` and `t`, return the minimum window substring of `s` such that every character in `t` (including duplicates) is included in the window.',
    constraints: ['1 <= s.length, t.length <= 10^5'],
    examples: [
      { input: 's = "ADOBECODEBANC", t = "ABC"', output: '"BANC"' },
    ],
    starterCode: {
      javascript: `function minWindow(s, t) {\n  // Return minimum window substring\n}`,
      python: `def minWindow(s: str, t: str) -> str:\n    pass`,
      cpp: `class Solution {\npublic:\n    string minWindow(string s, string t) {\n        return "";\n    }\n};`,
      java: `class Solution {\n    public String minWindow(String s, String t) {\n        return "";\n    }\n}`,
    },
    solutionCode: {
      javascript: `function minWindow(s, t) {\n  if (!t || s.length < t.length) return '';\n  const need = {};\n  for (const c of t) need[c] = (need[c] || 0) + 1;\n  let have = 0, req = Object.keys(need).length, l = 0, bestLen = Infinity, bestStart = 0;\n  const win = {};\n  for (let r = 0; r < s.length; r++) {\n    const c = s[r]; win[c] = (win[c] || 0) + 1;\n    if (need[c] && win[c] === need[c]) have++;\n    while (have === req) {\n      if (r - l + 1 < bestLen) { bestLen = r - l + 1; bestStart = l; }\n      const lc = s[l++]; win[lc]--;\n      if (need[lc] && win[lc] < need[lc]) have--;\n    }\n  }\n  return bestLen === Infinity ? '' : s.slice(bestStart, bestStart + bestLen);\n}`,
      python: `def minWindow(s: str, t: str) -> str:\n    if not t or len(s) < len(t): return ""\n    need = {}\n    for c in t: need[c] = need.get(c, 0) + 1\n    have, req, l = 0, len(need), 0\n    best_len, best_start = float('inf'), 0\n    win = {}\n    for r, c in enumerate(s):\n        win[c] = win.get(c, 0) + 1\n        if c in need and win[c] == need[c]: have += 1\n        while have == req:\n            if r - l + 1 < best_len:\n                best_len, best_start = r - l + 1, l\n            lc = s[l]; l += 1\n            win[lc] -= 1\n            if lc in need and win[lc] < need[lc]: have -= 1\n    return "" if best_len == float('inf') else s[best_start:best_start + best_len]`,
      cpp: `class Solution {\npublic:\n    string minWindow(string s, string t) {\n        int need[128] = {0}, req = 0;\n        for (char c : t) if (need[c]++ == 0) req++;\n        int win[128] = {0}, have = 0, l = 0, bestLen = INT_MAX, bestL = 0;\n        for (int r = 0; r < (int)s.size(); r++) {\n            char c = s[r];\n            if (++win[c] == need[c]) have++;\n            while (have == req) {\n                if (r - l + 1 < bestLen) { bestLen = r - l + 1; bestL = l; }\n                char lc = s[l++];\n                if (--win[lc] < need[lc]) have--;\n            }\n        }\n        return bestLen == INT_MAX ? "" : s.substr(bestL, bestLen);\n    }\n};`,
      java: `class Solution {\n    public String minWindow(String s, String t) {\n        int[] need = new int[128], win = new int[128]; int req = 0;\n        for (char c : t.toCharArray()) if (need[c]++ == 0) req++;\n        int have = 0, l = 0, bestLen = Integer.MAX_VALUE, bestL = 0;\n        for (int r = 0; r < s.length(); r++) {\n            char c = s.charAt(r);\n            if (++win[c] == need[c]) have++;\n            while (have == req) {\n                if (r - l + 1 < bestLen) { bestLen = r - l + 1; bestL = l; }\n                char lc = s.charAt(l++);\n                if (--win[lc] < need[lc]) have--;\n            }\n        }\n        return bestLen == Integer.MAX_VALUE ? "" : s.substring(bestL, bestL + bestLen);\n    }\n}`,
    },
    functionName: 'minWindow',
    testCases: [
      { id: 1, input: 's = "ADOBECODEBANC", t = "ABC"', expectedOutput: '"BANC"', rawInput: ['ADOBECODEBANC', 'ABC'], rawExpected: 'BANC' },
      { id: 2, input: 's = "a", t = "aa"', expectedOutput: '""', rawInput: ['a', 'aa'], rawExpected: '' },
    ],
    visualSteps: [
      { stepNumber: 1, description: 'Expand right until "ADOBEC" covers A, B, C (len 6).', arrayState: ['A', 'D', 'O', 'B', 'E', 'C', 'O', 'D', 'E', 'B', 'A', 'N', 'C'], activeIndices: [0, 3, 5], pointers: { l: 0, r: 5 }, variables: { best: 'ADOBEC' } },
      { stepNumber: 2, description: 'Slide and shrink from left until new window "BANC" covers A, B, C.', arrayState: ['A', 'D', 'O', 'B', 'E', 'C', 'O', 'D', 'E', 'B', 'A', 'N', 'C'], activeIndices: [9, 10, 11, 12], pointers: { l: 9, r: 12 }, variables: { best: 'BANC' } },
      { stepNumber: 3, description: 'Shortest valid window = "BANC" (length 4)!', arrayState: ['B', 'A', 'N', 'C'], activeIndices: [0, 1, 2, 3], variables: { result: 'BANC' } },
    ],
    aiHints: ['Expand right until all required counts are satisfied, then contract left greedily.'],
    complexity: { time: 'O(N + M)', space: 'O(1)', approach: 'Frequency-counted Sliding Window.' },
  },

  // H7. Edit Distance
  {
    id: 'edit-distance',
    title: 'Edit Distance (Levenshtein)',
    category: 'Dynamic Programming',
    companies: ['Google', 'Amazon', 'Microsoft'],
    difficulty: 'Hard',
    xp: 155,
    solved: false,
    desc: 'Given two strings `word1` and `word2`, return the minimum number of operations (insert, delete, replace) required to convert `word1` to `word2`.',
    constraints: ['0 <= word1.length, word2.length <= 500'],
    examples: [
      { input: 'word1 = "horse", word2 = "ros"', output: '3' },
    ],
    starterCode: {
      javascript: `function minDistance(word1, word2) {\n  // Return min edit distance\n}`,
      python: `def minDistance(word1: str, word2: str) -> int:\n    pass`,
      cpp: `class Solution {\npublic:\n    int minDistance(string word1, string word2) {\n        return 0;\n    }\n};`,
      java: `class Solution {\n    public int minDistance(String word1, String word2) {\n        return 0;\n    }\n}`,
    },
    solutionCode: {
      javascript: `function minDistance(word1, word2) {\n  const m = word1.length, n = word2.length;\n  const dp = Array.from({ length: m + 1 }, (_, i) => Array.from({ length: n + 1 }, (__, j) => (i === 0 ? j : j === 0 ? i : 0)));\n  for (let i = 1; i <= m; i++) {\n    for (let j = 1; j <= n; j++) {\n      if (word1[i - 1] === word2[j - 1]) dp[i][j] = dp[i - 1][j - 1];\n      else dp[i][j] = 1 + Math.min(dp[i - 1][j - 1], dp[i - 1][j], dp[i][j - 1]);\n    }\n  }\n  return dp[m][n];\n}`,
      python: `def minDistance(word1: str, word2: str) -> int:\n    m, n = len(word1), len(word2)\n    dp = [[0] * (n + 1) for _ in range(m + 1)]\n    for i in range(m + 1): dp[i][0] = i\n    for j in range(n + 1): dp[0][j] = j\n    for i in range(1, m + 1):\n        for j in range(1, n + 1):\n            if word1[i - 1] == word2[j - 1]: dp[i][j] = dp[i - 1][j - 1]\n            else: dp[i][j] = 1 + min(dp[i - 1][j - 1], dp[i - 1][j], dp[i][j - 1])\n    return dp[m][n]`,
      cpp: `class Solution {\npublic:\n    int minDistance(string w1, string w2) {\n        int m = w1.size(), n = w2.size();\n        vector<vector<int>> dp(m + 1, vector<int>(n + 1));\n        for (int i = 0; i <= m; i++) dp[i][0] = i;\n        for (int j = 0; j <= n; j++) dp[0][j] = j;\n        for (int i = 1; i <= m; i++)\n            for (int j = 1; j <= n; j++)\n                dp[i][j] = (w1[i-1] == w2[j-1]) ? dp[i-1][j-1] : 1 + min({dp[i-1][j-1], dp[i-1][j], dp[i][j-1]});\n        return dp[m][n];\n    }\n};`,
      java: `class Solution {\n    public int minDistance(String w1, String w2) {\n        int m = w1.length(), n = w2.length();\n        int[][] dp = new int[m + 1][n + 1];\n        for (int i = 0; i <= m; i++) dp[i][0] = i;\n        for (int j = 0; j <= n; j++) dp[0][j] = j;\n        for (int i = 1; i <= m; i++)\n            for (int j = 1; j <= n; j++)\n                dp[i][j] = (w1.charAt(i-1) == w2.charAt(j-1)) ? dp[i-1][j-1] : 1 + Math.min(dp[i-1][j-1], Math.min(dp[i-1][j], dp[i][j-1]));\n        return dp[m][n];\n    }\n}`,
    },
    functionName: 'minDistance',
    testCases: [
      { id: 1, input: 'word1 = "horse", word2 = "ros"', expectedOutput: '3', rawInput: ['horse', 'ros'], rawExpected: 3 },
      { id: 2, input: 'word1 = "intention", word2 = "execution"', expectedOutput: '5', rawInput: ['intention', 'execution'], rawExpected: 5 },
    ],
    visualSteps: [
      { stepNumber: 1, description: 'Replace h -> r in "horse" -> "rorse" (cost 1).', arrayState: ['r', 'o', 'r', 's', 'e'], activeIndices: [0], variables: { ops: 1 } },
      { stepNumber: 2, description: 'Delete middle "r" -> "rose" (cost 2).', arrayState: ['r', 'o', 's', 'e'], activeIndices: [2], variables: { ops: 2 } },
      { stepNumber: 3, description: 'Delete trailing "e" -> "ros" (total Edit Distance = 3)!', arrayState: ['r', 'o', 's'], activeIndices: [0, 1, 2], variables: { ops: 3 } },
    ],
    aiHints: ['Use 2D DP table where dp[i][j] transitions from replace (i-1,j-1), delete (i-1,j), or insert (i,j-1).'],
    complexity: { time: 'O(M * N)', space: 'O(M * N)', approach: '2D Levenshtein Dynamic Programming.' },
  },

  // H8. Longest Valid Parentheses
  {
    id: 'longest-valid-parentheses',
    title: 'Longest Valid Parentheses',
    category: 'Stacks & Queues',
    companies: ['Amazon', 'Google', 'Microsoft'],
    difficulty: 'Hard',
    xp: 155,
    solved: false,
    desc: 'Given a string containing just the characters `"("` and `")"`, return the length of the longest valid (well-formed) parentheses substring.',
    constraints: ['0 <= s.length <= 3 * 10^4'],
    examples: [
      { input: 's = ")()())"', output: '4' },
    ],
    starterCode: {
      javascript: `function longestValidParentheses(s) {\n  // Return longest valid length\n}`,
      python: `def longestValidParentheses(s: str) -> int:\n    pass`,
      cpp: `class Solution {\npublic:\n    int longestValidParentheses(string s) {\n        return 0;\n    }\n};`,
      java: `class Solution {\n    public int longestValidParentheses(String s) {\n        return 0;\n    }\n}`,
    },
    solutionCode: {
      javascript: `function longestValidParentheses(s) {\n  const st = [-1];\n  let best = 0;\n  for (let i = 0; i < s.length; i++) {\n    if (s[i] === '(') st.push(i);\n    else {\n      st.pop();\n      if (st.length === 0) st.push(i);\n      else best = Math.max(best, i - st[st.length - 1]);\n    }\n  }\n  return best;\n}`,
      python: `def longestValidParentheses(s: str) -> int:\n    st, best = [-1], 0\n    for i, c in enumerate(s):\n        if c == '(':\n            st.append(i)\n        else:\n            st.pop()\n            if not st: st.append(i)\n            else: best = max(best, i - st[-1])\n    return best`,
      cpp: `class Solution {\npublic:\n    int longestValidParentheses(string s) {\n        stack<int> st; st.push(-1); int best = 0;\n        for (int i = 0; i < (int)s.size(); i++) {\n            if (s[i] == '(') st.push(i);\n            else { st.pop(); if (st.empty()) st.push(i); else best = max(best, i - st.top()); }\n        }\n        return best;\n    }\n};`,
      java: `class Solution {\n    public int longestValidParentheses(String s) {\n        Deque<Integer> st = new ArrayDeque<>(); st.push(-1); int best = 0;\n        for (int i = 0; i < s.length(); i++) {\n            if (s.charAt(i) == '(') st.push(i);\n            else { st.pop(); if (st.isEmpty()) st.push(i); else best = Math.max(best, i - st.peek()); }\n        }\n        return best;\n    }\n}`,
    },
    functionName: 'longestValidParentheses',
    testCases: [
      { id: 1, input: 's = ")()())"', expectedOutput: '4', rawInput: [')()())'], rawExpected: 4 },
      { id: 2, input: 's = "(()"', expectedOutput: '2', rawInput: ['(()'], rawExpected: 2 },
    ],
    visualSteps: [
      { stepNumber: 1, description: 'Init index stack [-1]. Unmatched ")" at 0 updates base to [0].', arrayState: [')', '(', ')', '(', ')', ')'], activeIndices: [0], stackOrMapState: [0] },
      { stepNumber: 2, description: 'Match () at 1..2 (len=2) and () at 3..4 -> distance from base 0 = 4 - 0 = 4!', arrayState: [')', '(', ')', '(', ')', ')'], activeIndices: [1, 2, 3, 4], stackOrMapState: [0], variables: { best: 4 } },
      { stepNumber: 3, description: 'Trailing ")" at 5 resets base; longest valid = 4.', arrayState: [')', '(', ')', '(', ')', ')'], activeIndices: [1, 2, 3, 4], variables: { result: 4 } },
    ],
    aiHints: ['Keep the index of the last unmatched boundary at the bottom of the stack (initially -1).'],
    complexity: { time: 'O(N)', space: 'O(N)', approach: 'Index Stack Boundary Tracking.' },
  },

  // H9. N-Queens II (Total Solutions)
  {
    id: 'n-queens-ii',
    title: 'N-Queens II (Total Boards)',
    category: 'Backtracking',
    companies: ['Google', 'Amazon', 'Microsoft'],
    difficulty: 'Hard',
    xp: 160,
    solved: false,
    desc: 'Given an integer `n`, return the number of distinct solutions to the n-queens puzzle.',
    constraints: ['1 <= n <= 9'],
    examples: [
      { input: 'n = 4', output: '2' },
      { input: 'n = 1', output: '1' },
    ],
    starterCode: {
      javascript: `function totalNQueens(n) {\n  // Return number of valid n-queen boards\n}`,
      python: `def totalNQueens(n: int) -> int:\n    pass`,
      cpp: `class Solution {\npublic:\n    int totalNQueens(int n) {\n        return 0;\n    }\n};`,
      java: `class Solution {\n    public int totalNQueens(int n) {\n        return 0;\n    }\n}`,
    },
    solutionCode: {
      javascript: `function totalNQueens(n) {\n  const cols = new Set(), d1 = new Set(), d2 = new Set();\n  let count = 0;\n  const dfs = (r) => {\n    if (r === n) { count++; return; }\n    for (let c = 0; c < n; c++) {\n      if (cols.has(c) || d1.has(r - c) || d2.has(r + c)) continue;\n      cols.add(c); d1.add(r - c); d2.add(r + c);\n      dfs(r + 1);\n      cols.delete(c); d1.delete(r - c); d2.delete(r + c);\n    }\n  };\n  dfs(0);\n  return count;\n}`,
      python: `def totalNQueens(n: int) -> int:\n    cols, d1, d2 = set(), set(), set()\n    def dfs(r):\n        if r == n: return 1\n        ans = 0\n        for c in range(n):\n            if c in cols or (r - c) in d1 or (r + c) in d2: continue\n            cols.add(c); d1.add(r - c); d2.add(r + c)\n            ans += dfs(r + 1)\n            cols.remove(c); d1.remove(r - c); d2.remove(r + c)\n        return ans\n    return dfs(0)`,
      cpp: `class Solution {\npublic:\n    int dfs(int r, int n, int cols, int d1, int d2) {\n        if (r == n) return 1;\n        int cnt = 0;\n        for (int c = 0; c < n; c++) {\n            int cm = 1 << c, m1 = 1 << (r - c + n), m2 = 1 << (r + c);\n            if ((cols & cm) || (d1 & m1) || (d2 & m2)) continue;\n            cnt += dfs(r + 1, n, cols | cm, d1 | m1, d2 | m2);\n        }\n        return cnt;\n    }\n    int totalNQueens(int n) { return dfs(0, n, 0, 0, 0); }\n};`,
      java: `class Solution {\n    private int dfs(int r, int n, int cols, int d1, int d2) {\n        if (r == n) return 1;\n        int cnt = 0;\n        for (int c = 0; c < n; c++) {\n            int cm = 1 << c, m1 = 1 << (r - c + n), m2 = 1 << (r + c);\n            if ((cols & cm) != 0 || (d1 & m1) != 0 || (d2 & m2) != 0) continue;\n            cnt += dfs(r + 1, n, cols | cm, d1 | m1, d2 | m2);\n        }\n        return cnt;\n    }\n    public int totalNQueens(int n) { return dfs(0, n, 0, 0, 0); }\n}`,
    },
    functionName: 'totalNQueens',
    testCases: [
      { id: 1, input: 'n = 4', expectedOutput: '2', rawInput: [4], rawExpected: 2 },
      { id: 2, input: 'n = 8', expectedOutput: '92', rawInput: [8], rawExpected: 92 },
    ],
    visualSteps: [
      { stepNumber: 1, description: 'Place Queen in row 0 col 1; mark col=1, diag(r-c)=-1, anti(r+c)=1.', arrayState: ['.', 'Q', '.', '.'], activeIndices: [1], variables: { row: 0, solutions: 0 } },
      { stepNumber: 2, description: 'Place Queens at (1,3), (2,0), (3,2) -> valid 4-Queen board #1!', arrayState: ['Q@1', 'Q@3', 'Q@0', 'Q@2'], activeIndices: [0, 1, 2, 3], variables: { solutions: 1 } },
      { stepNumber: 3, description: 'Mirror placement yields board #2 -> total = 2 solutions.', arrayState: ['Q@2', 'Q@0', 'Q@3', 'Q@1'], activeIndices: [0, 1, 2, 3], variables: { solutions: 2 } },
    ],
    aiHints: ['Track occupied columns, (row - col) diagonals, and (row + col) anti-diagonals.'],
    complexity: { time: 'O(N!)', space: 'O(N)', approach: 'Diagonal-pruned Backtracking.' },
  },

  // H10. Maximal Rectangle
  {
    id: 'maximal-rectangle',
    title: 'Maximal Rectangle in Binary Matrix',
    category: 'Matrix & Grids',
    companies: ['Google', 'Amazon', 'Meta'],
    difficulty: 'Hard',
    xp: 170,
    solved: false,
    desc: 'Given a `rows x cols` binary matrix filled with `"0"`s and `"1"`s, find the largest rectangle containing only `"1"`s and return its area.',
    constraints: ['1 <= rows, cols <= 200'],
    examples: [
      { input: 'matrix = [["1","0","1","0","0"],["1","0","1","1","1"],["1","1","1","1","1"],["1","0","0","1","0"]]', output: '6' },
    ],
    starterCode: {
      javascript: `function maximalRectangle(matrix) {\n  // Return max rectangle area of 1s\n}`,
      python: `def maximalRectangle(matrix: list[list[str]]) -> int:\n    pass`,
      cpp: `class Solution {\npublic:\n    int maximalRectangle(vector<vector<char>>& matrix) {\n        return 0;\n    }\n};`,
      java: `class Solution {\n    public int maximalRectangle(char[][] matrix) {\n        return 0;\n    }\n}`,
    },
    solutionCode: {
      javascript: `function maximalRectangle(matrix) {\n  const cols = matrix[0].length, h = new Array(cols).fill(0);\n  let best = 0;\n  for (const row of matrix) {\n    for (let c = 0; c < cols; c++) h[c] = row[c] === '1' ? h[c] + 1 : 0;\n    const st = [];\n    for (let i = 0; i <= cols; i++) {\n      const cur = i === cols ? 0 : h[i];\n      while (st.length && h[st[st.length - 1]] > cur) {\n        const ht = h[st.pop()], w = st.length ? i - st[st.length - 1] - 1 : i;\n        best = Math.max(best, ht * w);\n      }\n      st.push(i);\n    }\n  }\n  return best;\n}`,
      python: `def maximalRectangle(matrix: list[list[str]]) -> int:\n    cols = len(matrix[0])\n    h = [0] * cols\n    best = 0\n    for row in matrix:\n        for c in range(cols): h[c] = h[c] + 1 if row[c] == '1' else 0\n        st = []\n        for i in range(cols + 1):\n            cur = 0 if i == cols else h[i]\n            while st and h[st[-1]] > cur:\n                ht = h[st.pop()]\n                w = i - st[-1] - 1 if st else i\n                best = max(best, ht * w)\n            st.append(i)\n    return best`,
      cpp: `class Solution {\npublic:\n    int maximalRectangle(vector<vector<char>>& matrix) {\n        int cols = matrix[0].size(), best = 0;\n        vector<int> h(cols, 0);\n        for (auto& row : matrix) {\n            for (int c = 0; c < cols; c++) h[c] = (row[c] == '1') ? h[c] + 1 : 0;\n            stack<int> st;\n            for (int i = 0; i <= cols; i++) {\n                int cur = (i == cols) ? 0 : h[i];\n                while (!st.empty() && h[st.top()] > cur) {\n                    int ht = h[st.top()]; st.pop();\n                    int w = st.empty() ? i : i - st.top() - 1;\n                    best = max(best, ht * w);\n                }\n                st.push(i);\n            }\n        }\n        return best;\n    }\n};`,
      java: `class Solution {\n    public int maximalRectangle(char[][] matrix) {\n        int cols = matrix[0].length, best = 0; int[] h = new int[cols];\n        for (char[] row : matrix) {\n            for (int c = 0; c < cols; c++) h[c] = (row[c] == '1') ? h[c] + 1 : 0;\n            Deque<Integer> st = new ArrayDeque<>();\n            for (int i = 0; i <= cols; i++) {\n                int cur = (i == cols) ? 0 : h[i];\n                while (!st.isEmpty() && h[st.peek()] > cur) {\n                    int ht = h[st.pop()], w = st.isEmpty() ? i : i - st.peek() - 1;\n                    best = Math.max(best, ht * w);\n                }\n                st.push(i);\n            }\n        }\n        return best;\n    }\n}`,
    },
    functionName: 'maximalRectangle',
    testCases: [
      { id: 1, input: 'matrix = [["1","0","1","0","0"],["1","0","1","1","1"],["1","1","1","1","1"],["1","0","0","1","0"]]', expectedOutput: '6', rawInput: [[['1', '0', '1', '0', '0'], ['1', '0', '1', '1', '1'], ['1', '1', '1', '1', '1'], ['1', '0', '0', '1', '0']]], rawExpected: 6 },
    ],
    visualSteps: [
      { stepNumber: 1, description: 'Row 1 histogram heights: [2, 0, 2, 1, 1] -> max area = 3.', arrayState: [2, 0, 2, 1, 1], activeIndices: [2, 3, 4], variables: { best: 3 } },
      { stepNumber: 2, description: 'Row 2 histogram heights: [3, 1, 3, 2, 2].', arrayState: [3, 1, 3, 2, 2], activeIndices: [2, 3, 4], variables: { row: 2 } },
      { stepNumber: 3, description: 'Monotonic stack finds height 2 x width 3 across cols [2..4] -> area = 6!', arrayState: [3, 1, 3, 2, 2], activeIndices: [2, 3, 4], variables: { maxArea: 6 } },
    ],
    aiHints: ['Compress each row into histogram bar heights and run Largest Rectangle in Histogram per row.'],
    complexity: { time: 'O(R * C)', space: 'O(C)', approach: 'Row-by-row Histogram Stack.' },
  },

  // H11. Candy Distribution
  {
    id: 'candy-distribution',
    title: 'Candy Distribution',
    category: 'Greedy & Intervals',
    companies: ['Amazon', 'Google', 'Flipkart'],
    difficulty: 'Hard',
    xp: 145,
    solved: false,
    desc: 'Each child has a rating. Give every child at least 1 candy, and children with a higher rating get more candies than their neighbors. Return the minimum candies needed.',
    constraints: ['1 <= ratings.length <= 2 * 10^4'],
    examples: [
      { input: 'ratings = [1, 0, 2]', output: '5' },
      { input: 'ratings = [1, 2, 2]', output: '4' },
    ],
    starterCode: {
      javascript: `function candy(ratings) {\n  // Return min total candies\n}`,
      python: `def candy(ratings: list[int]) -> int:\n    pass`,
      cpp: `class Solution {\npublic:\n    int candy(vector<int>& ratings) {\n        return 0;\n    }\n};`,
      java: `class Solution {\n    public int candy(int[] ratings) {\n        return 0;\n    }\n}`,
    },
    solutionCode: {
      javascript: `function candy(ratings) {\n  const n = ratings.length, c = new Array(n).fill(1);\n  for (let i = 1; i < n; i++) if (ratings[i] > ratings[i - 1]) c[i] = c[i - 1] + 1;\n  for (let i = n - 2; i >= 0; i--) if (ratings[i] > ratings[i + 1]) c[i] = Math.max(c[i], c[i + 1] + 1);\n  return c.reduce((a, b) => a + b, 0);\n}`,
      python: `def candy(ratings: list[int]) -> int:\n    n = len(ratings)\n    c = [1] * n\n    for i in range(1, n):\n        if ratings[i] > ratings[i - 1]: c[i] = c[i - 1] + 1\n    for i in range(n - 2, -1, -1):\n        if ratings[i] > ratings[i + 1]: c[i] = max(c[i], c[i + 1] + 1)\n    return sum(c)`,
      cpp: `class Solution {\npublic:\n    int candy(vector<int>& ratings) {\n        int n = ratings.size(); vector<int> c(n, 1);\n        for (int i = 1; i < n; i++) if (ratings[i] > ratings[i-1]) c[i] = c[i-1] + 1;\n        for (int i = n - 2; i >= 0; i--) if (ratings[i] > ratings[i+1]) c[i] = max(c[i], c[i+1] + 1);\n        int sum = 0; for (int x : c) sum += x; return sum;\n    }\n};`,
      java: `class Solution {\n    public int candy(int[] ratings) {\n        int n = ratings.length; int[] c = new int[n]; Arrays.fill(c, 1);\n        for (int i = 1; i < n; i++) if (ratings[i] > ratings[i-1]) c[i] = c[i-1] + 1;\n        for (int i = n - 2; i >= 0; i--) if (ratings[i] > ratings[i+1]) c[i] = Math.max(c[i], c[i+1] + 1);\n        int sum = 0; for (int x : c) sum += x; return sum;\n    }\n}`,
    },
    functionName: 'candy',
    testCases: [
      { id: 1, input: 'ratings = [1, 0, 2]', expectedOutput: '5', rawInput: [[1, 0, 2]], rawExpected: 5 },
      { id: 2, input: 'ratings = [1, 2, 2]', expectedOutput: '4', rawInput: [[1, 2, 2]], rawExpected: 4 },
    ],
    visualSteps: [
      { stepNumber: 1, description: 'Initialize all children with 1 candy: [1, 1, 1].', arrayState: [1, 1, 1], variables: { pass: 'init' } },
      { stepNumber: 2, description: 'Left-to-right pass boosts index 2 (rating 2 > 0) -> [1, 1, 2].', arrayState: [1, 1, 2], activeIndices: [2] },
      { stepNumber: 3, description: 'Right-to-left pass boosts index 0 (rating 1 > 0) -> [2, 1, 2], sum = 5!', arrayState: [2, 1, 2], activeIndices: [0], variables: { totalCandies: 5 } },
    ],
    aiHints: ['Do two greedy passes: left-to-right for increasing slopes, right-to-left for decreasing slopes.'],
    complexity: { time: 'O(N)', space: 'O(N)', approach: 'Bidirectional Greedy Passes.' },
  },

  // H12. Best Time to Buy and Sell Stock III
  {
    id: 'best-time-stock-iii',
    title: 'Best Time to Buy & Sell Stock III',
    category: 'Dynamic Programming',
    companies: ['Amazon', 'Goldman Sachs', 'Microsoft'],
    difficulty: 'Hard',
    xp: 155,
    solved: false,
    desc: 'Given an array `prices`, find the maximum profit you can achieve with at most two transactions.',
    constraints: ['1 <= prices.length <= 10^5'],
    examples: [
      { input: 'prices = [3,3,5,0,0,3,1,4]', output: '6' },
    ],
    starterCode: {
      javascript: `function maxProfitIII(prices) {\n  // Return max profit with <= 2 transactions\n}`,
      python: `def maxProfitIII(prices: list[int]) -> int:\n    pass`,
      cpp: `class Solution {\npublic:\n    int maxProfitIII(vector<int>& prices) {\n        return 0;\n    }\n};`,
      java: `class Solution {\n    public int maxProfitIII(int[] prices) {\n        return 0;\n    }\n}`,
    },
    solutionCode: {
      javascript: `function maxProfitIII(prices) {\n  let b1 = -Infinity, s1 = 0, b2 = -Infinity, s2 = 0;\n  for (const p of prices) {\n    b1 = Math.max(b1, -p); s1 = Math.max(s1, b1 + p);\n    b2 = Math.max(b2, s1 - p); s2 = Math.max(s2, b2 + p);\n  }\n  return s2;\n}`,
      python: `def maxProfitIII(prices: list[int]) -> int:\n    b1 = b2 = float('-inf')\n    s1 = s2 = 0\n    for p in prices:\n        b1 = max(b1, -p); s1 = max(s1, b1 + p)\n        b2 = max(b2, s1 - p); s2 = max(s2, b2 + p)\n    return s2`,
      cpp: `class Solution {\npublic:\n    int maxProfitIII(vector<int>& prices) {\n        int b1 = INT_MIN, s1 = 0, b2 = INT_MIN, s2 = 0;\n        for (int p : prices) {\n            b1 = max(b1, -p); s1 = max(s1, b1 + p);\n            b2 = max(b2, s1 - p); s2 = max(s2, b2 + p);\n        }\n        return s2;\n    }\n};`,
      java: `class Solution {\n    public int maxProfitIII(int[] prices) {\n        int b1 = Integer.MIN_VALUE, s1 = 0, b2 = Integer.MIN_VALUE, s2 = 0;\n        for (int p : prices) {\n            b1 = Math.max(b1, -p); s1 = Math.max(s1, b1 + p);\n            b2 = Math.max(b2, s1 - p); s2 = Math.max(s2, b2 + p);\n        }\n        return s2;\n    }\n}`,
    },
    functionName: 'maxProfitIII',
    testCases: [
      { id: 1, input: 'prices = [3,3,5,0,0,3,1,4]', expectedOutput: '6', rawInput: [[3, 3, 5, 0, 0, 3, 1, 4]], rawExpected: 6 },
      { id: 2, input: 'prices = [1,2,3,4,5]', expectedOutput: '4', rawInput: [[1, 2, 3, 4, 5]], rawExpected: 4 },
    ],
    visualSteps: [
      { stepNumber: 1, description: 'Transaction 1: buy at 0 (idx 3), sell at 3 (idx 5) -> profit s1 = 3.', arrayState: [3, 3, 5, 0, 0, 3, 1, 4], activeIndices: [3, 5], variables: { s1: 3 } },
      { stepNumber: 2, description: 'Transaction 2: buy at 1 (idx 6) using s1 profit -> b2 = 3 - 1 = 2.', arrayState: [3, 3, 5, 0, 0, 3, 1, 4], activeIndices: [6], variables: { b2: 2 } },
      { stepNumber: 3, description: 'Sell at 4 (idx 7) -> s2 = 2 + 4 = 6!', arrayState: [3, 3, 5, 0, 0, 3, 1, 4], activeIndices: [7], variables: { maxProfit: 6 } },
    ],
    aiHints: ['Track 4 DP state variables: buy1, sell1, buy2, sell2.'],
    complexity: { time: 'O(N)', space: 'O(1)', approach: '4-State Finite Machine DP.' },
  },

  // H13. Best Time to Buy and Sell Stock IV
  {
    id: 'best-time-stock-iv',
    title: 'Best Time to Buy & Sell Stock IV',
    category: 'Dynamic Programming',
    companies: ['Google', 'Amazon', 'Citadel'],
    difficulty: 'Hard',
    xp: 165,
    solved: false,
    desc: 'Given integer `k` and array `prices`, find the maximum profit you can achieve with at most `k` transactions.',
    constraints: ['0 <= k <= 100', '0 <= prices.length <= 1000'],
    examples: [
      { input: 'k = 2, prices = [2, 4, 1]', output: '2' },
      { input: 'k = 2, prices = [3, 2, 6, 5, 0, 3]', output: '7' },
    ],
    starterCode: {
      javascript: `function maxProfitIV(k, prices) {\n  // Return max profit with <= k transactions\n}`,
      python: `def maxProfitIV(k: int, prices: list[int]) -> int:\n    pass`,
      cpp: `class Solution {\npublic:\n    int maxProfitIV(int k, vector<int>& prices) {\n        return 0;\n    }\n};`,
      java: `class Solution {\n    public int maxProfitIV(int k, int[] prices) {\n        return 0;\n    }\n}`,
    },
    solutionCode: {
      javascript: `function maxProfitIV(k, prices) {\n  if (k === 0 || prices.length < 2) return 0;\n  const buy = new Array(k + 1).fill(-Infinity), sell = new Array(k + 1).fill(0);\n  for (const p of prices) {\n    for (let t = 1; t <= k; t++) {\n      buy[t] = Math.max(buy[t], sell[t - 1] - p);\n      sell[t] = Math.max(sell[t], buy[t] + p);\n    }\n  }\n  return sell[k];\n}`,
      python: `def maxProfitIV(k: int, prices: list[int]) -> int:\n    if k == 0 or len(prices) < 2: return 0\n    buy = [float('-inf')] * (k + 1)\n    sell = [0] * (k + 1)\n    for p in prices:\n        for t in range(1, k + 1):\n            buy[t] = max(buy[t], sell[t - 1] - p)\n            sell[t] = max(sell[t], buy[t] + p)\n    return sell[k]`,
      cpp: `class Solution {\npublic:\n    int maxProfitIV(int k, vector<int>& prices) {\n        if (k == 0 || prices.size() < 2) return 0;\n        vector<int> buy(k + 1, INT_MIN), sell(k + 1, 0);\n        for (int p : prices)\n            for (int t = 1; t <= k; t++) {\n                buy[t] = max(buy[t], sell[t - 1] - p);\n                sell[t] = max(sell[t], buy[t] + p);\n            }\n        return sell[k];\n    }\n};`,
      java: `class Solution {\n    public int maxProfitIV(int k, int[] prices) {\n        if (k == 0 || prices.length < 2) return 0;\n        int[] buy = new int[k + 1], sell = new int[k + 1];\n        Arrays.fill(buy, Integer.MIN_VALUE);\n        for (int p : prices)\n            for (int t = 1; t <= k; t++) {\n                buy[t] = Math.max(buy[t], sell[t - 1] - p);\n                sell[t] = Math.max(sell[t], buy[t] + p);\n            }\n        return sell[k];\n    }\n}`,
    },
    functionName: 'maxProfitIV',
    testCases: [
      { id: 1, input: 'k = 2, prices = [2, 4, 1]', expectedOutput: '2', rawInput: [2, [2, 4, 1]], rawExpected: 2 },
      { id: 2, input: 'k = 2, prices = [3, 2, 6, 5, 0, 3]', expectedOutput: '7', rawInput: [2, [3, 2, 6, 5, 0, 3]], rawExpected: 7 },
    ],
    visualSteps: [
      { stepNumber: 1, description: 'Init buy[1..k] = -INF, sell[0..k] = 0 for k=2.', arrayState: [3, 2, 6, 5, 0, 3], variables: { k: 2 } },
      { stepNumber: 2, description: 'Tx 1 buys at 2 and sells at 6 -> sell[1] = 4.', arrayState: [3, 2, 6, 5, 0, 3], activeIndices: [1, 2], variables: { 'sell[1]': 4 } },
      { stepNumber: 3, description: 'Tx 2 buys at 0 and sells at 3 -> sell[2] = 4 + 3 = 7!', arrayState: [3, 2, 6, 5, 0, 3], activeIndices: [4, 5], variables: { 'sell[2]': 7 } },
    ],
    aiHints: ['Generalize buy1/sell1/buy2/sell2 into arrays buy[1..k] and sell[1..k].'],
    complexity: { time: 'O(N * K)', space: 'O(K)', approach: 'K-Transaction State Machine DP.' },
  },

  // H14. Split Array Largest Sum
  {
    id: 'split-array-largest-sum',
    title: 'Split Array Largest Sum',
    category: 'Binary Search',
    companies: ['Google', 'Amazon', 'Meta'],
    difficulty: 'Hard',
    xp: 155,
    solved: false,
    desc: 'Split integer array `nums` into `k` non-empty contiguous subarrays such that the largest subarray sum is minimized. Return this minimized largest sum.',
    constraints: ['1 <= nums.length <= 1000', '1 <= k <= min(50, nums.length)'],
    examples: [
      { input: 'nums = [7, 2, 5, 10, 8], k = 2', output: '18' },
    ],
    starterCode: {
      javascript: `function splitArray(nums, k) {\n  // Return minimized largest sum\n}`,
      python: `def splitArray(nums: list[int], k: int) -> int:\n    pass`,
      cpp: `class Solution {\npublic:\n    int splitArray(vector<int>& nums, int k) {\n        return 0;\n    }\n};`,
      java: `class Solution {\n    public int splitArray(int[] nums, int k) {\n        return 0;\n    }\n}`,
    },
    solutionCode: {
      javascript: `function splitArray(nums, k) {\n  let l = Math.max(...nums), r = nums.reduce((a, b) => a + b, 0), ans = r;\n  while (l <= r) {\n    const mid = Math.floor((l + r) / 2);\n    let pieces = 1, cur = 0;\n    for (const x of nums) {\n      if (cur + x > mid) { pieces++; cur = x; }\n      else cur += x;\n    }\n    if (pieces <= k) { ans = mid; r = mid - 1; }\n    else l = mid + 1;\n  }\n  return ans;\n}`,
      python: `def splitArray(nums: list[int], k: int) -> int:\n    l, r = max(nums), sum(nums)\n    ans = r\n    while l <= r:\n        mid = (l + r) // 2\n        pieces, cur = 1, 0\n        for x in nums:\n            if cur + x > mid: pieces += 1; cur = x\n            else: cur += x\n        if pieces <= k: ans = mid; r = mid - 1\n        else: l = mid + 1\n    return ans`,
      cpp: `class Solution {\npublic:\n    int splitArray(vector<int>& nums, int k) {\n        long l = *max_element(nums.begin(), nums.end()), r = 0;\n        for (int x : nums) r += x;\n        long ans = r;\n        while (l <= r) {\n            long mid = (l + r) / 2, cur = 0; int pieces = 1;\n            for (int x : nums) { if (cur + x > mid) { pieces++; cur = x; } else cur += x; }\n            if (pieces <= k) { ans = mid; r = mid - 1; } else l = mid + 1;\n        }\n        return (int)ans;\n    }\n};`,
      java: `class Solution {\n    public int splitArray(int[] nums, int k) {\n        long l = 0, r = 0;\n        for (int x : nums) { l = Math.max(l, x); r += x; }\n        long ans = r;\n        while (l <= r) {\n            long mid = (l + r) / 2, cur = 0; int pieces = 1;\n            for (int x : nums) { if (cur + x > mid) { pieces++; cur = x; } else cur += x; }\n            if (pieces <= k) { ans = mid; r = mid - 1; } else l = mid + 1;\n        }\n        return (int)ans;\n    }\n}`,
    },
    functionName: 'splitArray',
    testCases: [
      { id: 1, input: 'nums = [7, 2, 5, 10, 8], k = 2', expectedOutput: '18', rawInput: [[7, 2, 5, 10, 8], 2], rawExpected: 18 },
      { id: 2, input: 'nums = [1, 2, 3, 4, 5], k = 2', expectedOutput: '9', rawInput: [[1, 2, 3, 4, 5], 2], rawExpected: 9 },
    ],
    visualSteps: [
      { stepNumber: 1, description: 'Search max-sum cap between max(nums)=10 and sum(nums)=32.', arrayState: [7, 2, 5, 10, 8], variables: { l: 10, r: 32, k: 2 } },
      { stepNumber: 2, description: 'Test cap = 18: [7,2,5] (sum 14) and [10,8] (sum 18) -> 2 pieces <= k!', arrayState: [7, 2, 5, 10, 8], activeIndices: [0, 1, 2], secondaryIndices: [3, 4], variables: { cap: 18, pieces: 2 } },
      { stepNumber: 3, description: 'Cap = 17 needs 3 pieces -> optimal minimized largest sum = 18.', arrayState: [14, 18], activeIndices: [1], variables: { answer: 18 } },
    ],
    aiHints: ['Binary search on the maximum allowed subarray sum between max(nums) and sum(nums).'],
    complexity: { time: 'O(N log S)', space: 'O(1)', approach: 'Binary Search on Answer + Greedy Partition.' },
  },

  // H15. Subarrays with K Different Integers
  {
    id: 'subarrays-k-distinct',
    title: 'Subarrays with K Different Integers',
    category: 'Sliding Window',
    companies: ['Amazon', 'Google', 'PhonePe'],
    difficulty: 'Hard',
    xp: 160,
    solved: false,
    desc: 'Given an integer array `nums` and an integer `k`, return the number of good subarrays of `nums` having exactly `k` distinct integers.',
    constraints: ['1 <= nums.length <= 2 * 10^4'],
    examples: [
      { input: 'nums = [1, 2, 1, 2, 3], k = 2', output: '7' },
    ],
    starterCode: {
      javascript: `function subarraysWithKDistinct(nums, k) {\n  // Return count of subarrays with exactly k distinct integers\n}`,
      python: `def subarraysWithKDistinct(nums: list[int], k: int) -> int:\n    pass`,
      cpp: `class Solution {\npublic:\n    int subarraysWithKDistinct(vector<int>& nums, int k) {\n        return 0;\n    }\n};`,
      java: `class Solution {\n    public int subarraysWithKDistinct(int[] nums, int k) {\n        return 0;\n    }\n}`,
    },
    solutionCode: {
      javascript: `function subarraysWithKDistinct(nums, k) {\n  const atMost = (limit) => {\n    const freq = new Map();\n    let l = 0, res = 0;\n    for (let r = 0; r < nums.length; r++) {\n      freq.set(nums[r], (freq.get(nums[r]) || 0) + 1);\n      while (freq.size > limit) {\n        const v = nums[l++];\n        freq.set(v, freq.get(v) - 1);\n        if (freq.get(v) === 0) freq.delete(v);\n      }\n      res += r - l + 1;\n    }\n    return res;\n  };\n  return atMost(k) - atMost(k - 1);\n}`,
      python: `def subarraysWithKDistinct(nums: list[int], k: int) -> int:\n    def at_most(limit):\n        freq, l, res = {}, 0, 0\n        for r, x in enumerate(nums):\n            freq[x] = freq.get(x, 0) + 1\n            while len(freq) > limit:\n                freq[nums[l]] -= 1\n                if freq[nums[l]] == 0: del freq[nums[l]]\n                l += 1\n            res += r - l + 1\n        return res\n    return at_most(k) - at_most(k - 1)`,
      cpp: `class Solution {\npublic:\n    int atMost(vector<int>& nums, int k) {\n        unordered_map<int, int> freq; int l = 0, res = 0;\n        for (int r = 0; r < (int)nums.size(); r++) {\n            freq[nums[r]]++;\n            while ((int)freq.size() > k) { if (--freq[nums[l]] == 0) freq.erase(nums[l]); l++; }\n            res += r - l + 1;\n        }\n        return res;\n    }\n    int subarraysWithKDistinct(vector<int>& nums, int k) { return atMost(nums, k) - atMost(nums, k - 1); }\n};`,
      java: `class Solution {\n    private int atMost(int[] nums, int k) {\n        Map<Integer, Integer> freq = new HashMap<>(); int l = 0, res = 0;\n        for (int r = 0; r < nums.length; r++) {\n            freq.put(nums[r], freq.getOrDefault(nums[r], 0) + 1);\n            while (freq.size() > k) {\n                int v = nums[l++];\n                if (freq.get(v) == 1) freq.remove(v); else freq.put(v, freq.get(v) - 1);\n            }\n            res += r - l + 1;\n        }\n        return res;\n    }\n    public int subarraysWithKDistinct(int[] nums, int k) { return atMost(nums, k) - atMost(nums, k - 1); }\n}`,
    },
    functionName: 'subarraysWithKDistinct',
    testCases: [
      { id: 1, input: 'nums = [1, 2, 1, 2, 3], k = 2', expectedOutput: '7', rawInput: [[1, 2, 1, 2, 3], 2], rawExpected: 7 },
      { id: 2, input: 'nums = [1, 2, 1, 3, 4], k = 3', expectedOutput: '3', rawInput: [[1, 2, 1, 3, 4], 3], rawExpected: 3 },
    ],
    visualSteps: [
      { stepNumber: 1, description: 'Use identity: exactly(k) = atMost(k) - atMost(k - 1).', arrayState: [1, 2, 1, 2, 3], variables: { k: 2 } },
      { stepNumber: 2, description: 'atMost(2) counts 12 valid subarrays; atMost(1) counts 5.', arrayState: [1, 2, 1, 2, 3], activeIndices: [0, 1, 2, 3], variables: { atMost2: 12, atMost1: 5 } },
      { stepNumber: 3, description: 'Subtract: 12 - 5 = 7 subarrays with exactly 2 distinct integers!', arrayState: [1, 2, 1, 2, 3], variables: { exactK: 7 } },
    ],
    aiHints: ['Convert "exactly K" into "atMost(K) - atMost(K - 1)" using standard sliding window.'],
    complexity: { time: 'O(N)', space: 'O(K)', approach: 'At-Most Difference Sliding Window.' },
  },

  // H16. Wildcard Matching
  {
    id: 'wildcard-matching',
    title: 'Wildcard Matching (? and *)',
    category: 'Dynamic Programming',
    companies: ['Google', 'Meta', 'Microsoft'],
    difficulty: 'Hard',
    xp: 165,
    solved: false,
    desc: 'Implement wildcard pattern matching supporting `?` (matches any single char) and `*` (matches any sequence of characters including empty).',
    constraints: ['0 <= s.length, p.length <= 2000'],
    examples: [
      { input: 's = "adceb", p = "*a*b"', output: 'true' },
      { input: 's = "cb", p = "?a"', output: 'false' },
    ],
    starterCode: {
      javascript: `function isWildcardMatch(s, p) {\n  // Return boolean\n}`,
      python: `def isWildcardMatch(s: str, p: str) -> bool:\n    pass`,
      cpp: `class Solution {\npublic:\n    bool isWildcardMatch(string s, string p) {\n        return false;\n    }\n};`,
      java: `class Solution {\n    public boolean isWildcardMatch(String s, String p) {\n        return false;\n    }\n}`,
    },
    solutionCode: {
      javascript: `function isWildcardMatch(s, p) {\n  let si = 0, pi = 0, star = -1, match = 0;\n  while (si < s.length) {\n    if (pi < p.length && (p[pi] === '?' || p[pi] === s[si])) { si++; pi++; }\n    else if (pi < p.length && p[pi] === '*') { star = pi++; match = si; }\n    else if (star !== -1) { pi = star + 1; si = ++match; }\n    else return false;\n  }\n  while (pi < p.length && p[pi] === '*') pi++;\n  return pi === p.length;\n}`,
      python: `def isWildcardMatch(s: str, p: str) -> bool:\n    si = pi = match = 0\n    star = -1\n    while si < len(s):\n        if pi < len(p) and (p[pi] == '?' or p[pi] == s[si]): si += 1; pi += 1\n        elif pi < len(p) and p[pi] == '*': star = pi; match = si; pi += 1\n        elif star != -1: pi = star + 1; match += 1; si = match\n        else: return False\n    while pi < len(p) and p[pi] == '*': pi += 1\n    return pi == len(p)`,
      cpp: `class Solution {\npublic:\n    bool isWildcardMatch(string s, string p) {\n        int si = 0, pi = 0, star = -1, match = 0;\n        while (si < (int)s.size()) {\n            if (pi < (int)p.size() && (p[pi] == '?' || p[pi] == s[si])) { si++; pi++; }\n            else if (pi < (int)p.size() && p[pi] == '*') { star = pi++; match = si; }\n            else if (star != -1) { pi = star + 1; si = ++match; }\n            else return false;\n        }\n        while (pi < (int)p.size() && p[pi] == '*') pi++;\n        return pi == (int)p.size();\n    }\n};`,
      java: `class Solution {\n    public boolean isWildcardMatch(String s, String p) {\n        int si = 0, pi = 0, star = -1, match = 0;\n        while (si < s.length()) {\n            if (pi < p.length() && (p.charAt(pi) == '?' || p.charAt(pi) == s.charAt(si))) { si++; pi++; }\n            else if (pi < p.length() && p.charAt(pi) == '*') { star = pi++; match = si; }\n            else if (star != -1) { pi = star + 1; si = ++match; }\n            else return false;\n        }\n        while (pi < p.length() && p.charAt(pi) == '*') pi++;\n        return pi == p.length();\n    }\n}`,
    },
    functionName: 'isWildcardMatch',
    testCases: [
      { id: 1, input: 's = "adceb", p = "*a*b"', expectedOutput: 'true', rawInput: ['adceb', '*a*b'], rawExpected: true },
      { id: 2, input: 's = "cb", p = "?a"', expectedOutput: 'false', rawInput: ['cb', '?a'], rawExpected: false },
    ],
    visualSteps: [
      { stepNumber: 1, description: 'Record "*" wildcard position at p[0], match "a" at s[0].', arrayState: ['a', 'd', 'c', 'e', 'b'], activeIndices: [0], pointers: { si: 0, pi: 1, star: 0 } },
      { stepNumber: 2, description: 'Second "*" at p[2] absorbs "dce" via greedy backtracking.', arrayState: ['a', 'd', 'c', 'e', 'b'], activeIndices: [1, 2, 3], pointers: { star: 2 } },
      { stepNumber: 3, description: 'Final "b" matches s[4] == "b" -> true!', arrayState: ['a', 'd', 'c', 'e', 'b'], activeIndices: [4], variables: { match: true } },
    ],
    aiHints: ['Save the most recent "*" index and backtrack only if a subsequent character mismatches.'],
    complexity: { time: 'O(N * M) worst, O(N) avg', space: 'O(1)', approach: 'Greedy Star Backtracking.' },
  },

  // H17. Regular Expression Matching
  {
    id: 'regex-matching',
    title: 'Regular Expression Matching',
    category: 'Dynamic Programming',
    companies: ['Meta', 'Google', 'Uber'],
    difficulty: 'Hard',
    xp: 170,
    solved: false,
    desc: 'Implement regex matching with support for `.` (any single char) and `*` (zero or more of the preceding element) covering the entire input string `s`.',
    constraints: ['1 <= s.length, p.length <= 20'],
    examples: [
      { input: 's = "aab", p = "c*a*b"', output: 'true' },
      { input: 's = "ab", p = ".*"', output: 'true' },
    ],
    starterCode: {
      javascript: `function isRegexMatch(s, p) {\n  // Return boolean\n}`,
      python: `def isRegexMatch(s: str, p: str) -> bool:\n    pass`,
      cpp: `class Solution {\npublic:\n    bool isRegexMatch(string s, string p) {\n        return false;\n    }\n};`,
      java: `class Solution {\n    public boolean isRegexMatch(String s, String p) {\n        return false;\n    }\n}`,
    },
    solutionCode: {
      javascript: `function isRegexMatch(s, p) {\n  const m = s.length, n = p.length;\n  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(false));\n  dp[0][0] = true;\n  for (let j = 2; j <= n; j++) if (p[j - 1] === '*') dp[0][j] = dp[0][j - 2];\n  for (let i = 1; i <= m; i++) {\n    for (let j = 1; j <= n; j++) {\n      if (p[j - 1] === '.' || p[j - 1] === s[i - 1]) dp[i][j] = dp[i - 1][j - 1];\n      else if (p[j - 1] === '*') {\n        dp[i][j] = dp[i][j - 2];\n        if (p[j - 2] === '.' || p[j - 2] === s[i - 1]) dp[i][j] = dp[i][j] || dp[i - 1][j];\n      }\n    }\n  }\n  return dp[m][n];\n}`,
      python: `def isRegexMatch(s: str, p: str) -> bool:\n    m, n = len(s), len(p)\n    dp = [[False] * (n + 1) for _ in range(m + 1)]\n    dp[0][0] = True\n    for j in range(2, n + 1):\n        if p[j - 1] == '*': dp[0][j] = dp[0][j - 2]\n    for i in range(1, m + 1):\n        for j in range(1, n + 1):\n            if p[j - 1] in ('.', s[i - 1]): dp[i][j] = dp[i - 1][j - 1]\n            elif p[j - 1] == '*':\n                dp[i][j] = dp[i][j - 2] or ((p[j - 2] in ('.', s[i - 1])) and dp[i - 1][j])\n    return dp[m][n]`,
      cpp: `class Solution {\npublic:\n    bool isRegexMatch(string s, string p) {\n        int m = s.size(), n = p.size();\n        vector<vector<bool>> dp(m + 1, vector<bool>(n + 1, false));\n        dp[0][0] = true;\n        for (int j = 2; j <= n; j++) if (p[j-1] == '*') dp[0][j] = dp[0][j-2];\n        for (int i = 1; i <= m; i++)\n            for (int j = 1; j <= n; j++) {\n                if (p[j-1] == '.' || p[j-1] == s[i-1]) dp[i][j] = dp[i-1][j-1];\n                else if (p[j-1] == '*') dp[i][j] = dp[i][j-2] || ((p[j-2] == '.' || p[j-2] == s[i-1]) && dp[i-1][j]);\n            }\n        return dp[m][n];\n    }\n};`,
      java: `class Solution {\n    public boolean isRegexMatch(String s, String p) {\n        int m = s.length(), n = p.length();\n        boolean[][] dp = new boolean[m + 1][n + 1];\n        dp[0][0] = true;\n        for (int j = 2; j <= n; j++) if (p.charAt(j-1) == '*') dp[0][j] = dp[0][j-2];\n        for (int i = 1; i <= m; i++)\n            for (int j = 1; j <= n; j++) {\n                if (p.charAt(j-1) == '.' || p.charAt(j-1) == s.charAt(i-1)) dp[i][j] = dp[i-1][j-1];\n                else if (p.charAt(j-1) == '*') dp[i][j] = dp[i][j-2] || ((p.charAt(j-2) == '.' || p.charAt(j-2) == s.charAt(i-1)) && dp[i-1][j]);\n            }\n        return dp[m][n];\n    }\n}`,
    },
    functionName: 'isRegexMatch',
    testCases: [
      { id: 1, input: 's = "aab", p = "c*a*b"', expectedOutput: 'true', rawInput: ['aab', 'c*a*b'], rawExpected: true },
      { id: 2, input: 's = "mississippi", p = "mis*is*p*."', expectedOutput: 'false', rawInput: ['mississippi', 'mis*is*p*.'], rawExpected: false },
    ],
    visualSteps: [
      { stepNumber: 1, description: '"c*" matches 0 occurrences -> dp[0][2] = true.', arrayState: ['c', '*', 'a', '*', 'b'], activeIndices: [0, 1], variables: { matched: '""' } },
      { stepNumber: 2, description: '"a*" repeats twice to consume "aa".', arrayState: ['c', '*', 'a', '*', 'b'], activeIndices: [2, 3], variables: { matched: '"aa"' } },
      { stepNumber: 3, description: 'Final "b" matches "b" -> dp[3][5] = true!', arrayState: ['c', '*', 'a', '*', 'b'], activeIndices: [4], variables: { match: true } },
    ],
    aiHints: ['When p[j-1] == "*", either skip "x*" (dp[i][j-2]) or consume one char if p[j-2] matches s[i-1].'],
    complexity: { time: 'O(M * N)', space: 'O(M * N)', approach: '2D Regex Dynamic Programming.' },
  },

  // H18. Burst Balloons
  {
    id: 'burst-balloons',
    title: 'Burst Balloons',
    category: 'Dynamic Programming',
    companies: ['Google', 'Amazon', 'Snapchat'],
    difficulty: 'Hard',
    xp: 175,
    solved: false,
    desc: 'Burst all balloons `nums` wisely. Bursting balloon `i` gives `nums[i-1] * nums[i] * nums[i+1]` coins (out of bounds counts as 1). Return the maximum coins.',
    constraints: ['1 <= nums.length <= 300'],
    examples: [
      { input: 'nums = [3, 1, 5, 8]', output: '167' },
    ],
    starterCode: {
      javascript: `function maxCoins(nums) {\n  // Return max coins\n}`,
      python: `def maxCoins(nums: list[int]) -> int:\n    pass`,
      cpp: `class Solution {\npublic:\n    int maxCoins(vector<int>& nums) {\n        return 0;\n    }\n};`,
      java: `class Solution {\n    public int maxCoins(int[] nums) {\n        return 0;\n    }\n}`,
    },
    solutionCode: {
      javascript: `function maxCoins(nums) {\n  const a = [1, ...nums, 1], n = a.length;\n  const dp = Array.from({ length: n }, () => new Array(n).fill(0));\n  for (let len = 2; len < n; len++) {\n    for (let l = 0; l + len < n; l++) {\n      const r = l + len;\n      for (let k = l + 1; k < r; k++) {\n        dp[l][r] = Math.max(dp[l][r], a[l] * a[k] * a[r] + dp[l][k] + dp[k][r]);\n      }\n    }\n  }\n  return dp[0][n - 1];\n}`,
      python: `def maxCoins(nums: list[int]) -> int:\n    a = [1] + nums + [1]\n    n = len(a)\n    dp = [[0] * n for _ in range(n)]\n    for length in range(2, n):\n        for l in range(0, n - length):\n            r = l + length\n            for k in range(l + 1, r):\n                dp[l][r] = max(dp[l][r], a[l] * a[k] * a[r] + dp[l][k] + dp[k][r])\n    return dp[0][n - 1]`,
      cpp: `class Solution {\npublic:\n    int maxCoins(vector<int>& nums) {\n        vector<int> a = {1}; a.insert(a.end(), nums.begin(), nums.end()); a.push_back(1);\n        int n = a.size();\n        vector<vector<int>> dp(n, vector<int>(n, 0));\n        for (int len = 2; len < n; len++)\n            for (int l = 0; l + len < n; l++) {\n                int r = l + len;\n                for (int k = l + 1; k < r; k++)\n                    dp[l][r] = max(dp[l][r], a[l] * a[k] * a[r] + dp[l][k] + dp[k][r]);\n            }\n        return dp[0][n - 1];\n    }\n};`,
      java: `class Solution {\n    public int maxCoins(int[] nums) {\n        int n = nums.length + 2; int[] a = new int[n];\n        a[0] = 1; a[n - 1] = 1;\n        for (int i = 0; i < nums.length; i++) a[i + 1] = nums[i];\n        int[][] dp = new int[n][n];\n        for (int len = 2; len < n; len++)\n            for (int l = 0; l + len < n; l++) {\n                int r = l + len;\n                for (int k = l + 1; k < r; k++)\n                    dp[l][r] = Math.max(dp[l][r], a[l] * a[k] * a[r] + dp[l][k] + dp[k][r]);\n            }\n        return dp[0][n - 1];\n    }\n}`,
    },
    functionName: 'maxCoins',
    testCases: [
      { id: 1, input: 'nums = [3, 1, 5, 8]', expectedOutput: '167', rawInput: [[3, 1, 5, 8]], rawExpected: 167 },
      { id: 2, input: 'nums = [1, 5]', expectedOutput: '10', rawInput: [[1, 5]], rawExpected: 10 },
    ],
    visualSteps: [
      { stepNumber: 1, description: 'Pad ends with 1 -> [1, 3, 1, 5, 8, 1].', arrayState: [1, 3, 1, 5, 8, 1], variables: { padded: true } },
      { stepNumber: 2, description: 'Burst 1 (3*1*5=15), then 5 (3*5*8=120), then 3 (1*3*8=24).', arrayState: [1, 3, 8, 1], activeIndices: [1, 2], variables: { coins: 159 } },
      { stepNumber: 3, description: 'Finally burst last balloon 8 (1*8*1=8) -> total 167!', arrayState: [1, 8, 1], activeIndices: [1], variables: { maxCoins: 167 } },
    ],
    aiHints: ['Think in reverse: choose which balloon k is burst LAST inside interval (l, r).'],
    complexity: { time: 'O(N^3)', space: 'O(N^2)', approach: 'Interval DP (Last-Burst Partition).' },
  },

  // H19. Basic Calculator
  {
    id: 'basic-calculator',
    title: 'Basic Calculator (Parentheses)',
    category: 'Stacks & Queues',
    companies: ['Google', 'Meta', 'Microsoft'],
    difficulty: 'Hard',
    xp: 160,
    solved: false,
    desc: 'Given a valid arithmetic expression string `s` containing digits, `+`, `-`, `(`, `)`, and spaces, evaluate and return its integer result.',
    constraints: ['1 <= s.length <= 3 * 10^5'],
    examples: [
      { input: 's = "(1+(4+5+2)-3)+(6+8)"', output: '23' },
    ],
    starterCode: {
      javascript: `function calculate(s) {\n  // Return evaluated integer\n}`,
      python: `def calculate(s: str) -> int:\n    pass`,
      cpp: `class Solution {\npublic:\n    int calculate(string s) {\n        return 0;\n    }\n};`,
      java: `class Solution {\n    public int calculate(String s) {\n        return 0;\n    }\n}`,
    },
    solutionCode: {
      javascript: `function calculate(s) {\n  const st = [];\n  let res = 0, num = 0, sign = 1;\n  for (const c of s) {\n    if (c >= '0' && c <= '9') num = num * 10 + Number(c);\n    else if (c === '+') { res += sign * num; num = 0; sign = 1; }\n    else if (c === '-') { res += sign * num; num = 0; sign = -1; }\n    else if (c === '(') { st.push(res, sign); res = 0; sign = 1; }\n    else if (c === ')') { res += sign * num; num = 0; res *= st.pop(); res += st.pop(); }\n  }\n  return res + sign * num;\n}`,
      python: `def calculate(s: str) -> int:\n    st, res, num, sign = [], 0, 0, 1\n    for c in s:\n        if c.isdigit(): num = num * 10 + int(c)\n        elif c == '+': res += sign * num; num = 0; sign = 1\n        elif c == '-': res += sign * num; num = 0; sign = -1\n        elif c == '(': st.extend([res, sign]); res, sign = 0, 1\n        elif c == ')':\n            res += sign * num; num = 0\n            res *= st.pop(); res += st.pop()\n    return res + sign * num`,
      cpp: `class Solution {\npublic:\n    int calculate(string s) {\n        stack<int> st; long res = 0, num = 0, sign = 1;\n        for (char c : s) {\n            if (isdigit(c)) num = num * 10 + (c - '0');\n            else if (c == '+') { res += sign * num; num = 0; sign = 1; }\n            else if (c == '-') { res += sign * num; num = 0; sign = -1; }\n            else if (c == '(') { st.push(res); st.push(sign); res = 0; sign = 1; }\n            else if (c == ')') { res += sign * num; num = 0; res *= st.top(); st.pop(); res += st.top(); st.pop(); }\n        }\n        return (int)(res + sign * num);\n    }\n};`,
      java: `class Solution {\n    public int calculate(String s) {\n        Deque<Integer> st = new ArrayDeque<>(); int res = 0, num = 0, sign = 1;\n        for (char c : s.toCharArray()) {\n            if (Character.isDigit(c)) num = num * 10 + (c - '0');\n            else if (c == '+') { res += sign * num; num = 0; sign = 1; }\n            else if (c == '-') { res += sign * num; num = 0; sign = -1; }\n            else if (c == '(') { st.push(res); st.push(sign); res = 0; sign = 1; }\n            else if (c == ')') { res += sign * num; num = 0; res *= st.pop(); res += st.pop(); }\n        }\n        return res + sign * num;\n    }\n}`,
    },
    functionName: 'calculate',
    testCases: [
      { id: 1, input: 's = "1 + 1"', expectedOutput: '2', rawInput: ['1 + 1'], rawExpected: 2 },
      { id: 2, input: 's = "(1+(4+5+2)-3)+(6+8)"', expectedOutput: '23', rawInput: ['(1+(4+5+2)-3)+(6+8)'], rawExpected: 23 },
    ],
    visualSteps: [
      { stepNumber: 1, description: 'On "(", push outer (res=0, sign=1) onto scope stack.', arrayState: ['(', '1', '+', '(', '4', '+', '5', ')'], activeIndices: [0, 3], stackOrMapState: ['res:0', 'sign:+1'] },
      { stepNumber: 2, description: 'Evaluate inner (4+5+2) = 11, then pop and add to outer scope.', arrayState: ['1', '+', '11', '-', '3'], activeIndices: [2], variables: { innerSum: 11 } },
      { stepNumber: 3, description: 'Combine 9 + 14 -> final result = 23!', arrayState: [9, '+', 14], activeIndices: [0, 2], variables: { result: 23 } },
    ],
    aiHints: ['Push (currentResult, currentSign) on "(" and restore+combine on ")".'],
    complexity: { time: 'O(N)', space: 'O(N)', approach: 'Scope-saving Sign Stack.' },
  },

  // H20. Distinct Subsequences
  {
    id: 'distinct-subsequences',
    title: 'Distinct Subsequences',
    category: 'Dynamic Programming',
    companies: ['Google', 'Amazon', 'Apple'],
    difficulty: 'Hard',
    xp: 160,
    solved: false,
    desc: 'Given two strings `s` and `t`, return the number of distinct subsequences of `s` which equals `t`.',
    constraints: ['1 <= s.length, t.length <= 1000'],
    examples: [
      { input: 's = "rabbbit", t = "rabbit"', output: '3' },
    ],
    starterCode: {
      javascript: `function numDistinct(s, t) {\n  // Return number of distinct subsequences\n}`,
      python: `def numDistinct(s: str, t: str) -> int:\n    pass`,
      cpp: `class Solution {\npublic:\n    int numDistinct(string s, string t) {\n        return 0;\n    }\n};`,
      java: `class Solution {\n    public int numDistinct(String s, String t) {\n        return 0;\n    }\n}`,
    },
    solutionCode: {
      javascript: `function numDistinct(s, t) {\n  const m = s.length, n = t.length;\n  const dp = new Array(n + 1).fill(0);\n  dp[0] = 1;\n  for (let i = 1; i <= m; i++) {\n    for (let j = n; j >= 1; j--) {\n      if (s[i - 1] === t[j - 1]) dp[j] += dp[j - 1];\n    }\n  }\n  return dp[n];\n}`,
      python: `def numDistinct(s: str, t: str) -> int:\n    n = len(t)\n    dp = [1] + [0] * n\n    for ch in s:\n        for j in range(n, 0, -1):\n            if ch == t[j - 1]: dp[j] += dp[j - 1]\n    return dp[n]`,
      cpp: `class Solution {\npublic:\n    int numDistinct(string s, string t) {\n        int n = t.size();\n        vector<unsigned long long> dp(n + 1, 0); dp[0] = 1;\n        for (char c : s)\n            for (int j = n; j >= 1; j--) if (c == t[j - 1]) dp[j] += dp[j - 1];\n        return (int)dp[n];\n    }\n};`,
      java: `class Solution {\n    public int numDistinct(String s, String t) {\n        int n = t.length();\n        long[] dp = new long[n + 1]; dp[0] = 1;\n        for (char c : s.toCharArray())\n            for (int j = n; j >= 1; j--) if (c == t.charAt(j - 1)) dp[j] += dp[j - 1];\n        return (int)dp[n];\n    }\n}`,
    },
    functionName: 'numDistinct',
    testCases: [
      { id: 1, input: 's = "rabbbit", t = "rabbit"', expectedOutput: '3', rawInput: ['rabbbit', 'rabbit'], rawExpected: 3 },
      { id: 2, input: 's = "babgbag", t = "bag"', expectedOutput: '5', rawInput: ['babgbag', 'bag'], rawExpected: 5 },
    ],
    visualSteps: [
      { stepNumber: 1, description: 'Prefix "ra" matches "ra" in 1 way: dp = [1, 1, 1, 0, 0, 0, 0].', arrayState: [1, 1, 1, 0, 0, 0, 0], activeIndices: [0, 1, 2] },
      { stepNumber: 2, description: 'Three "b"s in "rabbbit" multiply ways for "bb" to 3.', arrayState: ['r', 'a', 'b', 'b', 'b', 'i', 't'], activeIndices: [2, 3, 4], variables: { waysBB: 3 } },
      { stepNumber: 3, description: 'Remaining "it" preserves 3 ways -> dp[6] = 3!', arrayState: [1, 1, 1, 3, 3, 3, 3], activeIndices: [6], variables: { result: 3 } },
    ],
    aiHints: ['Iterate j backward in 1D DP so dp[j - 1] represents the previous character of s.'],
    complexity: { time: 'O(M * N)', space: 'O(N)', approach: '1D Rolling String DP.' },
  },

  // H21. Longest Increasing Path in a Matrix
  {
    id: 'longest-increasing-path-matrix',
    title: 'Longest Increasing Path in Matrix',
    category: 'Matrix & Grids',
    companies: ['Google', 'Meta', 'DoorDash'],
    difficulty: 'Hard',
    xp: 165,
    solved: false,
    desc: 'Given an `m x n` integer `matrix`, return the length of the longest strictly increasing path moving 4-directionally.',
    constraints: ['1 <= m, n <= 200'],
    examples: [
      { input: 'matrix = [[9,9,4],[6,6,8],[2,1,1]]', output: '4' },
    ],
    starterCode: {
      javascript: `function longestIncreasingPath(matrix) {\n  // Return max strictly increasing path length\n}`,
      python: `def longestIncreasingPath(matrix: list[list[int]]) -> int:\n    pass`,
      cpp: `class Solution {\npublic:\n    int longestIncreasingPath(vector<vector<int>>& matrix) {\n        return 0;\n    }\n};`,
      java: `class Solution {\n    public int longestIncreasingPath(int[][] matrix) {\n        return 0;\n    }\n}`,
    },
    solutionCode: {
      javascript: `function longestIncreasingPath(matrix) {\n  const m = matrix.length, n = matrix[0].length;\n  const memo = Array.from({ length: m }, () => new Array(n).fill(0));\n  const dirs = [[1,0],[-1,0],[0,1],[0,-1]];\n  const dfs = (r, c) => {\n    if (memo[r][c]) return memo[r][c];\n    let best = 1;\n    for (const [dr, dc] of dirs) {\n      const nr = r + dr, nc = c + dc;\n      if (nr >= 0 && nc >= 0 && nr < m && nc < n && matrix[nr][nc] > matrix[r][c]) {\n        best = Math.max(best, 1 + dfs(nr, nc));\n      }\n    }\n    return (memo[r][c] = best);\n  };\n  let ans = 0;\n  for (let r = 0; r < m; r++) for (let c = 0; c < n; c++) ans = Math.max(ans, dfs(r, c));\n  return ans;\n}`,
      python: `def longestIncreasingPath(matrix: list[list[int]]) -> int:\n    m, n = len(matrix), len(matrix[0])\n    memo = [[0] * n for _ in range(m)]\n    def dfs(r, c):\n        if memo[r][c]: return memo[r][c]\n        best = 1\n        for dr, dc in ((1,0),(-1,0),(0,1),(0,-1)):\n            nr, nc = r + dr, c + dc\n            if 0 <= nr < m and 0 <= nc < n and matrix[nr][nc] > matrix[r][c]:\n                best = max(best, 1 + dfs(nr, nc))\n        memo[r][c] = best\n        return best\n    return max(dfs(r, c) for r in range(m) for c in range(n))`,
      cpp: `class Solution {\npublic:\n    int dfs(vector<vector<int>>& mat, vector<vector<int>>& memo, int r, int c) {\n        if (memo[r][c]) return memo[r][c];\n        int best = 1, dirs[4][2] = {{1,0},{-1,0},{0,1},{0,-1}};\n        for (auto& d : dirs) {\n            int nr = r + d[0], nc = c + d[1];\n            if (nr >= 0 && nc >= 0 && nr < (int)mat.size() && nc < (int)mat[0].size() && mat[nr][nc] > mat[r][c])\n                best = max(best, 1 + dfs(mat, memo, nr, nc));\n        }\n        return memo[r][c] = best;\n    }\n    int longestIncreasingPath(vector<vector<int>>& matrix) {\n        int m = matrix.size(), n = matrix[0].size(), ans = 0;\n        vector<vector<int>> memo(m, vector<int>(n, 0));\n        for (int r = 0; r < m; r++) for (int c = 0; c < n; c++) ans = max(ans, dfs(matrix, memo, r, c));\n        return ans;\n    }\n};`,
      java: `class Solution {\n    private int dfs(int[][] mat, int[][] memo, int r, int c) {\n        if (memo[r][c] != 0) return memo[r][c];\n        int best = 1; int[][] dirs = {{1,0},{-1,0},{0,1},{0,-1}};\n        for (int[] d : dirs) {\n            int nr = r + d[0], nc = c + d[1];\n            if (nr >= 0 && nc >= 0 && nr < mat.length && nc < mat[0].length && mat[nr][nc] > mat[r][c])\n                best = Math.max(best, 1 + dfs(mat, memo, nr, nc));\n        }\n        return memo[r][c] = best;\n    }\n    public int longestIncreasingPath(int[][] matrix) {\n        int m = matrix.length, n = matrix[0].length, ans = 0;\n        int[][] memo = new int[m][n];\n        for (int r = 0; r < m; r++) for (int c = 0; c < n; c++) ans = Math.max(ans, dfs(matrix, memo, r, c));\n        return ans;\n    }\n}`,
    },
    functionName: 'longestIncreasingPath',
    testCases: [
      { id: 1, input: 'matrix = [[9,9,4],[6,6,8],[2,1,1]]', expectedOutput: '4', rawInput: [[[9, 9, 4], [6, 6, 8], [2, 1, 1]]], rawExpected: 4 },
      { id: 2, input: 'matrix = [[3,4,5],[3,2,6],[2,2,1]]', expectedOutput: '4', rawInput: [[[3, 4, 5], [3, 2, 6], [2, 2, 1]]], rawExpected: 4 },
    ],
    visualSteps: [
      { stepNumber: 1, description: 'Start from smallest cell 1 at (2,1) -> climb to 2 at (2,0).', arrayState: [9, 9, 4, 6, 6, 8, 2, 1, 1], activeIndices: [7, 6], variables: { path: '1 -> 2' } },
      { stepNumber: 2, description: 'Continue strictly upward: 2 -> 6 (1,0) -> 9 (0,0).', arrayState: [9, 9, 4, 6, 6, 8, 2, 1, 1], activeIndices: [7, 6, 3, 0], variables: { path: '1 -> 2 -> 6 -> 9' } },
      { stepNumber: 3, description: 'Cache memo[2][1] = 4. Longest path = 4!', arrayState: [1, 2, 6, 9], activeIndices: [0, 1, 2, 3], variables: { maxLen: 4 } },
    ],
    aiHints: ['Strictly increasing edges form a DAG—run DFS with memoization without needing a visited set.'],
    complexity: { time: 'O(M * N)', space: 'O(M * N)', approach: 'Memoized DAG DFS.' },
  },

  // H22. Russian Doll Envelopes
  {
    id: 'russian-doll-envelopes',
    title: 'Russian Doll Envelopes',
    category: 'Binary Search',
    companies: ['Google', 'Amazon', 'Microsoft'],
    difficulty: 'Hard',
    xp: 170,
    solved: false,
    desc: 'Given 2D `envelopes` `[width, height]`, return the maximum number of envelopes you can Russian-doll (both width and height strictly larger).',
    constraints: ['1 <= envelopes.length <= 10^5'],
    examples: [
      { input: 'envelopes = [[5,4],[6,4],[6,7],[2,3]]', output: '3' },
    ],
    starterCode: {
      javascript: `function maxEnvelopes(envelopes) {\n  // Return max nested envelopes\n}`,
      python: `def maxEnvelopes(envelopes: list[list[int]]) -> int:\n    pass`,
      cpp: `class Solution {\npublic:\n    int maxEnvelopes(vector<vector<int>>& envelopes) {\n        return 0;\n    }\n};`,
      java: `class Solution {\n    public int maxEnvelopes(int[][] envelopes) {\n        return 0;\n    }\n}`,
    },
    solutionCode: {
      javascript: `function maxEnvelopes(envelopes) {\n  const s = [...envelopes].sort((a, b) => a[0] !== b[0] ? a[0] - b[0] : b[1] - a[1]);\n  const tails = [];\n  for (const [, h] of s) {\n    let l = 0, r = tails.length;\n    while (l < r) {\n      const mid = (l + r) >> 1;\n      if (tails[mid] < h) l = mid + 1; else r = mid;\n    }\n    tails[l] = h;\n  }\n  return tails.length;\n}`,
      python: `def maxEnvelopes(envelopes: list[list[int]]) -> int:\n    from bisect import bisect_left\n    s = sorted(envelopes, key=lambda x: (x[0], -x[1]))\n    tails = []\n    for _, h in s:\n        i = bisect_left(tails, h)\n        if i == len(tails): tails.append(h)\n        else: tails[i] = h\n    return len(tails)`,
      cpp: `class Solution {\npublic:\n    int maxEnvelopes(vector<vector<int>>& envelopes) {\n        sort(envelopes.begin(), envelopes.end(), [](auto& a, auto& b) { return a[0] != b[0] ? a[0] < b[0] : a[1] > b[1]; });\n        vector<int> tails;\n        for (auto& e : envelopes) {\n            auto it = lower_bound(tails.begin(), tails.end(), e[1]);\n            if (it == tails.end()) tails.push_back(e[1]); else *it = e[1];\n        }\n        return tails.size();\n    }\n};`,
      java: `class Solution {\n    public int maxEnvelopes(int[][] envelopes) {\n        Arrays.sort(envelopes, (a, b) -> a[0] != b[0] ? a[0] - b[0] : b[1] - a[1]);\n        int[] tails = new int[envelopes.length]; int size = 0;\n        for (int[] e : envelopes) {\n            int l = 0, r = size;\n            while (l < r) { int m = (l + r) / 2; if (tails[m] < e[1]) l = m + 1; else r = m; }\n            tails[l] = e[1]; if (l == size) size++;\n        }\n        return size;\n    }\n}`,
    },
    functionName: 'maxEnvelopes',
    testCases: [
      { id: 1, input: 'envelopes = [[5,4],[6,4],[6,7],[2,3]]', expectedOutput: '3', rawInput: [[[5, 4], [6, 4], [6, 7], [2, 3]]], rawExpected: 3 },
      { id: 2, input: 'envelopes = [[1,1],[1,1],[1,1]]', expectedOutput: '1', rawInput: [[[1, 1], [1, 1], [1, 1]]], rawExpected: 1 },
    ],
    visualSteps: [
      { stepNumber: 1, description: 'Sort width ASC, height DESC on ties: [2,3], [5,4], [6,7], [6,4].', arrayState: ['[2,3]', '[5,4]', '[6,7]', '[6,4]'], activeIndices: [0, 1] },
      { stepNumber: 2, description: 'Run LIS on heights [3, 4, 7, 4] -> tails = [3, 4, 7].', arrayState: [3, 4, 7], activeIndices: [0, 1, 2], stackOrMapState: [3, 4, 7] },
      { stepNumber: 3, description: '4 replaces 4 (prevents same-width nesting) -> max nested = 3!', arrayState: [3, 4, 7], variables: { maxEnvelopes: 3 } },
    ],
    aiHints: ['Sort by width ascending and height descending so LIS on heights cannot nest equal widths.'],
    complexity: { time: 'O(N log N)', space: 'O(N)', approach: '2D Sort + Patience LIS Binary Search.' },
  },
];

