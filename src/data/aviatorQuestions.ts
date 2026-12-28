export interface ReviveQuestion {
  id: string;
  category: 'DSA' | 'CS Core' | 'System Design' | 'Aptitude' | 'HR';
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const AVIATOR_REVIVE_QUESTIONS: ReviveQuestion[] = [
  {
    id: 'dsa-1',
    category: 'DSA',
    question: 'What is the worst-case time complexity of searching an element in a balanced Binary Search Tree (AVL)?',
    options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
    correctIndex: 1,
    explanation: 'A balanced BST keeps height at O(log n), so search takes O(log n) in the worst case.',
  },
  {
    id: 'dsa-2',
    category: 'DSA',
    question: 'Which data structure is best suited for implementing BFS (Breadth-First Search) on a graph?',
    options: ['Stack', 'Queue', 'Min-Heap', 'Trie'],
    correctIndex: 1,
    explanation: 'BFS explores level by level using a FIFO Queue.',
  },
  {
    id: 'dsa-3',
    category: 'DSA',
    question: 'Which sorting algorithm has the best worst-case time complexity among these?',
    options: ['Quick Sort', 'Bubble Sort', 'Merge Sort', 'Insertion Sort'],
    correctIndex: 2,
    explanation: 'Merge Sort guarantees O(n log n) even in the worst case, whereas Quick Sort can degrade to O(n²).',
  },
  {
    id: 'dsa-4',
    category: 'DSA',
    question: 'In a Hash Table with good hashing, what is the average time complexity for lookup?',
    options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
    correctIndex: 0,
    explanation: 'Hash tables provide O(1) average-case lookup.',
  },
  {
    id: 'cs-1',
    category: 'CS Core',
    question: 'Which HTTP status code indicates that a request succeeded and a new resource was created?',
    options: ['200 OK', '201 Created', '204 No Content', '304 Not Modified'],
    correctIndex: 1,
    explanation: '201 Created confirms that the request has been fulfilled and resulted in a new resource.',
  },
  {
    id: 'cs-2',
    category: 'CS Core',
    question: 'In DBMS, which normal form eliminates transitive functional dependencies?',
    options: ['1NF', '2NF', '3NF', 'Unnormalized'],
    correctIndex: 2,
    explanation: 'Third Normal Form (3NF) removes transitive dependencies on non-prime attributes.',
  },
  {
    id: 'cs-3',
    category: 'CS Core',
    question: 'What does ACID stand for in database transactions?',
    options: [
      'Atomicity, Consistency, Isolation, Durability',
      'Availability, Consistency, Integrity, Durability',
      'Atomicity, Concurrency, Isolation, Distribution',
      'Accuracy, Consistency, Isolation, Durability',
    ],
    correctIndex: 0,
    explanation: 'ACID stands for Atomicity, Consistency, Isolation, and Durability.',
  },
  {
    id: 'sd-1',
    category: 'System Design',
    question: 'Which component distributes incoming network traffic across multiple backend servers?',
    options: ['DNS Cache', 'Load Balancer', 'Message Broker', 'ORM'],
    correctIndex: 1,
    explanation: 'A Load Balancer spreads incoming traffic across healthy servers to improve availability and throughput.',
  },
  {
    id: 'sd-2',
    category: 'System Design',
    question: 'Why is Redis commonly placed in front of a primary SQL database?',
    options: [
      'To replace primary keys',
      'For low-latency in-memory caching',
      'To compile SQL queries faster',
      'To encrypt SSL certificates',
    ],
    correctIndex: 1,
    explanation: 'Redis is an in-memory store used to cache hot data and reduce database read load.',
  },
  {
    id: 'apt-1',
    category: 'Aptitude',
    question: 'A train 150m long passes a pole in 15 seconds. What is its speed in km/h?',
    options: ['36 km/h', '45 km/h', '54 km/h', '60 km/h'],
    correctIndex: 0,
    explanation: 'Speed = 150 / 15 = 10 m/s. Converting to km/h: 10 × (18/5) = 36 km/h.',
  },
  {
    id: 'apt-2',
    category: 'Aptitude',
    question: 'If a product price increases by 25% and then decreases by 20%, what is the net change?',
    options: ['+5%', '0% (No change)', '-5%', '+2.5%'],
    correctIndex: 1,
    explanation: '100 → 125 (+25%) → 125 × 0.8 = 100, resulting in 0% net change.',
  },
  {
    id: 'hr-1',
    category: 'HR',
    question: 'Which framework is most effective for structuring behavioral interview answers?',
    options: ['CRUD', 'STAR', 'SOLID', 'FIFO'],
    correctIndex: 1,
    explanation: 'STAR (Situation, Task, Action, Result) gives clear, measurable structure to behavioral stories.',
  },
];
