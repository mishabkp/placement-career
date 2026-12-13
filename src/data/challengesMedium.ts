import type { CodeChallenge } from './codeChallenges';

export const MEDIUM_EXTRA_CHALLENGES: CodeChallenge[] = [
  // M1. 3Sum
  {
    id: 'three-sum',
    title: '3Sum',
    category: 'Two Pointers',
    companies: ['Amazon', 'Meta', 'Google', 'Microsoft'],
    difficulty: 'Medium',
    xp: 90,
    solved: false,
    desc: 'Given an integer array `nums`, return all unique triplets `[nums[i], nums[j], nums[k]]` such that `i != j != k` and `nums[i] + nums[j] + nums[k] == 0`.',
    constraints: ['3 <= nums.length <= 3000'],
    examples: [
      { input: 'nums = [-1, 0, 1, 2, -1, -4]', output: '[[-1, -1, 2], [-1, 0, 1]]' },
    ],
    starterCode: {
      javascript: `function threeSum(nums) {\n  // Return sorted list of unique triplets\n}`,
      python: `def threeSum(nums: list[int]) -> list[list[int]]:\n    pass`,
      cpp: `class Solution {\npublic:\n    vector<vector<int>> threeSum(vector<int>& nums) {\n        return {};\n    }\n};`,
      java: `class Solution {\n    public List<List<Integer>> threeSum(int[] nums) {\n        return new ArrayList<>();\n    }\n}`,
    },
    solutionCode: {
      javascript: `function threeSum(nums) {\n  const a = [...nums].sort((x, y) => x - y);\n  const res = [];\n  for (let i = 0; i < a.length - 2; i++) {\n    if (i > 0 && a[i] === a[i - 1]) continue;\n    let l = i + 1, r = a.length - 1;\n    while (l < r) {\n      const sum = a[i] + a[l] + a[r];\n      if (sum === 0) {\n        res.push([a[i], a[l], a[r]]);\n        while (l < r && a[l] === a[l + 1]) l++;\n        while (l < r && a[r] === a[r - 1]) r--;\n        l++; r--;\n      } else if (sum < 0) l++;\n      else r--;\n    }\n  }\n  return res;\n}`,
      python: `def threeSum(nums: list[int]) -> list[list[int]]:\n    a = sorted(nums)\n    res = []\n    for i in range(len(a) - 2):\n        if i > 0 and a[i] == a[i - 1]: continue\n        l, r = i + 1, len(a) - 1\n        while l < r:\n            s = a[i] + a[l] + a[r]\n            if s == 0:\n                res.append([a[i], a[l], a[r]])\n                while l < r and a[l] == a[l + 1]: l += 1\n                while l < r and a[r] == a[r - 1]: r -= 1\n                l += 1; r -= 1\n            elif s < 0: l += 1\n            else: r -= 1\n    return res`,
      cpp: `class Solution {\npublic:\n    vector<vector<int>> threeSum(vector<int>& nums) {\n        sort(nums.begin(), nums.end());\n        vector<vector<int>> res;\n        for (int i = 0; i < (int)nums.size() - 2; i++) {\n            if (i > 0 && nums[i] == nums[i - 1]) continue;\n            int l = i + 1, r = nums.size() - 1;\n            while (l < r) {\n                int s = nums[i] + nums[l] + nums[r];\n                if (s == 0) {\n                    res.push_back({nums[i], nums[l], nums[r]});\n                    while (l < r && nums[l] == nums[l + 1]) l++;\n                    while (l < r && nums[r] == nums[r - 1]) r--;\n                    l++; r--;\n                } else if (s < 0) l++; else r--;\n            }\n        }\n        return res;\n    }\n};`,
      java: `class Solution {\n    public List<List<Integer>> threeSum(int[] nums) {\n        Arrays.sort(nums);\n        List<List<Integer>> res = new ArrayList<>();\n        for (int i = 0; i < nums.length - 2; i++) {\n            if (i > 0 && nums[i] == nums[i - 1]) continue;\n            int l = i + 1, r = nums.length - 1;\n            while (l < r) {\n                int s = nums[i] + nums[l] + nums[r];\n                if (s == 0) {\n                    res.add(Arrays.asList(nums[i], nums[l], nums[r]));\n                    while (l < r && nums[l] == nums[l + 1]) l++;\n                    while (l < r && nums[r] == nums[r - 1]) r--;\n                    l++; r--;\n                } else if (s < 0) l++; else r--;\n            }\n        }\n        return res;\n    }\n}`,
    },
    functionName: 'threeSum',
    testCases: [
      { id: 1, input: 'nums = [-1, 0, 1, 2, -1, -4]', expectedOutput: '[[-1,-1,2],[-1,0,1]]', rawInput: [[-1, 0, 1, 2, -1, -4]], rawExpected: [[-1, -1, 2], [-1, 0, 1]] },
      { id: 2, input: 'nums = [0, 1, 1]', expectedOutput: '[]', rawInput: [[0, 1, 1]], rawExpected: [] },
    ],
    visualSteps: [
      { stepNumber: 1, description: 'Sort nums -> [-4, -1, -1, 0, 1, 2]. Fix i = 1 (-1).', arrayState: [-4, -1, -1, 0, 1, 2], activeIndices: [1], pointers: { i: 1, l: 2, r: 5 }, variables: { sum: 0 } },
      { stepNumber: 2, description: 'Found triplet [-1, -1, 2] == 0! Advance l and r.', arrayState: [-4, -1, -1, 0, 1, 2], activeIndices: [1, 2, 5], pointers: { i: 1, l: 3, r: 4 }, variables: { triplet1: '[-1,-1,2]' } },
      { stepNumber: 3, description: 'Next sum -1 + 0 + 1 == 0 -> record [-1, 0, 1].', arrayState: [-4, -1, -1, 0, 1, 2], activeIndices: [1, 3, 4], variables: { count: 2 } },
    ],
    aiHints: ['Sort first, fix one element, and run sorted Two-Sum on the remaining suffix.', 'Skip duplicate values for i, l, and r.'],
    complexity: { time: 'O(N^2)', space: 'O(1)', approach: 'Sorting + Two Pointers.' },
  },

  // M2. Container With Most Water
  {
    id: 'container-most-water',
    title: 'Container With Most Water',
    category: 'Two Pointers',
    companies: ['Amazon', 'Google', 'Flipkart', 'Adobe'],
    difficulty: 'Medium',
    xp: 85,
    solved: false,
    desc: 'Given `height` array of vertical lines, find two lines that together with the x-axis form a container holding the most water.',
    constraints: ['2 <= height.length <= 10^5'],
    examples: [
      { input: 'height = [1, 8, 6, 2, 5, 4, 8, 3, 7]', output: '49' },
    ],
    starterCode: {
      javascript: `function maxArea(height) {\n  // Return max water area\n}`,
      python: `def maxArea(height: list[int]) -> int:\n    pass`,
      cpp: `class Solution {\npublic:\n    int maxArea(vector<int>& height) {\n        return 0;\n    }\n};`,
      java: `class Solution {\n    public int maxArea(int[] height) {\n        return 0;\n    }\n}`,
    },
    solutionCode: {
      javascript: `function maxArea(height) {\n  let l = 0, r = height.length - 1, best = 0;\n  while (l < r) {\n    best = Math.max(best, Math.min(height[l], height[r]) * (r - l));\n    if (height[l] < height[r]) l++;\n    else r--;\n  }\n  return best;\n}`,
      python: `def maxArea(height: list[int]) -> int:\n    l, r, best = 0, len(height) - 1, 0\n    while l < r:\n        best = max(best, min(height[l], height[r]) * (r - l))\n        if height[l] < height[r]: l += 1\n        else: r -= 1\n    return best`,
      cpp: `class Solution {\npublic:\n    int maxArea(vector<int>& height) {\n        int l = 0, r = height.size() - 1, best = 0;\n        while (l < r) {\n            best = max(best, min(height[l], height[r]) * (r - l));\n            if (height[l] < height[r]) l++; else r--;\n        }\n        return best;\n    }\n};`,
      java: `class Solution {\n    public int maxArea(int[] height) {\n        int l = 0, r = height.length - 1, best = 0;\n        while (l < r) {\n            best = Math.max(best, Math.min(height[l], height[r]) * (r - l));\n            if (height[l] < height[r]) l++; else r--;\n        }\n        return best;\n    }\n}`,
    },
    functionName: 'maxArea',
    testCases: [
      { id: 1, input: 'height = [1, 8, 6, 2, 5, 4, 8, 3, 7]', expectedOutput: '49', rawInput: [[1, 8, 6, 2, 5, 4, 8, 3, 7]], rawExpected: 49 },
      { id: 2, input: 'height = [1, 1]', expectedOutput: '1', rawInput: [[1, 1]], rawExpected: 1 },
    ],
    visualSteps: [
      { stepNumber: 1, description: 'Start wide: l=0 (h=1), r=8 (h=7) -> area = 1 * 8 = 8. Move shorter side l.', arrayState: [1, 8, 6, 2, 5, 4, 8, 3, 7], activeIndices: [0, 8], pointers: { l: 0, r: 8 }, variables: { area: 8, best: 8 } },
      { stepNumber: 2, description: 'Now l=1 (h=8), r=8 (h=7) -> area = 7 * 7 = 49!', arrayState: [1, 8, 6, 2, 5, 4, 8, 3, 7], activeIndices: [1, 8], pointers: { l: 1, r: 8 }, variables: { area: 49, best: 49 } },
      { stepNumber: 3, description: 'Converge inward; no taller pair beats 49.', arrayState: [1, 8, 6, 2, 5, 4, 8, 3, 7], activeIndices: [1, 6], pointers: { l: 1, r: 6 }, variables: { best: 49 } },
    ],
    aiHints: ['Always move the pointer pointing to the shorter vertical line inward.'],
    complexity: { time: 'O(N)', space: 'O(1)', approach: 'Greedy Two Pointers.' },
  },

  // M3. Product of Array Except Self
  {
    id: 'product-except-self',
    title: 'Product of Array Except Self',
    category: 'Arrays & Hashing',
    companies: ['Amazon', 'Apple', 'Microsoft', 'Zoho'],
    difficulty: 'Medium',
    xp: 85,
    solved: false,
    desc: 'Return an array `answer` such that `answer[i]` is equal to the product of all elements of `nums` except `nums[i]` in O(N) time without using division.',
    constraints: ['2 <= nums.length <= 10^5'],
    examples: [
      { input: 'nums = [1, 2, 3, 4]', output: '[24, 12, 8, 6]' },
    ],
    starterCode: {
      javascript: `function productExceptSelf(nums) {\n  // Return array without division\n}`,
      python: `def productExceptSelf(nums: list[int]) -> list[int]:\n    pass`,
      cpp: `class Solution {\npublic:\n    vector<int> productExceptSelf(vector<int>& nums) {\n        return {};\n    }\n};`,
      java: `class Solution {\n    public int[] productExceptSelf(int[] nums) {\n        return new int[0];\n    }\n}`,
    },
    solutionCode: {
      javascript: `function productExceptSelf(nums) {\n  const n = nums.length, res = new Array(n).fill(1);\n  let prefix = 1;\n  for (let i = 0; i < n; i++) { res[i] = prefix; prefix *= nums[i]; }\n  let suffix = 1;\n  for (let i = n - 1; i >= 0; i--) { res[i] *= suffix; suffix *= nums[i]; }\n  return res;\n}`,
      python: `def productExceptSelf(nums: list[int]) -> list[int]:\n    n = len(nums)\n    res = [1] * n\n    prefix = 1\n    for i in range(n):\n        res[i] = prefix\n        prefix *= nums[i]\n    suffix = 1\n    for i in range(n - 1, -1, -1):\n        res[i] *= suffix\n        suffix *= nums[i]\n    return res`,
      cpp: `class Solution {\npublic:\n    vector<int> productExceptSelf(vector<int>& nums) {\n        int n = nums.size(), prefix = 1, suffix = 1;\n        vector<int> res(n, 1);\n        for (int i = 0; i < n; i++) { res[i] = prefix; prefix *= nums[i]; }\n        for (int i = n - 1; i >= 0; i--) { res[i] *= suffix; suffix *= nums[i]; }\n        return res;\n    }\n};`,
      java: `class Solution {\n    public int[] productExceptSelf(int[] nums) {\n        int n = nums.length, prefix = 1, suffix = 1;\n        int[] res = new int[n];\n        for (int i = 0; i < n; i++) { res[i] = prefix; prefix *= nums[i]; }\n        for (int i = n - 1; i >= 0; i--) { res[i] *= suffix; suffix *= nums[i]; }\n        return res;\n    }\n}`,
    },
    functionName: 'productExceptSelf',
    testCases: [
      { id: 1, input: 'nums = [1, 2, 3, 4]', expectedOutput: '[24, 12, 8, 6]', rawInput: [[1, 2, 3, 4]], rawExpected: [24, 12, 8, 6] },
      { id: 2, input: 'nums = [-1, 1, 0, -3, 3]', expectedOutput: '[0, 0, 9, 0, 0]', rawInput: [[-1, 1, 0, -3, 3]], rawExpected: [0, 0, 9, 0, 0] },
    ],
    visualSteps: [
      { stepNumber: 1, description: 'Forward pass stores prefix products into res: [1, 1, 2, 6].', arrayState: [1, 1, 2, 6], activeIndices: [0, 1, 2, 3], variables: { pass: 'prefix' } },
      { stepNumber: 2, description: 'Backward pass multiplies running suffix product (suffix = 1, 4, 12, 24).', arrayState: [1, 1, 8, 6], activeIndices: [2, 3], variables: { suffix: 12 } },
      { stepNumber: 3, description: 'Complete suffix multiplication -> [24, 12, 8, 6].', arrayState: [24, 12, 8, 6], activeIndices: [0, 1, 2, 3], variables: { result: '[24, 12, 8, 6]' } },
    ],
    aiHints: ['Compute left-to-right prefix products, then multiply right-to-left suffix products.'],
    complexity: { time: 'O(N)', space: 'O(1) extra', approach: 'Prefix + Suffix accumulation.' },
  },

  // M4. Group Anagrams
  {
    id: 'group-anagrams',
    title: 'Group Anagrams',
    category: 'Arrays & Hashing',
    companies: ['Amazon', 'Google', 'Uber', 'Microsoft'],
    difficulty: 'Medium',
    xp: 85,
    solved: false,
    desc: 'Given an array of strings `strs`, group the anagrams together. Return groups sorted internally and sorted by first word for deterministic comparison.',
    constraints: ['1 <= strs.length <= 10^4'],
    examples: [
      { input: 'strs = ["eat","tea","tan","ate","nat","bat"]', output: '[["ate","eat","tea"],["bat"],["nat","tan"]]' },
    ],
    starterCode: {
      javascript: `function groupAnagrams(strs) {\n  // Return sorted groups of anagrams\n}`,
      python: `def groupAnagrams(strs: list[str]) -> list[list[str]]:\n    pass`,
      cpp: `class Solution {\npublic:\n    vector<vector<string>> groupAnagrams(vector<string>& strs) {\n        return {};\n    }\n};`,
      java: `class Solution {\n    public List<List<String>> groupAnagrams(String[] strs) {\n        return new ArrayList<>();\n    }\n}`,
    },
    solutionCode: {
      javascript: `function groupAnagrams(strs) {\n  const map = new Map();\n  for (const s of strs) {\n    const key = s.split('').sort().join('');\n    if (!map.has(key)) map.set(key, []);\n    map.get(key).push(s);\n  }\n  return Array.from(map.values()).map(g => g.sort()).sort((a, b) => a[0].localeCompare(b[0]));\n}`,
      python: `def groupAnagrams(strs: list[str]) -> list[list[str]]:\n    mp = {}\n    for s in strs:\n        key = "".join(sorted(s))\n        mp.setdefault(key, []).append(s)\n    return sorted([sorted(g) for g in mp.values()], key=lambda x: x[0])`,
      cpp: `class Solution {\npublic:\n    vector<vector<string>> groupAnagrams(vector<string>& strs) {\n        unordered_map<string, vector<string>> mp;\n        for (const string& s : strs) {\n            string k = s; sort(k.begin(), k.end());\n            mp[k].push_back(s);\n        }\n        vector<vector<string>> res;\n        for (auto& [k, v] : mp) { sort(v.begin(), v.end()); res.push_back(v); }\n        sort(res.begin(), res.end());\n        return res;\n    }\n};`,
      java: `class Solution {\n    public List<List<String>> groupAnagrams(String[] strs) {\n        Map<String, List<String>> mp = new HashMap<>();\n        for (String s : strs) {\n            char[] c = s.toCharArray(); Arrays.sort(c);\n            mp.computeIfAbsent(new String(c), k -> new ArrayList<>()).add(s);\n        }\n        List<List<String>> res = new ArrayList<>(mp.values());\n        for (List<String> g : res) Collections.sort(g);\n        res.sort(Comparator.comparing(a -> a.get(0)));\n        return res;\n    }\n}`,
    },
    functionName: 'groupAnagrams',
    testCases: [
      { id: 1, input: 'strs = ["eat","tea","tan","ate","nat","bat"]', expectedOutput: '[["ate","eat","tea"],["bat"],["nat","tan"]]', rawInput: [['eat', 'tea', 'tan', 'ate', 'nat', 'bat']], rawExpected: [['ate', 'eat', 'tea'], ['bat'], ['nat', 'tan']] },
      { id: 2, input: 'strs = ["a"]', expectedOutput: '[["a"]]', rawInput: [['a']], rawExpected: [['a']] },
    ],
    visualSteps: [
      { stepNumber: 1, description: 'Sort each string into canonical signature: "eat"->"aet", "tan"->"ant".', arrayState: ['eat', 'tea', 'tan', 'ate', 'nat', 'bat'], activeIndices: [0, 1], stackOrMapState: [{ key: 'aet', value: '[eat, tea]' }] },
      { stepNumber: 2, description: 'Bucket remaining anagrams by sorted key.', arrayState: ['eat', 'tea', 'tan', 'ate', 'nat', 'bat'], activeIndices: [2, 4], stackOrMapState: [{ key: 'aet', value: '[ate,eat,tea]' }, { key: 'ant', value: '[nat,tan]' }] },
      { stepNumber: 3, description: 'Emit 3 distinct anagram buckets.', arrayState: ['ate,eat,tea', 'bat', 'nat,tan'], activeIndices: [0, 1, 2], variables: { groups: 3 } },
    ],
    aiHints: ['Use sorted string (or 26-char count signature) as HashMap key.'],
    complexity: { time: 'O(N * K log K)', space: 'O(N * K)', approach: 'Canonical key HashMap grouping.' },
  },

  // M5. Top K Frequent Elements
  {
    id: 'top-k-frequent',
    title: 'Top K Frequent Elements',
    category: 'Arrays & Hashing',
    companies: ['Amazon', 'Meta', 'Google', 'PhonePe'],
    difficulty: 'Medium',
    xp: 90,
    solved: false,
    desc: 'Given an integer array `nums` and an integer `k`, return the `k` most frequent elements sorted in ascending order.',
    constraints: ['1 <= nums.length <= 10^5'],
    examples: [
      { input: 'nums = [1,1,1,2,2,3], k = 2', output: '[1, 2]' },
    ],
    starterCode: {
      javascript: `function topKFrequent(nums, k) {\n  // Return k most frequent elements sorted ascending\n}`,
      python: `def topKFrequent(nums: list[int], k: int) -> list[int]:\n    pass`,
      cpp: `class Solution {\npublic:\n    vector<int> topKFrequent(vector<int>& nums, int k) {\n        return {};\n    }\n};`,
      java: `class Solution {\n    public int[] topKFrequent(int[] nums, int k) {\n        return new int[0];\n    }\n}`,
    },
    solutionCode: {
      javascript: `function topKFrequent(nums, k) {\n  const freq = new Map();\n  for (const n of nums) freq.set(n, (freq.get(n) || 0) + 1);\n  const buckets = Array.from({ length: nums.length + 1 }, () => []);\n  for (const [num, count] of freq.entries()) buckets[count].push(num);\n  const res = [];\n  for (let i = buckets.length - 1; i >= 0 && res.length < k; i--) {\n    for (const num of buckets[i]) { res.push(num); if (res.length === k) break; }\n  }\n  return res.sort((a, b) => a - b);\n}`,
      python: `def topKFrequent(nums: list[int], k: int) -> list[int]:\n    freq = {}\n    for n in nums: freq[n] = freq.get(n, 0) + 1\n    buckets = [[] for _ in range(len(nums) + 1)]\n    for num, cnt in freq.items(): buckets[cnt].append(num)\n    res = []\n    for i in range(len(buckets) - 1, -1, -1):\n        for num in buckets[i]:\n            res.append(num)\n            if len(res) == k: return sorted(res)\n    return sorted(res)`,
      cpp: `class Solution {\npublic:\n    vector<int> topKFrequent(vector<int>& nums, int k) {\n        unordered_map<int, int> freq;\n        for (int n : nums) freq[n]++;\n        vector<vector<int>> buckets(nums.size() + 1);\n        for (auto& [num, cnt] : freq) buckets[cnt].push_back(num);\n        vector<int> res;\n        for (int i = buckets.size() - 1; i >= 0 && (int)res.size() < k; i--)\n            for (int num : buckets[i]) { res.push_back(num); if ((int)res.size() == k) break; }\n        sort(res.begin(), res.end());\n        return res;\n    }\n};`,
      java: `class Solution {\n    public int[] topKFrequent(int[] nums, int k) {\n        Map<Integer, Integer> freq = new HashMap<>();\n        for (int n : nums) freq.put(n, freq.getOrDefault(n, 0) + 1);\n        List<Integer>[] buckets = new List[nums.length + 1];\n        for (int key : freq.keySet()) {\n            int f = freq.get(key);\n            if (buckets[f] == null) buckets[f] = new ArrayList<>();\n            buckets[f].add(key);\n        }\n        int[] res = new int[k]; int idx = 0;\n        for (int i = buckets.length - 1; i >= 0 && idx < k; i--) {\n            if (buckets[i] != null) for (int n : buckets[i]) { res[idx++] = n; if (idx == k) break; }\n        }\n        Arrays.sort(res);\n        return res;\n    }\n}`,
    },
    functionName: 'topKFrequent',
    testCases: [
      { id: 1, input: 'nums = [1,1,1,2,2,3], k = 2', expectedOutput: '[1, 2]', rawInput: [[1, 1, 1, 2, 2, 3], 2], rawExpected: [1, 2] },
      { id: 2, input: 'nums = [4,4,4,6,6,7], k = 1', expectedOutput: '[4]', rawInput: [[4, 4, 4, 6, 6, 7], 1], rawExpected: [4] },
    ],
    visualSteps: [
      { stepNumber: 1, description: 'Count frequencies: {1: 3, 2: 2, 3: 1}.', arrayState: [1, 1, 1, 2, 2, 3], activeIndices: [0, 1, 2], stackOrMapState: [{ key: '1', value: '3' }, { key: '2', value: '2' }, { key: '3', value: '1' }] },
      { stepNumber: 2, description: 'Place into frequency buckets: bucket[3]=[1], bucket[2]=[2], bucket[1]=[3].', arrayState: [3, 2, 1], activeIndices: [0, 1], variables: { k: 2 } },
      { stepNumber: 3, description: 'Collect top k=2 from highest bucket -> [1, 2].', arrayState: [1, 2], activeIndices: [0, 1], variables: { result: '[1, 2]' } },
    ],
    aiHints: ['Bucket sort by frequency achieves O(N) time instead of O(N log N).'],
    complexity: { time: 'O(N)', space: 'O(N)', approach: 'Frequency Bucket Sort.' },
  },

  // M6. Longest Consecutive Sequence
  {
    id: 'longest-consecutive-sequence',
    title: 'Longest Consecutive Sequence',
    category: 'Arrays & Hashing',
    companies: ['Google', 'Amazon', 'Microsoft', 'Atlassian'],
    difficulty: 'Medium',
    xp: 95,
    solved: false,
    desc: 'Given an unsorted array of integers `nums`, return the length of the longest consecutive elements sequence in `O(N)` time.',
    constraints: ['0 <= nums.length <= 10^5'],
    examples: [
      { input: 'nums = [100, 4, 200, 1, 3, 2]', output: '4', explanation: 'Sequence [1, 2, 3, 4] has length 4.' },
    ],
    starterCode: {
      javascript: `function longestConsecutive(nums) {\n  // Return max consecutive length\n}`,
      python: `def longestConsecutive(nums: list[int]) -> int:\n    pass`,
      cpp: `class Solution {\npublic:\n    int longestConsecutive(vector<int>& nums) {\n        return 0;\n    }\n};`,
      java: `class Solution {\n    public int longestConsecutive(int[] nums) {\n        return 0;\n    }\n}`,
    },
    solutionCode: {
      javascript: `function longestConsecutive(nums) {\n  const set = new Set(nums);\n  let best = 0;\n  for (const n of set) {\n    if (!set.has(n - 1)) {\n      let len = 1;\n      while (set.has(n + len)) len++;\n      if (len > best) best = len;\n    }\n  }\n  return best;\n}`,
      python: `def longestConsecutive(nums: list[int]) -> int:\n    s = set(nums)\n    best = 0\n    for n in s:\n        if n - 1 not in s:\n            cur = n\n            while cur + 1 in s: cur += 1\n            best = max(best, cur - n + 1)\n    return best`,
      cpp: `class Solution {\npublic:\n    int longestConsecutive(vector<int>& nums) {\n        unordered_set<int> s(nums.begin(), nums.end());\n        int best = 0;\n        for (int n : s) {\n            if (!s.count(n - 1)) {\n                int len = 1;\n                while (s.count(n + len)) len++;\n                best = max(best, len);\n            }\n        }\n        return best;\n    }\n};`,
      java: `class Solution {\n    public int longestConsecutive(int[] nums) {\n        Set<Integer> s = new HashSet<>();\n        for (int n : nums) s.add(n);\n        int best = 0;\n        for (int n : s) {\n            if (!s.contains(n - 1)) {\n                int len = 1;\n                while (s.contains(n + len)) len++;\n                best = Math.max(best, len);\n            }\n        }\n        return best;\n    }\n}`,
    },
    functionName: 'longestConsecutive',
    testCases: [
      { id: 1, input: 'nums = [100, 4, 200, 1, 3, 2]', expectedOutput: '4', rawInput: [[100, 4, 200, 1, 3, 2]], rawExpected: 4 },
      { id: 2, input: 'nums = [0,3,7,2,5,8,4,6,0,1]', expectedOutput: '9', rawInput: [[0, 3, 7, 2, 5, 8, 4, 6, 0, 1]], rawExpected: 9 },
    ],
    visualSteps: [
      { stepNumber: 1, description: 'Put all numbers in a HashSet for O(1) membership.', arrayState: [100, 4, 200, 1, 3, 2], stackOrMapState: [1, 2, 3, 4, 100, 200] },
      { stepNumber: 2, description: 'Skip 4, 3, 2 because (n - 1) exists; start sequence at 1 (since 0 is absent).', arrayState: [100, 4, 200, 1, 3, 2], activeIndices: [3], variables: { start: 1 } },
      { stepNumber: 3, description: 'Expand 1 -> 2 -> 3 -> 4. Longest length = 4.', arrayState: [100, 4, 200, 1, 3, 2], activeIndices: [3, 5, 4, 1], variables: { best: 4 } },
    ],
    aiHints: ['Only start counting a streak at numbers where (n - 1) is NOT in the Set.'],
    complexity: { time: 'O(N)', space: 'O(N)', approach: 'HashSet sequence-start detection.' },
  },

  // M7. Subarray Sum Equals K
  {
    id: 'subarray-sum-k',
    title: 'Subarray Sum Equals K',
    category: 'Arrays & Hashing',
    companies: ['Meta', 'Amazon', 'Google', 'PhonePe'],
    difficulty: 'Medium',
    xp: 90,
    solved: false,
    desc: 'Given an array of integers `nums` and an integer `k`, return the total number of continuous subarrays whose sum equals to `k`.',
    constraints: ['1 <= nums.length <= 2 * 10^4'],
    examples: [
      { input: 'nums = [1, 1, 1], k = 2', output: '2' },
      { input: 'nums = [1, 2, 3], k = 3', output: '2' },
    ],
    starterCode: {
      javascript: `function subarraySum(nums, k) {\n  // Return count of subarrays summing to k\n}`,
      python: `def subarraySum(nums: list[int], k: int) -> int:\n    pass`,
      cpp: `class Solution {\npublic:\n    int subarraySum(vector<int>& nums, int k) {\n        return 0;\n    }\n};`,
      java: `class Solution {\n    public int subarraySum(int[] nums, int k) {\n        return 0;\n    }\n}`,
    },
    solutionCode: {
      javascript: `function subarraySum(nums, k) {\n  const map = new Map([[0, 1]]);\n  let sum = 0, count = 0;\n  for (const n of nums) {\n    sum += n;\n    if (map.has(sum - k)) count += map.get(sum - k);\n    map.set(sum, (map.get(sum) || 0) + 1);\n  }\n  return count;\n}`,
      python: `def subarraySum(nums: list[int], k: int) -> int:\n    mp = {0: 1}\n    s = count = 0\n    for n in nums:\n        s += n\n        count += mp.get(s - k, 0)\n        mp[s] = mp.get(s, 0) + 1\n    return count`,
      cpp: `class Solution {\npublic:\n    int subarraySum(vector<int>& nums, int k) {\n        unordered_map<int, int> mp = {{0, 1}};\n        int s = 0, cnt = 0;\n        for (int n : nums) {\n            s += n;\n            if (mp.count(s - k)) cnt += mp[s - k];\n            mp[s]++;\n        }\n        return cnt;\n    }\n};`,
      java: `class Solution {\n    public int subarraySum(int[] nums, int k) {\n        Map<Integer, Integer> mp = new HashMap<>();\n        mp.put(0, 1);\n        int s = 0, cnt = 0;\n        for (int n : nums) {\n            s += n;\n            cnt += mp.getOrDefault(s - k, 0);\n            mp.put(s, mp.getOrDefault(s, 0) + 1);\n        }\n        return cnt;\n    }\n}`,
    },
    functionName: 'subarraySum',
    testCases: [
      { id: 1, input: 'nums = [1, 1, 1], k = 2', expectedOutput: '2', rawInput: [[1, 1, 1], 2], rawExpected: 2 },
      { id: 2, input: 'nums = [1, 2, 3], k = 3', expectedOutput: '2', rawInput: [[1, 2, 3], 3], rawExpected: 2 },
    ],
    visualSteps: [
      { stepNumber: 1, description: 'Init prefix map {0: 1}. At index 0 (sum=1), sum-k = -2 not found.', arrayState: [1, 2, 3], activeIndices: [0], stackOrMapState: [{ key: '0', value: '1' }, { key: '1', value: '1' }], variables: { count: 0 } },
      { stepNumber: 2, description: 'At index 1 (sum=3), sum-k = 0 IS in map -> count = 1 ([1, 2]).', arrayState: [1, 2, 3], activeIndices: [0, 1], stackOrMapState: [{ key: '0', value: '1' }, { key: '1', value: '1' }, { key: '3', value: '1' }], variables: { count: 1 } },
      { stepNumber: 3, description: 'At index 2 (sum=6), sum-k = 3 IS in map -> count = 2 ([3]).', arrayState: [1, 2, 3], activeIndices: [2], variables: { count: 2 } },
    ],
    aiHints: ['If prefixSum - k has appeared before, those earlier indices form valid subarrays ending here.'],
    complexity: { time: 'O(N)', space: 'O(N)', approach: 'Prefix Sum + Frequency HashMap.' },
  },

  // M8. Sort Colors (Dutch National Flag)
  {
    id: 'sort-colors',
    title: 'Sort Colors (Dutch Flag)',
    category: 'Two Pointers',
    companies: ['Amazon', 'Microsoft', 'Adobe', 'Zoho'],
    difficulty: 'Medium',
    xp: 80,
    solved: false,
    desc: 'Given an array `nums` with objects colored 0, 1, or 2, sort them in-place in one pass so same colors are adjacent (`0, 1, 2`).',
    constraints: ['1 <= nums.length <= 300'],
    examples: [
      { input: 'nums = [2, 0, 2, 1, 1, 0]', output: '[0, 0, 1, 1, 2, 2]' },
    ],
    starterCode: {
      javascript: `function sortColors(nums) {\n  // Sort in-place and return nums\n}`,
      python: `def sortColors(nums: list[int]) -> list[int]:\n    return nums`,
      cpp: `class Solution {\npublic:\n    void sortColors(vector<int>& nums) {\n    }\n};`,
      java: `class Solution {\n    public void sortColors(int[] nums) {\n    }\n}`,
    },
    solutionCode: {
      javascript: `function sortColors(nums) {\n  let low = 0, mid = 0, high = nums.length - 1;\n  while (mid <= high) {\n    if (nums[mid] === 0) { [nums[low], nums[mid]] = [nums[mid], nums[low]]; low++; mid++; }\n    else if (nums[mid] === 1) mid++;\n    else { [nums[mid], nums[high]] = [nums[high], nums[mid]]; high--; }\n  }\n  return nums;\n}`,
      python: `def sortColors(nums: list[int]) -> list[int]:\n    low, mid, high = 0, 0, len(nums) - 1\n    while mid <= high:\n        if nums[mid] == 0:\n            nums[low], nums[mid] = nums[mid], nums[low]\n            low += 1; mid += 1\n        elif nums[mid] == 1:\n            mid += 1\n        else:\n            nums[mid], nums[high] = nums[high], nums[mid]\n            high -= 1\n    return nums`,
      cpp: `class Solution {\npublic:\n    void sortColors(vector<int>& nums) {\n        int low = 0, mid = 0, high = nums.size() - 1;\n        while (mid <= high) {\n            if (nums[mid] == 0) swap(nums[low++], nums[mid++]);\n            else if (nums[mid] == 1) mid++;\n            else swap(nums[mid], nums[high--]);\n        }\n    }\n};`,
      java: `class Solution {\n    public void sortColors(int[] nums) {\n        int low = 0, mid = 0, high = nums.length - 1;\n        while (mid <= high) {\n            if (nums[mid] == 0) { int t = nums[low]; nums[low++] = nums[mid]; nums[mid++] = t; }\n            else if (nums[mid] == 1) mid++;\n            else { int t = nums[mid]; nums[mid] = nums[high]; nums[high--] = t; }\n        }\n    }\n}`,
    },
    functionName: 'sortColors',
    testCases: [
      { id: 1, input: 'nums = [2, 0, 2, 1, 1, 0]', expectedOutput: '[0, 0, 1, 1, 2, 2]', rawInput: [[2, 0, 2, 1, 1, 0]], rawExpected: [0, 0, 1, 1, 2, 2] },
      { id: 2, input: 'nums = [2, 0, 1]', expectedOutput: '[0, 1, 2]', rawInput: [[2, 0, 1]], rawExpected: [0, 1, 2] },
    ],
    visualSteps: [
      { stepNumber: 1, description: 'mid=0 sees 2 -> swap with high=5 (0).', arrayState: [0, 0, 2, 1, 1, 2], activeIndices: [0, 5], pointers: { low: 0, mid: 0, high: 4 } },
      { stepNumber: 2, description: 'Advance past 0s, swap mid=2 (2) with high=4 (1).', arrayState: [0, 0, 1, 1, 2, 2], activeIndices: [2, 4], pointers: { low: 2, mid: 2, high: 3 } },
      { stepNumber: 3, description: '1s stay in middle -> sorted [0, 0, 1, 1, 2, 2]!', arrayState: [0, 0, 1, 1, 2, 2], activeIndices: [0, 1, 2, 3, 4, 5], variables: { sorted: true } },
    ],
    aiHints: ['Maintain 3 pointers: low (0s), mid (scanner), high (2s).'],
    complexity: { time: 'O(N)', space: 'O(1)', approach: 'Dutch National Flag 3-way partition.' },
  },

  // M9. Merge Intervals
  {
    id: 'merge-intervals',
    title: 'Merge Intervals',
    category: 'Greedy & Intervals',
    companies: ['Google', 'Meta', 'Amazon', 'Atlassian'],
    difficulty: 'Medium',
    xp: 90,
    solved: false,
    desc: 'Given an array of `intervals` where `intervals[i] = [start_i, end_i]`, merge all overlapping intervals and return the non-overlapping intervals.',
    constraints: ['1 <= intervals.length <= 10^4'],
    examples: [
      { input: 'intervals = [[1,3],[2,6],[8,10],[15,18]]', output: '[[1,6],[8,10],[15,18]]' },
    ],
    starterCode: {
      javascript: `function mergeIntervals(intervals) {\n  // Return merged intervals\n}`,
      python: `def mergeIntervals(intervals: list[list[int]]) -> list[list[int]]:\n    pass`,
      cpp: `class Solution {\npublic:\n    vector<vector<int>> mergeIntervals(vector<vector<int>>& intervals) {\n        return {};\n    }\n};`,
      java: `class Solution {\n    public int[][] mergeIntervals(int[][] intervals) {\n        return new int[0][0];\n    }\n}`,
    },
    solutionCode: {
      javascript: `function mergeIntervals(intervals) {\n  const sorted = [...intervals].map(x => [...x]).sort((a, b) => a[0] - b[0]);\n  const res = [sorted[0]];\n  for (let i = 1; i < sorted.length; i++) {\n    const last = res[res.length - 1];\n    if (sorted[i][0] <= last[1]) last[1] = Math.max(last[1], sorted[i][1]);\n    else res.push(sorted[i]);\n  }\n  return res;\n}`,
      python: `def mergeIntervals(intervals: list[list[int]]) -> list[list[int]]:\n    s = sorted([list(x) for x in intervals], key=lambda x: x[0])\n    res = [s[0]]\n    for st, en in s[1:]:\n        if st <= res[-1][1]:\n            res[-1][1] = max(res[-1][1], en)\n        else:\n            res.append([st, en])\n    return res`,
      cpp: `class Solution {\npublic:\n    vector<vector<int>> mergeIntervals(vector<vector<int>>& intervals) {\n        sort(intervals.begin(), intervals.end());\n        vector<vector<int>> res = {intervals[0]};\n        for (size_t i = 1; i < intervals.size(); i++) {\n            if (intervals[i][0] <= res.back()[1]) res.back()[1] = max(res.back()[1], intervals[i][1]);\n            else res.push_back(intervals[i]);\n        }\n        return res;\n    }\n};`,
      java: `class Solution {\n    public int[][] mergeIntervals(int[][] intervals) {\n        Arrays.sort(intervals, (a, b) -> a[0] - b[0]);\n        List<int[]> res = new ArrayList<>();\n        res.add(intervals[0]);\n        for (int i = 1; i < intervals.length; i++) {\n            int[] last = res.get(res.size() - 1);\n            if (intervals[i][0] <= last[1]) last[1] = Math.max(last[1], intervals[i][1]);\n            else res.add(intervals[i]);\n        }\n        return res.toArray(new int[res.size()][]);\n    }\n}`,
    },
    functionName: 'mergeIntervals',
    testCases: [
      { id: 1, input: 'intervals = [[1,3],[2,6],[8,10],[15,18]]', expectedOutput: '[[1,6],[8,10],[15,18]]', rawInput: [[[1, 3], [2, 6], [8, 10], [15, 18]]], rawExpected: [[1, 6], [8, 10], [15, 18]] },
      { id: 2, input: 'intervals = [[1,4],[4,5]]', expectedOutput: '[[1,5]]', rawInput: [[[1, 4], [4, 5]]], rawExpected: [[1, 5]] },
    ],
    visualSteps: [
      { stepNumber: 1, description: 'Sort intervals by start time: [1,3], [2,6], [8,10], [15,18].', arrayState: ['[1,3]', '[2,6]', '[8,10]', '[15,18]'], activeIndices: [0] },
      { stepNumber: 2, description: '[2,6] overlaps [1,3] (2 <= 3) -> merge into [1,6].', arrayState: ['[1,6]', '[8,10]', '[15,18]'], activeIndices: [0], variables: { merged: '[1,6]' } },
      { stepNumber: 3, description: '[8,10] and [15,18] do not overlap -> keep all 3 intervals.', arrayState: ['[1,6]', '[8,10]', '[15,18]'], activeIndices: [0, 1, 2], variables: { count: 3 } },
    ],
    aiHints: ['Sort by start time, then compare current start with previous merged end.'],
    complexity: { time: 'O(N log N)', space: 'O(N)', approach: 'Sort & greedy merge.' },
  },

  // M10. Insert Interval
  {
    id: 'insert-interval',
    title: 'Insert Interval',
    category: 'Greedy & Intervals',
    companies: ['Google', 'LinkedIn', 'Amazon'],
    difficulty: 'Medium',
    xp: 90,
    solved: false,
    desc: 'Given sorted non-overlapping `intervals` and a `newInterval`, insert `newInterval` and merge overlapping intervals if necessary.',
    constraints: ['0 <= intervals.length <= 10^4'],
    examples: [
      { input: 'intervals = [[1,3],[6,9]], newInterval = [2,5]', output: '[[1,5],[6,9]]' },
    ],
    starterCode: {
      javascript: `function insertInterval(intervals, newInterval) {\n  // Return updated intervals\n}`,
      python: `def insertInterval(intervals: list[list[int]], newInterval: list[int]) -> list[list[int]]:\n    pass`,
      cpp: `class Solution {\npublic:\n    vector<vector<int>> insertInterval(vector<vector<int>>& intervals, vector<int>& newInterval) {\n        return {};\n    }\n};`,
      java: `class Solution {\n    public int[][] insertInterval(int[][] intervals, int[] newInterval) {\n        return new int[0][0];\n    }\n}`,
    },
    solutionCode: {
      javascript: `function insertInterval(intervals, newInterval) {\n  const res = [];\n  let [ns, ne] = newInterval, i = 0;\n  while (i < intervals.length && intervals[i][1] < ns) res.push(intervals[i++]);\n  while (i < intervals.length && intervals[i][0] <= ne) {\n    ns = Math.min(ns, intervals[i][0]);\n    ne = Math.max(ne, intervals[i][1]);\n    i++;\n  }\n  res.push([ns, ne]);\n  while (i < intervals.length) res.push(intervals[i++]);\n  return res;\n}`,
      python: `def insertInterval(intervals: list[list[int]], newInterval: list[int]) -> list[list[int]]:\n    res = []\n    ns, ne = newInterval\n    i = 0\n    while i < len(intervals) and intervals[i][1] < ns:\n        res.append(intervals[i]); i += 1\n    while i < len(intervals) and intervals[i][0] <= ne:\n        ns = min(ns, intervals[i][0])\n        ne = max(ne, intervals[i][1])\n        i += 1\n    res.append([ns, ne])\n    while i < len(intervals):\n        res.append(intervals[i]); i += 1\n    return res`,
      cpp: `class Solution {\npublic:\n    vector<vector<int>> insertInterval(vector<vector<int>>& intervals, vector<int>& newInterval) {\n        vector<vector<int>> res;\n        int i = 0, n = intervals.size();\n        while (i < n && intervals[i][1] < newInterval[0]) res.push_back(intervals[i++]);\n        while (i < n && intervals[i][0] <= newInterval[1]) {\n            newInterval[0] = min(newInterval[0], intervals[i][0]);\n            newInterval[1] = max(newInterval[1], intervals[i][1]);\n            i++;\n        }\n        res.push_back(newInterval);\n        while (i < n) res.push_back(intervals[i++]);\n        return res;\n    }\n};`,
      java: `class Solution {\n    public int[][] insertInterval(int[][] intervals, int[] newInterval) {\n        List<int[]> res = new ArrayList<>();\n        int i = 0, n = intervals.length;\n        while (i < n && intervals[i][1] < newInterval[0]) res.add(intervals[i++]);\n        while (i < n && intervals[i][0] <= newInterval[1]) {\n            newInterval[0] = Math.min(newInterval[0], intervals[i][0]);\n            newInterval[1] = Math.max(newInterval[1], intervals[i][1]);\n            i++;\n        }\n        res.add(newInterval);\n        while (i < n) res.add(intervals[i++]);\n        return res.toArray(new int[res.size()][]);\n    }\n}`,
    },
    functionName: 'insertInterval',
    testCases: [
      { id: 1, input: 'intervals = [[1,3],[6,9]], newInterval = [2,5]', expectedOutput: '[[1,5],[6,9]]', rawInput: [[[1, 3], [6, 9]], [2, 5]], rawExpected: [[1, 5], [6, 9]] },
      { id: 2, input: 'intervals = [[1,2],[3,5],[6,7],[8,10],[12,16]], newInterval = [4,8]', expectedOutput: '[[1,2],[3,10],[12,16]]', rawInput: [[[1, 2], [3, 5], [6, 7], [8, 10], [12, 16]], [4, 8]], rawExpected: [[1, 2], [3, 10], [12, 16]] },
    ],
    visualSteps: [
      { stepNumber: 1, description: 'Add intervals strictly ending before newInterval [2,5] (none here).', arrayState: ['[1,3]', '[6,9]'], activeIndices: [0], variables: { newInterval: '[2,5]' } },
      { stepNumber: 2, description: '[1,3] overlaps [2,5] -> expand merged window to [1,5].', arrayState: ['[1,5]', '[6,9]'], activeIndices: [0], variables: { merged: '[1,5]' } },
      { stepNumber: 3, description: 'Append remaining [6,9] -> [[1,5],[6,9]].', arrayState: ['[1,5]', '[6,9]'], activeIndices: [0, 1] },
    ],
    aiHints: ['Process in 3 phases: strictly before, overlapping merge, strictly after.'],
    complexity: { time: 'O(N)', space: 'O(N)', approach: 'Three-phase linear scan.' },
  },

  // M11. Non-overlapping Intervals
  {
    id: 'non-overlapping-intervals',
    title: 'Non-overlapping Intervals',
    category: 'Greedy & Intervals',
    companies: ['Amazon', 'Facebook', 'Microsoft'],
    difficulty: 'Medium',
    xp: 90,
    solved: false,
    desc: 'Given an array of `intervals`, return the minimum number of intervals you need to remove to make the rest of the intervals non-overlapping.',
    constraints: ['1 <= intervals.length <= 10^5'],
    examples: [
      { input: 'intervals = [[1,2],[2,3],[3,4],[1,3]]', output: '1' },
    ],
    starterCode: {
      javascript: `function eraseOverlapIntervals(intervals) {\n  // Return min removals\n}`,
      python: `def eraseOverlapIntervals(intervals: list[list[int]]) -> int:\n    pass`,
      cpp: `class Solution {\npublic:\n    int eraseOverlapIntervals(vector<vector<int>>& intervals) {\n        return 0;\n    }\n};`,
      java: `class Solution {\n    public int eraseOverlapIntervals(int[][] intervals) {\n        return 0;\n    }\n}`,
    },
    solutionCode: {
      javascript: `function eraseOverlapIntervals(intervals) {\n  const s = [...intervals].sort((a, b) => a[1] - b[1]);\n  let prevEnd = s[0][1], removed = 0;\n  for (let i = 1; i < s.length; i++) {\n    if (s[i][0] < prevEnd) removed++;\n    else prevEnd = s[i][1];\n  }\n  return removed;\n}`,
      python: `def eraseOverlapIntervals(intervals: list[list[int]]) -> int:\n    s = sorted(intervals, key=lambda x: x[1])\n    prev_end = s[0][1]\n    removed = 0\n    for st, en in s[1:]:\n        if st < prev_end: removed += 1\n        else: prev_end = en\n    return removed`,
      cpp: `class Solution {\npublic:\n    int eraseOverlapIntervals(vector<vector<int>>& intervals) {\n        sort(intervals.begin(), intervals.end(), [](auto& a, auto& b){ return a[1] < b[1]; });\n        int prevEnd = intervals[0][1], removed = 0;\n        for (size_t i = 1; i < intervals.size(); i++) {\n            if (intervals[i][0] < prevEnd) removed++;\n            else prevEnd = intervals[i][1];\n        }\n        return removed;\n    }\n};`,
      java: `class Solution {\n    public int eraseOverlapIntervals(int[][] intervals) {\n        Arrays.sort(intervals, (a, b) -> Integer.compare(a[1], b[1]));\n        int prevEnd = intervals[0][1], removed = 0;\n        for (int i = 1; i < intervals.length; i++) {\n            if (intervals[i][0] < prevEnd) removed++;\n            else prevEnd = intervals[i][1];\n        }\n        return removed;\n    }\n}`,
    },
    functionName: 'eraseOverlapIntervals',
    testCases: [
      { id: 1, input: 'intervals = [[1,2],[2,3],[3,4],[1,3]]', expectedOutput: '1', rawInput: [[[1, 2], [2, 3], [3, 4], [1, 3]]], rawExpected: 1 },
      { id: 2, input: 'intervals = [[1,2],[1,2],[1,2]]', expectedOutput: '2', rawInput: [[[1, 2], [1, 2], [1, 2]]], rawExpected: 2 },
    ],
    visualSteps: [
      { stepNumber: 1, description: 'Sort by end time: [1,2], [2,3], [1,3], [3,4]. Keep [1,2] (prevEnd=2).', arrayState: ['[1,2]', '[2,3]', '[1,3]', '[3,4]'], activeIndices: [0], variables: { prevEnd: 2, removed: 0 } },
      { stepNumber: 2, description: '[2,3] starts >= 2 -> keep it (prevEnd=3). [1,3] starts 1 < 3 -> remove!', arrayState: ['[1,2]', '[2,3]', '[1,3]', '[3,4]'], activeIndices: [1], secondaryIndices: [2], variables: { prevEnd: 3, removed: 1 } },
      { stepNumber: 3, description: '[3,4] starts >= 3 -> keep! Minimum removals = 1.', arrayState: ['[1,2]', '[2,3]', '[1,3]', '[3,4]'], activeIndices: [3], variables: { removed: 1 } },
    ],
    aiHints: ['Sort by interval END time so you greedily leave maximum room for future intervals.'],
    complexity: { time: 'O(N log N)', space: 'O(1)', approach: 'Activity Selection Greedy.' },
  },

  // M12. Rotate Array
  {
    id: 'rotate-array',
    title: 'Rotate Array by K Steps',
    category: 'Arrays & Hashing',
    companies: ['Microsoft', 'Amazon', 'TCS Digital', 'Wipro'],
    difficulty: 'Medium',
    xp: 75,
    solved: false,
    desc: 'Given an integer array `nums`, rotate the array to the right by `k` steps in-place using O(1) extra space.',
    constraints: ['1 <= nums.length <= 10^5'],
    examples: [
      { input: 'nums = [1, 2, 3, 4, 5, 6, 7], k = 3', output: '[5, 6, 7, 1, 2, 3, 4]' },
    ],
    starterCode: {
      javascript: `function rotate(nums, k) {\n  // Rotate right by k and return nums\n}`,
      python: `def rotate(nums: list[int], k: int) -> list[int]:\n    return nums`,
      cpp: `class Solution {\npublic:\n    void rotate(vector<int>& nums, int k) {\n    }\n};`,
      java: `class Solution {\n    public void rotate(int[] nums, int k) {\n    }\n}`,
    },
    solutionCode: {
      javascript: `function rotate(nums, k) {\n  const n = nums.length;\n  k %= n;\n  const rev = (l, r) => { while (l < r) { [nums[l], nums[r]] = [nums[r], nums[l]]; l++; r--; } };\n  rev(0, n - 1); rev(0, k - 1); rev(k, n - 1);\n  return nums;\n}`,
      python: `def rotate(nums: list[int], k: int) -> list[int]:\n    n = len(nums)\n    k %= n\n    nums.reverse()\n    nums[:k] = reversed(nums[:k])\n    nums[k:] = reversed(nums[k:])\n    return nums`,
      cpp: `class Solution {\npublic:\n    void rotate(vector<int>& nums, int k) {\n        k %= nums.size();\n        reverse(nums.begin(), nums.end());\n        reverse(nums.begin(), nums.begin() + k);\n        reverse(nums.begin() + k, nums.end());\n    }\n};`,
      java: `class Solution {\n    private void rev(int[] a, int l, int r) {\n        while (l < r) { int t = a[l]; a[l++] = a[r]; a[r--] = t; }\n    }\n    public void rotate(int[] nums, int k) {\n        k %= nums.length;\n        rev(nums, 0, nums.length - 1); rev(nums, 0, k - 1); rev(nums, k, nums.length - 1);\n    }\n}`,
    },
    functionName: 'rotate',
    testCases: [
      { id: 1, input: 'nums = [1, 2, 3, 4, 5, 6, 7], k = 3', expectedOutput: '[5, 6, 7, 1, 2, 3, 4]', rawInput: [[1, 2, 3, 4, 5, 6, 7], 3], rawExpected: [5, 6, 7, 1, 2, 3, 4] },
      { id: 2, input: 'nums = [-1, -100, 3, 99], k = 2', expectedOutput: '[3, 99, -1, -100]', rawInput: [[-1, -100, 3, 99], 2], rawExpected: [3, 99, -1, -100] },
    ],
    visualSteps: [
      { stepNumber: 1, description: 'Step 1: Reverse entire array [1..7] -> [7, 6, 5, 4, 3, 2, 1].', arrayState: [7, 6, 5, 4, 3, 2, 1], activeIndices: [0, 1, 2, 3, 4, 5, 6], variables: { k: 3 } },
      { stepNumber: 2, description: 'Step 2: Reverse first k=3 items -> [5, 6, 7, 4, 3, 2, 1].', arrayState: [5, 6, 7, 4, 3, 2, 1], activeIndices: [0, 1, 2] },
      { stepNumber: 3, description: 'Step 3: Reverse remaining n-k items -> [5, 6, 7, 1, 2, 3, 4].', arrayState: [5, 6, 7, 1, 2, 3, 4], activeIndices: [3, 4, 5, 6] },
    ],
    aiHints: ['Three reversals: whole array, first k elements, remaining n - k elements.'],
    complexity: { time: 'O(N)', space: 'O(1)', approach: 'Triple Array Reversal.' },
  },

  // M13. Rotate Image (90 deg clockwise)
  {
    id: 'rotate-image',
    title: 'Rotate Image 90 Degrees',
    category: 'Matrix & Grids',
    companies: ['Amazon', 'Microsoft', 'Apple', 'Adobe'],
    difficulty: 'Medium',
    xp: 85,
    solved: false,
    desc: 'Given an `n x n` 2D matrix representing an image, rotate the image by 90 degrees clockwise in-place.',
    constraints: ['1 <= n <= 20'],
    examples: [
      { input: 'matrix = [[1,2,3],[4,5,6],[7,8,9]]', output: '[[7,4,1],[8,5,2],[9,6,3]]' },
    ],
    starterCode: {
      javascript: `function rotateMatrix(matrix) {\n  // Rotate in-place and return matrix\n}`,
      python: `def rotateMatrix(matrix: list[list[int]]) -> list[list[int]]:\n    return matrix`,
      cpp: `class Solution {\npublic:\n    void rotateMatrix(vector<vector<int>>& matrix) {\n    }\n};`,
      java: `class Solution {\n    public void rotateMatrix(int[][] matrix) {\n    }\n}`,
    },
    solutionCode: {
      javascript: `function rotateMatrix(matrix) {\n  const n = matrix.length;\n  for (let i = 0; i < n; i++) {\n    for (let j = i + 1; j < n; j++) {\n      [matrix[i][j], matrix[j][i]] = [matrix[j][i], matrix[i][j]];\n    }\n  }\n  for (const row of matrix) row.reverse();\n  return matrix;\n}`,
      python: `def rotateMatrix(matrix: list[list[int]]) -> list[list[int]]:\n    n = len(matrix)\n    for i in range(n):\n        for j in range(i + 1, n):\n            matrix[i][j], matrix[j][i] = matrix[j][i], matrix[i][j]\n    for row in matrix:\n        row.reverse()\n    return matrix`,
      cpp: `class Solution {\npublic:\n    void rotateMatrix(vector<vector<int>>& matrix) {\n        int n = matrix.size();\n        for (int i = 0; i < n; i++)\n            for (int j = i + 1; j < n; j++) swap(matrix[i][j], matrix[j][i]);\n        for (auto& r : matrix) reverse(r.begin(), r.end());\n    }\n};`,
      java: `class Solution {\n    public void rotateMatrix(int[][] matrix) {\n        int n = matrix.length;\n        for (int i = 0; i < n; i++)\n            for (int j = i + 1; j < n; j++) { int t = matrix[i][j]; matrix[i][j] = matrix[j][i]; matrix[j][i] = t; }\n        for (int i = 0; i < n; i++) {\n            int l = 0, r = n - 1;\n            while (l < r) { int t = matrix[i][l]; matrix[i][l++] = matrix[i][r]; matrix[i][r--] = t; }\n        }\n    }\n}`,
    },
    functionName: 'rotateMatrix',
    testCases: [
      { id: 1, input: 'matrix = [[1,2,3],[4,5,6],[7,8,9]]', expectedOutput: '[[7,4,1],[8,5,2],[9,6,3]]', rawInput: [[[1, 2, 3], [4, 5, 6], [7, 8, 9]]], rawExpected: [[7, 4, 1], [8, 5, 2], [9, 6, 3]] },
    ],
    visualSteps: [
      { stepNumber: 1, description: 'Original 3x3 matrix flattened row-by-row.', arrayState: [1, 2, 3, 4, 5, 6, 7, 8, 9], activeIndices: [0, 4, 8] },
      { stepNumber: 2, description: 'Transpose along main diagonal -> [1,4,7, 2,5,8, 3,6,9].', arrayState: [1, 4, 7, 2, 5, 8, 3, 6, 9], activeIndices: [1, 3, 2, 6, 5, 7] },
      { stepNumber: 3, description: 'Reverse every row -> [7,4,1, 8,5,2, 9,6,3].', arrayState: [7, 4, 1, 8, 5, 2, 9, 6, 3], activeIndices: [0, 1, 2, 6, 7, 8] },
    ],
    aiHints: ['Transpose the matrix across its main diagonal, then reverse each row.'],
    complexity: { time: 'O(N^2)', space: 'O(1)', approach: 'Transpose + Row Reverse.' },
  },

  // M14. Spiral Matrix
  {
    id: 'spiral-matrix',
    title: 'Spiral Matrix',
    category: 'Matrix & Grids',
    companies: ['Microsoft', 'Amazon', 'Google', 'Zoho'],
    difficulty: 'Medium',
    xp: 85,
    solved: false,
    desc: 'Given an `m x n` matrix, return all elements of the matrix in clockwise spiral order.',
    constraints: ['1 <= m, n <= 10'],
    examples: [
      { input: 'matrix = [[1,2,3],[4,5,6],[7,8,9]]', output: '[1, 2, 3, 6, 9, 8, 7, 4, 5]' },
    ],
    starterCode: {
      javascript: `function spiralOrder(matrix) {\n  // Return spiral order array\n}`,
      python: `def spiralOrder(matrix: list[list[int]]) -> list[int]:\n    pass`,
      cpp: `class Solution {\npublic:\n    vector<int> spiralOrder(vector<vector<int>>& matrix) {\n        return {};\n    }\n};`,
      java: `class Solution {\n    public List<Integer> spiralOrder(int[][] matrix) {\n        return new ArrayList<>();\n    }\n}`,
    },
    solutionCode: {
      javascript: `function spiralOrder(matrix) {\n  const res = [];\n  let top = 0, bottom = matrix.length - 1, left = 0, right = matrix[0].length - 1;\n  while (top <= bottom && left <= right) {\n    for (let c = left; c <= right; c++) res.push(matrix[top][c]);\n    top++;\n    for (let r = top; r <= bottom; r++) res.push(matrix[r][right]);\n    right--;\n    if (top <= bottom) { for (let c = right; c >= left; c--) res.push(matrix[bottom][c]); bottom--; }\n    if (left <= right) { for (let r = bottom; r >= top; r--) res.push(matrix[r][left]); left++; }\n  }\n  return res;\n}`,
      python: `def spiralOrder(matrix: list[list[int]]) -> list[int]:\n    res = []\n    top, bottom, left, right = 0, len(matrix) - 1, 0, len(matrix[0]) - 1\n    while top <= bottom and left <= right:\n        for c in range(left, right + 1): res.append(matrix[top][c])\n        top += 1\n        for r in range(top, bottom + 1): res.append(matrix[r][right])\n        right -= 1\n        if top <= bottom:\n            for c in range(right, left - 1, -1): res.append(matrix[bottom][c])\n            bottom -= 1\n        if left <= right:\n            for r in range(bottom, top - 1, -1): res.append(matrix[r][left])\n            left += 1\n    return res`,
      cpp: `class Solution {\npublic:\n    vector<int> spiralOrder(vector<vector<int>>& matrix) {\n        vector<int> res;\n        int t = 0, b = matrix.size() - 1, l = 0, r = matrix[0].size() - 1;\n        while (t <= b && l <= r) {\n            for (int c = l; c <= r; c++) res.push_back(matrix[t][c]); t++;\n            for (int row = t; row <= b; row++) res.push_back(matrix[row][r]); r--;\n            if (t <= b) { for (int c = r; c >= l; c--) res.push_back(matrix[b][c]); b--; }\n            if (l <= r) { for (int row = b; row >= t; row--) res.push_back(matrix[row][l]); l++; }\n        }\n        return res;\n    }\n};`,
      java: `class Solution {\n    public List<Integer> spiralOrder(int[][] matrix) {\n        List<Integer> res = new ArrayList<>();\n        int t = 0, b = matrix.length - 1, l = 0, r = matrix[0].length - 1;\n        while (t <= b && l <= r) {\n            for (int c = l; c <= r; c++) res.add(matrix[t][c]); t++;\n            for (int row = t; row <= b; row++) res.add(matrix[row][r]); r--;\n            if (t <= b) { for (int c = r; c >= l; c--) res.add(matrix[b][c]); b--; }\n            if (l <= r) { for (int row = b; row >= t; row--) res.add(matrix[row][l]); l++; }\n        }\n        return res;\n    }\n}`,
    },
    functionName: 'spiralOrder',
    testCases: [
      { id: 1, input: 'matrix = [[1,2,3],[4,5,6],[7,8,9]]', expectedOutput: '[1,2,3,6,9,8,7,4,5]', rawInput: [[[1, 2, 3], [4, 5, 6], [7, 8, 9]]], rawExpected: [1, 2, 3, 6, 9, 8, 7, 4, 5] },
    ],
    visualSteps: [
      { stepNumber: 1, description: 'Traverse top row left->right [1, 2, 3] and right col down [6, 9].', arrayState: [1, 2, 3, 6, 9], activeIndices: [0, 1, 2, 3, 4], pointers: { top: 1, right: 1 } },
      { stepNumber: 2, description: 'Traverse bottom row right->left [8, 7] and left col up [4].', arrayState: [1, 2, 3, 6, 9, 8, 7, 4], activeIndices: [5, 6, 7], pointers: { bottom: 1, left: 1 } },
      { stepNumber: 3, description: 'Center element [5] completes spiral -> [1,2,3,6,9,8,7,4,5].', arrayState: [1, 2, 3, 6, 9, 8, 7, 4, 5], activeIndices: [8] },
    ],
    aiHints: ['Maintain four shrinking boundaries: top, bottom, left, right.'],
    complexity: { time: 'O(M * N)', space: 'O(1) extra', approach: 'Four-boundary spiral simulation.' },
  },

  // M15. Set Matrix Zeroes
  {
    id: 'set-matrix-zeroes',
    title: 'Set Matrix Zeroes',
    category: 'Matrix & Grids',
    companies: ['Meta', 'Amazon', 'Microsoft'],
    difficulty: 'Medium',
    xp: 85,
    solved: false,
    desc: 'Given an `m x n` integer matrix, if an element is `0`, set its entire row and column to `0` in-place.',
    constraints: ['1 <= m, n <= 200'],
    examples: [
      { input: 'matrix = [[1,1,1],[1,0,1],[1,1,1]]', output: '[[1,0,1],[0,0,0],[1,0,1]]' },
    ],
    starterCode: {
      javascript: `function setZeroes(matrix) {\n  // Modify in-place and return matrix\n}`,
      python: `def setZeroes(matrix: list[list[int]]) -> list[list[int]]:\n    return matrix`,
      cpp: `class Solution {\npublic:\n    void setZeroes(vector<vector<int>>& matrix) {\n    }\n};`,
      java: `class Solution {\n    public void setZeroes(int[][] matrix) {\n    }\n}`,
    },
    solutionCode: {
      javascript: `function setZeroes(matrix) {\n  const m = matrix.length, n = matrix[0].length;\n  const rows = new Set(), cols = new Set();\n  for (let r = 0; r < m; r++) for (let c = 0; c < n; c++) if (matrix[r][c] === 0) { rows.add(r); cols.add(c); }\n  for (let r = 0; r < m; r++) for (let c = 0; c < n; c++) if (rows.has(r) || cols.has(c)) matrix[r][c] = 0;\n  return matrix;\n}`,
      python: `def setZeroes(matrix: list[list[int]]) -> list[list[int]]:\n    m, n = len(matrix), len(matrix[0])\n    rows = {r for r in range(m) for c in range(n) if matrix[r][c] == 0}\n    cols = {c for r in range(m) for c in range(n) if matrix[r][c] == 0}\n    for r in range(m):\n        for c in range(n):\n            if r in rows or c in cols: matrix[r][c] = 0\n    return matrix`,
      cpp: `class Solution {\npublic:\n    void setZeroes(vector<vector<int>>& matrix) {\n        int m = matrix.size(), n = matrix[0].size();\n        vector<bool> r0(m), c0(n);\n        for (int r = 0; r < m; r++) for (int c = 0; c < n; c++) if (matrix[r][c] == 0) { r0[r] = c0[c] = true; }\n        for (int r = 0; r < m; r++) for (int c = 0; c < n; c++) if (r0[r] || c0[c]) matrix[r][c] = 0;\n    }\n};`,
      java: `class Solution {\n    public void setZeroes(int[][] matrix) {\n        int m = matrix.length, n = matrix[0].length;\n        boolean[] r0 = new boolean[m], c0 = new boolean[n];\n        for (int r = 0; r < m; r++) for (int c = 0; c < n; c++) if (matrix[r][c] == 0) { r0[r] = c0[c] = true; }\n        for (int r = 0; r < m; r++) for (int c = 0; c < n; c++) if (r0[r] || c0[c]) matrix[r][c] = 0;\n    }\n}`,
    },
    functionName: 'setZeroes',
    testCases: [
      { id: 1, input: 'matrix = [[1,1,1],[1,0,1],[1,1,1]]', expectedOutput: '[[1,0,1],[0,0,0],[1,0,1]]', rawInput: [[[1, 1, 1], [1, 0, 1], [1, 1, 1]]], rawExpected: [[1, 0, 1], [0, 0, 0], [1, 0, 1]] },
    ],
    visualSteps: [
      { stepNumber: 1, description: 'Scan matrix: find 0 at center cell (1, 1).', arrayState: [1, 1, 1, 1, 0, 1, 1, 1, 1], activeIndices: [4], variables: { zeroRow: 1, zeroCol: 1 } },
      { stepNumber: 2, description: 'Zero out entire row 1 -> [0, 0, 0].', arrayState: [1, 1, 1, 0, 0, 0, 1, 1, 1], activeIndices: [3, 4, 5] },
      { stepNumber: 3, description: 'Zero out entire col 1 -> [[1,0,1],[0,0,0],[1,0,1]].', arrayState: [1, 0, 1, 0, 0, 0, 1, 0, 1], activeIndices: [1, 4, 7] },
    ],
    aiHints: ['Record which rows and columns contain zeroes first, then apply zeroes in a second pass.'],
    complexity: { time: 'O(M * N)', space: 'O(M + N)', approach: 'Row & Column marker sets.' },
  },

  // M16. Search in Rotated Sorted Array
  {
    id: 'search-rotated-sorted',
    title: 'Search in Rotated Sorted Array',
    category: 'Binary Search',
    companies: ['Google', 'Amazon', 'Meta', 'Microsoft'],
    difficulty: 'Medium',
    xp: 95,
    solved: false,
    desc: 'Given a rotated sorted array `nums` of distinct integers and a `target`, return the index of `target` in `O(log N)` time, or `-1` if not found.',
    constraints: ['1 <= nums.length <= 5000'],
    examples: [
      { input: 'nums = [4,5,6,7,0,1,2], target = 0', output: '4' },
      { input: 'nums = [4,5,6,7,0,1,2], target = 3', output: '-1' },
    ],
    starterCode: {
      javascript: `function searchRotated(nums, target) {\n  // Return index or -1\n}`,
      python: `def searchRotated(nums: list[int], target: int) -> int:\n    pass`,
      cpp: `class Solution {\npublic:\n    int searchRotated(vector<int>& nums, int target) {\n        return -1;\n    }\n};`,
      java: `class Solution {\n    public int searchRotated(int[] nums, int target) {\n        return -1;\n    }\n}`,
    },
    solutionCode: {
      javascript: `function searchRotated(nums, target) {\n  let l = 0, r = nums.length - 1;\n  while (l <= r) {\n    const mid = (l + r) >> 1;\n    if (nums[mid] === target) return mid;\n    if (nums[l] <= nums[mid]) {\n      if (nums[l] <= target && target < nums[mid]) r = mid - 1;\n      else l = mid + 1;\n    } else {\n      if (nums[mid] < target && target <= nums[r]) l = mid + 1;\n      else r = mid - 1;\n    }\n  }\n  return -1;\n}`,
      python: `def searchRotated(nums: list[int], target: int) -> int:\n    l, r = 0, len(nums) - 1\n    while l <= r:\n        mid = (l + r) // 2\n        if nums[mid] == target: return mid\n        if nums[l] <= nums[mid]:\n            if nums[l] <= target < nums[mid]: r = mid - 1\n            else: l = mid + 1\n        else:\n            if nums[mid] < target <= nums[r]: l = mid + 1\n            else: r = mid - 1\n    return -1`,
      cpp: `class Solution {\npublic:\n    int searchRotated(vector<int>& nums, int target) {\n        int l = 0, r = nums.size() - 1;\n        while (l <= r) {\n            int mid = l + (r - l) / 2;\n            if (nums[mid] == target) return mid;\n            if (nums[l] <= nums[mid]) {\n                if (nums[l] <= target && target < nums[mid]) r = mid - 1;\n                else l = mid + 1;\n            } else {\n                if (nums[mid] < target && target <= nums[r]) l = mid + 1;\n                else r = mid - 1;\n            }\n        }\n        return -1;\n    }\n};`,
      java: `class Solution {\n    public int searchRotated(int[] nums, int target) {\n        int l = 0, r = nums.length - 1;\n        while (l <= r) {\n            int mid = l + (r - l) / 2;\n            if (nums[mid] == target) return mid;\n            if (nums[l] <= nums[mid]) {\n                if (nums[l] <= target && target < nums[mid]) r = mid - 1;\n                else l = mid + 1;\n            } else {\n                if (nums[mid] < target && target <= nums[r]) l = mid + 1;\n                else r = mid - 1;\n            }\n        }\n        return -1;\n    }\n}`,
    },
    functionName: 'searchRotated',
    testCases: [
      { id: 1, input: 'nums = [4,5,6,7,0,1,2], target = 0', expectedOutput: '4', rawInput: [[4, 5, 6, 7, 0, 1, 2], 0], rawExpected: 4 },
      { id: 2, input: 'nums = [4,5,6,7,0,1,2], target = 3', expectedOutput: '-1', rawInput: [[4, 5, 6, 7, 0, 1, 2], 3], rawExpected: -1 },
    ],
    visualSteps: [
      { stepNumber: 1, description: 'mid=3 (val 7). Left half [4..7] is sorted; target 0 not in [4, 7] -> go right.', arrayState: [4, 5, 6, 7, 0, 1, 2], activeIndices: [3], pointers: { l: 0, mid: 3, r: 6 }, variables: { target: 0 } },
      { stepNumber: 2, description: 'l=4, r=6 -> mid=5 (val 1 > 0). Go left.', arrayState: [4, 5, 6, 7, 0, 1, 2], activeIndices: [5], pointers: { l: 4, mid: 5, r: 6 } },
      { stepNumber: 3, description: 'mid=4 equals target 0 -> return index 4!', arrayState: [4, 5, 6, 7, 0, 1, 2], activeIndices: [4], pointers: { found: 4 }, variables: { result: 4 } },
    ],
    aiHints: ['At least one half around mid is always strictly sorted; check if target lies inside it.'],
    complexity: { time: 'O(log N)', space: 'O(1)', approach: 'Modified Binary Search.' },
  },

  // M17. Find Minimum in Rotated Sorted Array
  {
    id: 'find-min-rotated',
    title: 'Find Min in Rotated Sorted Array',
    category: 'Binary Search',
    companies: ['Amazon', 'Microsoft', 'Adobe'],
    difficulty: 'Medium',
    xp: 85,
    solved: false,
    desc: 'Given a rotated sorted array `nums` of unique elements, return the minimum element in `O(log N)` time.',
    constraints: ['1 <= nums.length <= 5000'],
    examples: [
      { input: 'nums = [3, 4, 5, 1, 2]', output: '1' },
    ],
    starterCode: {
      javascript: `function findMin(nums) {\n  // Return minimum value\n}`,
      python: `def findMin(nums: list[int]) -> int:\n    pass`,
      cpp: `class Solution {\npublic:\n    int findMin(vector<int>& nums) {\n        return 0;\n    }\n};`,
      java: `class Solution {\n    public int findMin(int[] nums) {\n        return 0;\n    }\n}`,
    },
    solutionCode: {
      javascript: `function findMin(nums) {\n  let l = 0, r = nums.length - 1;\n  while (l < r) {\n    const mid = (l + r) >> 1;\n    if (nums[mid] > nums[r]) l = mid + 1;\n    else r = mid;\n  }\n  return nums[l];\n}`,
      python: `def findMin(nums: list[int]) -> int:\n    l, r = 0, len(nums) - 1\n    while l < r:\n        mid = (l + r) // 2\n        if nums[mid] > nums[r]: l = mid + 1\n        else: r = mid\n    return nums[l]`,
      cpp: `class Solution {\npublic:\n    int findMin(vector<int>& nums) {\n        int l = 0, r = nums.size() - 1;\n        while (l < r) {\n            int mid = l + (r - l) / 2;\n            if (nums[mid] > nums[r]) l = mid + 1;\n            else r = mid;\n        }\n        return nums[l];\n    }\n};`,
      java: `class Solution {\n    public int findMin(int[] nums) {\n        int l = 0, r = nums.length - 1;\n        while (l < r) {\n            int mid = l + (r - l) / 2;\n            if (nums[mid] > nums[r]) l = mid + 1;\n            else r = mid;\n        }\n        return nums[l];\n    }\n}`,
    },
    functionName: 'findMin',
    testCases: [
      { id: 1, input: 'nums = [3, 4, 5, 1, 2]', expectedOutput: '1', rawInput: [[3, 4, 5, 1, 2]], rawExpected: 1 },
      { id: 2, input: 'nums = [4, 5, 6, 7, 0, 1, 2]', expectedOutput: '0', rawInput: [[4, 5, 6, 7, 0, 1, 2]], rawExpected: 0 },
    ],
    visualSteps: [
      { stepNumber: 1, description: 'mid=2 (val 5) > r=4 (val 2) -> pivot drop is in right half.', arrayState: [3, 4, 5, 1, 2], activeIndices: [2], secondaryIndices: [4], pointers: { l: 0, mid: 2, r: 4 } },
      { stepNumber: 2, description: 'l=3, r=4 -> mid=3 (val 1 <= 2) -> move r = 3.', arrayState: [3, 4, 5, 1, 2], activeIndices: [3], pointers: { l: 3, r: 4 } },
      { stepNumber: 3, description: 'l == r == 3 -> minimum is nums[3] = 1!', arrayState: [3, 4, 5, 1, 2], activeIndices: [3], variables: { min: 1 } },
    ],
    aiHints: ['Compare nums[mid] with nums[r] to decide which side holds the rotation inflection point.'],
    complexity: { time: 'O(log N)', space: 'O(1)', approach: 'Right-pivot Binary Search.' },
  },

  // M18. Find Peak Element
  {
    id: 'find-peak-element',
    title: 'Find Peak Element',
    category: 'Binary Search',
    companies: ['Google', 'Meta', 'Amazon'],
    difficulty: 'Medium',
    xp: 80,
    solved: false,
    desc: 'A peak element is strictly greater than its neighbors. Given `nums`, return the index of a peak element in `O(log N)` time.',
    constraints: ['1 <= nums.length <= 1000'],
    examples: [
      { input: 'nums = [1, 2, 3, 1]', output: '2' },
    ],
    starterCode: {
      javascript: `function findPeakElement(nums) {\n  // Return peak index\n}`,
      python: `def findPeakElement(nums: list[int]) -> int:\n    pass`,
      cpp: `class Solution {\npublic:\n    int findPeakElement(vector<int>& nums) {\n        return 0;\n    }\n};`,
      java: `class Solution {\n    public int findPeakElement(int[] nums) {\n        return 0;\n    }\n}`,
    },
    solutionCode: {
      javascript: `function findPeakElement(nums) {\n  let l = 0, r = nums.length - 1;\n  while (l < r) {\n    const mid = (l + r) >> 1;\n    if (nums[mid] < nums[mid + 1]) l = mid + 1;\n    else r = mid;\n  }\n  return l;\n}`,
      python: `def findPeakElement(nums: list[int]) -> int:\n    l, r = 0, len(nums) - 1\n    while l < r:\n        mid = (l + r) // 2\n        if nums[mid] < nums[mid + 1]: l = mid + 1\n        else: r = mid\n    return l`,
      cpp: `class Solution {\npublic:\n    int findPeakElement(vector<int>& nums) {\n        int l = 0, r = nums.size() - 1;\n        while (l < r) {\n            int mid = l + (r - l) / 2;\n            if (nums[mid] < nums[mid + 1]) l = mid + 1;\n            else r = mid;\n        }\n        return l;\n    }\n};`,
      java: `class Solution {\n    public int findPeakElement(int[] nums) {\n        int l = 0, r = nums.length - 1;\n        while (l < r) {\n            int mid = l + (r - l) / 2;\n            if (nums[mid] < nums[mid + 1]) l = mid + 1;\n            else r = mid;\n        }\n        return l;\n    }\n}`,
    },
    functionName: 'findPeakElement',
    testCases: [
      { id: 1, input: 'nums = [1, 2, 3, 1]', expectedOutput: '2', rawInput: [[1, 2, 3, 1]], rawExpected: 2 },
      { id: 2, input: 'nums = [1, 2, 3, 4, 5]', expectedOutput: '4', rawInput: [[1, 2, 3, 4, 5]], rawExpected: 4 },
    ],
    visualSteps: [
      { stepNumber: 1, description: 'mid=1 (val 2) < nums[2] (val 3) -> slope goes up to the right, set l = 2.', arrayState: [1, 2, 3, 1], activeIndices: [1, 2], pointers: { l: 0, mid: 1, r: 3 } },
      { stepNumber: 2, description: 'l=2, r=3 -> mid=2 (val 3) > nums[3] (1) -> slope goes down, r = 2.', arrayState: [1, 2, 3, 1], activeIndices: [2], pointers: { l: 2, r: 3 } },
      { stepNumber: 3, description: 'l == r == 2 -> peak at index 2 (val 3)!', arrayState: [1, 2, 3, 1], activeIndices: [2], variables: { peakIndex: 2 } },
    ],
    aiHints: ['Always step toward the ascending neighbor; binary search guarantees finding a local peak.'],
    complexity: { time: 'O(log N)', space: 'O(1)', approach: 'Gradient Binary Search.' },
  },

  // M19. Koko Eating Bananas
  {
    id: 'koko-eating-bananas',
    title: 'Koko Eating Bananas',
    category: 'Binary Search',
    companies: ['Google', 'Amazon', 'Airbnb'],
    difficulty: 'Medium',
    xp: 95,
    solved: false,
    desc: 'Given banana `piles` and `h` hours, return the minimum integer eating speed `k` such that Koko can eat all bananas within `h` hours.',
    constraints: ['1 <= piles.length <= 10^4'],
    examples: [
      { input: 'piles = [3, 6, 7, 11], h = 8', output: '4' },
    ],
    starterCode: {
      javascript: `function minEatingSpeed(piles, h) {\n  // Return min integer speed k\n}`,
      python: `def minEatingSpeed(piles: list[int], h: int) -> int:\n    pass`,
      cpp: `class Solution {\npublic:\n    int minEatingSpeed(vector<int>& piles, int h) {\n        return 0;\n    }\n};`,
      java: `class Solution {\n    public int minEatingSpeed(int[] piles, int h) {\n        return 0;\n    }\n}`,
    },
    solutionCode: {
      javascript: `function minEatingSpeed(piles, h) {\n  let l = 1, r = Math.max(...piles), ans = r;\n  while (l <= r) {\n    const mid = Math.floor((l + r) / 2);\n    let hrs = 0;\n    for (const p of piles) hrs += Math.ceil(p / mid);\n    if (hrs <= h) { ans = mid; r = mid - 1; }\n    else l = mid + 1;\n  }\n  return ans;\n}`,
      python: `def minEatingSpeed(piles: list[int], h: int) -> int:\n    l, r = 1, max(piles)\n    ans = r\n    while l <= r:\n        mid = (l + r) // 2\n        hrs = sum((p + mid - 1) // mid for p in piles)\n        if hrs <= h:\n            ans = mid; r = mid - 1\n        else:\n            l = mid + 1\n    return ans`,
      cpp: `class Solution {\npublic:\n    int minEatingSpeed(vector<int>& piles, int h) {\n        int l = 1, r = *max_element(piles.begin(), piles.end()), ans = r;\n        while (l <= r) {\n            int mid = l + (r - l) / 2;\n            long long hrs = 0;\n            for (int p : piles) hrs += (p + mid - 1) / mid;\n            if (hrs <= h) { ans = mid; r = mid - 1; }\n            else l = mid + 1;\n        }\n        return ans;\n    }\n};`,
      java: `class Solution {\n    public int minEatingSpeed(int[] piles, int h) {\n        int l = 1, r = 0;\n        for (int p : piles) r = Math.max(r, p);\n        int ans = r;\n        while (l <= r) {\n            int mid = l + (r - l) / 2;\n            long hrs = 0;\n            for (int p : piles) hrs += (p + mid - 1) / mid;\n            if (hrs <= h) { ans = mid; r = mid - 1; }\n            else l = mid + 1;\n        }\n        return ans;\n    }\n}`,
    },
    functionName: 'minEatingSpeed',
    testCases: [
      { id: 1, input: 'piles = [3, 6, 7, 11], h = 8', expectedOutput: '4', rawInput: [[3, 6, 7, 11], 8], rawExpected: 4 },
      { id: 2, input: 'piles = [30, 11, 23, 4, 20], h = 5', expectedOutput: '30', rawInput: [[30, 11, 23, 4, 20], 5], rawExpected: 30 },
    ],
    visualSteps: [
      { stepNumber: 1, description: 'Binary search speed k in [1..11]. Try mid = 6 -> 1+1+2+2 = 6 hrs <= 8.', arrayState: [3, 6, 7, 11], activeIndices: [0, 1, 2, 3], variables: { speed: 6, hours: 6, valid: true } },
      { stepNumber: 2, description: 'Try slower speed k = 3 -> 1+2+3+4 = 10 hrs > 8 (too slow).', arrayState: [3, 6, 7, 11], secondaryIndices: [3], variables: { speed: 3, hours: 10, valid: false } },
      { stepNumber: 3, description: 'Try k = 4 -> 1+2+2+3 = 8 hrs <= 8! Minimum valid speed = 4.', arrayState: [3, 6, 7, 11], activeIndices: [0, 1, 2, 3], variables: { minSpeed: 4, hours: 8 } },
    ],
    aiHints: ['Binary search on the answer k between 1 and max(piles).'],
    complexity: { time: 'O(N log M)', space: 'O(1)', approach: 'Binary Search on Answer.' },
  },

  // M20. House Robber
  {
    id: 'house-robber',
    title: 'House Robber',
    category: 'Dynamic Programming',
    companies: ['Amazon', 'Google', 'Cisco', 'TCS Digital'],
    difficulty: 'Medium',
    xp: 85,
    solved: false,
    desc: 'Given an integer array `nums` representing money at each house, return the maximum money you can rob tonight without robbing two adjacent houses.',
    constraints: ['1 <= nums.length <= 100'],
    examples: [
      { input: 'nums = [2, 7, 9, 3, 1]', output: '12' },
    ],
    starterCode: {
      javascript: `function rob(nums) {\n  // Return max robbed amount\n}`,
      python: `def rob(nums: list[int]) -> int:\n    pass`,
      cpp: `class Solution {\npublic:\n    int rob(vector<int>& nums) {\n        return 0;\n    }\n};`,
      java: `class Solution {\n    public int rob(int[] nums) {\n        return 0;\n    }\n}`,
    },
    solutionCode: {
      javascript: `function rob(nums) {\n  let prev2 = 0, prev1 = 0;\n  for (const x of nums) {\n    const cur = Math.max(prev1, prev2 + x);\n    prev2 = prev1;\n    prev1 = cur;\n  }\n  return prev1;\n}`,
      python: `def rob(nums: list[int]) -> int:\n    prev2 = prev1 = 0\n    for x in nums:\n        prev2, prev1 = prev1, max(prev1, prev2 + x)\n    return prev1`,
      cpp: `class Solution {\npublic:\n    int rob(vector<int>& nums) {\n        int prev2 = 0, prev1 = 0;\n        for (int x : nums) { int c = max(prev1, prev2 + x); prev2 = prev1; prev1 = c; }\n        return prev1;\n    }\n};`,
      java: `class Solution {\n    public int rob(int[] nums) {\n        int prev2 = 0, prev1 = 0;\n        for (int x : nums) { int c = Math.max(prev1, prev2 + x); prev2 = prev1; prev1 = c; }\n        return prev1;\n    }\n}`,
    },
    functionName: 'rob',
    testCases: [
      { id: 1, input: 'nums = [1, 2, 3, 1]', expectedOutput: '4', rawInput: [[1, 2, 3, 1]], rawExpected: 4 },
      { id: 2, input: 'nums = [2, 7, 9, 3, 1]', expectedOutput: '12', rawInput: [[2, 7, 9, 3, 1]], rawExpected: 12 },
    ],
    visualSteps: [
      { stepNumber: 1, description: 'House 0 (2) and House 1 (7): dp = [2, 7].', arrayState: [2, 7, 9, 3, 1], activeIndices: [1], variables: { prev2: 2, prev1: 7 } },
      { stepNumber: 2, description: 'House 2 (9): max(skip=7, rob=2+9=11) -> 11.', arrayState: [2, 7, 9, 3, 1], activeIndices: [0, 2], variables: { dp2: 11 } },
      { stepNumber: 3, description: 'House 4 (1): 11 + 1 = 12 beats 11 -> max loot = 12.', arrayState: [2, 7, 9, 3, 1], activeIndices: [0, 2, 4], variables: { maxLoot: 12 } },
    ],
    aiHints: ['At each house i: dp[i] = max(dp[i-1], dp[i-2] + nums[i]).'],
    complexity: { time: 'O(N)', space: 'O(1)', approach: '1D Space-Optimized DP.' },
  },

  // M21. House Robber II
  {
    id: 'house-robber-ii',
    title: 'House Robber II (Circular)',
    category: 'Dynamic Programming',
    companies: ['Google', 'Amazon', 'Microsoft'],
    difficulty: 'Medium',
    xp: 90,
    solved: false,
    desc: 'All houses are arranged in a circle so the first house is adjacent to the last house. Return the maximum amount of money you can rob without alerting police.',
    constraints: ['1 <= nums.length <= 100'],
    examples: [
      { input: 'nums = [2, 3, 2]', output: '3' },
      { input: 'nums = [1, 2, 3, 1]', output: '4' },
    ],
    starterCode: {
      javascript: `function robCircle(nums) {\n  // Return max money from circular houses\n}`,
      python: `def robCircle(nums: list[int]) -> int:\n    pass`,
      cpp: `class Solution {\npublic:\n    int robCircle(vector<int>& nums) {\n        return 0;\n    }\n};`,
      java: `class Solution {\n    public int robCircle(int[] nums) {\n        return 0;\n    }\n}`,
    },
    solutionCode: {
      javascript: `function robCircle(nums) {\n  if (nums.length === 1) return nums[0];\n  const line = (l, r) => {\n    let p2 = 0, p1 = 0;\n    for (let i = l; i <= r; i++) { const c = Math.max(p1, p2 + nums[i]); p2 = p1; p1 = c; }\n    return p1;\n  };\n  return Math.max(line(0, nums.length - 2), line(1, nums.length - 1));\n}`,
      python: `def robCircle(nums: list[int]) -> int:\n    if len(nums) == 1: return nums[0]\n    def line(arr):\n        p2 = p1 = 0\n        for x in arr: p2, p1 = p1, max(p1, p2 + x)\n        return p1\n    return max(line(nums[:-1]), line(nums[1:]))`,
      cpp: `class Solution {\npublic:\n    int line(vector<int>& a, int l, int r) {\n        int p2 = 0, p1 = 0;\n        for (int i = l; i <= r; i++) { int c = max(p1, p2 + a[i]); p2 = p1; p1 = c; }\n        return p1;\n    }\n    int robCircle(vector<int>& nums) {\n        if (nums.size() == 1) return nums[0];\n        return max(line(nums, 0, nums.size() - 2), line(nums, 1, nums.size() - 1));\n    }\n};`,
      java: `class Solution {\n    private int line(int[] a, int l, int r) {\n        int p2 = 0, p1 = 0;\n        for (int i = l; i <= r; i++) { int c = Math.max(p1, p2 + a[i]); p2 = p1; p1 = c; }\n        return p1;\n    }\n    public int robCircle(int[] nums) {\n        if (nums.length == 1) return nums[0];\n        return Math.max(line(nums, 0, nums.length - 2), line(nums, 1, nums.length - 1));\n    }\n}`,
    },
    functionName: 'robCircle',
    testCases: [
      { id: 1, input: 'nums = [2, 3, 2]', expectedOutput: '3', rawInput: [[2, 3, 2]], rawExpected: 3 },
      { id: 2, input: 'nums = [1, 2, 3, 1]', expectedOutput: '4', rawInput: [[1, 2, 3, 1]], rawExpected: 4 },
    ],
    visualSteps: [
      { stepNumber: 1, description: 'Case A: Exclude last house -> solve [1, 2, 3] = 4.', arrayState: [1, 2, 3, 1], activeIndices: [0, 1, 2], variables: { caseA: 4 } },
      { stepNumber: 2, description: 'Case B: Exclude first house -> solve [2, 3, 1] = 3.', arrayState: [1, 2, 3, 1], secondaryIndices: [1, 2, 3], variables: { caseB: 3 } },
      { stepNumber: 3, description: 'Take max(4, 3) = 4.', arrayState: [1, 2, 3, 1], activeIndices: [0, 2], variables: { result: 4 } },
    ],
    aiHints: ['Split the circular problem into two linear House Robber passes: [0..n-2] and [1..n-1].'],
    complexity: { time: 'O(N)', space: 'O(1)', approach: 'Two-pass Circular DP reduction.' },
  },

  // M22. Coin Change
  {
    id: 'coin-change',
    title: 'Coin Change (Minimum Coins)',
    category: 'Dynamic Programming',
    companies: ['Amazon', 'Google', 'Uber', 'PhonePe'],
    difficulty: 'Medium',
    xp: 95,
    solved: false,
    desc: 'Given an integer array `coins` and a total `amount`, return the fewest number of coins needed to make up that amount, or `-1` if impossible.',
    constraints: ['1 <= coins.length <= 12', '0 <= amount <= 10^4'],
    examples: [
      { input: 'coins = [1, 2, 5], amount = 11', output: '3' },
      { input: 'coins = [2], amount = 3', output: '-1' },
    ],
    starterCode: {
      javascript: `function coinChange(coins, amount) {\n  // Return min coins or -1\n}`,
      python: `def coinChange(coins: list[int], amount: int) -> int:\n    pass`,
      cpp: `class Solution {\npublic:\n    int coinChange(vector<int>& coins, int amount) {\n        return -1;\n    }\n};`,
      java: `class Solution {\n    public int coinChange(int[] coins, int amount) {\n        return -1;\n    }\n}`,
    },
    solutionCode: {
      javascript: `function coinChange(coins, amount) {\n  const dp = new Array(amount + 1).fill(amount + 1);\n  dp[0] = 0;\n  for (let a = 1; a <= amount; a++) {\n    for (const c of coins) if (a - c >= 0) dp[a] = Math.min(dp[a], 1 + dp[a - c]);\n  }\n  return dp[amount] > amount ? -1 : dp[amount];\n}`,
      python: `def coinChange(coins: list[int], amount: int) -> int:\n    dp = [amount + 1] * (amount + 1)\n    dp[0] = 0\n    for a in range(1, amount + 1):\n        for c in coins:\n            if a - c >= 0:\n                dp[a] = min(dp[a], 1 + dp[a - c])\n    return -1 if dp[amount] > amount else dp[amount]`,
      cpp: `class Solution {\npublic:\n    int coinChange(vector<int>& coins, int amount) {\n        vector<int> dp(amount + 1, amount + 1);\n        dp[0] = 0;\n        for (int a = 1; a <= amount; a++)\n            for (int c : coins) if (a - c >= 0) dp[a] = min(dp[a], 1 + dp[a - c]);\n        return dp[amount] > amount ? -1 : dp[amount];\n    }\n};`,
      java: `class Solution {\n    public int coinChange(int[] coins, int amount) {\n        int[] dp = new int[amount + 1];\n        Arrays.fill(dp, amount + 1);\n        dp[0] = 0;\n        for (int a = 1; a <= amount; a++)\n            for (int c : coins) if (a - c >= 0) dp[a] = Math.min(dp[a], 1 + dp[a - c]);\n        return dp[amount] > amount ? -1 : dp[amount];\n    }\n}`,
    },
    functionName: 'coinChange',
    testCases: [
      { id: 1, input: 'coins = [1, 2, 5], amount = 11', expectedOutput: '3', rawInput: [[1, 2, 5], 11], rawExpected: 3 },
      { id: 2, input: 'coins = [2], amount = 3', expectedOutput: '-1', rawInput: [[2], 3], rawExpected: -1 },
      { id: 3, input: 'coins = [1], amount = 0', expectedOutput: '0', rawInput: [[1], 0], rawExpected: 0 },
    ],
    visualSteps: [
      { stepNumber: 1, description: 'Init dp[0] = 0 and dp[1..5] = INF for coins [1, 2, 5].', arrayState: [0, 99, 99, 99, 99, 99], activeIndices: [0], variables: { target: 11 } },
      { stepNumber: 2, description: 'Fill small targets: dp[1]=1, dp[2]=1, dp[3]=2, dp[4]=2, dp[5]=1.', arrayState: [0, 1, 1, 2, 2, 1], activeIndices: [5], variables: { 'dp[5]': 1 } },
      { stepNumber: 3, description: 'At amount 11: 1 + dp[11-5] = 1 + 2 = 3 coins (5 + 5 + 1).', arrayState: [5, 5, 1], activeIndices: [0, 1, 2], variables: { minCoins: 3 } },
    ],
    aiHints: ['Bottom-up DP: dp[a] = min(dp[a], 1 + dp[a - coin]).'],
    complexity: { time: 'O(amount * len(coins))', space: 'O(amount)', approach: 'Unbounded Knapsack DP.' },
  },

  // M23. Longest Increasing Subsequence
  {
    id: 'longest-increasing-subseq',
    title: 'Longest Increasing Subsequence',
    category: 'Dynamic Programming',
    companies: ['Google', 'Amazon', 'Microsoft', 'Atlassian'],
    difficulty: 'Medium',
    xp: 95,
    solved: false,
    desc: 'Given an integer array `nums`, return the length of the longest strictly increasing subsequence.',
    constraints: ['1 <= nums.length <= 2500'],
    examples: [
      { input: 'nums = [10, 9, 2, 5, 3, 7, 101, 18]', output: '4' },
    ],
    starterCode: {
      javascript: `function lengthOfLIS(nums) {\n  // Return LIS length\n}`,
      python: `def lengthOfLIS(nums: list[int]) -> int:\n    pass`,
      cpp: `class Solution {\npublic:\n    int lengthOfLIS(vector<int>& nums) {\n        return 0;\n    }\n};`,
      java: `class Solution {\n    public int lengthOfLIS(int[] nums) {\n        return 0;\n    }\n}`,
    },
    solutionCode: {
      javascript: `function lengthOfLIS(nums) {\n  const tails = [];\n  for (const x of nums) {\n    let l = 0, r = tails.length;\n    while (l < r) {\n      const mid = (l + r) >> 1;\n      if (tails[mid] < x) l = mid + 1; else r = mid;\n    }\n    tails[l] = x;\n  }\n  return tails.length;\n}`,
      python: `def lengthOfLIS(nums: list[int]) -> int:\n    from bisect import bisect_left\n    tails = []\n    for x in nums:\n        idx = bisect_left(tails, x)\n        if idx == len(tails): tails.append(x)\n        else: tails[idx] = x\n    return len(tails)`,
      cpp: `class Solution {\npublic:\n    int lengthOfLIS(vector<int>& nums) {\n        vector<int> tails;\n        for (int x : nums) {\n            auto it = lower_bound(tails.begin(), tails.end(), x);\n            if (it == tails.end()) tails.push_back(x); else *it = x;\n        }\n        return tails.size();\n    }\n};`,
      java: `class Solution {\n    public int lengthOfLIS(int[] nums) {\n        int[] tails = new int[nums.length];\n        int size = 0;\n        for (int x : nums) {\n            int l = 0, r = size;\n            while (l < r) {\n                int m = (l + r) / 2;\n                if (tails[m] < x) l = m + 1; else r = m;\n            }\n            tails[l] = x;\n            if (l == size) size++;\n        }\n        return size;\n    }\n}`,
    },
    functionName: 'lengthOfLIS',
    testCases: [
      { id: 1, input: 'nums = [10, 9, 2, 5, 3, 7, 101, 18]', expectedOutput: '4', rawInput: [[10, 9, 2, 5, 3, 7, 101, 18]], rawExpected: 4 },
      { id: 2, input: 'nums = [0, 1, 0, 3, 2, 3]', expectedOutput: '4', rawInput: [[0, 1, 0, 3, 2, 3]], rawExpected: 4 },
    ],
    visualSteps: [
      { stepNumber: 1, description: 'Process 10 -> 9 -> 2: tails replaces smaller head -> [2].', arrayState: [10, 9, 2, 5, 3, 7, 101, 18], activeIndices: [2], stackOrMapState: [2] },
      { stepNumber: 2, description: '5 appends -> [2, 5]; then 3 replaces 5 -> [2, 3].', arrayState: [10, 9, 2, 5, 3, 7, 101, 18], activeIndices: [4], stackOrMapState: [2, 3] },
      { stepNumber: 3, description: 'Append 7 and 18 -> tails = [2, 3, 7, 18], LIS length = 4!', arrayState: [2, 3, 7, 18], activeIndices: [0, 1, 2, 3], variables: { length: 4 } },
    ],
    aiHints: ['Maintain a patience-sorting tails array and binary-search insertion index.'],
    complexity: { time: 'O(N log N)', space: 'O(N)', approach: 'Patience Sorting + Binary Search.' },
  },

  // M24. Unique Paths
  {
    id: 'unique-paths',
    title: 'Unique Paths in Grid',
    category: 'Dynamic Programming',
    companies: ['Google', 'Amazon', 'Microsoft'],
    difficulty: 'Medium',
    xp: 80,
    solved: false,
    desc: 'A robot is at the top-left corner of an `m x n` grid and can only move down or right. Return the number of possible unique paths to the bottom-right corner.',
    constraints: ['1 <= m, n <= 100'],
    examples: [
      { input: 'm = 3, n = 7', output: '28' },
      { input: 'm = 3, n = 2', output: '3' },
    ],
    starterCode: {
      javascript: `function uniquePaths(m, n) {\n  // Return number of unique paths\n}`,
      python: `def uniquePaths(m: int, n: int) -> int:\n    pass`,
      cpp: `class Solution {\npublic:\n    int uniquePaths(int m, int n) {\n        return 0;\n    }\n};`,
      java: `class Solution {\n    public int uniquePaths(int m, int n) {\n        return 0;\n    }\n}`,
    },
    solutionCode: {
      javascript: `function uniquePaths(m, n) {\n  const dp = new Array(n).fill(1);\n  for (let r = 1; r < m; r++) {\n    for (let c = 1; c < n; c++) dp[c] += dp[c - 1];\n  }\n  return dp[n - 1];\n}`,
      python: `def uniquePaths(m: int, n: int) -> int:\n    dp = [1] * n\n    for _ in range(1, m):\n        for c in range(1, n):\n            dp[c] += dp[c - 1]\n    return dp[-1]`,
      cpp: `class Solution {\npublic:\n    int uniquePaths(int m, int n) {\n        vector<int> dp(n, 1);\n        for (int r = 1; r < m; r++)\n            for (int c = 1; c < n; c++) dp[c] += dp[c - 1];\n        return dp[n - 1];\n    }\n};`,
      java: `class Solution {\n    public int uniquePaths(int m, int n) {\n        int[] dp = new int[n];\n        Arrays.fill(dp, 1);\n        for (int r = 1; r < m; r++)\n            for (int c = 1; c < n; c++) dp[c] += dp[c - 1];\n        return dp[n - 1];\n    }\n}`,
    },
    functionName: 'uniquePaths',
    testCases: [
      { id: 1, input: 'm = 3, n = 7', expectedOutput: '28', rawInput: [3, 7], rawExpected: 28 },
      { id: 2, input: 'm = 3, n = 2', expectedOutput: '3', rawInput: [3, 2], rawExpected: 3 },
    ],
    visualSteps: [
      { stepNumber: 1, description: 'Row 0 has 1 path to every column: [1, 1, 1].', arrayState: [1, 1, 1], activeIndices: [0, 1, 2], variables: { m: 3, n: 3 } },
      { stepNumber: 2, description: 'Row 1 accumulates left + top -> [1, 2, 3].', arrayState: [1, 2, 3], activeIndices: [1, 2], variables: { row: 1 } },
      { stepNumber: 3, description: 'Row 2 reaches [1, 3, 6] -> 6 unique paths for 3x3!', arrayState: [1, 3, 6], activeIndices: [2], variables: { paths: 6 } },
    ],
    aiHints: ['dp[c] = dp[c] (from above) + dp[c - 1] (from left).'],
    complexity: { time: 'O(M * N)', space: 'O(N)', approach: '1D Rolling Grid DP.' },
  },

  // M25. Minimum Path Sum
  {
    id: 'min-path-sum',
    title: 'Minimum Path Sum',
    category: 'Matrix & Grids',
    companies: ['Amazon', 'Google', 'Goldman Sachs'],
    difficulty: 'Medium',
    xp: 85,
    solved: false,
    desc: 'Given an `m x n` grid filled with non-negative numbers, find a path from top-left to bottom-right (moving only down or right) minimizing the sum along the path.',
    constraints: ['1 <= m, n <= 200'],
    examples: [
      { input: 'grid = [[1,3,1],[1,5,1],[4,2,1]]', output: '7' },
    ],
    starterCode: {
      javascript: `function minPathSum(grid) {\n  // Return minimum path sum\n}`,
      python: `def minPathSum(grid: list[list[int]]) -> int:\n    pass`,
      cpp: `class Solution {\npublic:\n    int minPathSum(vector<vector<int>>& grid) {\n        return 0;\n    }\n};`,
      java: `class Solution {\n    public int minPathSum(int[][] grid) {\n        return 0;\n    }\n}`,
    },
    solutionCode: {
      javascript: `function minPathSum(grid) {\n  const m = grid.length, n = grid[0].length;\n  const dp = new Array(n).fill(0);\n  for (let r = 0; r < m; r++) {\n    for (let c = 0; c < n; c++) {\n      if (r === 0 && c === 0) dp[c] = grid[0][0];\n      else if (r === 0) dp[c] = dp[c - 1] + grid[0][c];\n      else if (c === 0) dp[c] = dp[c] + grid[r][0];\n      else dp[c] = Math.min(dp[c], dp[c - 1]) + grid[r][c];\n    }\n  }\n  return dp[n - 1];\n}`,
      python: `def minPathSum(grid: list[list[int]]) -> int:\n    m, n = len(grid), len(grid[0])\n    dp = [0] * n\n    for r in range(m):\n        for c in range(n):\n            if r == 0 and c == 0: dp[c] = grid[0][0]\n            elif r == 0: dp[c] = dp[c - 1] + grid[0][c]\n            elif c == 0: dp[c] = dp[c] + grid[r][0]\n            else: dp[c] = min(dp[c], dp[c - 1]) + grid[r][c]\n    return dp[-1]`,
      cpp: `class Solution {\npublic:\n    int minPathSum(vector<vector<int>>& grid) {\n        int m = grid.size(), n = grid[0].size();\n        vector<int> dp(n, 0);\n        for (int r = 0; r < m; r++) {\n            for (int c = 0; c < n; c++) {\n                if (r == 0 && c == 0) dp[c] = grid[0][0];\n                else if (r == 0) dp[c] = dp[c - 1] + grid[0][c];\n                else if (c == 0) dp[c] = dp[c] + grid[r][0];\n                else dp[c] = min(dp[c], dp[c - 1]) + grid[r][c];\n            }\n        }\n        return dp[n - 1];\n    }\n};`,
      java: `class Solution {\n    public int minPathSum(int[][] grid) {\n        int m = grid.length, n = grid[0].length;\n        int[] dp = new int[n];\n        for (int r = 0; r < m; r++) {\n            for (int c = 0; c < n; c++) {\n                if (r == 0 && c == 0) dp[c] = grid[0][0];\n                else if (r == 0) dp[c] = dp[c - 1] + grid[0][c];\n                else if (c == 0) dp[c] = dp[c] + grid[r][0];\n                else dp[c] = Math.min(dp[c], dp[c - 1]) + grid[r][c];\n            }\n        }\n        return dp[n - 1];\n    }\n}`,
    },
    functionName: 'minPathSum',
    testCases: [
      { id: 1, input: 'grid = [[1,3,1],[1,5,1],[4,2,1]]', expectedOutput: '7', rawInput: [[[1, 3, 1], [1, 5, 1], [4, 2, 1]]], rawExpected: 7 },
      { id: 2, input: 'grid = [[1,2,3],[4,5,6]]', expectedOutput: '12', rawInput: [[[1, 2, 3], [4, 5, 6]]], rawExpected: 12 },
    ],
    visualSteps: [
      { stepNumber: 1, description: 'Row 0 cumulative sums: [1, 4, 5].', arrayState: [1, 4, 5], activeIndices: [0, 1, 2], variables: { row: 0 } },
      { stepNumber: 2, description: 'Row 1 picks min(top, left) + cell: [2, 7, 6].', arrayState: [2, 7, 6], activeIndices: [2], variables: { row: 1 } },
      { stepNumber: 3, description: 'Row 2 ends at bottom-right = 7 (path 1->3->1->1->1).', arrayState: [6, 8, 7], activeIndices: [2], variables: { minSum: 7 } },
    ],
    aiHints: ['Take min(topCell, leftCell) + grid[r][c] row by row.'],
    complexity: { time: 'O(M * N)', space: 'O(N)', approach: '2D-to-1D Rolling Grid DP.' },
  },

  // M26. Jump Game
  {
    id: 'jump-game',
    title: 'Jump Game',
    category: 'Greedy & Intervals',
    companies: ['Amazon', 'Microsoft', 'Google'],
    difficulty: 'Medium',
    xp: 80,
    solved: false,
    desc: 'You are positioned at index `0` of `nums`, where `nums[i]` is your maximum jump length. Return `true` if you can reach the last index.',
    constraints: ['1 <= nums.length <= 10^4'],
    examples: [
      { input: 'nums = [2, 3, 1, 1, 4]', output: 'true' },
      { input: 'nums = [3, 2, 1, 0, 4]', output: 'false' },
    ],
    starterCode: {
      javascript: `function canJump(nums) {\n  // Return boolean\n}`,
      python: `def canJump(nums: list[int]) -> bool:\n    pass`,
      cpp: `class Solution {\npublic:\n    bool canJump(vector<int>& nums) {\n        return false;\n    }\n};`,
      java: `class Solution {\n    public boolean canJump(int[] nums) {\n        return false;\n    }\n}`,
    },
    solutionCode: {
      javascript: `function canJump(nums) {\n  let reach = 0;\n  for (let i = 0; i < nums.length; i++) {\n    if (i > reach) return false;\n    reach = Math.max(reach, i + nums[i]);\n  }\n  return true;\n}`,
      python: `def canJump(nums: list[int]) -> bool:\n    reach = 0\n    for i, jump in enumerate(nums):\n        if i > reach: return False\n        reach = max(reach, i + jump)\n    return True`,
      cpp: `class Solution {\npublic:\n    bool canJump(vector<int>& nums) {\n        int reach = 0;\n        for (int i = 0; i < (int)nums.size(); i++) {\n            if (i > reach) return false;\n            reach = max(reach, i + nums[i]);\n        }\n        return true;\n    }\n};`,
      java: `class Solution {\n    public boolean canJump(int[] nums) {\n        int reach = 0;\n        for (int i = 0; i < nums.length; i++) {\n            if (i > reach) return false;\n            reach = Math.max(reach, i + nums[i]);\n        }\n        return true;\n    }\n}`,
    },
    functionName: 'canJump',
    testCases: [
      { id: 1, input: 'nums = [2, 3, 1, 1, 4]', expectedOutput: 'true', rawInput: [[2, 3, 1, 1, 4]], rawExpected: true },
      { id: 2, input: 'nums = [3, 2, 1, 0, 4]', expectedOutput: 'false', rawInput: [[3, 2, 1, 0, 4]], rawExpected: false },
    ],
    visualSteps: [
      { stepNumber: 1, description: 'At i=0 (jump=2): farthest reach = 0 + 2 = 2.', arrayState: [2, 3, 1, 1, 4], activeIndices: [0], pointers: { i: 0 }, variables: { reach: 2 } },
      { stepNumber: 2, description: 'At i=1 (jump=3): farthest reach extends to 1 + 3 = 4!', arrayState: [2, 3, 1, 1, 4], activeIndices: [1, 4], pointers: { i: 1 }, variables: { reach: 4 } },
      { stepNumber: 3, description: 'Reach >= last index (4) -> return true!', arrayState: [2, 3, 1, 1, 4], activeIndices: [4], variables: { canReachEnd: true } },
    ],
    aiHints: ['Track farthest reachable index; if i > reach, return false immediately.'],
    complexity: { time: 'O(N)', space: 'O(1)', approach: 'Greedy farthest-reach sweep.' },
  },

  // M27. Jump Game II
  {
    id: 'jump-game-ii',
    title: 'Jump Game II (Min Jumps)',
    category: 'Greedy & Intervals',
    companies: ['Amazon', 'Microsoft', 'PhonePe'],
    difficulty: 'Medium',
    xp: 90,
    solved: false,
    desc: 'Return the minimum number of jumps required to reach the last index of `nums` (you can always reach the end).',
    constraints: ['1 <= nums.length <= 10^4'],
    examples: [
      { input: 'nums = [2, 3, 1, 1, 4]', output: '2' },
    ],
    starterCode: {
      javascript: `function jump(nums) {\n  // Return min jumps\n}`,
      python: `def jump(nums: list[int]) -> int:\n    pass`,
      cpp: `class Solution {\npublic:\n    int jump(vector<int>& nums) {\n        return 0;\n    }\n};`,
      java: `class Solution {\n    public int jump(int[] nums) {\n        return 0;\n    }\n}`,
    },
    solutionCode: {
      javascript: `function jump(nums) {\n  let jumps = 0, curEnd = 0, farthest = 0;\n  for (let i = 0; i < nums.length - 1; i++) {\n    farthest = Math.max(farthest, i + nums[i]);\n    if (i === curEnd) { jumps++; curEnd = farthest; }\n  }\n  return jumps;\n}`,
      python: `def jump(nums: list[int]) -> int:\n    jumps = cur_end = farthest = 0\n    for i in range(len(nums) - 1):\n        farthest = max(farthest, i + nums[i])\n        if i == cur_end:\n            jumps += 1\n            cur_end = farthest\n    return jumps`,
      cpp: `class Solution {\npublic:\n    int jump(vector<int>& nums) {\n        int jumps = 0, curEnd = 0, farthest = 0;\n        for (int i = 0; i < (int)nums.size() - 1; i++) {\n            farthest = max(farthest, i + nums[i]);\n            if (i == curEnd) { jumps++; curEnd = farthest; }\n        }\n        return jumps;\n    }\n};`,
      java: `class Solution {\n    public int jump(int[] nums) {\n        int jumps = 0, curEnd = 0, farthest = 0;\n        for (int i = 0; i < nums.length - 1; i++) {\n            farthest = Math.max(farthest, i + nums[i]);\n            if (i == curEnd) { jumps++; curEnd = farthest; }\n        }\n        return jumps;\n    }\n}`,
    },
    functionName: 'jump',
    testCases: [
      { id: 1, input: 'nums = [2, 3, 1, 1, 4]', expectedOutput: '2', rawInput: [[2, 3, 1, 1, 4]], rawExpected: 2 },
      { id: 2, input: 'nums = [2, 3, 0, 1, 4]', expectedOutput: '2', rawInput: [[2, 3, 0, 1, 4]], rawExpected: 2 },
    ],
    visualSteps: [
      { stepNumber: 1, description: 'Jump 1 from index 0 covers window [1..2] (curEnd=2).', arrayState: [2, 3, 1, 1, 4], activeIndices: [0], secondaryIndices: [1, 2], variables: { jumps: 1, curEnd: 2 } },
      { stepNumber: 2, description: 'Inside [1..2], index 1 reaches 1+3=4 (farthest=4).', arrayState: [2, 3, 1, 1, 4], activeIndices: [1], variables: { farthest: 4 } },
      { stepNumber: 3, description: 'At i == curEnd (2), commit Jump 2 -> curEnd = 4!', arrayState: [2, 3, 1, 1, 4], activeIndices: [4], variables: { jumps: 2, curEnd: 4 } },
    ],
    aiHints: ['Treat each jump as a BFS level [l..r] and advance to farthest when i reaches curEnd.'],
    complexity: { time: 'O(N)', space: 'O(1)', approach: 'Implicit Greedy BFS levels.' },
  },

  // M28. Gas Station
  {
    id: 'gas-station',
    title: 'Gas Station Circuit',
    category: 'Greedy & Intervals',
    companies: ['Amazon', 'Google', 'Uber'],
    difficulty: 'Medium',
    xp: 90,
    solved: false,
    desc: 'There are `n` gas stations along a circular route. Given `gas` and `cost` arrays, return the starting station index to complete the circuit once clockwise, or `-1`.',
    constraints: ['1 <= n <= 10^5'],
    examples: [
      { input: 'gas = [1,2,3,4,5], cost = [3,4,5,1,2]', output: '3' },
    ],
    starterCode: {
      javascript: `function canCompleteCircuit(gas, cost) {\n  // Return start index or -1\n}`,
      python: `def canCompleteCircuit(gas: list[int], cost: list[int]) -> int:\n    pass`,
      cpp: `class Solution {\npublic:\n    int canCompleteCircuit(vector<int>& gas, vector<int>& cost) {\n        return -1;\n    }\n};`,
      java: `class Solution {\n    public int canCompleteCircuit(int[] gas, int[] cost) {\n        return -1;\n    }\n}`,
    },
    solutionCode: {
      javascript: `function canCompleteCircuit(gas, cost) {\n  let total = 0, tank = 0, start = 0;\n  for (let i = 0; i < gas.length; i++) {\n    const diff = gas[i] - cost[i];\n    total += diff; tank += diff;\n    if (tank < 0) { start = i + 1; tank = 0; }\n  }\n  return total >= 0 ? start : -1;\n}`,
      python: `def canCompleteCircuit(gas: list[int], cost: list[int]) -> int:\n    total = tank = start = 0\n    for i, (g, c) in enumerate(zip(gas, cost)):\n        diff = g - c\n        total += diff; tank += diff\n        if tank < 0:\n            start = i + 1; tank = 0\n    return start if total >= 0 else -1`,
      cpp: `class Solution {\npublic:\n    int canCompleteCircuit(vector<int>& gas, vector<int>& cost) {\n        int total = 0, tank = 0, start = 0;\n        for (int i = 0; i < (int)gas.size(); i++) {\n            int d = gas[i] - cost[i];\n            total += d; tank += d;\n            if (tank < 0) { start = i + 1; tank = 0; }\n        }\n        return total >= 0 ? start : -1;\n    }\n};`,
      java: `class Solution {\n    public int canCompleteCircuit(int[] gas, int[] cost) {\n        int total = 0, tank = 0, start = 0;\n        for (int i = 0; i < gas.length; i++) {\n            int d = gas[i] - cost[i];\n            total += d; tank += d;\n            if (tank < 0) { start = i + 1; tank = 0; }\n        }\n        return total >= 0 ? start : -1;\n    }\n}`,
    },
    functionName: 'canCompleteCircuit',
    testCases: [
      { id: 1, input: 'gas = [1,2,3,4,5], cost = [3,4,5,1,2]', expectedOutput: '3', rawInput: [[1, 2, 3, 4, 5], [3, 4, 5, 1, 2]], rawExpected: 3 },
      { id: 2, input: 'gas = [2,3,4], cost = [3,4,3]', expectedOutput: '-1', rawInput: [[2, 3, 4], [3, 4, 3]], rawExpected: -1 },
    ],
    visualSteps: [
      { stepNumber: 1, description: 'Net deltas (gas - cost): [-2, -2, -2, +3, +3].', arrayState: [-2, -2, -2, 3, 3], activeIndices: [0, 1, 2], variables: { tank: -2, start: 0 } },
      { stepNumber: 2, description: 'Stations 0, 1, 2 drop tank < 0 -> reset start = 3.', arrayState: [-2, -2, -2, 3, 3], activeIndices: [3], pointers: { start: 3 }, variables: { tank: 3 } },
      { stepNumber: 3, description: 'Total net gas = 0 >= 0 -> valid start station is 3!', arrayState: [-2, -2, -2, 3, 3], activeIndices: [3, 4], variables: { total: 0, start: 3 } },
    ],
    aiHints: ['If tank drops below 0 at index i, reset candidate start to i + 1.'],
    complexity: { time: 'O(N)', space: 'O(1)', approach: 'Greedy tank reset.' },
  },

  // M29. Daily Temperatures
  {
    id: 'daily-temperatures',
    title: 'Daily Temperatures',
    category: 'Stacks & Queues',
    companies: ['Meta', 'Amazon', 'Google', 'Atlassian'],
    difficulty: 'Medium',
    xp: 90,
    solved: false,
    desc: 'Given daily `temperatures`, return an array `answer` where `answer[i]` is the number of days to wait after day `i` for a warmer temperature (or `0`).',
    constraints: ['1 <= temperatures.length <= 10^5'],
    examples: [
      { input: 'temperatures = [73,74,75,71,69,72,76,73]', output: '[1,1,4,2,1,1,0,0]' },
    ],
    starterCode: {
      javascript: `function dailyTemperatures(temperatures) {\n  // Return waiting days array\n}`,
      python: `def dailyTemperatures(temperatures: list[int]) -> list[int]:\n    pass`,
      cpp: `class Solution {\npublic:\n    vector<int> dailyTemperatures(vector<int>& temperatures) {\n        return {};\n    }\n};`,
      java: `class Solution {\n    public int[] dailyTemperatures(int[] temperatures) {\n        return new int[0];\n    }\n}`,
    },
    solutionCode: {
      javascript: `function dailyTemperatures(temperatures) {\n  const res = new Array(temperatures.length).fill(0);\n  const st = [];\n  for (let i = 0; i < temperatures.length; i++) {\n    while (st.length && temperatures[st[st.length - 1]] < temperatures[i]) {\n      const idx = st.pop();\n      res[idx] = i - idx;\n    }\n    st.push(i);\n  }\n  return res;\n}`,
      python: `def dailyTemperatures(temperatures: list[int]) -> list[int]:\n    res = [0] * len(temperatures)\n    st = []\n    for i, t in enumerate(temperatures):\n        while st and temperatures[st[-1]] < t:\n            idx = st.pop()\n            res[idx] = i - idx\n        st.append(i)\n    return res`,
      cpp: `class Solution {\npublic:\n    vector<int> dailyTemperatures(vector<int>& temperatures) {\n        vector<int> res(temperatures.size(), 0);\n        stack<int> st;\n        for (int i = 0; i < (int)temperatures.size(); i++) {\n            while (!st.empty() && temperatures[st.top()] < temperatures[i]) {\n                int idx = st.top(); st.pop();\n                res[idx] = i - idx;\n            }\n            st.push(i);\n        }\n        return res;\n    }\n};`,
      java: `class Solution {\n    public int[] dailyTemperatures(int[] temperatures) {\n        int[] res = new int[temperatures.length];\n        Deque<Integer> st = new ArrayDeque<>();\n        for (int i = 0; i < temperatures.length; i++) {\n            while (!st.isEmpty() && temperatures[st.peek()] < temperatures[i]) {\n                int idx = st.pop();\n                res[idx] = i - idx;\n            }\n            st.push(i);\n        }\n        return res;\n    }\n}`,
    },
    functionName: 'dailyTemperatures',
    testCases: [
      { id: 1, input: 'temperatures = [73,74,75,71,69,72,76,73]', expectedOutput: '[1,1,4,2,1,1,0,0]', rawInput: [[73, 74, 75, 71, 69, 72, 76, 73]], rawExpected: [1, 1, 4, 2, 1, 1, 0, 0] },
    ],
    visualSteps: [
      { stepNumber: 1, description: '74 > 73 pops index 0 -> res[0] = 1 - 0 = 1.', arrayState: [73, 74, 75, 71, 69, 72, 76, 73], activeIndices: [0, 1], stackOrMapState: ['idx 1 (74)'] },
      { stepNumber: 2, description: 'Cooler days [75, 71, 69] wait on stack until 72 pops 69 & 71.', arrayState: [73, 74, 75, 71, 69, 72, 76, 73], activeIndices: [5], secondaryIndices: [3, 4], stackOrMapState: ['idx 2 (75)', 'idx 5 (72)'] },
      { stepNumber: 3, description: '76 pops 72 (1d) and 75 (4d) -> [1,1,4,2,1,1,0,0].', arrayState: [1, 1, 4, 2, 1, 1, 0, 0], activeIndices: [0, 1, 2, 3, 4, 5] },
    ],
    aiHints: ['Store indices in a monotonic decreasing stack; pop when a warmer day arrives.'],
    complexity: { time: 'O(N)', space: 'O(N)', approach: 'Monotonic Decreasing Stack.' },
  },

  // M30. Evaluate Reverse Polish Notation
  {
    id: 'eval-rpn',
    title: 'Evaluate Reverse Polish Notation',
    category: 'Stacks & Queues',
    companies: ['LinkedIn', 'Amazon', 'Google'],
    difficulty: 'Medium',
    xp: 80,
    solved: false,
    desc: 'Evaluate the value of an arithmetic expression in Reverse Polish Notation (division between two integers truncates toward zero).',
    constraints: ['1 <= tokens.length <= 10^4'],
    examples: [
      { input: 'tokens = ["2","1","+","3","*"]', output: '9' },
    ],
    starterCode: {
      javascript: `function evalRPN(tokens) {\n  // Return integer result\n}`,
      python: `def evalRPN(tokens: list[str]) -> int:\n    pass`,
      cpp: `class Solution {\npublic:\n    int evalRPN(vector<string>& tokens) {\n        return 0;\n    }\n};`,
      java: `class Solution {\n    public int evalRPN(String[] tokens) {\n        return 0;\n    }\n}`,
    },
    solutionCode: {
      javascript: `function evalRPN(tokens) {\n  const st = [];\n  for (const t of tokens) {\n    if (t === '+' || t === '-' || t === '*' || t === '/') {\n      const b = st.pop(), a = st.pop();\n      if (t === '+') st.push(a + b);\n      else if (t === '-') st.push(a - b);\n      else if (t === '*') st.push(a * b);\n      else st.push(Math.trunc(a / b));\n    } else st.push(Number(t));\n  }\n  return st[0];\n}`,
      python: `def evalRPN(tokens: list[str]) -> int:\n    st = []\n    for t in tokens:\n        if t in ('+', '-', '*', '/'):\n            b, a = st.pop(), st.pop()\n            if t == '+': st.append(a + b)\n            elif t == '-': st.append(a - b)\n            elif t == '*': st.append(a * b)\n            else: st.append(int(a / b))\n        else:\n            st.append(int(t))\n    return st[0]`,
      cpp: `class Solution {\npublic:\n    int evalRPN(vector<string>& tokens) {\n        stack<long> st;\n        for (const string& t : tokens) {\n            if (t == "+" || t == "-" || t == "*" || t == "/") {\n                long b = st.top(); st.pop(); long a = st.top(); st.pop();\n                if (t == "+") st.push(a + b); else if (t == "-") st.push(a - b);\n                else if (t == "*") st.push(a * b); else st.push(a / b);\n            } else st.push(stol(t));\n        }\n        return (int)st.top();\n    }\n};`,
      java: `class Solution {\n    public int evalRPN(String[] tokens) {\n        Deque<Integer> st = new ArrayDeque<>();\n        for (String t : tokens) {\n            if ("+-*/".contains(t)) {\n                int b = st.pop(), a = st.pop();\n                if (t.equals("+")) st.push(a + b); else if (t.equals("-")) st.push(a - b);\n                else if (t.equals("*")) st.push(a * b); else st.push(a / b);\n            } else st.push(Integer.parseInt(t));\n        }\n        return st.pop();\n    }\n}`,
    },
    functionName: 'evalRPN',
    testCases: [
      { id: 1, input: 'tokens = ["2","1","+","3","*"]', expectedOutput: '9', rawInput: [['2', '1', '+', '3', '*']], rawExpected: 9 },
      { id: 2, input: 'tokens = ["4","13","5","/","+"]', expectedOutput: '6', rawInput: [['4', '13', '5', '/', '+']], rawExpected: 6 },
    ],
    visualSteps: [
      { stepNumber: 1, description: 'Push operands 2 and 1 onto operand stack.', arrayState: ['2', '1', '+', '3', '*'], activeIndices: [0, 1], stackOrMapState: [2, 1] },
      { stepNumber: 2, description: 'Operator "+" pops 2 and 1 -> pushes 3. Next pushes 3.', arrayState: ['2', '1', '+', '3', '*'], activeIndices: [2, 3], stackOrMapState: [3, 3] },
      { stepNumber: 3, description: 'Operator "*" pops 3 and 3 -> pushes final answer 9!', arrayState: ['2', '1', '+', '3', '*'], activeIndices: [4], stackOrMapState: [9], variables: { result: 9 } },
    ],
    aiHints: ['Push numbers onto stack; on operator pop b then a and push (a op b).'],
    complexity: { time: 'O(N)', space: 'O(N)', approach: 'Stack postfix evaluation.' },
  },

  // M31. Asteroid Collision
  {
    id: 'asteroid-collision',
    title: 'Asteroid Collision',
    category: 'Stacks & Queues',
    companies: ['Meta', 'Amazon', 'DoorDash'],
    difficulty: 'Medium',
    xp: 85,
    solved: false,
    desc: 'Given an array `asteroids` (positive moves right, negative moves left), find the state of asteroids after all collisions (smaller explodes; equal sizes both explode).',
    constraints: ['2 <= asteroids.length <= 10^4'],
    examples: [
      { input: 'asteroids = [5, 10, -5]', output: '[5, 10]' },
      { input: 'asteroids = [10, 2, -5]', output: '[10]' },
    ],
    starterCode: {
      javascript: `function asteroidCollision(asteroids) {\n  // Return surviving asteroids\n}`,
      python: `def asteroidCollision(asteroids: list[int]) -> list[int]:\n    pass`,
      cpp: `class Solution {\npublic:\n    vector<int> asteroidCollision(vector<int>& asteroids) {\n        return {};\n    }\n};`,
      java: `class Solution {\n    public int[] asteroidCollision(int[] asteroids) {\n        return new int[0];\n    }\n}`,
    },
    solutionCode: {
      javascript: `function asteroidCollision(asteroids) {\n  const st = [];\n  for (const a of asteroids) {\n    let alive = true;\n    while (alive && a < 0 && st.length && st[st.length - 1] > 0) {\n      const top = st[st.length - 1];\n      if (top < -a) st.pop();\n      else if (top === -a) { st.pop(); alive = false; }\n      else alive = false;\n    }\n    if (alive) st.push(a);\n  }\n  return st;\n}`,
      python: `def asteroidCollision(asteroids: list[int]) -> list[int]:\n    st = []\n    for a in asteroids:\n        alive = True\n        while alive and a < 0 and st and st[-1] > 0:\n            if st[-1] < -a: st.pop()\n            elif st[-1] == -a: st.pop(); alive = False\n            else: alive = False\n        if alive: st.append(a)\n    return st`,
      cpp: `class Solution {\npublic:\n    vector<int> asteroidCollision(vector<int>& asteroids) {\n        vector<int> st;\n        for (int a : asteroids) {\n            bool alive = true;\n            while (alive && a < 0 && !st.empty() && st.back() > 0) {\n                if (st.back() < -a) st.pop_back();\n                else if (st.back() == -a) { st.pop_back(); alive = false; }\n                else alive = false;\n            }\n            if (alive) st.push_back(a);\n        }\n        return st;\n    }\n};`,
      java: `class Solution {\n    public int[] asteroidCollision(int[] asteroids) {\n        Deque<Integer> st = new ArrayDeque<>();\n        for (int a : asteroids) {\n            boolean alive = true;\n            while (alive && a < 0 && !st.isEmpty() && st.peekLast() > 0) {\n                if (st.peekLast() < -a) st.pollLast();\n                else if (st.peekLast() == -a) { st.pollLast(); alive = false; }\n                else alive = false;\n            }\n            if (alive) st.addLast(a);\n        }\n        return st.stream().mapToInt(Integer::intValue).toArray();\n    }\n}`,
    },
    functionName: 'asteroidCollision',
    testCases: [
      { id: 1, input: 'asteroids = [5, 10, -5]', expectedOutput: '[5, 10]', rawInput: [[5, 10, -5]], rawExpected: [5, 10] },
      { id: 2, input: 'asteroids = [10, 2, -5]', expectedOutput: '[10]', rawInput: [[10, 2, -5]], rawExpected: [10] },
      { id: 3, input: 'asteroids = [8, -8]', expectedOutput: '[]', rawInput: [[8, -8]], rawExpected: [] },
    ],
    visualSteps: [
      { stepNumber: 1, description: 'Push right-moving asteroids 10 and 2 onto stack.', arrayState: [10, 2, -5], activeIndices: [0, 1], stackOrMapState: [10, 2] },
      { stepNumber: 2, description: '-5 collides with 2: |-5| > 2 -> 2 explodes!', arrayState: [10, 2, -5], activeIndices: [2], secondaryIndices: [1], stackOrMapState: [10] },
      { stepNumber: 3, description: '-5 collides with 10: |-5| < 10 -> -5 explodes! Survivor: [10].', arrayState: [10, 2, -5], activeIndices: [0], stackOrMapState: [10], variables: { survivors: '[10]' } },
    ],
    aiHints: ['Collisions only occur when stack top > 0 and incoming asteroid < 0.'],
    complexity: { time: 'O(N)', space: 'O(N)', approach: 'Stack collision simulation.' },
  },

  // M32. Decode String
  {
    id: 'decode-string',
    title: 'Decode String',
    category: 'Stacks & Queues',
    companies: ['Google', 'Amazon', 'Bloomberg'],
    difficulty: 'Medium',
    xp: 95,
    solved: false,
    desc: 'Given an encoded string like `"3[a2[c]]"`, return its decoded string `"accaccacc"`.',
    constraints: ['1 <= s.length <= 30'],
    examples: [
      { input: 's = "3[a]2[bc]"', output: '"aaabcbc"' },
      { input: 's = "3[a2[c]]"', output: '"accaccacc"' },
    ],
    starterCode: {
      javascript: `function decodeString(s) {\n  // Return decoded string\n}`,
      python: `def decodeString(s: str) -> str:\n    pass`,
      cpp: `class Solution {\npublic:\n    string decodeString(string s) {\n        return "";\n    }\n};`,
      java: `class Solution {\n    public String decodeString(String s) {\n        return "";\n    }\n}`,
    },
    solutionCode: {
      javascript: `function decodeString(s) {\n  const st = [];\n  let curStr = '', curNum = 0;\n  for (const ch of s) {\n    if (ch >= '0' && ch <= '9') curNum = curNum * 10 + Number(ch);\n    else if (ch === '[') { st.push([curStr, curNum]); curStr = ''; curNum = 0; }\n    else if (ch === ']') { const [prev, k] = st.pop(); curStr = prev + curStr.repeat(k); }\n    else curStr += ch;\n  }\n  return curStr;\n}`,
      python: `def decodeString(s: str) -> str:\n    st = []\n    cur_str, cur_num = "", 0\n    for ch in s:\n        if ch.isdigit(): cur_num = cur_num * 10 + int(ch)\n        elif ch == '[': st.append((cur_str, cur_num)); cur_str, cur_num = "", 0\n        elif ch == ']':\n            prev, k = st.pop()\n            cur_str = prev + cur_str * k\n        else: cur_str += ch\n    return cur_str`,
      cpp: `class Solution {\npublic:\n    string decodeString(string s) {\n        stack<pair<string, int>> st;\n        string cur = ""; int num = 0;\n        for (char c : s) {\n            if (isdigit(c)) num = num * 10 + (c - '0');\n            else if (c == '[') { st.push({cur, num}); cur = ""; num = 0; }\n            else if (c == ']') {\n                auto [prev, k] = st.top(); st.pop();\n                string rep = ""; while (k--) rep += cur;\n                cur = prev + rep;\n            } else cur += c;\n        }\n        return cur;\n    }\n};`,
      java: `class Solution {\n    public String decodeString(String s) {\n        Deque<String> strSt = new ArrayDeque<>();\n        Deque<Integer> numSt = new ArrayDeque<>();\n        String cur = ""; int num = 0;\n        for (char c : s.toCharArray()) {\n            if (Character.isDigit(c)) num = num * 10 + (c - '0');\n            else if (c == '[') { strSt.push(cur); numSt.push(num); cur = ""; num = 0; }\n            else if (c == ']') { cur = strSt.pop() + cur.repeat(numSt.pop()); }\n            else cur += c;\n        }\n        return cur;\n    }\n}`,
    },
    functionName: 'decodeString',
    testCases: [
      { id: 1, input: 's = "3[a]2[bc]"', expectedOutput: '"aaabcbc"', rawInput: ['3[a]2[bc]'], rawExpected: 'aaabcbc' },
      { id: 2, input: 's = "3[a2[c]]"', expectedOutput: '"accaccacc"', rawInput: ['3[a2[c]]'], rawExpected: 'accaccacc' },
    ],
    visualSteps: [
      { stepNumber: 1, description: 'On "3[a2[", push ("", 3) and ("a", 2) onto nested stack.', arrayState: ['3', '[', 'a', '2', '[', 'c', ']', ']'], activeIndices: [1, 4], stackOrMapState: ['("", 3)', '("a", 2)'] },
      { stepNumber: 2, description: 'First "]" pops ("a", 2): curStr = "a" + "c"*2 = "acc".', arrayState: ['3', '[', 'a', '2', '[', 'c', ']', ']'], activeIndices: [6], stackOrMapState: ['("", 3)'], variables: { curStr: 'acc' } },
      { stepNumber: 3, description: 'Outer "]" pops ("", 3): "acc" * 3 = "accaccacc"!', arrayState: ['a', 'c', 'c', 'a', 'c', 'c', 'a', 'c', 'c'], activeIndices: [0, 1, 2], variables: { result: 'accaccacc' } },
    ],
    aiHints: ['Push (prevString, repeatCount) on "[" and pop+expand on "]".'],
    complexity: { time: 'O(output length)', space: 'O(N)', approach: 'Nested Stack Frame Decoding.' },
  },

  // M33. Subsets
  {
    id: 'subsets',
    title: 'Subsets (Power Set)',
    category: 'Backtracking',
    companies: ['Amazon', 'Meta', 'Google'],
    difficulty: 'Medium',
    xp: 85,
    solved: false,
    desc: 'Given an integer array `nums` of unique elements, return all possible subsets (the power set) in lexicographical backtracking order.',
    constraints: ['1 <= nums.length <= 10'],
    examples: [
      { input: 'nums = [1, 2, 3]', output: '[[],[1],[1,2],[1,2,3],[1,3],[2],[2,3],[3]]' },
    ],
    starterCode: {
      javascript: `function subsets(nums) {\n  // Return all subsets\n}`,
      python: `def subsets(nums: list[int]) -> list[list[int]]:\n    pass`,
      cpp: `class Solution {\npublic:\n    vector<vector<int>> subsets(vector<int>& nums) {\n        return {};\n    }\n};`,
      java: `class Solution {\n    public List<List<Integer>> subsets(int[] nums) {\n        return new ArrayList<>();\n    }\n}`,
    },
    solutionCode: {
      javascript: `function subsets(nums) {\n  const res = [], cur = [];\n  const dfs = (idx) => {\n    res.push([...cur]);\n    for (let i = idx; i < nums.length; i++) {\n      cur.push(nums[i]);\n      dfs(i + 1);\n      cur.pop();\n    }\n  };\n  dfs(0);\n  return res;\n}`,
      python: `def subsets(nums: list[int]) -> list[list[int]]:\n    res, cur = [], []\n    def dfs(idx):\n        res.append(list(cur))\n        for i in range(idx, len(nums)):\n            cur.append(nums[i])\n            dfs(i + 1)\n            cur.pop()\n    dfs(0)\n    return res`,
      cpp: `class Solution {\npublic:\n    void dfs(vector<int>& nums, int idx, vector<int>& cur, vector<vector<int>>& res) {\n        res.push_back(cur);\n        for (int i = idx; i < (int)nums.size(); i++) {\n            cur.push_back(nums[i]); dfs(nums, i + 1, cur, res); cur.pop_back();\n        }\n    }\n    vector<vector<int>> subsets(vector<int>& nums) {\n        vector<vector<int>> res; vector<int> cur; dfs(nums, 0, cur, res); return res;\n    }\n};`,
      java: `class Solution {\n    private void dfs(int[] nums, int idx, List<Integer> cur, List<List<Integer>> res) {\n        res.add(new ArrayList<>(cur));\n        for (int i = idx; i < nums.length; i++) {\n            cur.add(nums[i]); dfs(nums, i + 1, cur, res); cur.remove(cur.size() - 1);\n        }\n    }\n    public List<List<Integer>> subsets(int[] nums) {\n        List<List<Integer>> res = new ArrayList<>();\n        dfs(nums, 0, new ArrayList<>(), res);\n        return res;\n    }\n}`,
    },
    functionName: 'subsets',
    testCases: [
      { id: 1, input: 'nums = [1, 2]', expectedOutput: '[[],[1],[1,2],[2]]', rawInput: [[1, 2]], rawExpected: [[], [1], [1, 2], [2]] },
      { id: 2, input: 'nums = [0]', expectedOutput: '[[],[0]]', rawInput: [[0]], rawExpected: [[], [0]] },
    ],
    visualSteps: [
      { stepNumber: 1, description: 'Start DFS with empty path [] -> record [].', arrayState: [1, 2], stackOrMapState: ['[]'] },
      { stepNumber: 2, description: 'Include 1 -> [1]; recurse & include 2 -> [1, 2].', arrayState: [1, 2], activeIndices: [0, 1], stackOrMapState: ['[]', '[1]', '[1, 2]'] },
      { stepNumber: 3, description: 'Backtrack & include 2 alone -> [2]. Total = 2^2 = 4 subsets.', arrayState: [1, 2], activeIndices: [1], stackOrMapState: ['[]', '[1]', '[1, 2]', '[2]'] },
    ],
    aiHints: ['At each recursion depth, record current path and branch forward from idx..n-1.'],
    complexity: { time: 'O(N * 2^N)', space: 'O(N)', approach: 'DFS Backtracking.' },
  },

  // M34. Permutations
  {
    id: 'permutations',
    title: 'Permutations',
    category: 'Backtracking',
    companies: ['Microsoft', 'Amazon', 'Google'],
    difficulty: 'Medium',
    xp: 90,
    solved: false,
    desc: 'Given an array `nums` of distinct integers, return all possible permutations.',
    constraints: ['1 <= nums.length <= 6'],
    examples: [
      { input: 'nums = [1, 2]', output: '[[1, 2], [2, 1]]' },
    ],
    starterCode: {
      javascript: `function permute(nums) {\n  // Return all permutations\n}`,
      python: `def permute(nums: list[int]) -> list[list[int]]:\n    pass`,
      cpp: `class Solution {\npublic:\n    vector<vector<int>> permute(vector<int>& nums) {\n        return {};\n    }\n};`,
      java: `class Solution {\n    public List<List<Integer>> permute(int[] nums) {\n        return new ArrayList<>();\n    }\n}`,
    },
    solutionCode: {
      javascript: `function permute(nums) {\n  const res = [], cur = [], used = new Array(nums.length).fill(false);\n  const dfs = () => {\n    if (cur.length === nums.length) { res.push([...cur]); return; }\n    for (let i = 0; i < nums.length; i++) {\n      if (used[i]) continue;\n      used[i] = true; cur.push(nums[i]);\n      dfs();\n      cur.pop(); used[i] = false;\n    }\n  };\n  dfs();\n  return res;\n}`,
      python: `def permute(nums: list[int]) -> list[list[int]]:\n    res, cur, used = [], [], [False] * len(nums)\n    def dfs():\n        if len(cur) == len(nums):\n            res.append(list(cur)); return\n        for i in range(len(nums)):\n            if used[i]: continue\n            used[i] = True; cur.append(nums[i])\n            dfs()\n            cur.pop(); used[i] = False\n    dfs()\n    return res`,
      cpp: `class Solution {\npublic:\n    void dfs(vector<int>& nums, vector<bool>& used, vector<int>& cur, vector<vector<int>>& res) {\n        if (cur.size() == nums.size()) { res.push_back(cur); return; }\n        for (size_t i = 0; i < nums.size(); i++) {\n            if (used[i]) continue;\n            used[i] = true; cur.push_back(nums[i]);\n            dfs(nums, used, cur, res);\n            cur.pop_back(); used[i] = false;\n        }\n    }\n    vector<vector<int>> permute(vector<int>& nums) {\n        vector<vector<int>> res; vector<int> cur; vector<bool> used(nums.size(), false);\n        dfs(nums, used, cur, res); return res;\n    }\n};`,
      java: `class Solution {\n    private void dfs(int[] nums, boolean[] used, List<Integer> cur, List<List<Integer>> res) {\n        if (cur.size() == nums.length) { res.add(new ArrayList<>(cur)); return; }\n        for (int i = 0; i < nums.length; i++) {\n            if (used[i]) continue;\n            used[i] = true; cur.add(nums[i]);\n            dfs(nums, used, cur, res);\n            cur.remove(cur.size() - 1); used[i] = false;\n        }\n    }\n    public List<List<Integer>> permute(int[] nums) {\n        List<List<Integer>> res = new ArrayList<>();\n        dfs(nums, new boolean[nums.length], new ArrayList<>(), res);\n        return res;\n    }\n}`,
    },
    functionName: 'permute',
    testCases: [
      { id: 1, input: 'nums = [1, 2]', expectedOutput: '[[1,2],[2,1]]', rawInput: [[1, 2]], rawExpected: [[1, 2], [2, 1]] },
      { id: 2, input: 'nums = [1]', expectedOutput: '[[1]]', rawInput: [[1]], rawExpected: [[1]] },
    ],
    visualSteps: [
      { stepNumber: 1, description: 'Pick 1 (used=[T,F]) -> recurse to pick 2 -> [1, 2].', arrayState: [1, 2], activeIndices: [0, 1], stackOrMapState: ['[1, 2]'] },
      { stepNumber: 2, description: 'Backtrack both; pick 2 first (used=[F,T]).', arrayState: [1, 2], activeIndices: [1], variables: { picked: 2 } },
      { stepNumber: 3, description: 'Pick remaining 1 -> [2, 1]. Total = 2! = 2 permutations.', arrayState: [2, 1], activeIndices: [0, 1], stackOrMapState: ['[1, 2]', '[2, 1]'] },
    ],
    aiHints: ['Track chosen elements with a boolean used[] array and backtrack after recursion.'],
    complexity: { time: 'O(N * N!)', space: 'O(N)', approach: 'DFS Backtracking with visited array.' },
  },

  // M35. Combination Sum
  {
    id: 'combination-sum',
    title: 'Combination Sum',
    category: 'Backtracking',
    companies: ['Airbnb', 'Amazon', 'Uber'],
    difficulty: 'Medium',
    xp: 90,
    solved: false,
    desc: 'Given distinct `candidates` and `target`, return all unique combinations where chosen numbers sum to `target` (same number may be chosen unlimited times).',
    constraints: ['1 <= candidates.length <= 30', '1 <= target <= 40'],
    examples: [
      { input: 'candidates = [2, 3, 6, 7], target = 7', output: '[[2, 2, 3], [7]]' },
    ],
    starterCode: {
      javascript: `function combinationSum(candidates, target) {\n  // Return combinations\n}`,
      python: `def combinationSum(candidates: list[int], target: int) -> list[list[int]]:\n    pass`,
      cpp: `class Solution {\npublic:\n    vector<vector<int>> combinationSum(vector<int>& candidates, int target) {\n        return {};\n    }\n};`,
      java: `class Solution {\n    public List<List<Integer>> combinationSum(int[] candidates, int target) {\n        return new ArrayList<>();\n    }\n}`,
    },
    solutionCode: {
      javascript: `function combinationSum(candidates, target) {\n  const c = [...candidates].sort((a, b) => a - b);\n  const res = [], cur = [];\n  const dfs = (idx, rem) => {\n    if (rem === 0) { res.push([...cur]); return; }\n    for (let i = idx; i < c.length; i++) {\n      if (c[i] > rem) break;\n      cur.push(c[i]);\n      dfs(i, rem - c[i]);\n      cur.pop();\n    }\n  };\n  dfs(0, target);\n  return res;\n}`,
      python: `def combinationSum(candidates: list[int], target: int) -> list[list[int]]:\n    c = sorted(candidates)\n    res, cur = [], []\n    def dfs(idx, rem):\n        if rem == 0:\n            res.append(list(cur)); return\n        for i in range(idx, len(c)):\n            if c[i] > rem: break\n            cur.append(c[i])\n            dfs(i, rem - c[i])\n            cur.pop()\n    dfs(0, target)\n    return res`,
      cpp: `class Solution {\npublic:\n    void dfs(vector<int>& c, int idx, int rem, vector<int>& cur, vector<vector<int>>& res) {\n        if (rem == 0) { res.push_back(cur); return; }\n        for (size_t i = idx; i < c.size(); i++) {\n            if (c[i] > rem) break;\n            cur.push_back(c[i]); dfs(c, i, rem - c[i], cur, res); cur.pop_back();\n        }\n    }\n    vector<vector<int>> combinationSum(vector<int>& candidates, int target) {\n        sort(candidates.begin(), candidates.end());\n        vector<vector<int>> res; vector<int> cur;\n        dfs(candidates, 0, target, cur, res); return res;\n    }\n};`,
      java: `class Solution {\n    private void dfs(int[] c, int idx, int rem, List<Integer> cur, List<List<Integer>> res) {\n        if (rem == 0) { res.add(new ArrayList<>(cur)); return; }\n        for (int i = idx; i < c.length; i++) {\n            if (c[i] > rem) break;\n            cur.add(c[i]); dfs(c, i, rem - c[i], cur, res); cur.remove(cur.size() - 1);\n        }\n    }\n    public List<List<Integer>> combinationSum(int[] candidates, int target) {\n        Arrays.sort(candidates);\n        List<List<Integer>> res = new ArrayList<>();\n        dfs(candidates, 0, target, new ArrayList<>(), res);\n        return res;\n    }\n}`,
    },
    functionName: 'combinationSum',
    testCases: [
      { id: 1, input: 'candidates = [2, 3, 6, 7], target = 7', expectedOutput: '[[2,2,3],[7]]', rawInput: [[2, 3, 6, 7], 7], rawExpected: [[2, 2, 3], [7]] },
      { id: 2, input: 'candidates = [2, 3, 5], target = 8', expectedOutput: '[[2,2,2,2],[2,3,3],[3,5]]', rawInput: [[2, 3, 5], 8], rawExpected: [[2, 2, 2, 2], [2, 3, 3], [3, 5]] },
    ],
    visualSteps: [
      { stepNumber: 1, description: 'Pick 2 twice -> path [2, 2], remaining = 3.', arrayState: [2, 3, 6, 7], activeIndices: [0], variables: { rem: 3 } },
      { stepNumber: 2, description: 'Pick 3 -> remaining = 0 -> record [2, 2, 3]!', arrayState: [2, 3, 6, 7], activeIndices: [0, 1], stackOrMapState: ['[2, 2, 3]'] },
      { stepNumber: 3, description: 'Backtrack to root & pick 7 -> record [7].', arrayState: [2, 3, 6, 7], activeIndices: [3], stackOrMapState: ['[2, 2, 3]', '[7]'] },
    ],
    aiHints: ['Sort candidates and stay at index i when reusing an element; prune when c[i] > rem.'],
    complexity: { time: 'O(N^(T/M))', space: 'O(T/M)', approach: 'Pruned DFS Backtracking.' },
  },

  // M36. Number of Islands
  {
    id: 'number-of-islands',
    title: 'Number of Islands',
    category: 'Matrix & Grids',
    companies: ['Amazon', 'Google', 'Meta', 'Microsoft'],
    difficulty: 'Medium',
    xp: 90,
    solved: false,
    desc: 'Given an `m x n` 2D grid of `"1"`s (land) and `"0"`s (water), return the number of islands.',
    constraints: ['1 <= m, n <= 300'],
    examples: [
      { input: 'grid = [["1","1","0"],["1","0","0"],["0","0","1"]]', output: '2' },
    ],
    starterCode: {
      javascript: `function numIslands(grid) {\n  // Return number of islands\n}`,
      python: `def numIslands(grid: list[list[str]]) -> int:\n    pass`,
      cpp: `class Solution {\npublic:\n    int numIslands(vector<vector<char>>& grid) {\n        return 0;\n    }\n};`,
      java: `class Solution {\n    public int numIslands(char[][] grid) {\n        return 0;\n    }\n}`,
    },
    solutionCode: {
      javascript: `function numIslands(grid) {\n  const m = grid.length, n = grid[0].length;\n  let islands = 0;\n  const dfs = (r, c) => {\n    if (r < 0 || c < 0 || r >= m || c >= n || grid[r][c] !== '1') return;\n    grid[r][c] = '0';\n    dfs(r + 1, c); dfs(r - 1, c); dfs(r, c + 1); dfs(r, c - 1);\n  };\n  for (let r = 0; r < m; r++) for (let c = 0; c < n; c++) {\n    if (grid[r][c] === '1') { islands++; dfs(r, c); }\n  }\n  return islands;\n}`,
      python: `def numIslands(grid: list[list[str]]) -> int:\n    m, n = len(grid), len(grid[0])\n    islands = 0\n    def dfs(r, c):\n        if r < 0 or c < 0 or r >= m or c >= n or grid[r][c] != '1': return\n        grid[r][c] = '0'\n        dfs(r + 1, c); dfs(r - 1, c); dfs(r, c + 1); dfs(r, c - 1)\n    for r in range(m):\n        for c in range(n):\n            if grid[r][c] == '1':\n                islands += 1\n                dfs(r, c)\n    return islands`,
      cpp: `class Solution {\npublic:\n    void dfs(vector<vector<char>>& g, int r, int c) {\n        if (r < 0 || c < 0 || r >= (int)g.size() || c >= (int)g[0].size() || g[r][c] != '1') return;\n        g[r][c] = '0';\n        dfs(g, r+1, c); dfs(g, r-1, c); dfs(g, r, c+1); dfs(g, r, c-1);\n    }\n    int numIslands(vector<vector<char>>& grid) {\n        int cnt = 0;\n        for (size_t r = 0; r < grid.size(); r++)\n            for (size_t c = 0; c < grid[0].size(); c++)\n                if (grid[r][c] == '1') { cnt++; dfs(grid, r, c); }\n        return cnt;\n    }\n};`,
      java: `class Solution {\n    private void dfs(char[][] g, int r, int c) {\n        if (r < 0 || c < 0 || r >= g.length || c >= g[0].length || g[r][c] != '1') return;\n        g[r][c] = '0';\n        dfs(g, r+1, c); dfs(g, r-1, c); dfs(g, r, c+1); dfs(g, r, c-1);\n    }\n    public int numIslands(char[][] grid) {\n        int cnt = 0;\n        for (int r = 0; r < grid.length; r++)\n            for (int c = 0; c < grid[0].length; c++)\n                if (grid[r][c] == '1') { cnt++; dfs(grid, r, c); }\n        return cnt;\n    }\n}`,
    },
    functionName: 'numIslands',
    testCases: [
      { id: 1, input: 'grid = [["1","1","0"],["1","0","0"],["0","0","1"]]', expectedOutput: '2', rawInput: [[['1', '1', '0'], ['1', '0', '0'], ['0', '0', '1']]], rawExpected: 2 },
    ],
    visualSteps: [
      { stepNumber: 1, description: 'Find first "1" at (0,0) -> increment islands = 1.', arrayState: ['1', '1', '0', '1', '0', '0', '0', '0', '1'], activeIndices: [0], variables: { islands: 1 } },
      { stepNumber: 2, description: 'Flood-fill connected land cells (0,1) and (1,0) to "0".', arrayState: ['0', '0', '0', '0', '0', '0', '0', '0', '1'], secondaryIndices: [0, 1, 3], variables: { islands: 1 } },
      { stepNumber: 3, description: 'Discover disconnected "1" at (2,2) -> islands = 2!', arrayState: ['0', '0', '0', '0', '0', '0', '0', '0', '1'], activeIndices: [8], variables: { islands: 2 } },
    ],
    aiHints: ['Whenever you see "1", increment island count and sink connected land via DFS/BFS.'],
    complexity: { time: 'O(M * N)', space: 'O(M * N)', approach: 'Grid DFS Flood Fill.' },
  },

  // M37. Max Area of Island
  {
    id: 'max-area-island',
    title: 'Max Area of Island',
    category: 'Matrix & Grids',
    companies: ['Amazon', 'Google', 'DoorDash'],
    difficulty: 'Medium',
    xp: 85,
    solved: false,
    desc: 'Given an `m x n` binary matrix `grid`, return the maximum area of an island (4-directionally connected `1`s) in `grid`.',
    constraints: ['1 <= m, n <= 50'],
    examples: [
      { input: 'grid = [[0,1,1],[0,1,0],[1,0,0]]', output: '3' },
    ],
    starterCode: {
      javascript: `function maxAreaOfIsland(grid) {\n  // Return max island area\n}`,
      python: `def maxAreaOfIsland(grid: list[list[int]]) -> int:\n    pass`,
      cpp: `class Solution {\npublic:\n    int maxAreaOfIsland(vector<vector<int>>& grid) {\n        return 0;\n    }\n};`,
      java: `class Solution {\n    public int maxAreaOfIsland(int[][] grid) {\n        return 0;\n    }\n}`,
    },
    solutionCode: {
      javascript: `function maxAreaOfIsland(grid) {\n  const m = grid.length, n = grid[0].length;\n  let best = 0;\n  const dfs = (r, c) => {\n    if (r < 0 || c < 0 || r >= m || c >= n || grid[r][c] !== 1) return 0;\n    grid[r][c] = 0;\n    return 1 + dfs(r + 1, c) + dfs(r - 1, c) + dfs(r, c + 1) + dfs(r, c - 1);\n  };\n  for (let r = 0; r < m; r++) for (let c = 0; c < n; c++) {\n    if (grid[r][c] === 1) best = Math.max(best, dfs(r, c));\n  }\n  return best;\n}`,
      python: `def maxAreaOfIsland(grid: list[list[int]]) -> int:\n    m, n = len(grid), len(grid[0])\n    def dfs(r, c):\n        if r < 0 or c < 0 or r >= m or c >= n or grid[r][c] != 1: return 0\n        grid[r][c] = 0\n        return 1 + dfs(r+1,c) + dfs(r-1,c) + dfs(r,c+1) + dfs(r,c-1)\n    return max((dfs(r, c) for r in range(m) for c in range(n) if grid[r][c] == 1), default=0)`,
      cpp: `class Solution {\npublic:\n    int dfs(vector<vector<int>>& g, int r, int c) {\n        if (r < 0 || c < 0 || r >= (int)g.size() || c >= (int)g[0].size() || g[r][c] != 1) return 0;\n        g[r][c] = 0;\n        return 1 + dfs(g, r+1, c) + dfs(g, r-1, c) + dfs(g, r, c+1) + dfs(g, r, c-1);\n    }\n    int maxAreaOfIsland(vector<vector<int>>& grid) {\n        int best = 0;\n        for (size_t r = 0; r < grid.size(); r++)\n            for (size_t c = 0; c < grid[0].size(); c++)\n                if (grid[r][c] == 1) best = max(best, dfs(grid, r, c));\n        return best;\n    }\n};`,
      java: `class Solution {\n    private int dfs(int[][] g, int r, int c) {\n        if (r < 0 || c < 0 || r >= g.length || c >= g[0].length || g[r][c] != 1) return 0;\n        g[r][c] = 0;\n        return 1 + dfs(g, r+1, c) + dfs(g, r-1, c) + dfs(g, r, c+1) + dfs(g, r, c-1);\n    }\n    public int maxAreaOfIsland(int[][] grid) {\n        int best = 0;\n        for (int r = 0; r < grid.length; r++)\n            for (int c = 0; c < grid[0].length; c++)\n                if (grid[r][c] == 1) best = Math.max(best, dfs(grid, r, c));\n        return best;\n    }\n}`,
    },
    functionName: 'maxAreaOfIsland',
    testCases: [
      { id: 1, input: 'grid = [[0,1,1],[0,1,0],[1,0,0]]', expectedOutput: '3', rawInput: [[[0, 1, 1], [0, 1, 0], [1, 0, 0]]], rawExpected: 3 },
      { id: 2, input: 'grid = [[0,0,0]]', expectedOutput: '0', rawInput: [[[0, 0, 0]]], rawExpected: 0 },
    ],
    visualSteps: [
      { stepNumber: 1, description: 'Enter island at (0, 1), recursively sum 4-neighbors.', arrayState: [0, 1, 1, 0, 1, 0, 1, 0, 0], activeIndices: [1, 2, 4], variables: { area1: 3 } },
      { stepNumber: 2, description: 'Isolated land at (2, 0) has area = 1.', arrayState: [0, 0, 0, 0, 0, 0, 1, 0, 0], activeIndices: [6], variables: { area2: 1 } },
      { stepNumber: 3, description: 'Maximum island area = max(3, 1) = 3.', arrayState: [0, 1, 1, 0, 1, 0, 1, 0, 0], activeIndices: [1, 2, 4], variables: { maxArea: 3 } },
    ],
    aiHints: ['Return 1 + sum of 4-directional DFS calls to count connected island area.'],
    complexity: { time: 'O(M * N)', space: 'O(M * N)', approach: 'Recursive DFS Area Accumulation.' },
  },

  // M38. Longest Palindromic Substring
  {
    id: 'longest-palindromic-substring',
    title: 'Longest Palindromic Substring',
    category: 'Strings',
    companies: ['Amazon', 'Microsoft', 'Google', 'Adobe'],
    difficulty: 'Medium',
    xp: 90,
    solved: false,
    desc: 'Given a string `s`, return the longest palindromic substring in `s`.',
    constraints: ['1 <= s.length <= 1000'],
    examples: [
      { input: 's = "babad"', output: '"bab"' },
      { input: 's = "cbbd"', output: '"bb"' },
    ],
    starterCode: {
      javascript: `function longestPalindrome(s) {\n  // Return longest palindromic substring\n}`,
      python: `def longestPalindrome(s: str) -> str:\n    pass`,
      cpp: `class Solution {\npublic:\n    string longestPalindrome(string s) {\n        return "";\n    }\n};`,
      java: `class Solution {\n    public String longestPalindrome(String s) {\n        return "";\n    }\n}`,
    },
    solutionCode: {
      javascript: `function longestPalindrome(s) {\n  let start = 0, bestLen = 1;\n  const expand = (l, r) => {\n    while (l >= 0 && r < s.length && s[l] === s[r]) {\n      if (r - l + 1 > bestLen) { start = l; bestLen = r - l + 1; }\n      l--; r++;\n    }\n  };\n  for (let i = 0; i < s.length; i++) { expand(i, i); expand(i, i + 1); }\n  return s.slice(start, start + bestLen);\n}`,
      python: `def longestPalindrome(s: str) -> str:\n    start, best_len = 0, 1\n    def expand(l, r):\n        nonlocal start, best_len\n        while l >= 0 and r < len(s) and s[l] == s[r]:\n            if r - l + 1 > best_len:\n                start, best_len = l, r - l + 1\n            l -= 1; r += 1\n    for i in range(len(s)):\n        expand(i, i); expand(i, i + 1)\n    return s[start:start + best_len]`,
      cpp: `class Solution {\npublic:\n    string longestPalindrome(string s) {\n        int start = 0, best = 1, n = s.size();\n        auto exp = [&](int l, int r) {\n            while (l >= 0 && r < n && s[l] == s[r]) {\n                if (r - l + 1 > best) { start = l; best = r - l + 1; }\n                l--; r++;\n            }\n        };\n        for (int i = 0; i < n; i++) { exp(i, i); exp(i, i + 1); }\n        return s.substr(start, best);\n    }\n};`,
      java: `class Solution {\n    private int start = 0, best = 1;\n    private void exp(String s, int l, int r) {\n        while (l >= 0 && r < s.length() && s.charAt(l) == s.charAt(r)) {\n            if (r - l + 1 > best) { start = l; best = r - l + 1; }\n            l--; r++;\n        }\n    }\n    public String longestPalindrome(String s) {\n        start = 0; best = 1;\n        for (int i = 0; i < s.length(); i++) { exp(s, i, i); exp(s, i, i + 1); }\n        return s.substring(start, start + best);\n    }\n}`,
    },
    functionName: 'longestPalindrome',
    testCases: [
      { id: 1, input: 's = "babad"', expectedOutput: '"bab"', rawInput: ['babad'], rawExpected: 'bab' },
      { id: 2, input: 's = "cbbd"', expectedOutput: '"bb"', rawInput: ['cbbd'], rawExpected: 'bb' },
    ],
    visualSteps: [
      { stepNumber: 1, description: 'Expand around center index 1 ("a") -> s[0]="b" == s[2]="b" -> "bab".', arrayState: ['b', 'a', 'b', 'a', 'd'], activeIndices: [0, 1, 2], pointers: { center: 1, l: 0, r: 2 }, variables: { best: 'bab' } },
      { stepNumber: 2, description: 'Expand around center index 2 ("b") -> "aba" (ties length 3).', arrayState: ['b', 'a', 'b', 'a', 'd'], secondaryIndices: [1, 2, 3], pointers: { center: 2 } },
      { stepNumber: 3, description: 'Longest palindromic substring = "bab" (length 3).', arrayState: ['b', 'a', 'b'], activeIndices: [0, 1, 2], variables: { result: 'bab' } },
    ],
    aiHints: ['Expand outward from every odd (i, i) and even (i, i+1) palindrome center.'],
    complexity: { time: 'O(N^2)', space: 'O(1)', approach: 'Expand Around Center.' },
  },

  // M39. Palindromic Substrings
  {
    id: 'palindromic-substrings',
    title: 'Palindromic Substrings Count',
    category: 'Strings',
    companies: ['Meta', 'Amazon', 'Google'],
    difficulty: 'Medium',
    xp: 85,
    solved: false,
    desc: 'Given a string `s`, return the total number of palindromic substrings in it.',
    constraints: ['1 <= s.length <= 1000'],
    examples: [
      { input: 's = "abc"', output: '3' },
      { input: 's = "aaa"', output: '6' },
    ],
    starterCode: {
      javascript: `function countSubstrings(s) {\n  // Return count of palindromic substrings\n}`,
      python: `def countSubstrings(s: str) -> int:\n    pass`,
      cpp: `class Solution {\npublic:\n    int countSubstrings(string s) {\n        return 0;\n    }\n};`,
      java: `class Solution {\n    public int countSubstrings(String s) {\n        return 0;\n    }\n}`,
    },
    solutionCode: {
      javascript: `function countSubstrings(s) {\n  let count = 0;\n  const expand = (l, r) => {\n    while (l >= 0 && r < s.length && s[l] === s[r]) { count++; l--; r++; }\n  };\n  for (let i = 0; i < s.length; i++) { expand(i, i); expand(i, i + 1); }\n  return count;\n}`,
      python: `def countSubstrings(s: str) -> int:\n    cnt = 0\n    for i in range(len(s)):\n        for l, r in ((i, i), (i, i + 1)):\n            while l >= 0 and r < len(s) and s[l] == s[r]:\n                cnt += 1; l -= 1; r += 1\n    return cnt`,
      cpp: `class Solution {\npublic:\n    int countSubstrings(string s) {\n        int cnt = 0, n = s.size();\n        auto exp = [&](int l, int r) { while (l >= 0 && r < n && s[l] == s[r]) { cnt++; l--; r++; } };\n        for (int i = 0; i < n; i++) { exp(i, i); exp(i, i + 1); }\n        return cnt;\n    }\n};`,
      java: `class Solution {\n    private int exp(String s, int l, int r) {\n        int c = 0;\n        while (l >= 0 && r < s.length() && s.charAt(l) == s.charAt(r)) { c++; l--; r++; }\n        return c;\n    }\n    public int countSubstrings(String s) {\n        int cnt = 0;\n        for (int i = 0; i < s.length(); i++) cnt += exp(s, i, i) + exp(s, i, i + 1);\n        return cnt;\n    }\n}`,
    },
    functionName: 'countSubstrings',
    testCases: [
      { id: 1, input: 's = "abc"', expectedOutput: '3', rawInput: ['abc'], rawExpected: 3 },
      { id: 2, input: 's = "aaa"', expectedOutput: '6', rawInput: ['aaa'], rawExpected: 6 },
    ],
    visualSteps: [
      { stepNumber: 1, description: 'Odd centers in "aaa" yield "a", "a", "a", and "aaa" (4 palindromes).', arrayState: ['a', 'a', 'a'], activeIndices: [0, 1, 2], variables: { oddCount: 4 } },
      { stepNumber: 2, description: 'Even centers (0,1) and (1,2) yield "aa" and "aa" (+2).', arrayState: ['a', 'a', 'a'], activeIndices: [0, 1], secondaryIndices: [1, 2], variables: { evenCount: 2 } },
      { stepNumber: 3, description: 'Total palindromic substrings = 4 + 2 = 6.', arrayState: ['a', 'a', 'a'], variables: { total: 6 } },
    ],
    aiHints: ['Count every successful outward expansion from all 2N - 1 centers.'],
    complexity: { time: 'O(N^2)', space: 'O(1)', approach: 'Center-expansion counting.' },
  },

  // M40. Minimum Size Subarray Sum
  {
    id: 'min-size-subarray-sum',
    title: 'Minimum Size Subarray Sum',
    category: 'Sliding Window',
    companies: ['Meta', 'Amazon', 'Google'],
    difficulty: 'Medium',
    xp: 85,
    solved: false,
    desc: 'Given an array of positive integers `nums` and a positive integer `target`, return the minimal length of a contiguous subarray of which the sum is `>= target`, or `0`.',
    constraints: ['1 <= target <= 10^9', '1 <= nums.length <= 10^5'],
    examples: [
      { input: 'target = 7, nums = [2,3,1,2,4,3]', output: '2' },
    ],
    starterCode: {
      javascript: `function minSubArrayLen(target, nums) {\n  // Return minimal length or 0\n}`,
      python: `def minSubArrayLen(target: int, nums: list[int]) -> int:\n    pass`,
      cpp: `class Solution {\npublic:\n    int minSubArrayLen(int target, vector<int>& nums) {\n        return 0;\n    }\n};`,
      java: `class Solution {\n    public int minSubArrayLen(int target, int[] nums) {\n        return 0;\n    }\n}`,
    },
    solutionCode: {
      javascript: `function minSubArrayLen(target, nums) {\n  let l = 0, sum = 0, best = Infinity;\n  for (let r = 0; r < nums.length; r++) {\n    sum += nums[r];\n    while (sum >= target) {\n      best = Math.min(best, r - l + 1);\n      sum -= nums[l++];\n    }\n  }\n  return best === Infinity ? 0 : best;\n}`,
      python: `def minSubArrayLen(target: int, nums: list[int]) -> int:\n    l = s = 0\n    best = float('inf')\n    for r, x in enumerate(nums):\n        s += x\n        while s >= target:\n            best = min(best, r - l + 1)\n            s -= nums[l]; l += 1\n    return 0 if best == float('inf') else best`,
      cpp: `class Solution {\npublic:\n    int minSubArrayLen(int target, vector<int>& nums) {\n        int l = 0, s = 0, best = INT_MAX;\n        for (int r = 0; r < (int)nums.size(); r++) {\n            s += nums[r];\n            while (s >= target) { best = min(best, r - l + 1); s -= nums[l++]; }\n        }\n        return best == INT_MAX ? 0 : best;\n    }\n};`,
      java: `class Solution {\n    public int minSubArrayLen(int target, int[] nums) {\n        int l = 0, s = 0, best = Integer.MAX_VALUE;\n        for (int r = 0; r < nums.length; r++) {\n            s += nums[r];\n            while (s >= target) { best = Math.min(best, r - l + 1); s -= nums[l++]; }\n        }\n        return best == Integer.MAX_VALUE ? 0 : best;\n    }\n}`,
    },
    functionName: 'minSubArrayLen',
    testCases: [
      { id: 1, input: 'target = 7, nums = [2,3,1,2,4,3]', expectedOutput: '2', rawInput: [7, [2, 3, 1, 2, 4, 3]], rawExpected: 2 },
      { id: 2, input: 'target = 11, nums = [1,1,1,1,1]', expectedOutput: '0', rawInput: [11, [1, 1, 1, 1, 1]], rawExpected: 0 },
    ],
    visualSteps: [
      { stepNumber: 1, description: 'Expand right until window [2,3,1,2] sums to 8 >= 7 (len 4).', arrayState: [2, 3, 1, 2, 4, 3], activeIndices: [0, 1, 2, 3], pointers: { l: 0, r: 3 }, variables: { sum: 8, best: 4 } },
      { stepNumber: 2, description: 'Shrink left and expand to [4, 3] -> sum = 7 >= 7!', arrayState: [2, 3, 1, 2, 4, 3], activeIndices: [4, 5], pointers: { l: 4, r: 5 }, variables: { sum: 7, best: 2 } },
      { stepNumber: 3, description: 'Minimal valid subarray length = 2.', arrayState: [4, 3], activeIndices: [0, 1], variables: { result: 2 } },
    ],
    aiHints: ['Expand right to reach >= target, then shrink left as much as possible.'],
    complexity: { time: 'O(N)', space: 'O(1)', approach: 'Variable-size Sliding Window.' },
  },
];

