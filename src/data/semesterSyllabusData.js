/**
 * Central Academic Syllabus Store for MASTEROS
 * Defines semester-based subjects, units, topics, and subtopics.
 * Source of truth: Official Academic Course Unitization & Syllabus Plans.
 */

export const SYLLABUS_SCHEMA_VERSION = 3;

export const SEMESTER_LIST = [
  { id: 'SEM 1', name: 'Semester 1', short: 'SEM 1' },
  { id: 'SEM 2', name: 'Semester 2', short: 'SEM 2' },
  { id: 'SEM 3', name: 'Semester 3', short: 'SEM 3' },
  { id: 'SEM 4', name: 'Semester 4', short: 'SEM 4' },
  { id: 'SEM 5', name: 'Semester 5', short: 'SEM 5' },
  { id: 'SEM 6', name: 'Semester 6', short: 'SEM 6' },
  { id: 'SEM 7', name: 'Semester 7', short: 'SEM 7' },
  { id: 'SEM 8', name: 'Semester 8', short: 'SEM 8' }
];

export const SEMESTER_SYLLABUS_DATA = {
  'SEM 3': [
    {
      id: 'daa',
      code: 'DAA',
      title: 'Design and Analysis of Algorithms',
      shortTitle: 'Algorithms (DAA)',
      description: 'Algorithm complexity, Divide & Conquer, Greedy, Dynamic Programming, Graph Search, Pattern Matching, and NP problems.',
      category: 'Semester',
      semester: 'SEM 3',
      technology: 'Algorithms',
      technologySlug: 'dsa',
      icon: 'account_tree',
      colorTheme: 'primary',
      bannerImage: 'https://images.unsplash.com/photo-1516116211227-bbc04c62f2bc?auto=format&fit=crop&w=1200&q=80',
      units: [
        {
          id: 'daa-unit-1',
          unitNumber: 1,
          title: 'Unit I — Introduction',
          topics: [
            { id: 'daa-u1-t1', title: 'Introduction to algorithms & Algorithmic thinking with examples' },
            { id: 'daa-u1-t2', title: 'Reinforcing Data Structures concepts with examples' },
            {
              id: 'daa-u1-t3',
              title: 'Complexity analysis of algorithms',
              subtopics: [
                { id: 'daa-u1-t3-s1', title: 'Big O notation' },
                { id: 'daa-u1-t3-s2', title: 'Big Omega (Ω)' },
                { id: 'daa-u1-t3-s3', title: 'Big Theta (Θ)' }
              ]
            },
            { id: 'daa-u1-t4', title: 'Analysis of Sorting and Searching' },
            { id: 'daa-u1-t5', title: 'Hash Table' },
            { id: 'daa-u1-t6', title: 'Recursive and non-recursive algorithms' }
          ]
        },
        {
          id: 'daa-unit-2',
          unitNumber: 2,
          title: 'Unit II — General Problem Solving (GPS) Techniques',
          topics: [
            { id: 'daa-u2-t0', title: 'General Problem Solving (GPS) techniques' },
            {
              id: 'daa-u2-t1',
              title: 'Divide and Conquer',
              subtopics: [
                { id: 'daa-u2-t1-s1', title: 'Merge Sort' },
                { id: 'daa-u2-t1-s2', title: 'Quick Sort' }
              ]
            },
            { id: 'daa-u2-t3', title: 'Binary Search Tree (BST)' },
            { id: 'daa-u2-t4', title: 'Master Method for Complexity Analysis' },
            { id: 'daa-u2-t5', title: 'Greedy Method: Fractional Knapsack' },
            {
              id: 'daa-u2-t6',
              title: 'Minimum Spanning Trees',
              subtopics: [
                { id: 'daa-u2-t6-s1', title: "Prim's Algorithm" },
                { id: 'daa-u2-t6-s2', title: "Kruskal's Algorithm" }
              ]
            },
            { id: 'daa-u2-t7', title: "Shortest Paths: Dijkstra's Algorithm" },
            { id: 'daa-u2-t8', title: 'Huffman Coding' },
            { id: 'daa-u2-t9', title: 'Dynamic Programming: 0/1 Knapsack' },
            { id: 'daa-u2-t10', title: 'All-to-all shortest paths' }
          ]
        },
        {
          id: 'daa-unit-3',
          unitNumber: 3,
          title: 'Unit III — Search Techniques and Randomized Algorithms',
          topics: [
            { id: 'daa-u3-t1', title: 'BFS (Breadth First Search)' },
            { id: 'daa-u3-t2', title: 'DFS (Depth First Search)' },
            { id: 'daa-u3-t3', title: 'Backtracking' },
            { id: 'daa-u3-t4', title: '8-Queens Problem' },
            { id: 'daa-u3-t5', title: "Knight's Tour" },
            { id: 'daa-u3-t6', title: 'Travelling Salesman Problem (TSP)' },
            { id: 'daa-u3-t7', title: 'Branch-and-Bound: 16-Puzzle Problem' },
            { id: 'daa-u3-t8', title: 'Travelling Salesperson Subpath (TSSP)' },
            { id: 'daa-u3-t9', title: 'Randomized Algorithms: Playing Cards' }
          ]
        },
        {
          id: 'daa-unit-4',
          unitNumber: 4,
          title: 'Unit IV — Pattern Matching and Amortized Analysis',
          topics: [
            {
              id: 'daa-u4-t1',
              title: 'Pattern Matching Algorithms',
              subtopics: [
                { id: 'daa-u4-t1-s1', title: 'Brute Force' },
                { id: 'daa-u4-t1-s2', title: 'Boyer–Moore' },
                { id: 'daa-u4-t1-s3', title: 'KMP (Knuth–Morris–Pratt)' }
              ]
            },
            { id: 'daa-u4-t2', title: 'Algorithm Analysis: Probabilistic Analysis' },
            { id: 'daa-u4-t3', title: 'Amortized Analysis' },
            { id: 'daa-u4-t4', title: 'Competitive Analysis' }
          ]
        },
        {
          id: 'daa-unit-5',
          unitNumber: 5,
          title: 'Unit V — NP Problems',
          topics: [
            {
              id: 'daa-u5-t1',
              title: 'Non-polynomial complexity',
              subtopics: [
                { id: 'daa-u5-t1-s1', title: 'Examples' },
                { id: 'daa-u5-t1-s2', title: 'Analysis' }
              ]
            },
            { id: 'daa-u5-t2', title: 'Vertex Cover' },
            { id: 'daa-u5-t3', title: 'Set Cover' },
            { id: 'daa-u5-t4', title: 'Travelling Salesman Problem (TSP) in NP' },
            { id: 'daa-u5-t5', title: '3-SAT' },
            {
              id: 'daa-u5-t6',
              title: 'Approximation Algorithms',
              subtopics: [
                { id: 'daa-u5-t6-s1', title: 'Vertex Cover Approximation' },
                { id: 'daa-u5-t6-s2', title: 'TSP & Set Cover Approximation' }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'de',
      code: 'DE',
      title: 'Digital Electronics',
      shortTitle: 'Digital Electronics (DE)',
      description: 'Number systems, logic gates, combinational & sequential circuit design, registers, counters, and memory devices.',
      category: 'Semester',
      semester: 'SEM 3',
      technology: 'Electronics',
      technologySlug: 'de',
      icon: 'memory',
      colorTheme: 'secondary',
      bannerImage: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
      units: [
        {
          id: 'de-unit-1',
          unitNumber: 1,
          title: 'Unit I — Digital Fundamentals',
          topics: [
            { id: 'de-u1-t1', title: 'Number Systems and Conversions' },
            { id: 'de-u1-t2', title: 'Logic Gates' },
            { id: 'de-u1-t3', title: 'Boolean Algebra' },
            { id: 'de-u1-t4', title: 'Minterms and Maxterms' },
            { id: 'de-u1-t5', title: 'SOP and POS' },
            { id: 'de-u1-t6', title: '4-variable and 5-variable K-maps' },
            { id: 'de-u1-t7', title: "1's and 2's Complements" },
            { id: 'de-u1-t8', title: 'Binary, BCD, Excess-3, Gray and Alphanumeric Codes' }
          ]
        },
        {
          id: 'de-unit-2',
          unitNumber: 2,
          title: 'Unit II — Combinational Circuit Design',
          topics: [
            { id: 'de-u2-t1', title: 'Half and Full Adders' },
            { id: 'de-u2-t2', title: 'Binary Parallel Adder' },
            { id: 'de-u2-t3', title: '4-bit Adder and Subtractor' },
            { id: 'de-u2-t4', title: 'Carry Look Ahead Adder' },
            { id: 'de-u2-t5', title: 'BCD Adder' },
            { id: 'de-u2-t6', title: 'Multiplexer and Demultiplexer' },
            { id: 'de-u2-t7', title: 'Magnitude Comparator' },
            { id: 'de-u2-t8', title: 'Decoder, Encoder, Priority Encoder' }
          ]
        },
        {
          id: 'de-unit-3',
          unitNumber: 3,
          title: 'Unit III — Synchronous Sequential Circuits',
          topics: [
            { id: 'de-u3-t1', title: 'Introduction to sequential circuits' },
            { id: 'de-u3-t2', title: 'Memory elements: Latches and Flip-flops' },
            { id: 'de-u3-t3', title: 'Classification of flip-flops' },
            { id: 'de-u3-t4', title: 'Flip-flop conversion' },
            { id: 'de-u3-t5', title: 'Analysis of clocked sequential circuits' }
          ]
        },
        {
          id: 'de-unit-4',
          unitNumber: 4,
          title: 'Unit IV — Registers and Counters',
          topics: [
            { id: 'de-u4-t1', title: 'Registers and Shift Registers' },
            { id: 'de-u4-t2', title: 'Universal Shift Register' },
            { id: 'de-u4-t3', title: 'Ripple Counters' },
            { id: 'de-u4-t4', title: 'Synchronous Binary Counters' },
            { id: 'de-u4-t5', title: 'Up-Down Counters' },
            { id: 'de-u4-t6', title: 'BCD Counters' },
            { id: 'de-u4-t7', title: 'Ring and Johnson Counters' }
          ]
        },
        {
          id: 'de-unit-5',
          unitNumber: 5,
          title: 'Unit V — Memory Devices',
          topics: [
            { id: 'de-u5-t1', title: 'Classification of Memories' },
            { id: 'de-u5-t2', title: 'ROM and ROM Organization' },
            { id: 'de-u5-t3', title: 'PROM, EPROM, EEPROM' },
            { id: 'de-u5-t4', title: 'RAM and RAM Organization' },
            { id: 'de-u5-t5', title: 'Read and Write Operations' },
            { id: 'de-u5-t6', title: 'PLA, PAL, FPGA' },
            { id: 'de-u5-t7', title: 'Implementation of combinational circuits using ROM, PLA, PAL' }
          ]
        }
      ]
    },
    {
      id: 'cpp',
      code: 'CPP',
      title: 'Object-Oriented Programming with C++',
      shortTitle: 'OOPs with C++ (CPP)',
      description: 'Object-oriented worldview, classes, objects, polymorphism, operator overloading, inheritance hierarchies, templates, and exception handling.',
      category: 'Semester',
      semester: 'SEM 3',
      technology: 'C++',
      technologySlug: 'cpp',
      icon: 'code',
      colorTheme: 'tertiary',
      bannerImage: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=80',
      units: [
        {
          id: 'cpp-unit-1',
          unitNumber: 1,
          title: 'Unit 1 — Introduction & C++ Basics',
          topics: [
            { id: 'cpp-u1-t1', title: 'Object-Oriented World View (Agents, Communities, Messages)' },
            { id: 'cpp-u1-t2', title: 'OOP Principles (Encapsulation, Abstraction, Inheritance, Polymorphism)' },
            { id: 'cpp-u1-t3', title: 'C++ Basic Program Construction' },
            { id: 'cpp-u1-t4', title: 'Data Types, Variables & Constants' },
            { id: 'cpp-u1-t5', title: 'Type Conversion & Operators' },
            { id: 'cpp-u1-t6', title: 'Decision Making & Looping Constructs' },
            { id: 'cpp-u1-t7', title: 'Arrays & Strings' },
            { id: 'cpp-u1-t8', title: 'Pointers' },
            { id: 'cpp-u1-t9', title: 'Functions, Passing Arguments & Returning Values' },
            { id: 'cpp-u1-t10', title: 'Reference Arguments' },
            { id: 'cpp-u1-t11', title: 'Storage Classes (auto, static, extern, register)' },
            { id: 'cpp-u1-t12', title: 'Dynamic Memory Management in C++ (new & delete)' }
          ]
        },
        {
          id: 'cpp-unit-2',
          unitNumber: 2,
          title: 'Unit 2 — Features of Object-Oriented Programming',
          topics: [
            { id: 'cpp-u2-t1', title: 'Classes and Objects with Real-World Examples' },
            { id: 'cpp-u2-t2', title: 'Encapsulation & Data Hiding (public, private, protected)' },
            { id: 'cpp-u2-t3', title: 'Object Creation & Member Functions' },
            { id: 'cpp-u2-t4', title: 'Methods with Object Parameters' },
            { id: 'cpp-u2-t5', title: 'Inline Functions' },
            { id: 'cpp-u2-t6', title: 'Friend Functions' },
            { id: 'cpp-u2-t7', title: 'Constructors & Destructors' }
          ]
        },
        {
          id: 'cpp-unit-3',
          unitNumber: 3,
          title: 'Unit 3 — Polymorphism & Overloading',
          topics: [
            { id: 'cpp-u3-t1', title: 'Concept & Types of Polymorphism' },
            { id: 'cpp-u3-t2', title: 'Function Overloading and Advantages' },
            { id: 'cpp-u3-t3', title: 'Operator Overloading' },
            { id: 'cpp-u3-t4', title: 'Overloading Unary Operators' },
            { id: 'cpp-u3-t5', title: 'Overloading Binary Operators' },
            { id: 'cpp-u3-t6', title: 'Data Conversion (Basic ↔ Class, Class ↔ Class)' },
            { id: 'cpp-u3-t7', title: 'Pitfalls of Operator Overloading & Conversions' }
          ]
        },
        {
          id: 'cpp-unit-4',
          unitNumber: 4,
          title: 'Unit 4 — Inheritance & Virtual Functions',
          topics: [
            { id: 'cpp-u4-t1', title: 'Inheritance Definition & Applications' },
            { id: 'cpp-u4-t2', title: 'Derived and Base Classes' },
            { id: 'cpp-u4-t3', title: 'Derived Class Constructors & Overriding Member Functions' },
            { id: 'cpp-u4-t4', title: 'Abstract Classes & Virtual Functions' },
            { id: 'cpp-u4-t5', title: 'Public, Protected & Private Inheritance' },
            { id: 'cpp-u4-t6', title: 'Types of Inheritance (Single, Multilevel, Hierarchical)' },
            { id: 'cpp-u4-t7', title: 'Multiple Inheritance & Ambiguity Resolution' }
          ]
        },
        {
          id: 'cpp-unit-5',
          unitNumber: 5,
          title: 'Unit 5 — Templates, Exceptions & STL',
          topics: [
            { id: 'cpp-u5-t1', title: 'Function Templates' },
            { id: 'cpp-u5-t2', title: 'Class Templates' },
            { id: 'cpp-u5-t3', title: 'Exception Handling Fundamentals & Keywords' },
            { id: 'cpp-u5-t4', title: 'Simple and Multiple Exceptions' },
            { id: 'cpp-u5-t5', title: 'Re-throwing & Custom Exceptions' },
            { id: 'cpp-u5-t6', title: 'Standard Template Library (STL): Containers, Algorithms & Iterators' },
            { id: 'cpp-u5-t7', title: 'File Handling (fstream, ifstream, ofstream, close())' }
          ]
        }
      ]
    },
    {
      id: 'dm',
      code: 'DM',
      title: 'Discrete Mathematics',
      shortTitle: 'Discrete Math (DM)',
      description: 'Foundations of logic and proofs, set theory, induction, number theory, counting principles, and graph theory.',
      category: 'Semester',
      semester: 'SEM 3',
      technology: 'Mathematics',
      technologySlug: 'dm',
      icon: 'calculate',
      colorTheme: 'primary',
      bannerImage: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=1200&q=80',
      units: [
        {
          id: 'dm-unit-1',
          unitNumber: 1,
          title: 'Unit I — The Foundations: Logic and Proofs',
          topics: [
            { id: 'dm-u1-t1', title: 'Propositional Logic & Applications' },
            { id: 'dm-u1-t2', title: 'Propositional Equivalences' },
            { id: 'dm-u1-t3', title: 'Predicates and Quantifiers' },
            { id: 'dm-u1-t4', title: 'Nested Quantifiers' },
            { id: 'dm-u1-t5', title: 'Rules of Inference' },
            { id: 'dm-u1-t6', title: 'Introduction to Proofs' },
            { id: 'dm-u1-t7', title: 'Proof Methods and Strategy' }
          ]
        },
        {
          id: 'dm-unit-2',
          unitNumber: 2,
          title: 'Unit II — Set Theory, Induction and Recursion',
          topics: [
            { id: 'dm-u2-t1', title: 'Laws of set theory' },
            { id: 'dm-u2-t2', title: 'Set Operations' },
            { id: 'dm-u2-t3', title: 'Functions' },
            { id: 'dm-u2-t4', title: 'Mathematical Induction' },
            { id: 'dm-u2-t5', title: 'Strong Induction and Well-Ordering' }
          ]
        },
        {
          id: 'dm-unit-3',
          unitNumber: 3,
          title: 'Unit III — Elementary number theory',
          topics: [
            { id: 'dm-u3-t1', title: 'Divisibility and Modular Arithmetic' },
            { id: 'dm-u3-t2', title: 'Integer Representations and Algorithms' },
            { id: 'dm-u3-t3', title: 'Primes and Greatest Common Divisors' },
            { id: 'dm-u3-t4', title: 'Solving Congruence' }
          ]
        },
        {
          id: 'dm-unit-4',
          unitNumber: 4,
          title: 'Unit IV — Counting principles',
          topics: [
            { id: 'dm-u4-t1', title: 'The Basics of Counting' },
            { id: 'dm-u4-t2', title: 'The Pigeonhole Principle' },
            { id: 'dm-u4-t3', title: 'Permutations and Combinations' },
            { id: 'dm-u4-t4', title: 'Binomial Coefficients and Identities' },
            { id: 'dm-u4-t5', title: 'Recurrence Relations & Applications' },
            { id: 'dm-u4-t6', title: 'Solving Linear Recurrence Relations' }
          ]
        },
        {
          id: 'dm-unit-5',
          unitNumber: 5,
          title: 'Unit V — Introduction to Graph Theory',
          topics: [
            { id: 'dm-u5-t1', title: 'Graphs and Graph Models, Graph Terminology, and Special Types of Graphs' },
            { id: 'dm-u5-t2', title: 'Trees, Spanning trees, Minimal spanning trees' },
            { id: 'dm-u5-t3', title: 'Representing Graphs and Graph Isomorphism' },
            { id: 'dm-u5-t4', title: 'Connectivity, Euler and Hamilton Paths' },
            { id: 'dm-u5-t5', title: 'Shortest-Path Problems' }
          ]
        }
      ]
    },
    {
      id: 'java',
      code: 'CSE 213',
      title: 'Advanced Java Programming',
      shortTitle: 'Advanced Java (CSE 213)',
      description: 'Java fundamentals & inheritance, polymorphism & exceptions, multithreading & AWT events, SQLite JDBC connectivity & collections, and JavaFX GUI.',
      category: 'Semester',
      semester: 'SEM 3',
      technology: 'Java',
      technologySlug: 'java',
      icon: 'coffee',
      colorTheme: 'primary',
      bannerImage: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1200&q=80',
      units: [
        {
          id: 'java-unit-1',
          unitNumber: 1,
          title: 'UNIT 1 — Overview of Java & Inheritance',
          topics: [
            { id: 'java-u1-t1', title: 'Java Overview' },
            { id: 'java-u1-t2', title: 'Data Types, Variables & Arrays' },
            { id: 'java-u1-t3', title: 'Operators & Expressions' },
            { id: 'java-u1-t4', title: 'Control Statements' },
            { id: 'java-u1-t5', title: 'Classes & Objects' },
            { id: 'java-u1-t6', title: 'Constructors' },
            { id: 'java-u1-t7', title: 'Methods' },
            { id: 'java-u1-t8', title: 'this Reference' },
            { id: 'java-u1-t9', title: 'static Keyword' },
            { id: 'java-u1-t10', title: 'final Keyword' },
            { id: 'java-u1-t11', title: 'Inheritance Concept' },
            { id: 'java-u1-t12', title: 'Member Access in Inheritance' },
            { id: 'java-u1-t13', title: 'Abstract Classes' },
            { id: 'java-u1-t14', title: 'Interfaces' },
            { id: 'java-u1-t15', title: 'Multilevel Inheritance' },
            { id: 'java-u1-t16', title: 'super Keyword and Its Uses' },
            { id: 'java-u1-t17', title: 'final with Inheritance' },
            { id: 'java-u1-t18', title: 'Packages & Access Specifiers' }
          ]
        },
        {
          id: 'java-unit-2',
          unitNumber: 2,
          title: 'UNIT 2 — Polymorphism & Exception Handling',
          topics: [
            { id: 'java-u2-t1', title: 'Polymorphism Overview' },
            { id: 'java-u2-t2', title: 'Compile-Time Polymorphism' },
            { id: 'java-u2-t3', title: 'Method Overloading' },
            { id: 'java-u2-t4', title: 'Constructor Overloading' },
            { id: 'java-u2-t5', title: 'Runtime Polymorphism' },
            { id: 'java-u2-t6', title: 'Method Overriding' },
            { id: 'java-u2-t7', title: 'Dynamic Method Dispatch' },
            { id: 'java-u2-t8', title: 'Exception Handling Fundamentals' },
            { id: 'java-u2-t9', title: 'Uncaught Exceptions' },
            { id: 'java-u2-t10', title: 'try & catch' },
            { id: 'java-u2-t11', title: 'Multiple Catch Blocks' },
            { id: 'java-u2-t12', title: 'Object Class' },
            { id: 'java-u2-t13', title: 'Exception Class Hierarchy' },
            { id: 'java-u2-t14', title: 'Built-in Exceptions' },
            { id: 'java-u2-t15', title: 'User-Defined Exceptions' },
            { id: 'java-u2-t16', title: 'Nested Try Statements' },
            { id: 'java-u2-t17', title: 'throw & throws' },
            { id: 'java-u2-t18', title: 'finally' }
          ]
        },
        {
          id: 'java-unit-3',
          unitNumber: 3,
          title: 'UNIT 3 — Multithreading & Event Handling',
          topics: [
            { id: 'java-u3-t1', title: 'Java Thread Model' },
            { id: 'java-u3-t2', title: 'Thread Life Cycle' },
            { id: 'java-u3-t3', title: 'Creating Threads Using Thread Class' },
            { id: 'java-u3-t4', title: 'Creating Threads Using Runnable Interface' },
            { id: 'java-u3-t5', title: 'Thread Priorities' },
            { id: 'java-u3-t6', title: 'Synchronization' },
            { id: 'java-u3-t7', title: 'Inter-Thread Communication' },
            { id: 'java-u3-t8', title: 'I/O Stream Classes' },
            { id: 'java-u3-t9', title: 'Byte Streams' },
            { id: 'java-u3-t10', title: 'InputStream & OutputStream' },
            { id: 'java-u3-t11', title: 'FileInputStream' },
            { id: 'java-u3-t12', title: 'Delegation Event Model' },
            { id: 'java-u3-t13', title: 'Event Classes' },
            { id: 'java-u3-t14', title: 'KeyEvent Class' },
            { id: 'java-u3-t15', title: 'Event Listener Interfaces' },
            { id: 'java-u3-t16', title: 'Event Handling Using AWT' },
            { id: 'java-u3-t17', title: 'Adapter Classes' }
          ]
        },
        {
          id: 'java-unit-4',
          unitNumber: 4,
          title: 'UNIT 4 — JDBC & Collections',
          topics: [
            { id: 'java-u4-t1', title: 'JDBC Introduction & Connectivity' },
            { id: 'java-u4-t2', title: 'SQLite Database' },
            { id: 'java-u4-t3', title: 'Database Creation' },
            { id: 'java-u4-t4', title: 'Connecting Java to Database' },
            { id: 'java-u4-t5', title: 'Table Creation' },
            { id: 'java-u4-t6', title: 'Insert / Create Operations' },
            { id: 'java-u4-t7', title: 'Update Operations' },
            { id: 'java-u4-t8', title: 'Delete Operations' },
            { id: 'java-u4-t9', title: 'Retrieve / Select Operations' },
            { id: 'java-u4-t10', title: 'Collections Overview' },
            { id: 'java-u4-t11', title: 'Collection Interfaces' },
            { id: 'java-u4-t12', title: 'List, Set & Map' },
            { id: 'java-u4-t13', title: 'ArrayList' },
            { id: 'java-u4-t14', title: 'LinkedList' },
            { id: 'java-u4-t15', title: 'Vector' },
            { id: 'java-u4-t16', title: 'HashSet' },
            { id: 'java-u4-t17', title: 'TreeSet' },
            { id: 'java-u4-t18', title: 'Hashtable' },
            { id: 'java-u4-t19', title: 'HashMap' },
            { id: 'java-u4-t20', title: 'Iterator' }
          ]
        },
        {
          id: 'java-unit-5',
          unitNumber: 5,
          title: 'UNIT 5 — Generics & Advanced GUI Programming with JavaFX',
          topics: [
            { id: 'java-u5-t1', title: 'Introduction to Generic Classes' },
            { id: 'java-u5-t2', title: 'Generic Class with Two Type Parameters' },
            { id: 'java-u5-t3', title: 'General Form of Generic Class' },
            { id: 'java-u5-t4', title: 'Wildcard Arguments' },
            { id: 'java-u5-t5', title: 'Generic Methods' },
            { id: 'java-u5-t6', title: 'Generic Interfaces' },
            { id: 'java-u5-t7', title: 'Generic Class Hierarchies' },
            { id: 'java-u5-t8', title: 'JavaFX Basic Concepts' },
            { id: 'java-u5-t9', title: 'JavaFX Application Skeleton' },
            { id: 'java-u5-t10', title: 'Simple JavaFX Controls' },
            { id: 'java-u5-t11', title: 'RadioButton' },
            { id: 'java-u5-t12', title: 'ListView' },
            { id: 'java-u5-t13', title: 'ComboBox' },
            { id: 'java-u5-t14', title: 'TextField' },
            { id: 'java-u5-t15', title: 'TreeView' },
            { id: 'java-u5-t16', title: 'Effects & Transforms' },
            { id: 'java-u5-t17', title: 'JavaFX Menus' },
            { id: 'java-u5-t18', title: 'MenuBar, Menu & MenuItem' },
            { id: 'java-u5-t19', title: 'Image MenuItem' },
            { id: 'java-u5-t20', title: 'Menus & Toolbars' }
          ]
        }
      ]
    },
    {
      id: 'aptitude',
      code: 'APT',
      title: 'Aptitude 2nd Year End Term',
      shortTitle: 'Aptitude & Reasoning',
      description: 'End term competitive aptitude topics: Data interpretation, arrangements, puzzles, reasoning, clocks, calendars, geometry, and statistics.',
      category: 'Semester',
      semester: 'SEM 3',
      technology: 'Aptitude',
      technologySlug: 'aptitude',
      icon: 'psychology',
      colorTheme: 'secondary',
      bannerImage: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1200&q=80',
      units: [
        {
          id: 'apt-unit-1',
          unitNumber: 1,
          title: 'Unit 1 — Data Interpretation & Logical Arrangements',
          topics: [
            { id: 'apt-u1-t1', title: 'Data interpretation' },
            { id: 'apt-u1-t2', title: 'Seating arrangement' },
            { id: 'apt-u1-t3', title: 'Puzzles' }
          ]
        },
        {
          id: 'apt-unit-2',
          unitNumber: 2,
          title: 'Unit 2 — Analytical & Family Reasoning',
          topics: [
            { id: 'apt-u2-t1', title: 'Blood relations' },
            { id: 'apt-u2-t2', title: 'Directions' },
            { id: 'apt-u2-t3', title: 'Syllogisms' },
            { id: 'apt-u2-t4', title: 'Venn diagrams' }
          ]
        },
        {
          id: 'apt-unit-3',
          unitNumber: 3,
          title: 'Unit 3 — Time, Clocks & Calendars',
          topics: [
            { id: 'apt-u3-t1', title: 'Clocks' },
            { id: 'apt-u3-t2', title: 'Calendars' }
          ]
        },
        {
          id: 'apt-unit-4',
          unitNumber: 4,
          title: 'Unit 4 — Quantitative Geometry & Mensuration',
          topics: [
            { id: 'apt-u4-t1', title: 'Geometry' },
            { id: 'apt-u4-t2', title: 'Mensuration' }
          ]
        },
        {
          id: 'apt-unit-5',
          unitNumber: 5,
          title: 'Unit 5 — Higher Quantitative Aptitude & Statistics',
          topics: [
            { id: 'apt-u5-t1', title: 'Functions and graphs' },
            { id: 'apt-u5-t2', title: 'Statistics' }
          ]
        }
      ]
    }
  ],
  'SEM 1': [],
  'SEM 2': [],
  'SEM 4': [],
  'SEM 5': [],
  'SEM 6': [],
  'SEM 7': [],
  'SEM 8': []
};

/**
 * Get subjects available for a given semester
 */
export const getSemesterSubjects = (semesterId) => {
  return SEMESTER_SYLLABUS_DATA[semesterId] || [];
};

/**
 * Convert an academic subject syllabus into a MASTEROS workspace structure.
 * Roadmaps are represented as Units -> Topics -> Subtopics for full compatibility.
 */
export const createSemesterWorkspacePayload = (arg1, arg2) => {
  const isSwapped = typeof arg1 === 'object' && arg1 !== null && typeof arg2 === 'string';
  const semesterId = isSwapped ? arg2 : (typeof arg1 === 'string' ? arg1 : (arg1?.semester || 'SEM 3'));
  const subject = isSwapped ? arg1 : arg2;
  const wsId = `ws-sem-${String(semesterId).toLowerCase().replace(/\s+/g, '')}-${subject.id}-${Date.now()}`;
  
  // Format roadmaps where each unit acts as an academic roadmap track
  const roadmaps = (subject.units || []).map((unit) => ({
    id: `${subject.id}-${unit.id}`,
    title: unit.title,
    unitNumber: unit.unitNumber,
    description: `${unit.topics.length} exam-focused syllabus topics`,
    icon: 'menu_book',
    topics: unit.topics.map((top) => ({
      id: top.id,
      title: top.title,
      status: 'not_started', // 'not_started' | 'in_progress' | 'completed'
      done: false,
      expanded: false,
      subtopics: top.subtopics ? top.subtopics.map(st => ({
        id: st.id,
        title: st.title,
        status: 'not_started',
        done: false
      })) : []
    }))
  }));

  const initialNotes = `### ${subject.title} (${subject.code || semesterId}) Notes
Semester: ${semesterId}
Subject Code: ${subject.code}

#### Exam Preparation & Revision Guidelines
- Target high-weightage units first.
- Solve past semester questions for each topic.
- Use the topic status toggles (Not Started → In Progress → Completed) to track revision.`;

  const unitTodos = getPdfUnitTodosForSubject(subject.id, subject.code, subject.title);

  return {
    id: wsId,
    title: `${subject.title} - ${semesterId}`,
    description: subject.description,
    category: 'Semester',
    workspaceType: 'semester',
    semester: semesterId,
    subjectCode: subject.code,
    subjectId: subject.id,
    subjectName: subject.title,
    tag: `${semesterId} · ${subject.code}`,
    technology: subject.technology || 'Academics',
    technologySlug: subject.technologySlug || 'semester',
    technologyId: subject.technologySlug || 'semester',
    progress: 0,
    streak: 0,
    isPublic: false,
    icon: subject.icon || 'school',
    bannerImage: subject.bannerImage,
    colorTheme: subject.colorTheme || 'primary',
    roadmaps,
    unitTodos,
    syllabusSchemaVersion: SYLLABUS_SCHEMA_VERSION,
    notes: initialNotes,
    resources: [],
    projects: [],
    milestones: [],
    collaborators: []
  };
};

/**
 * Authoritative PDF-Based Unit-wise Exam Checklist Data
 * Extracted verbatim from the Final Exam Master Checklist PDF.
 */
export const PDF_UNIT_TODOS_DATA = {
  cpp: {
    courseCode: 'CSE 202',
    subjectTitle: 'Object-Oriented Programming with C++',
    examTrend: 'Long programs + theory; 10M questions split into (a)/(b) of 4-6M, mid-term style 5M. Same models repeat with changed values. Unit 2 is heaviest; constructors/destructors appear every exam.',
    units: [
      {
        id: 'pdf-cpp-u1',
        unitNumber: 1,
        title: 'Unit 1 · Introduction & C++ Basics',
        topics: [
          { id: 'pdf-cpp-u1-t1', priority: 'MUST', ref: 'Q1, Q13 · 4x', title: '4 OOP principles (encapsulation, abstraction, inheritance, polymorphism) with design benefits; POP vs OOP on 3 aspects + 2 advantages of OOP' },
          { id: 'pdf-cpp-u1-t2', priority: 'MUST', ref: 'Q2, Q3 · 4x', title: 'Call by value vs call by reference: max of 3 numbers (both ways), swap using reference args, justify why reference is preferred' },
          { id: 'pdf-cpp-u1-t3', priority: 'HIGH', ref: 'Q14 · 4x', title: 'Implicit (widening) vs explicit type conversion with examples; sizeof() of fundamental types' },
          { id: 'pdf-cpp-u1-t4', priority: 'HIGH', ref: 'Q16 · 4x', title: 'Storage classes auto / static / extern / register: scope, default value, lifetime, example; trace static counter() output; mutable' },
          { id: 'pdf-cpp-u1-t5', priority: 'HIGH', ref: 'Q17, Q38 · 3x', title: 'new and delete for dynamic allocation; new vs malloc, delete vs free; calloc vs malloc vs new; dangling pointer program' },
          { id: 'pdf-cpp-u1-t6', priority: 'HIGH', ref: 'Q15 · 2023 & 2024', title: 'Class with dynamic-size char array: count vowels, consonants, whitespaces' },
          { id: 'pdf-cpp-u1-t7', priority: 'REVISE', ref: 'Part 2 bank', title: 'Matrix multiplication with 3 functions, reverse string with pointers, primes in array, reverse linked list, default arguments, sum of 5 ints in array' }
        ]
      },
      {
        id: 'pdf-cpp-u2',
        unitNumber: 2,
        title: 'Unit 2 · Classes, Objects & Constructors',
        topics: [
          { id: 'pdf-cpp-u2-t1', priority: 'MUST', ref: 'Q4 · 7x', title: 'Bank customer class (name, acc no, type, balance; init, deposit, withdraw with balance check, display) + main. Most repeated question' },
          { id: 'pdf-cpp-u2-t2', priority: 'MUST', ref: 'Q5 · 6x', title: 'Data hiding with public / private / protected; abstraction vs encapsulation' },
          { id: 'pdf-cpp-u2-t3', priority: 'MUST', ref: 'Q6, Q22, Q23', title: 'Friend function ADF() across Myclass (a, b, show) and Yourclass (c, d): a+c, b+d or a+c, b-d; also single-class friend Rectangle::calculateArea()' },
          { id: 'pdf-cpp-u2-t4', priority: 'MUST', ref: 'Q7', title: 'Default, parameterized, copy constructor + destructor in one program; exact order of calls for objects created in a function' },
          { id: 'pdf-cpp-u2-t5', priority: 'HIGH', ref: 'Q24, Q25 · 2-3x', title: 'BankAccount ctor/dtor with created/closed messages; Car class with default + parameterized ctor, dtor, 3 objects, display()' },
          { id: 'pdf-cpp-u2-t6', priority: 'HIGH', ref: 'Q18, Q19', title: 'Length / Distance (feet & inches) passing and returning objects, max() or compare(); count constructions/destructions incl. the returned temporary' },
          { id: 'pdf-cpp-u2-t7', priority: 'HIGH', ref: 'Q20, Q21', title: 'Inline functions: syntax, working, advantages, limits; Account class with inline deposit/display, ctor, dtor' },
          { id: 'pdf-cpp-u2-t8', priority: 'HIGH', ref: 'Q22', title: 'Friend vs member function difference' },
          { id: 'pdf-cpp-u2-t9', priority: 'REVISE', ref: 'Part 2 bank', title: 'Rectangle with 2 objects; Student sort by roll no; Time add with object param; Student grading by value/reference; static spoilt_ballot; area/perimeter via ctor overloading; does a ctor return a value; ctor vs normal method' }
        ]
      },
      {
        id: 'pdf-cpp-u3',
        unitNumber: 3,
        title: 'Unit 3 · Polymorphism & Overloading',
        topics: [
          { id: 'pdf-cpp-u3-t1', priority: 'MUST', ref: 'Q8, Q9 · 3x', title: 'Function overloading with advantages; overload area() for circle, rectangle, triangle; compile-time polymorphism' },
          { id: 'pdf-cpp-u3-t2', priority: 'MUST', ref: 'Q10 · 2023, 2024', title: 'Overloaded << and >> (Employee class) + list of operators that cannot be overloaded' },
          { id: 'pdf-cpp-u3-t3', priority: 'MUST', ref: 'Q11 · 2023, 2025', title: 'Complex numbers with +, -, * as friend functions' },
          { id: 'pdf-cpp-u3-t4', priority: 'HIGH', ref: 'Q26, Q27 · 2026', title: 'Time class: pre-increment ++ as member with 60-sec/60-min rollover (6M); binary < as friend with test case (4M)' },
          { id: 'pdf-cpp-u3-t5', priority: 'REVISE', ref: 'Part 2 bank', title: 'Operator overloading advantages + 2 pitfalls; class Area with overloaded methods' },
          { id: 'pdf-cpp-u3-t6', priority: 'REVISE', ref: 'Q42', title: 'Basic-to-class, class-to-basic, class-to-class conversions (never asked)' }
        ]
      },
      {
        id: 'pdf-cpp-u4',
        unitNumber: 4,
        title: 'Unit 4 · Inheritance & Virtual Functions',
        topics: [
          { id: 'pdf-cpp-u4-t1', priority: 'HIGH', ref: 'Q28, Q29', title: 'Abstract Shape with pure virtual area() + Rectangle; Shape with draw() + Circle, Square (class diagram); Shape with virtual area()' },
          { id: 'pdf-cpp-u4-t2', priority: 'HIGH', ref: 'Q30', title: 'Virtual vs pure virtual functions' },
          { id: 'pdf-cpp-u4-t3', priority: 'HIGH', ref: 'Q31', title: 'Multiple inheritance; public/protected/private inheritance effect on access (visibility table); ambiguity example' },
          { id: 'pdf-cpp-u4-t4', priority: 'HIGH', ref: 'Q32, Q33', title: 'Diamond (multipath) inheritance with virtual base class; same-named members in both bases and how ambiguity is avoided (diagram)' },
          { id: 'pdf-cpp-u4-t5', priority: 'HIGH', ref: 'Q34, Q35 · 3x', title: 'Multilevel inheritance (diagram): Order > FinalOrder > DiscountedOrder; Box volume/weight/cost; employee records with private inheritance' },
          { id: 'pdf-cpp-u4-t6', priority: 'REVISE', ref: 'Part 2 bank', title: 'Function overriding vs overloading; derived-class constructors + overriding program' }
        ]
      },
      {
        id: 'pdf-cpp-u5',
        unitNumber: 5,
        title: 'Unit 5 · Templates, Exceptions & STL',
        topics: [
          { id: 'pdf-cpp-u5-t1', priority: 'MUST', ref: 'Q12 · 2023, 2024', title: "Exception class for 'array index out of bound' and 'divide by zero' with multiple catch blocks + generic catch(...)" },
          { id: 'pdf-cpp-u5-t2', priority: 'HIGH', ref: 'Q36', title: 'Simple vs multiple exception handling with advantages' },
          { id: 'pdf-cpp-u5-t3', priority: 'HIGH', ref: 'Q37 · 2023, 2024', title: 'STL list: L1 via push_front(), L2 via push_back(), 10 elements, iterator display; STL vector insert / sort() / find() / display' },
          { id: 'pdf-cpp-u5-t4', priority: 'REVISE', ref: 'Q39, Q40, Q41', title: 'Template function swap (int, char); generic catch + Student class (marks 0-100, age 18+); multiple catch; re-throwing; class template greatest-of via vector' },
          { id: 'pdf-cpp-u5-t5', priority: 'REVISE', ref: 'Q43', title: 'File handling (ofstream/ifstream/close()), full class-template program, exception specifications (never asked)' }
        ]
      }
    ]
  },
  daa: {
    courseCode: 'CSE 204',
    subjectTitle: 'Design & Analysis of Algorithms',
    examTrend: "5 questions, all compulsory, 10M each (sub-parts like 8+2, 7+3, 5+5). Numericals are 'same model, different values'. Faculty-highlighted topics with no earlier question: N-Queens, amortized analysis, 3-SAT, Vertex Cover, Set Cover.",
    units: [
      {
        id: 'pdf-daa-u1',
        unitNumber: 1,
        title: 'Unit I · Asymptotics, Search & Hashing',
        topics: [
          { id: 'pdf-daa-u1-t1', priority: 'HIGH', ref: 'Q21 · 4 mid-terms', title: 'Tight bounds (O, Ω, Θ) for 2 nested-loop snippets; T(n)=3n³+5n²log n+...; n² vs 2ⁿ; formal Big-Oh proof with c and n0' },
          { id: 'pdf-daa-u1-t2', priority: 'HIGH', ref: 'Q19', title: 'Hash table size 7, h(K)=K mod 7, separate chaining (16 keys) + search pseudocode + load-factor complexity' },
          { id: 'pdf-daa-u1-t3', priority: 'HIGH', ref: 'Q20', title: 'Linear probing (10,24,32,45,57) incl. search of 45; double hashing (table 13, h1 + i·h2); chaining vs open addressing' },
          { id: 'pdf-daa-u1-t4', priority: 'REVISE', ref: 'Q31', title: 'Binary search pseudocode (recursive + iterative), trace for key 63, space of both, why not for linked lists' },
          { id: 'pdf-daa-u1-t5', priority: 'REVISE', ref: 'Q40-Q44', title: 'Insertion sort trace [12,11,13,5,6]; recursive vs iterative factorial/Fibonacci; delete middle node of linked list; Big-O/Ω/Θ proofs' }
        ]
      },
      {
        id: 'pdf-daa-u2',
        unitNumber: 2,
        title: 'Unit II · Divide & Conquer, Greedy & DP',
        topics: [
          { id: 'pdf-daa-u2-t1', priority: 'MUST', ref: 'Q11', title: 'Recurrences by all 3 methods: T(n)=T(n/2)+2n; T(n)=T(n-1)+n; T(n)=2T(n/2)+n (substitution + Master); appears in every exam' },
          { id: 'pdf-daa-u2-t2', priority: 'MUST', ref: 'Q10 · both end-sems', title: 'Quicksort: stable?; best/avg recurrence (Master + substitution); worst case on sorted input with first-element pivot' },
          { id: 'pdf-daa-u2-t3', priority: 'MUST', ref: 'Q9 · both end-sems', title: 'Kruskal with Union-Find on A-F graph: pseudocode, sorted edge list, accept/reject, total weight, complexity' },
          { id: 'pdf-daa-u2-t4', priority: 'MUST', ref: 'Q7 · both end-sems', title: '0/1 Knapsack n=4, W=5: recurrence, DP table, traceback, complexity, why greedy fails' },
          { id: 'pdf-daa-u2-t5', priority: 'MUST', ref: 'Q8 · 2025', title: 'Floyd-Warshall on A-D directed graph: pseudocode, matrix after each k, final matrix, O(V³) time, O(V²) space' },
          { id: 'pdf-daa-u2-t6', priority: 'HIGH', ref: 'Q12, Q33', title: 'T(n)=2T(n-1)-1 (substitution); T(n)=2T(n/2)+n log n (recursion tree, 3 levels); Master theorem 4 cases and why it fails for these' },
          { id: 'pdf-daa-u2-t7', priority: 'HIGH', ref: 'Q13', title: 'Huffman tree A40,B30,C20,D10; encode ABCDAB; bits and average length; optimality' },
          { id: 'pdf-daa-u2-t8', priority: 'HIGH', ref: 'Q14', title: 'Dijkstra on A-F graph from A; 3-vertex negative-edge counterexample; alternative algorithm' },
          { id: 'pdf-daa-u2-t9', priority: 'HIGH', ref: 'Q15 · 4 mid-terms', title: 'Fractional knapsack (capacity 30, practice 50): ratio sort, exchange-argument proof' },
          { id: 'pdf-daa-u2-t10', priority: 'HIGH', ref: 'Q18', title: 'Quicksort trace (last-element pivot) on [42,18,35,7,26,51,13] with recurrences' },
          { id: 'pdf-daa-u2-t11', priority: 'REVISE', ref: 'Q28-Q30, Q32', title: 'Prim from A (pseudocode, 3 complexities: matrix O(V²), heap O(E log V)); MST on A-I graph + equal-weight edges; Merge sort + MERGE trace [38,27,43,3,9,82,10]; BST from preorder 15,10,12,11,20,18,16,19' }
        ]
      },
      {
        id: 'pdf-daa-u3',
        unitNumber: 3,
        title: 'Unit III · Search Techniques, Backtracking & B&B',
        topics: [
          { id: 'pdf-daa-u3-t1', priority: 'MUST', ref: 'Q1 · both end-sems', title: 'TSP by Branch & Bound: 5-city matrix, row/column reduction, lower bound, state-space tree, pruning (×), optimal tour; also practise 4-city' },
          { id: 'pdf-daa-u3-t2', priority: 'MUST', ref: 'Q6 · both end-sems', title: 'DFS + BFS pseudocode; DFS from vertex 4 on 8-vertex graph (ascending neighbours); DFS tree with tree/back edges; O(V+E); when BFS is better' },
          { id: 'pdf-daa-u3-t3', priority: 'HIGH', ref: 'Q17', title: 'Robot maze DFS (rooms 1-10): reachability, first path, complexity, is backtracking needed' },
          { id: 'pdf-daa-u3-t4', priority: 'HIGH', ref: 'Q16', title: "Open vs closed Knight's tour; knight moves from (3,3) on 5x5; open-tour sequence" },
          { id: 'pdf-daa-u3-t5', priority: 'HIGH', ref: 'Q22', title: '4-Queens state-space tree with pruned nodes, all solutions, extension to 8-Queens (faculty-highlighted, never asked)' },
          { id: 'pdf-daa-u3-t6', priority: 'REVISE', ref: 'Q27', title: "Ravi's delivery route (B&B on A,B,C,D distances)" },
          { id: 'pdf-daa-u3-t7', priority: 'REVISE', ref: 'Q35, Q36', title: '15-puzzle cost ĉ(x)=f(x)+g(x); Las Vegas vs Monte Carlo; randomised Quicksort; card shuffle (never asked)' }
        ]
      },
      {
        id: 'pdf-daa-u4',
        unitNumber: 4,
        title: 'Unit IV · String Matching & Amortized Analysis',
        topics: [
          { id: 'pdf-daa-u4-t1', priority: 'MUST', ref: 'Q4 · 2025', title: 'KMP on T=ABABCABCABABABD, P=ABABD: LPS array, step trace, O(n+m), main idea' },
          { id: 'pdf-daa-u4-t2', priority: 'MUST', ref: 'Q5 · 2024', title: 'Boyer-Moore bad-match table + comparisons/shifts for FLOOD in THISYEARTHEREWASAFLOOD' },
          { id: 'pdf-daa-u4-t3', priority: 'HIGH', ref: 'Q23', title: 'Amortized analysis: aggregate, accounting, potential; stack MULTIPOP; k-bit binary counter; O(1) amortized (faculty-highlighted, never asked)' },
          { id: 'pdf-daa-u4-t4', priority: 'REVISE', ref: 'Q37-Q39', title: 'Brute force vs KMP vs Boyer-Moore comparison; hiring problem O(ln n); ski-rental 2-competitive' }
        ]
      },
      {
        id: 'pdf-daa-u5',
        unitNumber: 5,
        title: 'Unit V · NP Problems',
        topics: [
          { id: 'pdf-daa-u5-t1', priority: 'MUST', ref: 'Q2 · both end-sems', title: 'P, NP, NP-Complete, NP-Hard: definitions, examples, hierarchy diagram (assume P ≠ NP)' },
          { id: 'pdf-daa-u5-t2', priority: 'MUST', ref: 'Q3 · 2024', title: 'CLIQUE is in NP + reduction from 3-SAT' },
          { id: 'pdf-daa-u5-t3', priority: 'HIGH', ref: 'Q24', title: 'SAT in NP; satisfiability of a 3-clause formula; clause splitting; why 3-SAT is NP-Complete (never asked)' },
          { id: 'pdf-daa-u5-t4', priority: 'HIGH', ref: 'Q25', title: 'Vertex Cover NP-Complete; 2-approximation via maximal matching; apply to A-F graph (never asked)' },
          { id: 'pdf-daa-u5-t5', priority: 'HIGH', ref: 'Q26', title: 'Set Cover NP-Complete; greedy on U={1..7} with S1-S5; approximation ratio (never asked)' },
          { id: 'pdf-daa-u5-t6', priority: 'REVISE', ref: 'Q34', title: 'TSP decision version in NP and NP-Hard; MST-based 2-approximation for metric TSP' }
        ]
      }
    ]
  },
  de: {
    courseCode: 'CSE 207',
    subjectTitle: 'Digital Electronics',
    examTrend: '50M, 3h. Section A: 4×5M compulsory. Section B: 3×10M with OR. Units III & IV carry 25-30M; Unit V has greater weightage. Sequential-circuit analysis in all 3 end-sems; multiplexer in all 3 end-sems; K-map & Boolean laws almost every exam.',
    units: [
      {
        id: 'pdf-de-u1',
        unitNumber: 1,
        title: 'Unit 1 · Boolean Algebra, K-Maps & Codes',
        topics: [
          { id: 'pdf-de-u1-t1', priority: 'MUST', ref: 'Q1 · 6 exams', title: "4-variable K-map SOP with don't-cares F=Σm(0,6,8,13,14)+d(2,4,10)" },
          { id: 'pdf-de-u1-t2', priority: 'MUST', ref: 'Q2, Q32', title: '4-variable K-map POS F=ΠM(1,3,6,9,11,12,14); implicants, prime and essential prime implicants' },
          { id: 'pdf-de-u1-t3', priority: 'MUST', ref: 'Q3, Q33, Q35, Q38 · 8 of 9 exams', title: "Simplify ABC+A'B+ABC' and X'YZ+YZ using Boolean laws / De Morgan; canonical SOP; verify identities" },
          { id: 'pdf-de-u1-t4', priority: 'MUST', ref: 'Q4 · 5 exams', title: "2's complement subtraction (10011-10010) and (1001-110101): carry/sign, end-around carry" },
          { id: 'pdf-de-u1-t5', priority: 'HIGH', ref: 'Q31, Q34', title: "K-map Σ(1,3,4,5,10,11,12,13,14,15); 5-variable K-map with don't-cares + circuit" },
          { id: 'pdf-de-u1-t6', priority: 'HIGH', ref: 'Q36, Q37', title: 'BCD addition (1234+4666, add 0110); 45 decimal to binary and Gray; Binary ↔ Gray' },
          { id: 'pdf-de-u1-t7', priority: 'REVISE', ref: 'Q56-Q58, Q69', title: "Gate circuit for AB+A'C+BC; XOR using only NOR; identify G1, G2 for Y=AB+C'D'; BCD, Excess-3, 2421 code tables" }
        ]
      },
      {
        id: 'pdf-de-u2',
        unitNumber: 2,
        title: 'Unit 2 · Combinational Circuits',
        topics: [
          { id: 'pdf-de-u2-t1', priority: 'MUST', ref: 'Q5, Q6, Q7', title: 'Full adder (truth table, Sum/Carry, two half adders + OR); 4-bit adder/subtractor (XOR mode control M); full subtractor' },
          { id: 'pdf-de-u2-t2', priority: 'MUST', ref: 'Q8, Q39-Q40', title: '2-bit magnitude comparator, simplified A>B expression; 3-bit and 4-bit comparators' },
          { id: 'pdf-de-u2-t3', priority: 'MUST', ref: 'Q21, Q25', title: '4-bit carry look-ahead adder (Gi=AiBi, Pi=Ai⊕Bi, carries, sum) 10M; BCD adder (Cout = K + Z8Z4 + Z8Z2, add 0110)' },
          { id: 'pdf-de-u2-t4', priority: 'MUST', ref: 'Q22-Q24 · all 3 end-sems', title: '8×1 mux for Σm(1,3,4,11,12,13,14,15); 4:1 mux for XNOR of C,D; 16×1 from 4×1 and 2×1 muxes' },
          { id: 'pdf-de-u2-t5', priority: 'HIGH', ref: 'Q41-Q43', title: '8-to-3 encoder; 4×2 priority encoder (D3>D2>D1>D0); X,Y,Z to A,B,C plus-2/minus-2 circuit' },
          { id: 'pdf-de-u2-t6', priority: 'REVISE', ref: 'Q64', title: '3:8 decoder from 2:4 decoders; decoder as demultiplexer' }
        ]
      },
      {
        id: 'pdf-de-u3',
        unitNumber: 3,
        title: 'Unit 3 · Synchronous Sequential Circuits & Flip-Flops',
        topics: [
          { id: 'pdf-de-u3-t1', priority: 'MUST', ref: 'Q9, Q10 · all 3 end-sems', title: 'Analyse two-D-FF circuit (D_A, D_B, y): flip-flop input equations, next-state equations, state table, state diagram (10M); single D FF with D = x⊕y⊕A' },
          { id: 'pdf-de-u3-t2', priority: 'MUST', ref: 'Q11, Q47', title: 'D flip-flop to T flip-flop: excitation table, equation, circuit; also JK → D' },
          { id: 'pdf-de-u3-t3', priority: 'MUST', ref: 'Q12, Q46', title: 'Race-around condition in JK FF (J=K=1, clock pulse wider than propagation delay): when it occurs, two remedies; master-slave JK (NAND diagram)' },
          { id: 'pdf-de-u3-t4', priority: 'MUST', ref: 'Q13, Q14', title: "Waveforms: SR FF Q, Q' for given S, R (10M); JK master-slave Qm and Qs for given J, K" },
          { id: 'pdf-de-u3-t5', priority: 'HIGH', ref: 'Q44, Q45', title: 'Truth, characteristic and excitation tables + characteristic equations (K-map) of SR, JK, D, T; SR latch vs SR flip-flop' },
          { id: 'pdf-de-u3-t6', priority: 'HIGH', ref: 'Q48', title: 'Two D FFs for sequence 00-01-11-10-00 (state table + state diagram)' },
          { id: 'pdf-de-u3-t7', priority: 'REVISE', ref: 'Q59, Q60', title: 'JK from SR, T from SR; JK from D FF + 2:1 mux + inverter' }
        ]
      },
      {
        id: 'pdf-de-u4',
        unitNumber: 4,
        title: 'Unit 4 · Registers & Counters',
        topics: [
          { id: 'pdf-de-u4-t1', priority: 'MUST', ref: 'Q15, Q51', title: '4-bit universal shift register with mode table (hold, shift right, shift left, parallel load); SISO/SIPO/PISO/PIPO' },
          { id: 'pdf-de-u4-t2', priority: 'MUST', ref: 'Q16-Q18', title: 'Synchronous vs asynchronous counters; BCD (MOD-10) ripple counter with NAND reset + timing diagram; MOD-10 synchronous with JK (state/excitation, K-maps); 3-bit synchronous with T FFs' },
          { id: 'pdf-de-u4-t3', priority: 'MUST', ref: 'Q19, Q20', title: 'Trace XOR-feedback shift registers: 4-bit 1010 with bit2⊕(bit3⊕bit4), clocks to return to 1010; five-D-FF register (tap1⊕tap4) after 2 clocks' },
          { id: 'pdf-de-u4-t4', priority: 'HIGH', ref: 'Q49, Q50, Q63', title: "3-bit counter 000,001,011,010,100,110 with D FFs (101,111 don't care); 4-bit Johnson counter (2n states, unused states); 3-bit ring counter" },
          { id: 'pdf-de-u4-t5', priority: 'REVISE', ref: 'Q61, Q62', title: '4-bit up/down ripple counter; MOD-6 synchronous + output frequency for 12 MHz clock' }
        ]
      },
      {
        id: 'pdf-de-u5',
        unitNumber: 5,
        title: 'Unit 5 · Memory Devices & Programmable Logic (greater weightage)',
        topics: [
          { id: 'pdf-de-u5-t1', priority: 'MUST', ref: 'Q26, Q27', title: 'PLA for F1=Σm(0,1,2,4), F2=Σm(0,5,6,7) with programming table; PAL for X, Y, Z (fuse-map)' },
          { id: 'pdf-de-u5-t2', priority: 'MUST', ref: 'Q28-Q30', title: 'ROM types (mask, PROM, EPROM, EEPROM, EAPROM); classification of PLDs; FPGA with block diagram (3-way choice in 2024)' },
          { id: 'pdf-de-u5-t3', priority: 'HIGH', ref: 'Q52-Q55', title: 'ROM giving square of a 3-bit number (size + programming); 32×4 ROM using 5:32 decoder + OR array; 4×4 RAM with binary cell read/write; compare PROM, PAL, PLA' },
          { id: 'pdf-de-u5-t4', priority: 'REVISE', ref: 'Q65-Q68', title: 'SRAM vs DRAM cells; RAM organisation; 64×8 ROM from 32×4 ROMs; classification of semiconductor memories' }
        ]
      }
    ]
  },
  dm: {
    courseCode: 'CSE 203',
    subjectTitle: 'Discrete Mathematics',
    examTrend: 'Latest end-sem: any 5 of 7, 10M each, each question has 2-3 parts of 3-7M. Linear recurrence, pigeonhole, bit-string counting and handshaking appeared in all 3 end-sems. Mid-terms repeat set proofs, function properties, induction.',
    units: [
      {
        id: 'pdf-dm-u1',
        unitNumber: 1,
        title: 'Unit I · Logic, Quantifiers & Proofs',
        topics: [
          { id: 'pdf-dm-u1-t1', priority: 'MUST', ref: 'Q6 · 4 exams', title: 'Negate 5 quantified statements (no negation before a quantifier); ¬∀x∃y P(x,y) ≡ ∃x∀y ¬P(x,y); ¬(p→q) ≡ p∧¬q' },
          { id: 'pdf-dm-u1-t2', priority: 'MUST', ref: 'Q8, Q9', title: 'Validity of the security-system argument (p,q,r,s) and p∧q / s→¬p argument using rules of inference; truth-table row count 2ⁿ' },
          { id: 'pdf-dm-u1-t3', priority: 'MUST', ref: 'Q21', title: "Translate Ex Ay P(x,y), Ax Ey P(x,y), Ax Ay ¬P(x,y) into English ('x helps y')" },
          { id: 'pdf-dm-u1-t4', priority: 'MUST', ref: 'Q3', title: 'Contrapositive proof: if n²+2n is odd then n is odd (identical Sep 2024 & Dec 2025)' },
          { id: 'pdf-dm-u1-t5', priority: 'HIGH', ref: 'Q39, Q32', title: 'Parity proofs: 3n+2 odd ⇒ n odd; n even iff 5n+10 even' },
          { id: 'pdf-dm-u1-t6', priority: 'HIGH', ref: 'Q33, Q34, Q40', title: 'Logical equivalences (p↔q, ¬(p↔q) ≡ ¬p↔q); truth table (p∨q)→(p∧q); a|bc proposition; nested quantifiers about reals' },
          { id: 'pdf-dm-u1-t7', priority: 'REVISE', ref: 'Q41-Q45', title: 'Negation of P(v1,v2); converse/contrapositive/inverse (3 statements); ¬(p∨q) check; 10 nested statements; irrational x ⇒ x² irrational' }
        ]
      },
      {
        id: 'pdf-dm-u2',
        unitNumber: 2,
        title: 'Unit II · Sets, Functions & Induction',
        topics: [
          { id: 'pdf-dm-u2-t1', priority: 'MUST', ref: 'Q19 · 3 mid-terms', title: 'Set identities without Venn: A\\(A\\B)=A∩B; A-(A∩B)=A-B; symmetric difference' },
          { id: 'pdf-dm-u2-t2', priority: 'MUST', ref: 'Q4', title: 'Inclusion-exclusion: 100 students, 45 cricket, 15 both, how many only football (identical Dec 2024 & Dec 2025)' },
          { id: 'pdf-dm-u2-t3', priority: 'MUST', ref: 'Q5 · 3 exams', title: 'Induction: 1·2+2·3+...+n(n+1)=n(n+1)(n+2)/3' },
          { id: 'pdf-dm-u2-t4', priority: 'MUST', ref: 'Q20 · 4 mid-terms', title: 'Injective or not: sin x+1, |x-1|, x² on Z; range of ceil(x/3) on S' },
          { id: 'pdf-dm-u2-t5', priority: 'HIGH', ref: 'Q26, Q27', title: 'Induction: 1²+3²+...+(2n+1)²; 1·1!+...+n·n! = (n+1)!-1' },
          { id: 'pdf-dm-u2-t6', priority: 'HIGH', ref: 'Q22-Q25, Q38', title: 'Surjectivity of f(x,y)=3x+4y; range/injectivity of g∘f; (A∪B)∩(B∪C)=∅; A⊆B, B⊆C\\A; intersection of intervals [-i,i]' },
          { id: 'pdf-dm-u2-t7', priority: 'REVISE', ref: 'Q46, Q47', title: 'Power set of f⁻¹(0) for the 5-factor polynomial; injective functions 3→5 [P(n,m)]; onto functions on 7-element set; bijective (n!)' }
        ]
      },
      {
        id: 'pdf-dm-u3',
        unitNumber: 3,
        title: 'Unit III · Number Theory & Congruences',
        topics: [
          { id: 'pdf-dm-u3-t1', priority: 'MUST', ref: 'Q10-Q12', title: '13x≡1 (mod 101) then 13x≡7; 5x≡2 (mod 7); inverse of 5 mod 7 (extended Euclid)' },
          { id: 'pdf-dm-u3-t2', priority: 'MUST', ref: 'Q13, Q14', title: 'GCD & LCM of 2310, 3300 (prime factors + Euclid); gcd=7, lcm=56 ⇒ ab; remainder of a+b mod 17 for a=17x+5, b=17x+12' },
          { id: 'pdf-dm-u3-t3', priority: 'HIGH', ref: 'Q28, Q29, Q35, Q37', title: 'CRT: x≡3 (mod 2), 2 (mod 5), 5 (mod 7); 18¹⁰⁰ mod 13 (Fermat); octal 247 to binary; is 143 prime' },
          { id: 'pdf-dm-u3-t4', priority: 'HIGH', ref: 'Q31', title: 'Prove n⁵-n divisible by 30' },
          { id: 'pdf-dm-u3-t5', priority: 'REVISE', ref: 'Q48-Q51', title: 'a|b and a|c ⇒ a|(mb+nc); a≡b mod m ⇒ ac≡bc; quotient/remainder with negatives; count x<p³ with gcd(x,p²)=1' }
        ]
      },
      {
        id: 'pdf-dm-u4',
        unitNumber: 4,
        title: 'Unit IV · Counting & Recurrences',
        topics: [
          { id: 'pdf-dm-u4-t1', priority: 'MUST', ref: 'Q1 · all 3 end-sems', title: 'Linear recurrences: a(n)-5a(n-1)+6a(n-2)=0 (a0=1,a1=4); a(n)=a(n-1)+2a(n-2) (a0=2,a1=7); Fibonacci x(n); distinct and repeated roots' },
          { id: 'pdf-dm-u4-t2', priority: 'MUST', ref: 'Q2 · all 3 end-sems', title: 'Pigeonhole: 7 baskets/7 colours at least 5 same; socks pair; remainders mod 7; generalized ⌈N/k⌉' },
          { id: 'pdf-dm-u4-t3', priority: 'MUST', ref: 'Q15 · all 3 end-sems', title: 'Bit strings length 10 with ≥2 consecutive 1s (complement rule 2ⁿ - F(n+2)); length 4 without two consecutive 1s (tree diagram)' },
          { id: 'pdf-dm-u4-t4', priority: 'MUST', ref: 'Q16', title: 'Permutations of ONOMATOPOEIA with M, N, T together; ABCDEFG containing AB' },
          { id: 'pdf-dm-u4-t5', priority: 'HIGH', ref: 'Q30', title: 'Coefficient of x¹²y¹³ in (2x-3y)²⁵' },
          { id: 'pdf-dm-u4-t6', priority: 'REVISE', ref: 'Q52, Q53', title: '7-digit 0/1 integers with leading 1 not divisible by 3; 3×3 matrices with a11=a22≠a33' }
        ]
      },
      {
        id: 'pdf-dm-u5',
        unitNumber: 5,
        title: 'Unit V · Graph Theory',
        topics: [
          { id: 'pdf-dm-u5-t1', priority: 'MUST', ref: 'Q7 · all 3 end-sems', title: 'Handshaking: 15 vertices each degree 5; 7 edges and 21 vertices must be complete; degrees 2,2,1; even number of odd-degree vertices' },
          { id: 'pdf-dm-u5-t2', priority: 'MUST', ref: 'Q17', title: 'Two non-isomorphic simple graphs with 5 vertices, 5 edges (also all graphs on 3 vertices; non-isomorphic bipartite)' },
          { id: 'pdf-dm-u5-t3', priority: 'MUST', ref: 'Q18', title: 'Bipartite graph V={v1,v2,v3}, W={w1,w2}: adjacency matrix and its rank' },
          { id: 'pdf-dm-u5-t4', priority: 'HIGH', ref: 'Q36', title: 'Graph G (a-f): vertices, edges, degrees, isolated (deg 0) and pendant (deg 1) vertices' },
          { id: 'pdf-dm-u5-t5', priority: 'REVISE', ref: 'Q54', title: 'Disconnected simple graph with 5 vertices and 6 edges; paths of length k; Euler/Hamilton conditions' },
          { id: 'pdf-dm-u5-t6', priority: 'REVISE', ref: 'Textbook', title: 'Trees, Spanning Trees, Minimal Spanning Trees (5.2) and Shortest Paths (5.5): no question in kits, study from textbook' }
        ]
      }
    ]
  },
  java: {
    courseCode: 'CSE 213',
    subjectTitle: 'Advanced Java Programming',
    examTrend: '10×1M compulsory + 4×5M (any 4 of 5) + 2×10M (any 2 of 4); a 5M question may be extended to 10M. Past papers cover Units 1-3 only: Units 4-5 and Event Handling are syllabus-based.',
    units: [
      {
        id: 'pdf-java-u1',
        unitNumber: 1,
        title: 'Unit 1 · Java OOP, Interfaces & Packages',
        topics: [
          { id: 'pdf-java-u1-t1', priority: 'MUST', ref: 'Q1, Q6, Q8 · 5 papers', title: 'final keyword (variable, method, class) with examples; static (variables, methods) vs final; this and this() constructor chaining' },
          { id: 'pdf-java-u1-t2', priority: 'MUST', ref: 'Q2 · 5 papers', title: '1-D/2-D arrays (declare, create, initialise); marks of 5 students + total; data types/variable types' },
          { id: 'pdf-java-u1-t3', priority: 'MUST', ref: 'Q7 · 3 papers', title: 'Implicit vs explicit type conversion; cast float/double to int showing data loss' },
          { id: 'pdf-java-u1-t4', priority: 'MUST', ref: 'Q9, Q11 · 3 papers', title: 'Abstract class BankAccount (deposit, withdraw) + SavingsAccount, CurrentAccount, dynamic method dispatch; abstract class vs interface' },
          { id: 'pdf-java-u1-t5', priority: 'HIGH', ref: 'Q10 · Oct 2026', title: 'Interfaces Printer & Scanner with default showStatus(), SmartMachine resolving ambiguity via InterfaceName.super.method(); interface static/private methods; Phone from MobilePhone + SmartPhone' },
          { id: 'pdf-java-u1-t6', priority: 'HIGH', ref: 'Q12, Q19', title: 'Multilevel inheritance Person > Employee > Manager with super; command-line args (compile/run, main signature, palindrome/sum)' },
          { id: 'pdf-java-u1-t7', priority: 'HIGH', ref: 'Q13-Q15, Q18', title: 'Packages + 4-tier access specifier table; constructor + types; encapsulation example; Java features, platform independence, JDK/JRE/JVM, bytecode; POP vs OOP' },
          { id: 'pdf-java-u1-t8', priority: 'HIGH', ref: 'Q20 · Oct 2026', title: 'Analyse Account / SavingsAccount code: relationship, compile error with private balance, fix' },
          { id: 'pdf-java-u1-t9', priority: 'REVISE', ref: 'Q39', title: 'Inheritance types (single, multilevel, hierarchical) and why no multiple inheritance via classes' }
        ]
      },
      {
        id: 'pdf-java-u2',
        unitNumber: 2,
        title: 'Unit 2 · Polymorphism & Exception Handling',
        topics: [
          { id: 'pdf-java-u2-t1', priority: 'MUST', ref: 'Q3 · 5 papers', title: 'Constructor overloading scenario (name; name+roll; name+roll+course); Book, Car, Employee variants' },
          { id: 'pdf-java-u2-t2', priority: 'MUST', ref: 'Q4 · 4 papers', title: 'Method overloading vs overriding; can overloading change only the return type? (no)' },
          { id: 'pdf-java-u2-t3', priority: 'MUST', ref: 'Q5 · 4 papers', title: 'Overloaded methods: Calculator (2 int, 3 int, 2 double), Area, division with exception, overloading + overriding together' },
          { id: 'pdf-java-u2-t4', priority: 'HIGH', ref: 'Q17, Q23, Q24', title: 'Divide + array index with try and multiple catch; catch-order compile error (Exception before ArrayIndexOutOfBounds); why handle exceptions' },
          { id: 'pdf-java-u2-t5', priority: 'HIGH', ref: 'Q25, Q26', title: 'User-defined exceptions: abstract BankAccount + InsufficientBalanceException; TrainReservation with InvalidBookingException and NoTicketsAvailableException (3 outcomes)' },
          { id: 'pdf-java-u2-t6', priority: 'HIGH', ref: 'Q16, Q27-Q30', title: 'try/catch/finally; throw vs throws; exception hierarchy diagram (Throwable > Error / Exception > RuntimeException), checked vs unchecked; dynamic dispatch; polymorphism types; overloaded Statistics with command-line input' },
          { id: 'pdf-java-u2-t7', priority: 'HIGH', ref: 'Q31, 1-mark drill', title: 'Overload-resolution traps: widening int→long, varargs lowest priority, compile-time reference-type binding vs runtime dispatch' },
          { id: 'pdf-java-u2-t8', priority: 'REVISE', ref: 'Q38', title: 'Method overriding rules; uncaught exceptions and default handler; nested try' }
        ]
      },
      {
        id: 'pdf-java-u3',
        unitNumber: 3,
        title: 'Unit 3 · Multithreading, I/O & Event Handling',
        topics: [
          { id: 'pdf-java-u3-t1', priority: 'HIGH', ref: 'Q21, Q40 · Oct 2026', title: 'Multiple threads by extending Thread, concurrent execution; Thread vs Runnable; start() vs run()' },
          { id: 'pdf-java-u3-t2', priority: 'HIGH', ref: 'Q22 · Oct 2026', title: 'Thread life cycle diagram: NEW, RUNNABLE, BLOCKED, WAITING, TIMED_WAITING, TERMINATED with labelled transitions' },
          { id: 'pdf-java-u3-t3', priority: 'HIGH', ref: 'Q42, Q43', title: 'Byte-stream file read/copy with FileInputStream + FileOutputStream (try-with-resources); trace buffered FileReader/FileWriter' },
          { id: 'pdf-java-u3-t4', priority: 'REVISE', ref: 'Q41', title: 'Thread priorities; synchronized counter; producer-consumer with wait()/notify()' },
          { id: 'pdf-java-u3-t5', priority: 'REVISE', ref: 'Q49, Q50', title: 'Delegation event model diagram; KeyListener program; ActionEvent/KeyEvent/MouseEvent listeners; adapter classes (no past-paper history)' }
        ]
      },
      {
        id: 'pdf-java-u4',
        unitNumber: 4,
        title: 'Unit 4 · JDBC & Collections (no past-paper history)',
        topics: [
          { id: 'pdf-java-u4-t1', priority: 'HIGH', ref: 'Q44, Q45', title: 'JDBC with SQLite: 6 steps (URL jdbc:sqlite:test.db, DriverManager.getConnection, PreparedStatement, executeQuery vs executeUpdate, ResultSet); CRUD on STUDENT table' },
          { id: 'pdf-java-u4-t2', priority: 'HIGH', ref: 'Q46, Q47', title: 'Collections hierarchy (Iterable > Collection > List/Set; Map separate); ArrayList add/remove/search + Iterator; HashMap student marks program' },
          { id: 'pdf-java-u4-t3', priority: 'REVISE', ref: 'Q48', title: 'HashMap vs Hashtable; HashSet vs TreeSet; ArrayList vs LinkedList vs Vector; Collections.sort()/binarySearch() behaviour' }
        ]
      },
      {
        id: 'pdf-java-u5',
        unitNumber: 5,
        title: 'Unit 5 · Generics & JavaFX (no past-paper history)',
        topics: [
          { id: 'pdf-java-u5-t1', priority: 'REVISE', ref: 'Q51, Q52', title: 'Generic class Box<T>, Pair<K,V>; bounded method <T extends Comparable<T>>; wildcards (?, ? extends T, ? super T); why primitives cannot be type arguments' },
          { id: 'pdf-java-u5-t2', priority: 'REVISE', ref: 'Q53-Q55', title: 'JavaFX skeleton (extends Application, start(Stage), Scene, launch()) with Label + Button; TextField/RadioButton/ComboBox/ListView; MenuBar + ToolBar' }
        ]
      },
      {
        id: 'pdf-java-u6',
        unitNumber: 6,
        title: '1-Mark Drill (10×1 section)',
        topics: [
          { id: 'pdf-java-u6-t1', priority: 'HIGH', ref: 'Q31-Q37', title: 'Output/choose: varargs overload; catch block at line n1; nested try with multi-catch rethrow; switch with final x fall-through; interface default/static/private; thread states; FileInputStream→FileOutputStream copy' },
          { id: 'pdf-java-u6-t2', priority: 'REVISE', ref: 'Part 2 bank', title: 'int vs long overload (0b1101_1010); Animal/Dog overload by reference type; arrow-label switch; String vs StringBuilder indexOf; user-defined exception hierarchy; FileReader buffer; PreparedStatement update count; Collections.binarySearch; Math.round ternary' }
        ]
      }
    ]
  }
};

/**
 * Resolve PDF-extracted unit-wise Todos for a given subject ID, code, or title.
 * Returns a fresh cloned array of units ready for workspace persistence.
 */
export const getPdfUnitTodosForSubject = (subjectId = '', subjectCode = '', title = '') => {
  const idLower = (subjectId || '').toLowerCase();
  const codeLower = (subjectCode || '').toLowerCase();
  const titleLower = (title || '').toLowerCase();

  let matchedKey = null;
  if (PDF_UNIT_TODOS_DATA[idLower]) {
    matchedKey = idLower;
  } else if (PDF_UNIT_TODOS_DATA[codeLower]) {
    matchedKey = codeLower;
  } else if (titleLower.includes('c++') || titleLower.includes('cpp') || titleLower.includes('object-oriented') || titleLower.includes('cse 202')) {
    matchedKey = 'cpp';
  } else if (titleLower.includes('algorithm') || titleLower.includes('daa') || titleLower.includes('cse 204')) {
    matchedKey = 'daa';
  } else if (titleLower.includes('digital electronics') || titleLower.includes('cse 207')) {
    matchedKey = 'de';
  } else if (titleLower.includes('discrete math') || titleLower.includes('cse 203')) {
    matchedKey = 'dm';
  } else if (titleLower.includes('java') || titleLower.includes('cse 213')) {
    matchedKey = 'java';
  }

  if (!matchedKey) return [];

  const source = PDF_UNIT_TODOS_DATA[matchedKey];
  return (source.units || []).map((unit) => ({
    id: unit.id,
    unitNumber: unit.unitNumber,
    title: unit.title,
    topics: (unit.topics || []).map((t) => ({
      id: t.id,
      title: t.title,
      priority: t.priority || 'REVISE',
      ref: t.ref || '',
      done: false,
      note: '',
      isCustom: false,
      subtopics: []
    }))
  }));
};

/**
 * Calculate dynamic Unit-wise and Subject-level progress for Unit Todos
 */
export const calculateUnitTodosMetrics = (unitTodos = []) => {
  let totalTopics = 0;
  let completedTopics = 0;

  const unitMetrics = (unitTodos || []).map((unit) => {
    const topics = unit.topics || [];
    const total = topics.length;
    const completed = topics.filter(t => Boolean(t.done)).length;
    const remaining = total - completed;
    const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

    totalTopics += total;
    completedTopics += completed;

    return {
      unitId: unit.id,
      unitNumber: unit.unitNumber,
      title: unit.title,
      total,
      completed,
      remaining,
      percentage
    };
  });

  const remainingTopics = totalTopics - completedTopics;
  const overallPercentage = totalTopics > 0 ? Math.round((completedTopics / totalTopics) * 100) : 0;

  return {
    totalTopics,
    completedTopics,
    remainingTopics,
    overallPercentage,
    unitMetrics
  };
};

/**
 * Calculate progress metrics for a semester workspace
 */
export const calculateSemesterMetrics = (roadmaps = []) => {
  let totalTopics = 0;
  let completedTopics = 0;
  let inProgressTopics = 0;
  let notStartedTopics = 0;

  const unitMetrics = (roadmaps || []).map((rm) => {
    let unitTotal = 0;
    let unitCompleted = 0;
    let unitInProgress = 0;

    (rm.topics || []).forEach((t) => {
      // If topic has subtopics, calculate from subtopics or topic status
      if (t.subtopics && t.subtopics.length > 0) {
        t.subtopics.forEach((st) => {
          unitTotal++;
          if (st.status === 'completed' || st.done) {
            unitCompleted++;
          } else if (st.status === 'in_progress') {
            unitInProgress++;
          }
        });
      } else {
        unitTotal++;
        if (t.status === 'completed' || t.done) {
          unitCompleted++;
        } else if (t.status === 'in_progress') {
          unitInProgress++;
        }
      }
    });

    totalTopics += unitTotal;
    completedTopics += unitCompleted;
    inProgressTopics += unitInProgress;

    const unitPercentage = unitTotal > 0 ? Math.round((unitCompleted / unitTotal) * 100) : 0;
    return {
      unitId: rm.id,
      unitTitle: rm.title,
      unitNumber: rm.unitNumber,
      total: unitTotal,
      completed: unitCompleted,
      inProgress: unitInProgress,
      remaining: unitTotal - unitCompleted,
      percentage: unitPercentage
    };
  });

  notStartedTopics = Math.max(0, totalTopics - completedTopics - inProgressTopics);
  const overallPercentage = totalTopics > 0 ? Math.round((completedTopics / totalTopics) * 100) : 0;

  return {
    totalTopics,
    completedTopics,
    inProgressTopics,
    notStartedTopics,
    remainingTopics: totalTopics - completedTopics,
    overallPercentage,
    unitMetrics
  };
};
