import React, { createContext, useState, useEffect, useRef, useCallback } from 'react';
import { auth, db, googleProvider } from '../firebase';
import { 
  onAuthStateChanged, 
  signOut, 
  signInWithPopup, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  sendPasswordResetEmail, 
  EmailAuthProvider, 
  linkWithCredential, 
  updatePassword 
} from 'firebase/auth';
import { 
  doc, 
  collection, 
  query, 
  where, 
  onSnapshot, 
  setDoc, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  getDoc, 
  getDocs,
  orderBy,
  writeBatch
} from 'firebase/firestore';


import { normalizeRoadmapData } from '../utils/roadmapLayout';
import { SQL_DEFAULT_ROADMAP_DATA } from '../data/sqlCentralStore';
import { autoDetectSavedType, generateDefaultTitle, extractDomain, calculateExpiryIso } from '../utils/savedUtils';

export const TaskContext = createContext();

const todayStr = new Date().toISOString().split('T')[0];
const tomorrowStr = new Date(Date.now() + 86400000).toISOString().split('T')[0];
const yesterdayStr = new Date(Date.now() - 86400000).toISOString().split('T')[0];


// ROADMAP GENERATOR HELPER

export const getDefaultRoadmapForCategory = (cat) => {
  if (cat === 'SQL' || cat === 'sql' || cat === 'SQL Learning Roadmap' || cat === 'SQL Master Learning Roadmap' || cat === 'SQL Database') {
    return {
      id: `sql-${Date.now()}`,
      title: 'SQL Master Learning Roadmap',
      category: 'SQL',
      topics: SQL_DEFAULT_ROADMAP_DATA.tracks.map((track, trackIdx) => ({
        id: track.id,
        title: `TRACK ${track.number} — ${track.title}`,
        badge: track.badge,
        desc: track.desc,
        expanded: trackIdx === 0,
        subtopics: track.topics.flatMap((top, topIdx) => 
          top.subtopics.map((sub, subIdx) => ({
            id: `sub-${track.id}-${topIdx}-${subIdx}`,
            title: `${top.name} — ${sub}`,
            done: false
          }))
        )
      }))
    };
  }

  if (cat === 'JavaScript' || cat === 'JavaScript Complete Mindmap') {
    return {
      id: `javascript-${Date.now()}`,
      title: 'JavaScript Complete Mindmap',
      topics: [
        {
          id: 'js-basics',
          title: '1️⃣ Basics (Foundation)',
          expanded: true,
          subtopics: [
            { id: 'js-basics-1', title: 'What is JavaScript?', done: false },
            { id: 'js-basics-2', title: 'How JS works in browser', done: false },
            { id: 'js-basics-3', title: 'Internal vs External JS', done: false },
            { id: 'js-basics-4', title: 'console.log()', done: false },
            { id: 'js-basics-5', title: 'Comments', done: false },
            { id: 'js-basics-6', title: 'Variables', done: false },
            { id: 'js-basics-7', title: 'var', done: false },
            { id: 'js-basics-8', title: 'let', done: false },
            { id: 'js-basics-9', title: 'const', done: false },
            { id: 'js-basics-10', title: 'Data Types', done: false },
            { id: 'js-basics-11', title: 'String', done: false },
            { id: 'js-basics-12', title: 'Number', done: false },
            { id: 'js-basics-13', title: 'Boolean', done: false },
            { id: 'js-basics-14', title: 'Null', done: false },
            { id: 'js-basics-15', title: 'Undefined', done: false },
            { id: 'js-basics-16', title: 'BigInt', done: false },
            { id: 'js-basics-17', title: 'Symbol', done: false },
            { id: 'js-basics-18', title: 'Type Conversion', done: false },
            { id: 'js-basics-19', title: 'Operators', done: false },
            { id: 'js-basics-20', title: 'Arithmetic', done: false },
            { id: 'js-basics-21', title: 'Comparison', done: false },
            { id: 'js-basics-22', title: 'Logical', done: false },
            { id: 'js-basics-23', title: 'Assignment', done: false },
            { id: 'js-basics-24', title: 'Ternary', done: false }
          ]
        },
        {
          id: 'js-control',
          title: '2️⃣ Control Flow',
          expanded: false,
          subtopics: [
            { id: 'js-control-1', title: 'if', done: false },
            { id: 'js-control-2', title: 'if else', done: false },
            { id: 'js-control-3', title: 'else if', done: false },
            { id: 'js-control-4', title: 'Nested if', done: false },
            { id: 'js-control-5', title: 'switch', done: false },
            { id: 'js-control-6', title: 'Ternary operator', done: false }
          ]
        },
        {
          id: 'js-loops',
          title: '3️⃣ Loops',
          expanded: false,
          subtopics: [
            { id: 'js-loops-1', title: 'for', done: false },
            { id: 'js-loops-2', title: 'while', done: false },
            { id: 'js-loops-3', title: 'do while', done: false },
            { id: 'js-loops-4', title: 'Nested loops', done: false },
            { id: 'js-loops-5', title: 'break', done: false },
            { id: 'js-loops-6', title: 'continue', done: false }
          ]
        },
        {
          id: 'js-funcs',
          title: '4️⃣ Functions',
          expanded: false,
          subtopics: [
            { id: 'js-funcs-1', title: 'Function declaration', done: false },
            { id: 'js-funcs-2', title: 'Function expression', done: false },
            { id: 'js-funcs-3', title: 'Parameters', done: false },
            { id: 'js-funcs-4', title: 'Return statement', done: false },
            { id: 'js-funcs-5', title: 'Arrow functions (=>)', done: false },
            { id: 'js-funcs-6', title: 'Default parameters', done: false },
            { id: 'js-funcs-7', title: 'Rest parameters (...)', done: false },
            { id: 'js-funcs-8', title: 'Callback functions', done: false },
            { id: 'js-funcs-9', title: 'Higher order functions', done: false }
          ]
        },
        {
          id: 'js-strings',
          title: '5️⃣ Strings',
          expanded: false,
          subtopics: [
            { id: 'js-strings-1', title: 'String methods', done: false },
            { id: 'js-strings-2', title: 'length', done: false },
            { id: 'js-strings-3', title: 'slice()', done: false },
            { id: 'js-strings-4', title: 'substring()', done: false },
            { id: 'js-strings-5', title: 'replace()', done: false },
            { id: 'js-strings-6', title: 'split()', done: false },
            { id: 'js-strings-7', title: 'trim()', done: false },
            { id: 'js-strings-8', title: 'toUpperCase()', done: false },
            { id: 'js-strings-9', title: 'toLowerCase()', done: false },
            { id: 'js-strings-10', title: 'includes()', done: false }
          ]
        },
        {
          id: 'js-arrays',
          title: '6️⃣ Arrays',
          expanded: false,
          subtopics: [
            { id: 'js-arrays-1', title: 'Creating arrays', done: false },
            { id: 'js-arrays-2', title: 'Accessing elements', done: false },
            { id: 'js-arrays-3', title: 'Array methods', done: false },
            { id: 'js-arrays-4', title: 'push()', done: false },
            { id: 'js-arrays-5', title: 'pop()', done: false },
            { id: 'js-arrays-6', title: 'shift()', done: false },
            { id: 'js-arrays-7', title: 'unshift()', done: false },
            { id: 'js-arrays-8', title: 'splice()', done: false },
            { id: 'js-arrays-9', title: 'slice()', done: false },
            { id: 'js-arrays-10', title: 'concat()', done: false },
            { id: 'js-arrays-11', title: 'join()', done: false },
            { id: 'js-arrays-12', title: 'Iteration', done: false },
            { id: 'js-arrays-13', title: 'for', done: false },
            { id: 'js-arrays-14', title: 'for...of', done: false },
            { id: 'js-arrays-15', title: 'forEach()', done: false }
          ]
        },
        {
          id: 'js-arradv',
          title: '7️⃣ Array Advanced Methods ⭐',
          expanded: false,
          subtopics: [
            { id: 'js-arradv-1', title: 'map()', done: false },
            { id: 'js-arradv-2', title: 'filter()', done: false },
            { id: 'js-arradv-3', title: 'reduce()', done: false },
            { id: 'js-arradv-4', title: 'find()', done: false },
            { id: 'js-arradv-5', title: 'findIndex()', done: false },
            { id: 'js-arradv-6', title: 'some()', done: false },
            { id: 'js-arradv-7', title: 'every()', done: false },
            { id: 'js-arradv-8', title: 'sort()', done: false },
            { id: 'js-arradv-9', title: 'includes()', done: false }
          ]
        },
        {
          id: 'js-objs',
          title: '8️⃣ Objects',
          expanded: false,
          subtopics: [
            { id: 'js-objs-1', title: 'Creating objects', done: false },
            { id: 'js-objs-2', title: 'Access properties', done: false },
            { id: 'js-objs-3', title: 'Modify properties', done: false },
            { id: 'js-objs-4', title: 'Nested objects', done: false },
            { id: 'js-objs-5', title: 'Object methods', done: false },
            { id: 'js-objs-6', title: 'this keyword', done: false },
            { id: 'js-objs-7', title: 'Object destructuring', done: false },
            { id: 'js-objs-8', title: 'Spread operator (...)', done: false },
            { id: 'js-objs-9', title: 'Object methods', done: false },
            { id: 'js-objs-10', title: 'keys()', done: false },
            { id: 'js-objs-11', title: 'values()', done: false },
            { id: 'js-objs-12', title: 'entries()', done: false }
          ]
        },
        {
          id: 'js-scope',
          title: '9️⃣ Scope & Execution',
          expanded: false,
          subtopics: [
            { id: 'js-scope-1', title: 'Global scope', done: false },
            { id: 'js-scope-2', title: 'Local scope', done: false },
            { id: 'js-scope-3', title: 'Block scope', done: false },
            { id: 'js-scope-4', title: 'Lexical scope', done: false },
            { id: 'js-scope-5', title: 'Hoisting', done: false },
            { id: 'js-scope-6', title: 'Temporal Dead Zone (TDZ)', done: false }
          ]
        },
        {
          id: 'js-dom',
          title: '🔟 DOM Manipulation ⭐⭐⭐',
          expanded: false,
          subtopics: [
            { id: 'js-dom-1', title: 'What is DOM?', done: false },
            { id: 'js-dom-2', title: 'Selecting elements', done: false },
            { id: 'js-dom-3', title: 'getElementById()', done: false },
            { id: 'js-dom-4', title: 'querySelector()', done: false },
            { id: 'js-dom-5', title: 'querySelectorAll()', done: false },
            { id: 'js-dom-6', title: 'Changing content', done: false },
            { id: 'js-dom-7', title: 'innerHTML', done: false },
            { id: 'js-dom-8', title: 'textContent', done: false },
            { id: 'js-dom-9', title: 'CSS manipulation', done: false },
            { id: 'js-dom-10', title: 'Attributes', done: false },
            { id: 'js-dom-11', title: 'Create elements', done: false },
            { id: 'js-dom-12', title: 'Remove elements', done: false },
            { id: 'js-dom-13', title: 'Append elements', done: false }
          ]
        },
        {
          id: 'js-events',
          title: '1️⃣1️⃣ Events',
          expanded: false,
          subtopics: [
            { id: 'js-events-1', title: 'onclick', done: false },
            { id: 'js-events-2', title: 'addEventListener()', done: false },
            { id: 'js-events-3', title: 'Mouse events', done: false },
            { id: 'js-events-4', title: 'Keyboard events', done: false },
            { id: 'js-events-5', title: 'Form events', done: false },
            { id: 'js-events-6', title: 'Event bubbling', done: false },
            { id: 'js-events-7', title: 'Event capturing', done: false },
            { id: 'js-events-8', title: 'Event delegation', done: false }
          ]
        },
        {
          id: 'js-timing',
          title: '1️⃣2️⃣ Timing Functions',
          expanded: false,
          subtopics: [
            { id: 'js-timing-1', title: 'setTimeout()', done: false },
            { id: 'js-timing-2', title: 'setInterval()', done: false },
            { id: 'js-timing-3', title: 'clearTimeout()', done: false },
            { id: 'js-timing-4', title: 'clearInterval()', done: false }
          ]
        },
        {
          id: 'js-errors',
          title: '1️⃣3️⃣ Error Handling',
          expanded: false,
          subtopics: [
            { id: 'js-errors-1', title: 'try', done: false },
            { id: 'js-errors-2', title: 'catch', done: false },
            { id: 'js-errors-3', title: 'finally', done: false },
            { id: 'js-errors-4', title: 'throw', done: false },
            { id: 'js-errors-5', title: 'Custom errors', done: false }
          ]
        },
        {
          id: 'js-advf',
          title: '1️⃣4️⃣ Advanced Functions',
          expanded: false,
          subtopics: [
            { id: 'js-advf-1', title: 'Closures ⭐', done: false },
            { id: 'js-advf-2', title: 'Callback Hell', done: false },
            { id: 'js-advf-3', title: 'Function currying', done: false },
            { id: 'js-advf-4', title: 'IIFE', done: false },
            { id: 'js-advf-5', title: 'Bind', done: false },
            { id: 'js-advf-6', title: 'Call', done: false },
            { id: 'js-advf-7', title: 'Apply', done: false }
          ]
        },
        {
          id: 'js-es6',
          title: '1️⃣5️⃣ ES6+ Features ⭐⭐⭐',
          expanded: false,
          subtopics: [
            { id: 'js-es6-1', title: 'Template literals', done: false },
            { id: 'js-es6-2', title: 'Destructuring', done: false },
            { id: 'js-es6-3', title: 'Spread operator', done: false },
            { id: 'js-es6-4', title: 'Rest operator', done: false },
            { id: 'js-es6-5', title: 'Arrow functions', done: false },
            { id: 'js-es6-6', title: 'Optional chaining', done: false },
            { id: 'js-es6-7', title: 'Nullish coalescing', done: false },
            { id: 'js-es6-8', title: 'Modules', done: false },
            { id: 'js-es6-9', title: 'export', done: false },
            { id: 'js-es6-10', title: 'import', done: false }
          ]
        },
        {
          id: 'js-oop',
          title: '1️⃣6️⃣ OOP in JavaScript',
          expanded: false,
          subtopics: [
            { id: 'js-oop-1', title: 'Objects', done: false },
            { id: 'js-oop-2', title: 'Constructor functions', done: false },
            { id: 'js-oop-3', title: 'Prototypes', done: false },
            { id: 'js-oop-4', title: 'Classes', done: false },
            { id: 'js-oop-5', title: 'Inheritance', done: false },
            { id: 'js-oop-6', title: 'Encapsulation', done: false },
            { id: 'js-oop-7', title: 'Polymorphism', done: false },
            { id: 'js-oop-8', title: 'Static methods', done: false }
          ]
        },
        {
          id: 'js-async',
          title: '1️⃣7️⃣ Asynchronous JavaScript ⭐⭐⭐',
          expanded: false,
          subtopics: [
            { id: 'js-async-1', title: 'Synchronous vs Asynchronous', done: false },
            { id: 'js-async-2', title: 'Callback functions', done: false },
            { id: 'js-async-3', title: 'Promises', done: false },
            { id: 'js-async-4', title: 'Promise methods', done: false },
            { id: 'js-async-5', title: 'Async/Await', done: false },
            { id: 'js-async-6', title: 'Event Loop', done: false },
            { id: 'js-async-7', title: 'Call Stack', done: false },
            { id: 'js-async-8', title: 'Microtask Queue', done: false }
          ]
        },
        {
          id: 'js-api',
          title: '1️⃣8️⃣ Fetch API & APIs',
          expanded: false,
          subtopics: [
            { id: 'js-api-1', title: 'What is API?', done: false },
            { id: 'js-api-2', title: 'JSON', done: false },
            { id: 'js-api-3', title: 'fetch()', done: false },
            { id: 'js-api-4', title: 'GET requests', done: false },
            { id: 'js-api-5', title: 'POST requests', done: false },
            { id: 'js-api-6', title: 'Error handling', done: false },
            { id: 'js-api-7', title: 'API projects', done: false }
          ]
        },
        {
          id: 'js-storage',
          title: '1️⃣9️⃣ Browser Storage',
          expanded: false,
          subtopics: [
            { id: 'js-storage-1', title: 'Local Storage', done: false },
            { id: 'js-storage-2', title: 'Session Storage', done: false },
            { id: 'js-storage-3', title: 'Cookies', done: false }
          ]
        },
        {
          id: 'js-advc',
          title: '2️⃣0️⃣ Advanced Concepts',
          expanded: false,
          subtopics: [
            { id: 'js-advc-1', title: 'Execution Context', done: false },
            { id: 'js-advc-2', title: 'Scope Chain', done: false },
            { id: 'js-advc-3', title: 'Closure', done: false },
            { id: 'js-advc-4', title: 'Prototype Chain', done: false },
            { id: 'js-advc-5', title: 'Garbage Collection', done: false },
            { id: 'js-advc-6', title: 'Event Loop', done: false },
            { id: 'js-advc-7', title: 'Debouncing', done: false },
            { id: 'js-advc-8', title: 'Throttling', done: false }
          ]
        },
        {
          id: 'js-modules',
          title: '2️⃣1️⃣ Modules',
          expanded: false,
          subtopics: [
            { id: 'js-modules-1', title: 'Export', done: false },
            { id: 'js-modules-2', title: 'Import', done: false },
            { id: 'js-modules-3', title: 'Named exports', done: false },
            { id: 'js-modules-4', title: 'Default exports', done: false }
          ]
        },
        {
          id: 'js-regex',
          title: '2️⃣2️⃣ Regular Expressions (Regex)',
          expanded: false,
          subtopics: [
            { id: 'js-regex-1', title: 'Patterns', done: false },
            { id: 'js-regex-2', title: 'Match', done: false },
            { id: 'js-regex-3', title: 'Replace', done: false },
            { id: 'js-regex-4', title: 'Test', done: false }
          ]
        },
        {
          id: 'js-bom',
          title: '2️⃣3️⃣ BOM (Browser Object Model)',
          expanded: false,
          subtopics: [
            { id: 'js-bom-1', title: 'window', done: false },
            { id: 'js-bom-2', title: 'navigator', done: false },
            { id: 'js-bom-3', title: 'location', done: false },
            { id: 'js-bom-4', title: 'history', done: false },
            { id: 'js-bom-5', title: 'screen', done: false }
          ]
        },
        {
          id: 'js-proj',
          title: '2️⃣4️⃣ Practice Projects ⭐⭐⭐',
          expanded: false,
          subtopics: [
            { id: 'js-proj-1', title: 'Calculator', done: false },
            { id: 'js-proj-2', title: 'To-do app', done: false },
            { id: 'js-proj-3', title: 'Stopwatch', done: false },
            { id: 'js-proj-4', title: 'Counter app', done: false },
            { id: 'js-proj-5', title: 'Weather app (API)', done: false },
            { id: 'js-proj-6', title: 'Quiz app', done: false },
            { id: 'js-proj-7', title: 'Expense tracker', done: false },
            { id: 'js-proj-8', title: 'Notes app', done: false },
            { id: 'js-proj-9', title: 'Movie search app', done: false },
            { id: 'js-proj-10', title: 'Portfolio website update and push into github', done: false }
          ]
        }
      ]
    };
  }

  const isLanguageOrTech = [
    'Python', 'Java', 'C++', 'C', 'TypeScript', 'Go', 'Rust', 'Kotlin', 'React', 'NodeJS', 'Node.js'
  ].includes(cat);

  if (isLanguageOrTech) {
    return {
      id: `${cat.toLowerCase().replace(/\s+/g, '-')}-${Date.now()}`,
      title: cat,
      topics: [
        {
          id: 'basics',
          title: 'Basics',
          expanded: true,
          subtopics: [
            { id: 'b-1', title: 'Variables', done: false },
            { id: 'b-2', title: 'Datatypes', done: false },
            { id: 'b-3', title: 'Operators', done: false },
            { id: 'b-4', title: 'Functions', done: false }
          ]
        },
        {
          id: 'inter',
          title: 'Intermediate',
          expanded: false,
          subtopics: [
            { id: 'i-1', title: 'Arrays', done: false },
            { id: 'i-2', title: 'Objects', done: false },
            { id: 'i-3', title: 'DOM', done: false },
            { id: 'i-4', title: 'Events', done: false }
          ]
        },
        {
          id: 'adv',
          title: 'Advanced',
          expanded: false,
          subtopics: [
            { id: 'a-1', title: 'Async JS', done: false },
            { id: 'a-2', title: 'Fetch API', done: false },
            { id: 'a-3', title: 'ES6', done: false },
            { id: 'a-4', title: 'Projects', done: false }
          ]
        }
      ]
    };
  }

  switch (cat) {
    case 'Web Development':
      return {
        id: `web-dev-${Date.now()}`,
        title: 'Web Development',
        topics: [
          {
            id: 'html',
            title: 'HTML',
            expanded: true,
            subtopics: [
              { id: 'html-1', title: 'Introduction', done: true },
              { id: 'html-2', title: 'Basic Structure', done: true },
              { id: 'html-3', title: 'Headings', done: true },
              { id: 'html-4', title: 'Paragraphs', done: true },
              { id: 'html-5', title: 'Lists', done: true },
              { id: 'html-6', title: 'Tables', done: true },
              { id: 'html-7', title: 'Forms', done: true },
              { id: 'html-8', title: 'Semantic Tags', done: false },
              { id: 'html-9', title: 'Audio Video', done: false },
              { id: 'html-10', title: 'SEO Basics', done: false }
            ]
          },
          {
            id: 'css',
            title: 'CSS',
            expanded: false,
            subtopics: [
              { id: 'css-1', title: 'Selectors', done: true },
              { id: 'css-2', title: 'Box Model', done: true },
              { id: 'css-3', title: 'Positioning', done: true },
              { id: 'css-4', title: 'Flexbox', done: false },
              { id: 'css-5', title: 'Grid', done: false },
              { id: 'css-6', title: 'Responsive Design', done: false },
              { id: 'css-7', title: 'Animations', done: false },
              { id: 'css-8', title: 'Transitions', done: false },
              { id: 'css-9', title: 'Media Queries', done: false }
            ]
          },
          {
            id: 'js',
            title: 'JavaScript',
            expanded: false,
            subtopics: [
              { id: 'js-1', title: 'Variables', done: false },
              { id: 'js-2', title: 'Data Types', done: false },
              { id: 'js-3', title: 'Operators', done: false },
              { id: 'js-4', title: 'Functions', done: false },
              { id: 'js-5', title: 'Arrays', done: false },
              { id: 'js-6', title: 'Objects', done: false },
              { id: 'js-7', title: 'DOM', done: false },
              { id: 'js-8', title: 'Events', done: false },
              { id: 'js-9', title: 'Async JavaScript', done: false },
              { id: 'js-10', title: 'Fetch API', done: false },
              { id: 'js-11', title: 'ES6', done: false },
              { id: 'js-12', title: 'Projects', done: false }
            ]
          },
          {
            id: 'react',
            title: 'React',
            expanded: false,
            subtopics: [
              { id: 'react-1', title: 'Components', done: false },
              { id: 'react-2', title: 'Props', done: false },
              { id: 'react-3', title: 'State', done: false },
              { id: 'react-4', title: 'Hooks', done: false },
              { id: 'react-5', title: 'Routing', done: false },
              { id: 'react-6', title: 'API Calls', done: false }
            ]
          }
        ]
      };
    case 'DSA':
      return {
        id: `dsa-${Date.now()}`,
        title: '90 Days Interactive DSA Roadmap',
        topics: [
          { id: 'phase-1-fund', title: 'Phase 1 — Fundamentals (Days 1–20)', expanded: true, subtopics: [{ id: 'p1-1', title: 'Days 1–3 Algorithmic Thinking & Complexity', done: false }, { id: 'p1-2', title: 'Days 4–7 Arrays & Techniques', done: false }, { id: 'p1-3', title: 'Days 8–10 Strings & Operations', done: false }, { id: 'p1-4', title: 'Days 11–14 Bit Manipulation', done: false }, { id: 'p1-5', title: 'Days 15–20 Linked Lists', done: false }] },
          { id: 'phase-2-core', title: 'Phase 2 — Core DSA (Days 21–50)', expanded: false, subtopics: [{ id: 'p2-1', title: 'Days 21–25 Stacks', done: false }, { id: 'p2-2', title: 'Days 26–30 Queues', done: false }, { id: 'p2-3', title: 'Days 31–35 Hash Tables', done: false }, { id: 'p2-4', title: 'Days 36–40 Heaps & Priority Queues', done: false }, { id: 'p2-5', title: 'Days 41–45 Recursion & Backtracking', done: false }, { id: 'p2-6', title: 'Days 46–50 Sorting Algorithms', done: false }] },
          { id: 'phase-3-adv', title: 'Phase 3 — Trees & Advanced Structures (Days 51–70)', expanded: false, subtopics: [{ id: 'p3-1', title: 'Days 51–55 Binary Trees & Traversals', done: false }, { id: 'p3-2', title: 'Days 56–60 Binary Search & Variations', done: false }, { id: 'p3-3', title: 'Days 61–65 Tries', done: false }, { id: 'p3-4', title: 'Days 66–70 Graph Theory Basics', done: false }] },
          { id: 'phase-4-opt', title: 'Phase 4 — Algorithms & Optimization (Days 71–90)', expanded: false, subtopics: [{ id: 'p4-1', title: 'Greedy Algorithms Choice', done: false }, { id: 'p4-2', title: 'Dynamic Programming Memo & Tabulation', done: false }, { id: 'p4-3', title: 'Final Sprint Mock Contests & Revision', done: false }] }
        ]
      };
    case 'Python':
      return {
        id: `python-${Date.now()}`,
        title: 'Python',
        topics: [
          { id: 'py-basics', title: 'Basics', expanded: true, subtopics: [{ id: 'pyb-1', title: 'Variables & Loops', done: false }] },
          { id: 'py-oop', title: 'OOP', expanded: false, subtopics: [{ id: 'pyo-1', title: 'Inheritance & Polymorphism', done: false }] },
          { id: 'py-funcs', title: 'Functions', expanded: false, subtopics: [{ id: 'pyf-1', title: 'Lambda & Decorators', done: false }] },
          { id: 'py-mods', title: 'Modules', expanded: false, subtopics: [{ id: 'pym-1', title: 'pip & Venv', done: false }] },
          { id: 'py-files', title: 'File Handling', expanded: false, subtopics: [{ id: 'pyfi-1', title: 'Read & Write Text', done: false }] },
          { id: 'py-except', title: 'Exception Handling', expanded: false, subtopics: [{ id: 'pye-1', title: 'Try Except Blocks', done: false }] },
          { id: 'py-dsa', title: 'DSA with Python', expanded: false, subtopics: [{ id: 'pyd-1', title: 'Lists, Dicts, Sets', done: false }] },
          { id: 'py-libs', title: 'Libraries', expanded: false, subtopics: [{ id: 'pyl-1', title: 'NumPy & Pandas', done: false }] }
        ]
      };
    case 'Java':
      return {
        id: `java-${Date.now()}`,
        title: 'Java',
        topics: [
          { id: 'java-basics', title: 'Basics', expanded: true, subtopics: [{ id: 'javb-1', title: 'JVM, JRE, JDK', done: false }, { id: 'javb-2', title: 'Data Types', done: false }] },
          { id: 'java-oop', title: 'OOP', expanded: false, subtopics: [{ id: 'javo-1', title: 'Classes & Interfaces', done: false }] },
          { id: 'java-except', title: 'Exception Handling', expanded: false, subtopics: [{ id: 'jave-1', title: 'Try-catch throw', done: false }] },
          { id: 'java-coll', title: 'Collections Framework', expanded: false, subtopics: [{ id: 'javc-1', title: 'List, Set, Map APIs', done: false }] },
          { id: 'java-thread', title: 'Multithreading', expanded: false, subtopics: [{ id: 'javt-1', title: 'Runnable & ExecutorService', done: false }] },
          { id: 'java-jdbc', title: 'JDBC', expanded: false, subtopics: [{ id: 'javj-1', title: 'SQL Connections', done: false }] }
        ]
      };
    case 'AI/ML':
      return {
        id: `aiml-${Date.now()}`,
        title: 'AI/ML',
        topics: [
          { id: 'aiml-basics', title: 'Basics of AI', expanded: true, subtopics: [{ id: 'mlb-1', title: 'Supervised vs Unsupervised', done: false }] },
          { id: 'aiml-regr', title: 'Linear Regression', expanded: false, subtopics: [{ id: 'mlr-1', title: 'Cost Functions & Gradient Descent', done: false }] },
          { id: 'aiml-trees', title: 'Decision Trees', expanded: false, subtopics: [{ id: 'mlt-1', title: 'Random Forests', done: false }] },
          { id: 'aiml-deep', title: 'Deep Learning', expanded: false, subtopics: [{ id: 'mld-1', title: 'CNNs & RNNs', done: false }] },
          { id: 'aiml-nlp', title: 'NLP', expanded: false, subtopics: [{ id: 'mln-1', title: 'Tokenization & Embeddings', done: false }] },
          { id: 'aiml-llms', title: 'LLMs', expanded: false, subtopics: [{ id: 'mll-1', title: 'Transformers & Fine-Tuning', done: false }] }
        ]
      };
    case 'DevOps':
      return {
        id: `devops-${Date.now()}`,
        title: 'DevOps',
        topics: [
          { id: 'do-git', title: 'Git & GitHub', expanded: true, subtopics: [{ id: 'dog-1', title: 'Branching & Rebase', done: false }] },
          { id: 'do-docker', title: 'Docker', expanded: false, subtopics: [{ id: 'dod-1', title: 'Containers & Dockerfiles', done: false }] },
          { id: 'do-k8s', title: 'Kubernetes', expanded: false, subtopics: [{ id: 'dok-1', title: 'Pods, Services, Deployments', done: false }] },
          { id: 'do-cicd', title: 'CI/CD Pipelines', expanded: false, subtopics: [{ id: 'doci-1', title: 'GitHub Actions', done: false }] },
          { id: 'do-aws', title: 'AWS Basics', expanded: false, subtopics: [{ id: 'doa-1', title: 'EC2 & S3 Buckets', done: false }] },
          { id: 'do-linux', title: 'Linux', expanded: false, subtopics: [{ id: 'dol-1', title: 'Bash Scripts & Cron', done: false }] }
        ]
      };
    case 'Fitness':
    case 'Gym':
      return {
        id: `fitness-${Date.now()}`,
        title: 'Peak Fitness',
        topics: [
          { id: 'fit-workout', title: 'Workout Splits', expanded: true, subtopics: [{ id: 'fitw-1', title: 'Push Pull Legs split', done: false }, { id: 'fitw-2', title: 'Hypertrophy volume routines', done: false }] },
          { id: 'fit-cardio', title: 'Cardio Habits', expanded: false, subtopics: [{ id: 'fitc-1', title: 'High Intensity Intervals (HIIT)', done: false }] },
          { id: 'fit-diet', title: 'Diet & Macros', expanded: false, subtopics: [{ id: 'fitd-1', title: 'Tracking proteins & carbs', done: false }] }
        ]
      };
    case 'Startup':
      return {
        id: `startup-${Date.now()}`,
        title: 'Startup',
        topics: [
          { id: 'st-ideation', title: 'Ideation', expanded: true, subtopics: [{ id: 'sti-1', title: 'Problem validation', done: false }] },
          { id: 'st-mvp', title: 'MVP Development', expanded: false, subtopics: [{ id: 'stm-1', title: 'High fidelity mockups', done: false }, { id: 'stm-2', title: 'Interactive logic build', done: false }] },
          { id: 'st-landing', title: 'Landing Page', expanded: false, subtopics: [{ id: 'stl-1', title: 'Conversion rates optimization', done: false }] },
          { id: 'st-launch', title: 'Launch & Traction', expanded: false, subtopics: [{ id: 'stla-1', title: 'Product Hunt Launch', done: false }] }
        ]
      };
    default:
      return {
        id: `personal-${Date.now()}`,
        title: cat || 'Personal Growth',
        topics: [
          { id: 'per-books', title: 'Book reading list', expanded: true, subtopics: [{ id: 'perb-1', title: 'Read Atomic Habits', done: false }] },
          { id: 'per-morning', title: 'Morning routines', expanded: false, subtopics: [{ id: 'perm-1', title: '20 minutes meditation', done: false }] }
        ]
      };
  }
};


export const TaskProvider = ({ children }) => {
  // Authentication & Profile loading states
  const [currentUser, setCurrentUser] = useState(null);
  const [isGuestMode, setIsGuestMode] = useState(false);
  const [userProfile, setUserProfile] = useState(() => {
    const cached = localStorage.getItem('cache_userProfile');
    return cached ? JSON.parse(cached) : null;
  });
  const [isOnboarded, setIsOnboarded] = useState(() => {
    return localStorage.getItem('isOnboarded') === 'true';
  });
  const [authInitializing, setAuthInitializing] = useState(true);
  const [userDataLoading, setUserDataLoading] = useState(true);

  const initialDataStreamsRef = useRef({
    profile: false,
    tasks: false,
    exams: false,
    assignments: false,
    workspaces: false,
    userRoadmaps: false
  });

  const markDataStreamResolved = useCallback((streamKey) => {
    initialDataStreamsRef.current[streamKey] = true;
    const s = initialDataStreamsRef.current;
    if (s.profile && s.tasks && s.exams && s.assignments && s.workspaces && s.userRoadmaps) {
      setUserDataLoading(false);
    }
  }, []);

  const appReady = !authInitializing && (!currentUser || isGuestMode || !userDataLoading);
  const loading = !appReady;

  // Safety timeout: Ensure userDataLoading resolves within 3.5s even on slow/offline networks
  useEffect(() => {
    if (currentUser && !isGuestMode && userDataLoading) {
      const timer = setTimeout(() => {
        setUserDataLoading(false);
      }, 3500);
      return () => clearTimeout(timer);
    }
  }, [currentUser, isGuestMode, userDataLoading]);

  // Authentication provider status detection
  const hasPasswordSet = Boolean(
    currentUser && currentUser.providerData?.some(p => p.providerId === 'password')
  );
  const hasGoogleConnected = Boolean(
    currentUser && currentUser.providerData?.some(p => p.providerId === 'google.com')
  );

  // Multi-method login helpers
  const loginWithGoogle = async () => {
    setIsGuestMode(false);
    return await signInWithPopup(auth, googleProvider);
  };

  const loginWithEmail = async (email, password) => {
    setIsGuestMode(false);
    return await signInWithEmailAndPassword(auth, email.trim(), password);
  };

  const registerWithEmail = async (email, password, fullName = '') => {
    setIsGuestMode(false);
    const res = await createUserWithEmailAndPassword(auth, email.trim(), password);
    const user = res.user;
    
    const profileData = {
      userId: user.uid,
      fullName: fullName.trim() || email.split('@')[0],
      email: user.email,
      username: `@${email.split('@')[0]}`,
      createdAt: new Date().toISOString()
    };
    await setDoc(doc(db, 'users', user.uid), profileData, { merge: true });
    return res;
  };

  const sendResetPasswordEmail = async (email) => {
    return await sendPasswordResetEmail(auth, email.trim());
  };

  const linkPasswordToAccount = async (newPassword) => {
    if (!currentUser || !currentUser.email) {
      throw new Error("No active user logged in.");
    }
    const credential = EmailAuthProvider.credential(currentUser.email, newPassword);
    const res = await linkWithCredential(currentUser, credential);
    return res;
  };

  const changeUserPassword = async (newPassword) => {
    if (!currentUser) throw new Error("No active user logged in.");
    return await updatePassword(currentUser, newPassword);
  };

  const loginAsGuest = () => {
    setIsGuestMode(true);
    setIsOnboarded(true);
    setCurrentUser({
      uid: 'guest-session',
      email: 'guest@masteros.com',
      displayName: 'Guest Builder',
      isAnonymous: true,
      providerData: []
    });
    setUserProfile({
      userId: 'guest-session',
      fullName: 'Guest Builder',
      username: '@guest',
      bio: 'Exploring MasterOS in Demo Mode',
      avatar: '/avatars/avatar-1.png'
    });
  };

  const exitGuestMode = () => {
    setIsGuestMode(false);
    setCurrentUser(null);
    setUserProfile(null);
    setIsOnboarded(false);
  };

  // Firestore synced state variables
  const [tasks, setTasks] = useState(() => {
    const cached = localStorage.getItem('cache_tasks');
    return cached ? JSON.parse(cached) : [];
  });
  const [exams, setExams] = useState(() => {
    const cached = localStorage.getItem('cache_exams');
    return cached ? JSON.parse(cached) : [];
  });
  const [assignments, setAssignments] = useState(() => {
    const cached = localStorage.getItem('cache_assignments');
    return cached ? JSON.parse(cached) : [];
  });
  const [workspaces, setWorkspaces] = useState(() => {
    const cached = localStorage.getItem('cache_workspaces');
    return cached ? JSON.parse(cached) : [];
  });
  const [semWorkspaces, setSemWorkspaces] = useState(() => {
    const cached = localStorage.getItem('cache_sem_workspaces');
    return cached ? JSON.parse(cached) : [];
  });
  const [collaboratedWorkspaces, setCollaboratedWorkspaces] = useState(() => {
    const cached = localStorage.getItem('cache_collaborated_workspaces');
    return cached ? JSON.parse(cached) : [];
  });
  const [userRoadmaps, setUserRoadmaps] = useState(() => {
    const cached = localStorage.getItem('cache_userRoadmaps');
    return cached ? JSON.parse(cached) : [];
  });
  const [savedItems, setSavedItems] = useState(() => {
    const cached = localStorage.getItem('cache_savedItems');
    return cached ? JSON.parse(cached) : [];
  });
  const [transferItems, setTransferItems] = useState(() => {
    const cached = localStorage.getItem('cache_transferItems');
    return cached ? JSON.parse(cached) : [];
  });
  const [myCreatedTasks, setMyCreatedTasks] = useState([]);
  const [workspaceTasksMap, setWorkspaceTasksMap] = useState({});
  const [allUsers, setAllUsers] = useState([]);
  const [friends, setFriends] = useState([]);
  const [sentRequests, setSentRequests] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [readNotifIds, setReadNotifIds] = useState(() => {
    try {
      const saved = localStorage.getItem('masteros_read_notifs');
      return saved ? new Set(JSON.parse(saved)) : new Set();
    } catch (_) {
      return new Set();
    }
  });
  const [deletedNotifIds, setDeletedNotifIds] = useState(() => {
    try {
      const saved = localStorage.getItem('masteros_deleted_notifs');
      return saved ? new Set(JSON.parse(saved)) : new Set();
    } catch (_) {
      return new Set();
    }
  });
  const [chats, setChats] = useState({});
  const [collaborators, setCollaborators] = useState({});
  const [presenceStates, setPresenceStates] = useState({});
  const [typingStates, setTypingStates] = useState({});
  const [privacySettings, setPrivacySettings] = useState({
    profileVisibility: 'Public',
    showSkills: 'Everyone',
    showXP: 'Everyone',
    allowRequests: 'Everyone',
    allowCollaborations: 'Friends'
  });

  const msgListenersRef = useRef({});
  const unsubscribeProfileRef = useRef(null);

  useEffect(() => {
    if (userProfile) localStorage.setItem('cache_userProfile', JSON.stringify(userProfile));
  }, [userProfile]);

  useEffect(() => {
    if (userProfile?.readNotificationIds && Array.isArray(userProfile.readNotificationIds)) {
      setReadNotifIds(prev => new Set([...prev, ...userProfile.readNotificationIds]));
    }
    if (userProfile?.deletedNotificationIds && Array.isArray(userProfile.deletedNotificationIds)) {
      setDeletedNotifIds(prev => new Set([...prev, ...userProfile.deletedNotificationIds]));
    }
  }, [userProfile?.readNotificationIds, userProfile?.deletedNotificationIds]);

  useEffect(() => {
    localStorage.setItem('cache_tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('cache_exams', JSON.stringify(exams));
  }, [exams]);

  useEffect(() => {
    localStorage.setItem('cache_assignments', JSON.stringify(assignments));
  }, [assignments]);

  useEffect(() => {
    localStorage.setItem('cache_workspaces', JSON.stringify(workspaces));
  }, [workspaces]);

  useEffect(() => {
    localStorage.setItem('cache_collaborated_workspaces', JSON.stringify(collaboratedWorkspaces));
  }, [collaboratedWorkspaces]);

  useEffect(() => {
    localStorage.setItem('cache_userRoadmaps', JSON.stringify(userRoadmaps));
  }, [userRoadmaps]);

  useEffect(() => {
    localStorage.setItem('cache_savedItems', JSON.stringify(savedItems));
  }, [savedItems]);

  useEffect(() => {
    localStorage.setItem('cache_transferItems', JSON.stringify(transferItems));
  }, [transferItems]);

  const wsTasksListenersRef = useRef({});

  // Real-time synchronization of tasks for owned and collaborated workspaces
  useEffect(() => {
    if (!currentUser) {
      Object.values(wsTasksListenersRef.current).forEach(unsub => {
        if (typeof unsub === 'function') unsub();
      });
      wsTasksListenersRef.current = {};
      setWorkspaceTasksMap({});
      return;
    }

    const activeWsIds = new Set([
      ...workspaces.map(w => w.id),
      ...collaboratedWorkspaces.map(w => w.id)
    ]);

    // Clean up listeners for workspaces that are no longer active
    Object.keys(wsTasksListenersRef.current).forEach(wsId => {
      if (!activeWsIds.has(wsId)) {
        if (typeof wsTasksListenersRef.current[wsId] === 'function') {
          wsTasksListenersRef.current[wsId]();
        }
        delete wsTasksListenersRef.current[wsId];
        setWorkspaceTasksMap(prev => {
          const copy = { ...prev };
          delete copy[wsId];
          return copy;
        });
      }
    });

    // Start listeners for new active workspaces
    activeWsIds.forEach(wsId => {
      if (!wsTasksListenersRef.current[wsId]) {
        const q = query(collection(db, 'tasks'), where('workspaceId', '==', wsId));
        wsTasksListenersRef.current[wsId] = onSnapshot(q, (snapshot) => {
          const list = [];
          snapshot.forEach(docSnap => {
            list.push({ id: docSnap.id, ...docSnap.data() });
          });
          setWorkspaceTasksMap(prev => ({
            ...prev,
            [wsId]: list
          }));
        }, (err) => {
          console.error(`Error listening to tasks for workspace ${wsId}:`, err);
        });
      }
    });
  }, [currentUser, workspaces, collaboratedWorkspaces]);

  // Merge myCreatedTasks and workspaceTasksMap into single tasks state
  useEffect(() => {
    const allMerged = [...myCreatedTasks];
    Object.values(workspaceTasksMap).forEach(wsTasksList => {
      wsTasksList.forEach(t => {
        if (!allMerged.some(existing => existing.id === t.id)) {
          allMerged.push(t);
        }
      });
    });
    setTasks(allMerged);
  }, [myCreatedTasks, workspaceTasksMap]);

  const getYesterdayStr = (dateStr) => {
    const date = new Date(dateStr + 'T00:00:00');
    date.setDate(date.getDate() - 1);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const checkAndResetStreak = async (uid, profile) => {
    if (!uid || !profile) return;
    const tzOffset = new Date().getTimezoneOffset() * 60000;
    const localISOTime = new Date(Date.now() - tzOffset).toISOString();
    const todayStr = localISOTime.split('T')[0];

    const lastActivityDate = profile.lastActivityDate || '';
    if (lastActivityDate && lastActivityDate !== todayStr && lastActivityDate !== getYesterdayStr(todayStr)) {
      if (profile.currentStreak !== 0 || profile.streak !== 0) {
        await updateDoc(doc(db, 'users', uid), {
          currentStreak: 0,
          streak: 0
        });
        if (profile.userId) {
          await setDoc(doc(db, 'leaderboards', profile.userId), {
            streak: 0
          }, { merge: true });
        }
      }
    }
  };

  const logProductiveActivity = async (activityType) => {
    if (!currentUser || !userProfile) return;
    const uid = currentUser.uid;
    const userRef = doc(db, 'users', uid);
    
    const tzOffset = new Date().getTimezoneOffset() * 60000;
    const localISOTime = new Date(Date.now() - tzOffset).toISOString();
    const todayStr = localISOTime.split('T')[0];

    const activityHistory = userProfile.activityHistory || {};
    const currentCount = activityHistory[todayStr] || 0;
    const updatedHistory = {
      ...activityHistory,
      [todayStr]: currentCount + 1
    };

    let currentStreak = userProfile.currentStreak || 0;
    let highestStreak = userProfile.highestStreak || 0;
    const lastActivityDate = userProfile.lastActivityDate || '';

    if (lastActivityDate === todayStr) {
      // Already active today, streak remains same
    } else if (lastActivityDate === getYesterdayStr(todayStr)) {
      currentStreak += 1;
    } else {
      currentStreak = 1;
    }

    if (currentStreak > highestStreak) {
      highestStreak = currentStreak;
    }

    const newXp = (userProfile.xp || 0) + 15;

    await updateDoc(userRef, {
      currentStreak,
      highestStreak,
      streak: currentStreak,
      lastActivityDate: todayStr,
      activityHistory: updatedHistory,
      xp: newXp
    });

    if (userProfile.userId) {
      await setDoc(doc(db, 'leaderboards', userProfile.userId), {
        xp: newXp,
        streak: currentStreak
      }, { merge: true });
    }
  };

  // 1. Auth state observer
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      // Clean up previous profile listener if any exists
      if (unsubscribeProfileRef.current) {
        unsubscribeProfileRef.current();
        unsubscribeProfileRef.current = null;
      }

      setCurrentUser(user);
      setAuthInitializing(false);

      if (user) {
        // Reset stream resolution tracker for active authenticated session
        initialDataStreamsRef.current = {
          profile: false,
          tasks: false,
          exams: false,
          assignments: false,
          workspaces: false,
          userRoadmaps: false
        };
        setUserDataLoading(true);

        // Listen to active user's profile doc in Firestore
        const profileRef = doc(db, 'users', user.uid);
        unsubscribeProfileRef.current = onSnapshot(profileRef, (docSnap) => {
          if (docSnap.exists()) {
            const profileData = docSnap.data();
            setUserProfile(profileData);
            setIsOnboarded(true);
            localStorage.setItem('isOnboarded', 'true');
            checkAndResetStreak(user.uid, profileData);
          } else {
            setUserProfile(null);
            setIsOnboarded(false);
            localStorage.setItem('isOnboarded', 'false');
          }
          markDataStreamResolved('profile');
        }, (error) => {
          console.error("Profile listen error:", error);
          markDataStreamResolved('profile');
        });
      } else {
        setUserProfile(null);
        setIsOnboarded(false);
        setUserDataLoading(false);
        localStorage.removeItem('isAuthenticated');
        localStorage.removeItem('isOnboarded');
      }
    });

    return () => {
      unsubscribe();
      if (unsubscribeProfileRef.current) {
        unsubscribeProfileRef.current();
      }
    };
  }, [markDataStreamResolved]);

  // Apply theme from localStorage instantly on mount to avoid flashes
  useEffect(() => {
    const cachedTheme = localStorage.getItem('themePreference') || 'cyberpunk';
    document.documentElement.setAttribute('data-theme', cachedTheme);
  }, []);

  // Update theme in localStorage & document element when userProfile changes
  useEffect(() => {
    if (userProfile?.themePreference) {
      localStorage.setItem('themePreference', userProfile.themePreference);
      document.documentElement.setAttribute('data-theme', userProfile.themePreference);
    }
  }, [userProfile?.themePreference]);

  // Presence heartbeat & unload hook
  useEffect(() => {
    if (!currentUser || !userProfile || !userProfile.userId) return;
    
    const presenceRef = doc(db, 'presence', userProfile.userId);
    let lastActivity = Date.now();
    let currentStatus = 'online';

    const updatePresenceInFirestore = async (newStatus) => {
      currentStatus = newStatus;
      try {
        await setDoc(presenceRef, {
          status: newStatus,
          lastSeen: new Date().toISOString()
        }, { merge: true });
      } catch (err) {
        console.error("Error setting presence:", err);
      }
    };

    const handleActivity = () => {
      lastActivity = Date.now();
      if (currentStatus === 'away') {
        updatePresenceInFirestore('online');
      }
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden') {
        updatePresenceInFirestore('away');
      } else {
        updatePresenceInFirestore('online');
      }
    };

    // Add activity listeners
    window.addEventListener('mousemove', handleActivity);
    window.addEventListener('keydown', handleActivity);
    window.addEventListener('click', handleActivity);
    window.addEventListener('scroll', handleActivity);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    // Initial online write
    updatePresenceInFirestore('online');

    // Heartbeat every 15 seconds
    const heartbeatInterval = setInterval(() => {
      const inactiveDuration = Date.now() - lastActivity;
      if (inactiveDuration > 120000 && currentStatus === 'online') {
        // Inactive for > 2 mins
        updatePresenceInFirestore('away');
      } else if (document.visibilityState === 'hidden' && currentStatus === 'online') {
        updatePresenceInFirestore('away');
      } else {
        // Send heartbeat
        updatePresenceInFirestore(currentStatus);
      }
    }, 15000);

    const setOffline = async () => {
      try {
        await setDoc(presenceRef, {
          status: 'offline',
          lastSeen: new Date().toISOString()
        }, { merge: true });
      } catch (err) {
        console.error("Error setting presence offline:", err);
      }
    };

    const handleUnload = () => {
      setOffline();
    };

    window.addEventListener('beforeunload', handleUnload);

    return () => {
      clearInterval(heartbeatInterval);
      window.removeEventListener('mousemove', handleActivity);
      window.removeEventListener('keydown', handleActivity);
      window.removeEventListener('click', handleActivity);
      window.removeEventListener('scroll', handleActivity);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('beforeunload', handleUnload);
      setOffline();
    };
  }, [currentUser, userProfile?.userId]);

  // Logout method that updates presence to offline instantly
  const logout = async () => {
    if (currentUser && userProfile?.userId) {
      try {
        const presenceRef = doc(db, 'presence', userProfile.userId);
        await setDoc(presenceRef, {
          status: 'offline',
          lastSeen: new Date().toISOString()
        }, { merge: true });
      } catch (err) {
        console.error("Error setting presence offline during logout:", err);
      }
    }
    try {
      await signOut(auth);
    } catch (err) {
      console.error("Error signing out:", err);
    }
  };

  // 2. Real-time Firestore sync of user collections
  useEffect(() => {
    if (!currentUser || !userProfile || isGuestMode) {
      if (!currentUser || isGuestMode) {
        setTasks([]);
        setExams([]);
        setAssignments([]);
        setWorkspaces([]);
        setNotifications([]);
        setSavedItems([]);
        setTransferItems([]);
        setFriends([]);
        setSentRequests([]);
        setChats({});
        setAllUsers([]);
        setPresenceStates({});
        setTypingStates({});
        setUserDataLoading(false);
      }
      // Clean up any message subcollection listeners
      Object.values(msgListenersRef.current).forEach((unsub) => unsub());
      msgListenersRef.current = {};
      return;
    }

    const uid = currentUser.uid;

    // A. Fetch all users once instead of subscribing to all updates (Optimizing Firestore Reads)
    const fetchUsersOnce = async () => {
      try {
        const snapshot = await getDocs(collection(db, 'users'));
        const list = [];
        snapshot.forEach((docSnap) => {
          list.push({ uid: docSnap.id, ...docSnap.data() });
        });
        setAllUsers(list);
      } catch (err) {
        console.error("Error fetching users list:", err);
      }
    };
    fetchUsersOnce();

    // B. Listen to tasks (both personal & workspace tasks)
    const tasksQuery = query(collection(db, 'tasks'), where('userId', '==', uid));
    const unsubscribeTasks = onSnapshot(tasksQuery, (snapshot) => {
      const list = [];
      snapshot.forEach((docSnap) => {
        list.push({ id: docSnap.id, ...docSnap.data() });
      });
      setMyCreatedTasks(list);
      markDataStreamResolved('tasks');
    }, (err) => {
      console.error("Error listening to tasks:", err);
      markDataStreamResolved('tasks');
    });

    // C. Listen to exams
    const examsQuery = query(collection(db, 'exams'), where('userId', '==', uid));
    const unsubscribeExams = onSnapshot(examsQuery, (snapshot) => {
      const list = [];
      snapshot.forEach((docSnap) => {
        list.push({ id: docSnap.id, ...docSnap.data() });
      });
      setExams(list);
      markDataStreamResolved('exams');
    }, (err) => {
      console.error("Error listening to exams:", err);
      markDataStreamResolved('exams');
    });

    // D. Listen to assignments
    const assignQuery = query(collection(db, 'assignments'), where('userId', '==', uid));
    const unsubscribeAssign = onSnapshot(assignQuery, (snapshot) => {
      const list = [];
      snapshot.forEach((docSnap) => {
        list.push({ id: docSnap.id, ...docSnap.data() });
      });
      setAssignments(list);
      markDataStreamResolved('assignments');
    }, (err) => {
      console.error("Error listening to assignments:", err);
      markDataStreamResolved('assignments');
    });

    // E. Listen to workspaces
    const wsQuery = query(collection(db, 'workspaces'), where('ownerId', '==', uid));
    const unsubscribeWs = onSnapshot(wsQuery, (snapshot) => {
      const list = [];
      snapshot.forEach((docSnap) => {
        list.push({ id: docSnap.id, ...docSnap.data() });
      });
      setWorkspaces(list);
      markDataStreamResolved('workspaces');
    }, (err) => {
      console.error("Error listening to workspaces:", err);
      markDataStreamResolved('workspaces');
    });

    // E2. Listen to isolated SEM Workspaces
    const semWsQuery = query(collection(db, 'semWorkspaces'), where('ownerId', '==', uid));
    const unsubscribeSemWs = onSnapshot(semWsQuery, (snapshot) => {
      const list = [];
      snapshot.forEach((docSnap) => {
        list.push({ id: docSnap.id, ...docSnap.data() });
      });
      setSemWorkspaces(list);
      localStorage.setItem('cache_sem_workspaces', JSON.stringify(list));
    }, (err) => {
      console.error("Error listening to semWorkspaces:", err);
    });

    // E3. Listen to userRoadmaps
    const roadmapsQuery = query(collection(db, 'userRoadmaps'), where('userId', '==', uid));
    const unsubscribeJourneys = onSnapshot(roadmapsQuery, (snapshot) => {
      const list = [];
      snapshot.forEach((docSnap) => {
        list.push({ id: docSnap.id, ...docSnap.data() });
      });
      setUserRoadmaps(list);
      markDataStreamResolved('userRoadmaps');
    }, (err) => {
      console.error("Error listening to userRoadmaps:", err);
      markDataStreamResolved('userRoadmaps');
    });

    // E4. Listen to savedItems
    const savedQuery = query(collection(db, 'savedItems'), where('userId', '==', uid));
    const unsubscribeSaved = onSnapshot(savedQuery, (snapshot) => {
      const list = [];
      snapshot.forEach((docSnap) => {
        list.push({ id: docSnap.id, ...docSnap.data() });
      });
      list.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
      setSavedItems(list);
    }, (err) => {
      console.error("Error listening to savedItems:", err);
    });

    // E5. Listen to transferItems (Gurthu cross-device clipboard)
    const transferQuery = query(collection(db, 'transferItems'), where('userId', '==', uid));
    const unsubscribeTransfer = onSnapshot(transferQuery, (snapshot) => {
      const list = [];
      const now = Date.now();
      snapshot.forEach((docSnap) => {
        const data = docSnap.data();
        if (!data.expiresAt || new Date(data.expiresAt).getTime() > now) {
          list.push({ id: docSnap.id, ...data });
        }
      });
      list.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
      setTransferItems(list);
    }, (err) => {
      console.error("Error listening to transferItems:", err);
    });

    // E2. Listen to collaborated workspaces
    let unsubscribeCollabWs = () => {};
    if (userProfile && userProfile.userId) {
      const collabWsQuery = query(
        collection(db, 'workspaces'),
        where('collaborators', 'array-contains', userProfile.userId)
      );
      unsubscribeCollabWs = onSnapshot(collabWsQuery, (snapshot) => {
        const list = [];
        snapshot.forEach((docSnap) => {
          list.push({ id: docSnap.id, ...docSnap.data() });
        });
        setCollaboratedWorkspaces(list);
      }, (err) => {
        console.error("Error listening to collaborated workspaces:", err);
      });
    }

    // F. Listen to notifications
    const notifQuery = query(collection(db, 'notifications'), where('userId', '==', uid));
    const unsubscribeNotif = onSnapshot(notifQuery, (snapshot) => {
      const list = [];
      snapshot.forEach((docSnap) => {
        list.push({ id: docSnap.id, ...docSnap.data() });
      });
      setNotifications(list);
    });

    // G. Listen to friendships (friends collection)
    const friendsQuery = query(collection(db, 'friends'), where('uids', 'array-contains', uid));
    const unsubscribeFriends = onSnapshot(friendsQuery, (snapshot) => {
      const friendList = [];
      snapshot.forEach((docSnap) => {
        const data = docSnap.data();
        const friendUserId = data.userIds.find(id => id !== userProfile.userId);
        if (friendUserId) friendList.push(friendUserId);
      });
      setFriends(friendList);
    });

    // H. Listen to sent friend requests (to maintain sentRequests state)
    const sentReqsQuery = query(
      collection(db, 'friendRequests'), 
      where('senderUid', '==', uid), 
      where('status', '==', 'pending')
    );
    const unsubscribeSentReqs = onSnapshot(sentReqsQuery, (snapshot) => {
      const list = [];
      snapshot.forEach((docSnap) => {
        list.push(docSnap.data().receiverUserId);
      });
      setSentRequests(list);
    });

    // I. Listen to active chats and their messages subcollections
    const chatsQuery = query(collection(db, 'chats'), where('uids', 'array-contains', uid));
    const unsubscribeChats = onSnapshot(chatsQuery, (snapshot) => {
      snapshot.forEach((chatDoc) => {
        const chatData = chatDoc.data();
        const chatRoomId = chatDoc.id;
        const friendUserId = chatData.userIds.find(id => id !== userProfile.userId);
        if (!friendUserId) return;

        if (!msgListenersRef.current[chatRoomId]) {
          const msgQuery = query(
            collection(db, `chats/${chatRoomId}/messages`), 
            orderBy('timestamp', 'asc')
          );
          msgListenersRef.current[chatRoomId] = onSnapshot(msgQuery, (msgSnapshot) => {
            const msgs = [];
            const batch = writeBatch(db);
            let hasDeliveryUpdate = false;

            msgSnapshot.forEach((mDoc) => {
              const data = mDoc.data();
              const msgId = mDoc.id;

              // Mark as delivered if received by us but marked as 'sent'
              if (data.senderId !== userProfile.userId && data.status === 'sent') {
                batch.update(doc(db, `chats/${chatRoomId}/messages`, msgId), { status: 'delivered' });
                hasDeliveryUpdate = true;
                data.status = 'delivered';
              }

              msgs.push({ id: msgId, ...data });
            });

            if (hasDeliveryUpdate) {
              batch.commit().catch(err => console.error("Error setting delivered status:", err));
            }

            setChats(prev => ({
              ...prev,
              [friendUserId]: msgs
            }));
          });
        }
      });
    });

    // J. Listen to presence
    const presenceQuery = collection(db, 'presence');
    const unsubscribePresence = onSnapshot(presenceQuery, (snapshot) => {
      const states = {};
      snapshot.forEach((docSnap) => {
        states[docSnap.id] = docSnap.data();
      });
      setPresenceStates(states);
    });

    // K. Listen to typing status
    const typingQuery = collection(db, 'typingStatus');
    const unsubscribeTyping = onSnapshot(typingQuery, (snapshot) => {
      const states = {};
      snapshot.forEach((docSnap) => {
        states[docSnap.id] = docSnap.data();
      });
      setTypingStates(states);
    });

    return () => {
      unsubscribeTasks();
      unsubscribeExams();
      unsubscribeAssign();
      unsubscribeWs();
      unsubscribeSemWs();
      unsubscribeCollabWs();
      unsubscribeJourneys();
      unsubscribeSaved();
      unsubscribeTransfer();
      unsubscribeNotif();
      unsubscribeFriends();
      unsubscribeSentReqs();
      unsubscribeChats();
      unsubscribePresence();
      unsubscribeTyping();
      // Clean up message listeners
      Object.values(msgListenersRef.current).forEach((unsub) => unsub());
      msgListenersRef.current = {};
      // Clean up workspace tasks listeners
      Object.values(wsTasksListenersRef.current).forEach(unsub => {
        if (typeof unsub === 'function') unsub();
      });
      wsTasksListenersRef.current = {};
    };
  }, [currentUser, userProfile]);

  // Trigger badge updates in Firestore based on actual user metrics
  useEffect(() => {
    if (!currentUser || !userProfile) return;
    
    const unlockedBadges = [];
    const xp = userProfile.xp || 0;
    const streak = userProfile.streak || 0;
    const totalCompletedTasks = tasks.filter(t => t.done).length;
    const workspaceCount = workspaces.length;
    const completedFocusTasks = tasks.filter(t => t.isPinned && t.done).length;
    const completedHtmlTasks = tasks.filter(t => t.done && t.text.toLowerCase().includes('html')).length;
    
    // Check ranking
    const leaderboardList = [...allUsers].sort((a, b) => (b.xp || 0) - (a.xp || 0));
    const myIndex = leaderboardList.findIndex(u => u.userId === userProfile.userId);
    const rank = (xp > 0 && myIndex !== -1) ? myIndex + 1 : null;
    
    if (rank === 1) unlockedBadges.push('🥇');
    if (streak >= 7) unlockedBadges.push('🔥');
    if (xp >= 25000) unlockedBadges.push('💎');
    if (completedHtmlTasks > 0) unlockedBadges.push('📚');
    if (workspaceCount >= 1) unlockedBadges.push('🚀');
    if (completedFocusTasks >= 1) unlockedBadges.push('🎯');
    
    // Check if the badges in the DB match the computed list
    const currentBadges = userProfile.badges || [];
    const isDifferent = unlockedBadges.length !== currentBadges.length || 
                        unlockedBadges.some(b => !currentBadges.includes(b));
                        
    if (isDifferent) {
      const updateBadges = async () => {
        try {
          await updateDoc(doc(db, 'users', currentUser.uid), {
            badges: unlockedBadges
          });
        } catch (err) {
          console.error("Error updating user badges:", err);
        }
      };
      updateBadges();
    }
  }, [currentUser, userProfile?.xp, userProfile?.streak, tasks, workspaces, allUsers]);



  // Wrapper for setUserProfile to write back to Firestore and Leaderboards
  const setUserProfileWrapper = async (updateArg) => {
    if (!currentUser || !userProfile) return;
    let updated;
    if (typeof updateArg === 'function') {
      updated = updateArg(userProfile);
    } else {
      updated = updateArg;
    }
    
    const userDocRef = doc(db, 'users', currentUser.uid);
    await setDoc(userDocRef, updated, { merge: true });

    // Also update leaderboard entry
    const lbDocRef = doc(db, 'leaderboards', updated.userId || userProfile.userId);
    await setDoc(lbDocRef, {
      userId: updated.userId || userProfile.userId,
      fullName: updated.fullName || userProfile.fullName,
      username: updated.username || userProfile.username,
      university: updated.university || userProfile.university,
      xp: updated.xp !== undefined ? updated.xp : (userProfile.xp || 0),
      streak: updated.streak !== undefined ? updated.streak : (userProfile.streak || 0),
      tasksCompleted: tasks.filter(t => t.done).length,
      workspaceCompleted: workspaces.filter(w => w.progress === 100).length,
      profilePicture: updated.profilePicture || userProfile.profilePicture
    }, { merge: true });
  };

  // ================= TASK OPERATIONS =================
  const addTask = async (task) => {
    const taskId = task.id || `task-${Date.now()}`;
    const newTask = {
      id: taskId,
      userId: currentUser ? currentUser.uid : 'guest',
      text: task.text || task.name || '',
      done: Boolean(task.done),
      priority: task.priority || 'Low',
      dueDate: task.dueDate || '',
      dueTime: task.dueTime || '',
      type: task.type || 'General Task',
      progress: task.progress || 0,
      isPinned: task.isPinned || false,
      workspaceId: task.workspaceId || null,
      recurring: task.recurring || 'None',
      completedAt: task.done ? new Date().toISOString() : null,
      colorCategory: task.colorCategory || 'yellow'
    };

    if (newTask.colorCategory === 'yellow' && !newTask.dueDate) {
      newTask.dueDate = todayStr;
      newTask.dueTime = '';
    }
    
    // Update local state instantly
    setMyCreatedTasks(prev => [newTask, ...prev]);

    if (currentUser) {
      try {
        await setDoc(doc(db, 'tasks', taskId), newTask);
        if (newTask.workspaceId === null && newTask.isPinned) {
          await setDoc(doc(db, 'focusTasks', taskId), newTask);
        }
        if (newTask.workspaceId) {
          await touchWorkspace(newTask.workspaceId);
        }
      } catch (err) {
        console.error("Firestore addTask error:", err);
      }
    }
    return taskId;
  };

  const editTask = async (id, updatedFields) => {
    const mergedFields = { ...updatedFields };
    if (mergedFields.colorCategory === 'yellow') {
      mergedFields.dueDate = todayStr;
      mergedFields.dueTime = '';
    }

    setMyCreatedTasks(prev => prev.map(t => t.id === id ? { ...t, ...mergedFields } : t));

    if (currentUser) {
      try {
        const taskRef = doc(db, 'tasks', id);
        await updateDoc(taskRef, mergedFields);
        const taskSnap = await getDoc(taskRef);
        if (taskSnap.exists()) {
          const taskData = taskSnap.data();
          if (taskData.workspaceId === null && taskData.isPinned) {
            await setDoc(doc(db, 'focusTasks', id), taskData);
          } else {
            await deleteDoc(doc(db, 'focusTasks', id));
          }
          if (taskData.workspaceId) {
            await touchWorkspace(taskData.workspaceId);
          }
        }
      } catch (err) {
        console.error("Firestore editTask error:", err);
      }
    }
  };

  const deleteTask = async (id) => {
    const taskToDelete = tasks.find(t => t.id === id);
    setMyCreatedTasks(prev => prev.filter(t => t.id !== id));

    if (currentUser) {
      try {
        await deleteDoc(doc(db, 'tasks', id));
        await deleteDoc(doc(db, 'focusTasks', id));
        if (taskToDelete && taskToDelete.workspaceId) {
          await touchWorkspace(taskToDelete.workspaceId);
        }
      } catch (err) {
        console.error("Firestore deleteTask error:", err);
      }
    }
  };

  const toggleTask = async (id) => {
    const task = tasks.find(t => t.id === id);
    if (!task) return;
    const nextDone = !task.done;
    const updated = {
      done: nextDone,
      progress: nextDone ? 100 : 0,
      completedAt: nextDone ? new Date().toISOString() : null
    };

    setMyCreatedTasks(prev => prev.map(t => t.id === id ? { ...t, ...updated } : t));

    if (currentUser) {
      try {
        const taskRef = doc(db, 'tasks', id);
        await updateDoc(taskRef, updated);
        if (task.workspaceId === null && task.isPinned) {
          await updateDoc(doc(db, 'focusTasks', id), updated);
        }
        if (task.workspaceId) {
          await touchWorkspace(task.workspaceId);
        }

        if (nextDone) {
          await logProductiveActivity('task');
          if (task.isPinned && task.workspaceId === null) {
            await logProductiveActivity('focusTask');
          }
        } else if (userProfile) {
          const newXp = Math.max(0, (userProfile.xp || 0) - 15);
          await updateDoc(doc(db, 'users', currentUser.uid), { xp: newXp });
          if (userProfile.userId) {
            await setDoc(doc(db, 'leaderboards', userProfile.userId), { xp: newXp }, { merge: true });
          }
        }
      } catch (err) {
        console.error("Firestore toggleTask error:", err);
      }
    }
  };

  const togglePin = async (id) => {
    const task = tasks.find(t => t.id === id);
    if (!task) return;
    if (!task.isPinned) {
      const pinnedCount = tasks.filter((t) => t.isPinned && !t.workspaceId && !t.done).length;
      if (pinnedCount >= 6) return;
    }
    const updatedPinned = !task.isPinned;
    setMyCreatedTasks(prev => prev.map(t => t.id === id ? { ...t, isPinned: updatedPinned } : t));

    if (currentUser) {
      try {
        const taskRef = doc(db, 'tasks', id);
        await updateDoc(taskRef, { isPinned: updatedPinned });
        if (task.workspaceId === null) {
          if (updatedPinned) {
            await setDoc(doc(db, 'focusTasks', id), { ...task, isPinned: true });
          } else {
            await deleteDoc(doc(db, 'focusTasks', id));
          }
        }
      } catch (err) {
        console.error("Firestore togglePin error:", err);
      }
    }
  };

  // ================= EXAM OPERATIONS =================
  const addExam = async (exam) => {
    const examId = `exam-${Date.now()}`;
    const newExam = {
      id: examId,
      userId: currentUser ? currentUser.uid : 'guest',
      name: exam.name || '',
      subject: exam.subject || '',
      date: exam.date || '',
      status: 'Pending',
      prepProgress: exam.prepProgress || 0
    };
    
    // Update exams state immediately
    setExams(prev => [newExam, ...prev]);

    // Also add to tasks list so it appears everywhere and retains category
    await addTask({
      id: examId,
      text: `${newExam.subject ? `${newExam.subject}: ` : ''}${newExam.name}`,
      type: 'Exam',
      dueDate: newExam.date,
      colorCategory: 'red',
      priority: 'High'
    });

    if (currentUser) {
      try {
        await setDoc(doc(db, 'exams', examId), newExam);
      } catch (err) {
        console.error("Firestore addExam error:", err);
      }
    }
    return examId;
  };

  const editExam = async (id, updatedFields) => {
    setExams(prev => prev.map(e => e.id === id ? { ...e, ...updatedFields } : e));
    if (updatedFields.name || updatedFields.subject || updatedFields.date) {
      const exam = exams.find(e => e.id === id);
      const updatedName = updatedFields.name || exam?.name || '';
      const updatedSub = updatedFields.subject || exam?.subject || '';
      editTask(id, {
        text: `${updatedSub ? `${updatedSub}: ` : ''}${updatedName}`,
        dueDate: updatedFields.date || exam?.date || ''
      });
    }

    if (currentUser) {
      try {
        await updateDoc(doc(db, 'exams', id), updatedFields);
      } catch (err) {
        console.error("Firestore editExam error:", err);
      }
    }
  };

  const deleteExam = async (id) => {
    setExams(prev => prev.filter(e => e.id !== id));
    deleteTask(id);

    if (currentUser) {
      try {
        await deleteDoc(doc(db, 'exams', id));
      } catch (err) {
        console.error("Firestore deleteExam error:", err);
      }
    }
  };

  const toggleExam = async (id) => {
    const exam = exams.find(e => e.id === id);
    if (!exam) return;
    const isCompleting = exam.status !== 'Completed';
    const updatedStatus = isCompleting ? 'Completed' : 'Pending';

    setExams(prev => prev.map(e => e.id === id ? { ...e, status: updatedStatus } : e));
    toggleTask(id);

    if (currentUser) {
      try {
        await updateDoc(doc(db, 'exams', id), { status: updatedStatus });
        if (isCompleting) {
          await logProductiveActivity('exam');
        }
      } catch (err) {
        console.error("Firestore toggleExam error:", err);
      }
    }
  };

  // ================= ASSIGNMENT OPERATIONS =================
  const addAssignment = async (assign) => {
    const assignId = `assign-${Date.now()}`;
    const newAssign = {
      id: assignId,
      userId: currentUser ? currentUser.uid : 'guest',
      name: assign.name || '',
      subject: assign.subject || '',
      dueDate: assign.dueDate || '',
      status: 'Pending',
      progress: assign.progress || 0
    };

    setAssignments(prev => [newAssign, ...prev]);

    // Also add to tasks list so it appears in main task list and retains category
    await addTask({
      id: assignId,
      text: `${newAssign.subject ? `${newAssign.subject}: ` : ''}${newAssign.name}`,
      type: 'Assignment',
      dueDate: newAssign.dueDate,
      colorCategory: 'red',
      priority: 'Med'
    });

    if (currentUser) {
      try {
        await setDoc(doc(db, 'assignments', assignId), newAssign);
      } catch (err) {
        console.error("Firestore addAssignment error:", err);
      }
    }
    return assignId;
  };

  const editAssignment = async (id, updatedFields) => {
    setAssignments(prev => prev.map(a => a.id === id ? { ...a, ...updatedFields } : a));
    if (updatedFields.name || updatedFields.subject || updatedFields.dueDate) {
      const assign = assignments.find(a => a.id === id);
      const updatedName = updatedFields.name || assign?.name || '';
      const updatedSub = updatedFields.subject || assign?.subject || '';
      editTask(id, {
        text: `${updatedSub ? `${updatedSub}: ` : ''}${updatedName}`,
        dueDate: updatedFields.dueDate || assign?.dueDate || ''
      });
    }

    if (currentUser) {
      try {
        await updateDoc(doc(db, 'assignments', id), updatedFields);
      } catch (err) {
        console.error("Firestore editAssignment error:", err);
      }
    }
  };

  const deleteAssignment = async (id) => {
    setAssignments(prev => prev.filter(a => a.id !== id));
    deleteTask(id);

    if (currentUser) {
      try {
        await deleteDoc(doc(db, 'assignments', id));
      } catch (err) {
        console.error("Firestore deleteAssignment error:", err);
      }
    }
  };

  const toggleAssignment = async (id) => {
    const assign = assignments.find(a => a.id === id);
    if (!assign) return;
    const isSubmitting = assign.status !== 'Submitted';
    const updatedFields = {
      status: isSubmitting ? 'Submitted' : 'Pending',
      progress: isSubmitting ? 100 : 0
    };

    setAssignments(prev => prev.map(a => a.id === id ? { ...a, ...updatedFields } : a));
    toggleTask(id);

    if (currentUser) {
      try {
        await updateDoc(doc(db, 'assignments', id), updatedFields);
        if (isSubmitting) {
          await logProductiveActivity('assignment');
        }
      } catch (err) {
        console.error("Firestore toggleAssignment error:", err);
      }
    }
  };

  // ================= ROADMAP CRUD OPERATIONS =================
  const addRoadmap = async (roadmap) => {
    const roadmapId = roadmap.id || `roadmap-${Date.now()}`;
    const rawRoadmap = {
      id: roadmapId,
      userId: currentUser ? currentUser.uid : 'guest',
      title: roadmap.title || 'New Roadmap',
      description: roadmap.description || '',
      category: roadmap.category || 'Learning',
      isAiGenerated: Boolean(roadmap.isAiGenerated),
      targetRole: roadmap.targetRole || roadmap.title || '',
      estimatedTime: roadmap.estimatedTime || 'Flexible',
      skills: roadmap.skills || [],
      stages: roadmap.stages || [],
      createdAt: new Date().toISOString()
    };

    const newRoadmap = normalizeRoadmapData(rawRoadmap);

    setUserRoadmaps(prev => [newRoadmap, ...prev]);

    if (currentUser) {
      try {
        await setDoc(doc(db, 'userRoadmaps', roadmapId), newRoadmap);
      } catch (err) {
        console.error("Firestore addRoadmap error:", err);
      }
    }
    return roadmapId;
  };

  const updateRoadmap = async (roadmapId, updatedFields) => {
    let normalizedFields = { ...updatedFields };
    if (updatedFields.skills) {
      const tempNormalized = normalizeRoadmapData({ id: roadmapId, skills: updatedFields.skills });
      normalizedFields.skills = tempNormalized.skills;
    }

    setUserRoadmaps(prev => prev.map(r => r.id === roadmapId ? { ...r, ...normalizedFields } : r));

    if (currentUser) {
      try {
        await updateDoc(doc(db, 'userRoadmaps', roadmapId), normalizedFields);
      } catch (err) {
        console.error("Firestore updateRoadmap error:", err);
      }
    }
  };

  // STRICT RULE: Each roadmap has EXACTLY ONE "Current Focus" skill at a time.
  const setCurrentFocusSkill = async (roadmapId, skillId) => {
    const targetRm = userRoadmaps.find(r => r.id === roadmapId);
    if (!targetRm || !targetRm.skills) return;

    const updatedSkills = targetRm.skills.map(sk => ({
      ...sk,
      isCurrent: sk.id === skillId,
      status: sk.done ? 'completed' : (sk.id === skillId ? 'current' : (sk.isParallel ? 'parallel' : 'future'))
    }));

    await updateRoadmap(roadmapId, { skills: updatedSkills });
  };

  const deleteRoadmap = async (roadmapId) => {
    // Delete ONLY the roadmap document. Linked workspaces are NEVER touched or deleted!
    setUserRoadmaps(prev => prev.filter(r => r.id !== roadmapId));

    if (currentUser) {
      try {
        await deleteDoc(doc(db, 'userRoadmaps', roadmapId));
      } catch (err) {
        console.error("Firestore deleteRoadmap error:", err);
      }
    }
  };

  const linkSkillToWorkspace = async (roadmapId, skillId, workspaceId) => {
    const targetRm = userRoadmaps.find(r => r.id === roadmapId);
    if (!targetRm) return;

    const updatedSkills = (targetRm.skills || []).map(skill => {
      if (skill.id === skillId) {
        return { ...skill, linkedWorkspaceId: workspaceId };
      }
      return skill;
    });

    await updateRoadmap(roadmapId, { skills: updatedSkills });
  };

  // ================= FEEDBACK & ERROR REPORTING & ADMIN NOTIFICATION ENGINE =================
  const [feedbackReports, setFeedbackReports] = useState([]);
  const [userNotifications, setUserNotifications] = useState([]);

  const ADMIN_RECIPIENT_ID = 'shashidar-admin';

  const isAdmin = Boolean(
    currentUser && (
      currentUser.username === 'Shashidar' ||
      currentUser.displayName === 'Shashidar' ||
      userProfile?.username === 'Shashidar' ||
      currentUser.email === 'shashidar@masteros.com' ||
      currentUser.email === 'admin@masteros.com' ||
      userProfile?.role === 'admin'
    )
  );

  useEffect(() => {
    if (!currentUser) {
      setFeedbackReports([]);
      setUserNotifications([]);
      return;
    }

    // Private Notification Routing: Admins receive admin notifications, Users receive their own
    const notifQuery = isAdmin
      ? query(
          collection(db, 'notifications'),
          where('targetUserId', 'in', [currentUser.uid, ADMIN_RECIPIENT_ID, 'admin', 'all'])
        )
      : query(
          collection(db, 'notifications'),
          where('targetUserId', 'in', [currentUser.uid, 'all'])
        );

    const unsubNotif = onSnapshot(notifQuery, (snapshot) => {
      const list = [];
      snapshot.forEach(docSnap => list.push({ id: docSnap.id, ...docSnap.data() }));
      list.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
      setUserNotifications(list);
    }, (err) => console.error("Notifications snapshot error:", err));

    // Private Bug Reports Access Control: Admins see all, Users see ONLY their own
    const feedbackQuery = isAdmin
      ? collection(db, 'feedback')
      : query(
          collection(db, 'feedback'),
          where('reporterId', '==', currentUser.uid)
        );

    const unsubFeedback = onSnapshot(feedbackQuery, (snapshot) => {
      const list = [];
      snapshot.forEach(docSnap => list.push({ id: docSnap.id, ...docSnap.data() }));
      list.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
      setFeedbackReports(list);
    }, (err) => console.error("Feedback snapshot error:", err));

    return () => {
      unsubNotif();
      unsubFeedback();
    };
  }, [currentUser, isAdmin]);

  const submitFeedback = async (reportData) => {
    const feedbackId = `report-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
    const reporterUserId = currentUser ? currentUser.uid : 'guest';
    const reporterDisplayName = userProfile?.fullName || currentUser?.displayName || currentUser?.username || 'User';
    const reporterUserEmail = currentUser ? currentUser.email : 'guest@masteros.com';

    const newReport = {
      id: feedbackId,
      reporterId: reporterUserId,
      userId: reporterUserId, // Backwards compatibility
      reporterName: reporterDisplayName,
      userName: reporterDisplayName,
      reporterEmail: reporterUserEmail,
      userEmail: reporterUserEmail,
      recipientId: ADMIN_RECIPIENT_ID,
      visibility: 'private',

      type: reportData.type || 'problem', // 'bug' | 'problem' | 'feedback' | 'suggestion'
      title: reportData.title.trim(),
      description: reportData.description.trim(),
      section: reportData.section || 'General',
      stepsToReproduce: reportData.stepsToReproduce || '',
      severity: reportData.severity || 'Normal',
      status: 'Open', // 'Open' | 'Under Review' | 'In Progress' | 'Resolved' | 'Closed'
      adminNotes: '',
      adminReply: '',
      
      metadata: {
        userAgent: typeof navigator !== 'undefined' ? navigator.userAgent : '',
        screenCategory: typeof window !== 'undefined' && window.innerWidth < 768 ? 'Mobile' : 'Desktop',
        pageUrl: typeof window !== 'undefined' ? window.location.pathname : '',
        appVersion: '1.0.0'
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    setFeedbackReports(prev => [newReport, ...prev]);

    if (currentUser) {
      try {
        await setDoc(doc(db, 'feedback', feedbackId), newReport);

        // Admin-ONLY Private Notification
        const notifId = `notif-${Date.now()}`;
        const adminNotif = {
          id: notifId,
          targetUserId: ADMIN_RECIPIENT_ID,
          recipientId: ADMIN_RECIPIENT_ID,
          visibility: 'private',
          type: 'bug',
          title: `🐛 New Report from ${newReport.reporterName}`,
          message: `"${newReport.title}" (${newReport.type.toUpperCase()})`,
          feedbackId: feedbackId,
          reportId: feedbackId,
          unread: true,
          createdAt: new Date().toISOString()
        };
        await setDoc(doc(db, 'notifications', notifId), adminNotif);
      } catch (err) {
        console.error("Firestore submitFeedback error:", err);
      }
    }
    return feedbackId;
  };

  const updateFeedbackStatus = async (feedbackId, newStatus, adminReply = '', adminNotes = '') => {
    const targetReport = feedbackReports.find(f => f.id === feedbackId);
    if (!targetReport) return;

    const updatedData = {
      status: newStatus,
      updatedAt: new Date().toISOString()
    };
    if (adminReply !== undefined && adminReply !== '') updatedData.adminReply = adminReply;
    if (adminNotes !== undefined && adminNotes !== '') updatedData.adminNotes = adminNotes;

    setFeedbackReports(prev => prev.map(f => f.id === feedbackId ? { ...f, ...updatedData } : f));

    if (currentUser) {
      try {
        await updateDoc(doc(db, 'feedback', feedbackId), updatedData);

        const targetUser = targetReport.reporterId || targetReport.userId;
        if (targetUser && targetUser !== 'guest') {
          const notifId = `notif-user-${Date.now()}`;
          const userNotif = {
            id: notifId,
            targetUserId: targetUser,
            recipientId: targetUser,
            visibility: 'private',
            type: 'feedback_update',
            title: `🔔 Your Bug Report Was Updated`,
            message: `Status: ${newStatus} for "${targetReport.title}"`,
            feedbackId: feedbackId,
            reportId: feedbackId,
            unread: true,
            createdAt: new Date().toISOString()
          };
          await setDoc(doc(db, 'notifications', notifId), userNotif);
        }
      } catch (err) {
        console.error("Firestore updateFeedbackStatus error:", err);
      }
    }
  };

  const markNotificationAsRead = async (notifId) => {
    setUserNotifications(prev => prev.map(n => n.id === notifId ? { ...n, unread: false } : n));
    if (currentUser) {
      try {
        await updateDoc(doc(db, 'notifications', notifId), { unread: false });
      } catch (err) {
        console.error("Firestore markNotificationAsRead error:", err);
      }
    }
  };

  const markAllNotificationsAsRead = async () => {
    setUserNotifications(prev => prev.map(n => ({ ...n, unread: false })));
    if (currentUser) {
      try {
        const unreadList = userNotifications.filter(n => n.unread);
        await Promise.all(unreadList.map(n => updateDoc(doc(db, 'notifications', n.id), { unread: false })));
      } catch (err) {
        console.error("Firestore markAllNotificationsAsRead error:", err);
      }
    }
  };
  const addJourney = async (journey) => {
    if (!currentUser) return;
    const journeyId = journey.id || `journey-${Date.now()}`;
    const newJourney = {
      userId: currentUser.uid,
      title: journey.title || 'New Journey',
      description: journey.description || '',
      icon: journey.icon || 'explore',
      theme: journey.theme || 'purple',
      coverColor: journey.coverColor || '#8B5CF6',
      estDuration: journey.estDuration || '30 Hours',
      difficulty: journey.difficulty || 'Intermediate',
      nodes: journey.nodes || [],
      createdAt: new Date().toISOString()
    };
    await setDoc(doc(db, 'journeys', journeyId), newJourney);
  };

  const updateJourney = async (journeyId, updatedFields) => {
    if (!currentUser) return;
    setJourneys(prev => prev.map(j => j.id === journeyId ? { ...j, ...updatedFields } : j));
    await updateDoc(doc(db, 'journeys', journeyId), updatedFields);
  };

  const deleteJourney = async (journeyId) => {
    if (!currentUser) return;
    await deleteDoc(doc(db, 'journeys', journeyId));
  };

  // ================= WORKSPACE CRUD OPERATIONS =================
  const addWorkspace = async (arg1, arg2) => {
    if (!currentUser || !userProfile) return;
    let workspace = arg1;
    let wsId;

    if (typeof arg1 === 'string' && typeof arg2 === 'object' && arg2 !== null) {
      wsId = arg1;
      workspace = arg2;
    } else if (typeof arg1 === 'object' && arg1 !== null) {
      wsId = arg1.id || `ws-${Date.now()}`;
      workspace = arg1;
    } else {
      return;
    }

    const now = new Date().toISOString();
    const newWorkspace = {
      ownerId: currentUser.uid,
      title: workspace.title || '',
      description: workspace.description || '',
      tag: workspace.tag || '',
      technology: workspace.technology || '',
      technologySlug: workspace.technologySlug || '',
      technologyId: workspace.technologyId || '',
      progress: workspace.progress || 0,
      streak: 0,
      isPublic: workspace.isPublic || false,
      icon: workspace.icon || 'folder',
      bannerImage: workspace.bannerImage || 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80',
      colorTheme: workspace.colorTheme || 'primary',
      category: workspace.category || 'Learning',
      roadmaps: workspace.roadmaps || [],
      unitTodos: workspace.unitTodos || [],
      notes: workspace.notes || '### Workspace Notes',
      resources: workspace.resources || [],
      projects: workspace.projects || [],
      milestones: workspace.milestones || [],
      collaborators: workspace.collaborators || [],
      createdAt: workspace.createdAt || now,
      lastActivityAt: workspace.lastActivityAt || workspace.createdAt || now,
      // Semester Academic Workspace attributes
      workspaceType: workspace.workspaceType || (workspace.category === 'Semester' ? 'semester' : 'normal'),
      semester: workspace.semester || '',
      subjectCode: workspace.subjectCode || '',
      subjectId: workspace.subjectId || '',
      subjectName: workspace.subjectName || ''
    };

    // Optimistic local update for instant UI feedback & offline/guest resilience
    setWorkspaces(prev => {
      const exists = prev.some(w => w.id === wsId);
      const next = exists 
        ? prev.map(w => w.id === wsId ? { id: wsId, ...newWorkspace } : w) 
        : [{ id: wsId, ...newWorkspace }, ...prev];
      localStorage.setItem('cache_workspaces', JSON.stringify(next));
      return next;
    });

    if (!isGuestMode) {
      await setDoc(doc(db, 'workspaces', wsId), newWorkspace);

      const featured = userProfile.featuredWorkspaces || [];
      await updateDoc(doc(db, 'users', currentUser.uid), {
        featuredWorkspaces: [wsId, ...featured]
      });
    }
  };

  const syncSharedWorkspace = async (wsId, wsData) => {
    if (wsData.isShared && wsData.shareId) {
      try {
        const sharedRef = doc(db, 'sharedWorkspaces', wsData.shareId);
        
        // Preserve full roadmap track structure including topics, subtopics, resources and metadata
        const fullRoadmaps = wsData.roadmaps || [];

        await setDoc(sharedRef, {
          workspaceId: wsId,
          shareId: wsData.shareId,
          ownerId: wsData.ownerId || currentUser.uid,
          ownerUsername: userProfile?.username || '',
          title: wsData.title,
          description: wsData.description || '',
          category: wsData.category || 'Learning',
          tag: wsData.tag || '',
          technology: wsData.technology || '',
          technologySlug: wsData.technologySlug || '',
          technologyId: wsData.technologyId || '',
          icon: wsData.icon || 'folder',
          colorTheme: wsData.colorTheme || 'primary',
          bannerImage: wsData.bannerImage || '',
          progress: wsData.progress || 0,
          password: wsData.sharePassword || wsData.sharePin || '',
          tracks: fullRoadmaps,
          roadmaps: fullRoadmaps,
          resources: wsData.resources || []
        });
      } catch (err) {
        console.error("Error syncing shared workspace snapshot:", err);
      }
    }
  };

  const verifySharedWorkspace = async (shareId, password) => {
    const q = query(
      collection(db, 'sharedWorkspaces'),
      where('shareId', '==', shareId),
      where('password', '==', password)
    );
    const snap = await getDocs(q);
    if (snap.empty) {
      throw new Error("Invalid Share ID or Password.");
    }
    const data = snap.docs[0].data();
    return {
      id: snap.docs[0].id,
      ...data,
      tracks: data.tracks || data.roadmaps || []
    };
  };

  const requestCollaboration = async (workspaceId, ownerId) => {
    if (!currentUser || !userProfile) return;

    try {
      const wsRef = doc(db, 'workspaces', workspaceId);
      const wsSnap = await getDoc(wsRef);
      const wsTitle = wsSnap.exists() ? wsSnap.data().title : 'Workspace';

      // Send a notification request to the owner
      await addDoc(collection(db, 'notifications'), {
        userId: ownerId, // Firebase UID of owner
        text: `${userProfile.fullName} (@${userProfile.username}) has requested to collaborate on your workspace: ${wsTitle}.`,
        type: 'Workspace',
        read: false,
        timestamp: new Date().toISOString(),
        meta: { 
          workspaceId, 
          role: 'Editor', 
          senderName: userProfile.fullName, 
          isCollabRequest: true,
          requesterUserId: userProfile.userId // store requester's username/ID
        }
      });
      return { success: true, message: 'Collaboration request sent to the workspace owner.' };
    } catch (err) {
      console.error("Error requesting collaboration:", err);
      throw new Error('Failed to send request: ' + err.message);
    }
  };

  const touchWorkspace = async (wsId) => {
    if (!wsId || !currentUser) return;
    const now = new Date().toISOString();
    setWorkspaces(prev => prev.map(w => w.id === wsId ? { ...w, lastActivityAt: now } : w));
    setCollaboratedWorkspaces(prev => prev.map(w => w.id === wsId ? { ...w, lastActivityAt: now } : w));
    try {
      await updateDoc(doc(db, 'workspaces', wsId), {
        lastActivityAt: now
      });
    } catch (err) {
      console.error("Error updating workspace activity timestamp:", err);
    }
  };

  const updateWorkspace = async (wsId, updatedFields) => {
    if (!currentUser) return;
    const now = new Date().toISOString();
    const fieldsToSave = {
      lastActivityAt: now,
      ...updatedFields
    };

    setWorkspaces(prev => {
      const next = prev.map(w => w.id === wsId ? { ...w, ...fieldsToSave } : w);
      localStorage.setItem('cache_workspaces', JSON.stringify(next));
      return next;
    });
    setCollaboratedWorkspaces(prev => prev.map(w => w.id === wsId ? { ...w, ...fieldsToSave } : w));

    if (!isGuestMode) {
      await updateDoc(doc(db, 'workspaces', wsId), fieldsToSave);
    }

    const wsObj = workspaces.find(w => w.id === wsId) || collaboratedWorkspaces.find(w => w.id === wsId);
    if (wsObj) {
      const mergedWs = { ...wsObj, ...fieldsToSave };
      if (mergedWs.isShared && mergedWs.shareId) {
        await syncSharedWorkspace(wsId, mergedWs);
      } else if (!mergedWs.isShared && wsObj.shareId) {
        try {
          await deleteDoc(doc(db, 'sharedWorkspaces', wsObj.shareId));
        } catch (err) {
          console.error("Error deleting shared snapshot:", err);
        }
      }
    }
  };

  const deleteWorkspace = async (wsId) => {
    if (!currentUser) return;

    const wsObj = workspaces.find(w => w.id === wsId) || collaboratedWorkspaces.find(w => w.id === wsId);
    
    // Strict Authorization check: only owner can delete workspace
    if (wsObj && wsObj.ownerId && wsObj.ownerId !== currentUser.uid) {
      throw new Error("Unauthorized: Only the workspace owner can delete this workspace.");
    }

    if (wsObj && wsObj.shareId) {
      try {
        await deleteDoc(doc(db, 'sharedWorkspaces', wsObj.shareId));
      } catch (err) {
        console.error("Error deleting shared snapshot during deletion:", err);
      }
    }

    try {
      const batch = writeBatch(db);

      // 1. Delete workspace doc
      batch.delete(doc(db, 'workspaces', wsId));

      // 2. Remove from user featured workspaces
      if (userProfile?.featuredWorkspaces) {
        const featured = userProfile.featuredWorkspaces.filter(id => id !== wsId);
        batch.update(doc(db, 'users', currentUser.uid), {
          featuredWorkspaces: featured
        });
      }

      // 3. Delete tasks associated with workspace
      const tasksQuery = query(collection(db, 'tasks'), where('workspaceId', '==', wsId));
      const tasksSnap = await getDocs(tasksQuery);
      tasksSnap.forEach((taskDoc) => {
        batch.delete(taskDoc.ref);
      });

      // 4. Delete collaboration links (collaborators collection doc)
      batch.delete(doc(db, 'collaborators', wsId));

      // 5. Delete invites / notifications
      const notifsQuery = query(collection(db, 'notifications'), where('meta.workspaceId', '==', wsId));
      const notifsSnap = await getDocs(notifsQuery);
      notifsSnap.forEach((notifDoc) => {
        batch.delete(notifDoc.ref);
      });

      await batch.commit();
    } catch (err) {
      console.warn("Firestore delete batch operation handled:", err);
    }

    // Immediately update local React state and localStorage cache
    setWorkspaces(prev => {
      const updated = prev.filter(w => w.id !== wsId);
      localStorage.setItem('cache_workspaces', JSON.stringify(updated));
      return updated;
    });
    setCollaboratedWorkspaces(prev => {
      const updated = prev.filter(w => w.id !== wsId);
      localStorage.setItem('cache_collaborated_workspaces', JSON.stringify(updated));
      return updated;
    });
  };

  const toggleSubtopic = async (wsId, roadmapId, topicId, subtopicId) => {
    if (!currentUser) return;

    // Retrieve active workspace from local state
    const localWs = workspaces.find(w => w.id === wsId) || collaboratedWorkspaces.find(w => w.id === wsId);
    if (!localWs) return;

    // Determine target subtopic current done state and calculate target completion
    let isNowDone = true;
    const localRm = (localWs.roadmaps || []).find(rm => rm.id === roadmapId);
    if (localRm) {
      const localT = (localRm.topics || []).find(t => t.id === topicId);
      if (localT) {
        const localSt = (localT.subtopics || []).find(st => st.id === subtopicId);
        if (localSt) {
          isNowDone = !localSt.done;
        }
      }
    }

    const updateLocalWorkspaces = (list, targetState) => {
      const now = new Date().toISOString();
      return list.map(ws => {
        if (ws.id !== wsId) return ws;
        const updatedRoadmaps = (ws.roadmaps || []).map((rm) => {
          if (rm.id !== roadmapId) return rm;

          const updatedTopics = (rm.topics || []).map((t) => {
            if (t.id !== topicId) return t;

            const updatedSubtopics = (t.subtopics || []).map((st) => {
              if (st.id !== subtopicId) return st;
              return { ...st, done: targetState };
            });

            return { ...t, subtopics: updatedSubtopics };
          });

          return { ...rm, topics: updatedTopics };
        });

        let totalSubtopics = 0;
        let completedSubtopics = 0;

        updatedRoadmaps.forEach((rm) => {
          (rm.topics || []).forEach((t) => {
            (t.subtopics || []).forEach((st) => {
              totalSubtopics++;
              if (st.done) completedSubtopics++;
            });
          });
        });

        const overallProgress = totalSubtopics > 0 ? Math.round((completedSubtopics / totalSubtopics) * 100) : 0;

        return {
          ...ws,
          roadmaps: updatedRoadmaps,
          progress: overallProgress,
          lastActivityAt: now
        };
      });
    };

    // Apply optimistic updates to states instantly
    setWorkspaces(prev => updateLocalWorkspaces(prev, isNowDone));
    setCollaboratedWorkspaces(prev => updateLocalWorkspaces(prev, isNowDone));

    try {
      const wsRef = doc(db, 'workspaces', wsId);
      const now = new Date().toISOString();
      
      // Calculate updated fields using localWs data
      const updatedRoadmaps = (localWs.roadmaps || []).map((rm) => {
        if (rm.id !== roadmapId) return rm;

        const updatedTopics = (rm.topics || []).map((t) => {
          if (t.id !== topicId) return t;

          const updatedSubtopics = (t.subtopics || []).map((st) => {
            if (st.id !== subtopicId) return st;
            return { ...st, done: isNowDone };
          });

          return { ...t, subtopics: updatedSubtopics };
        });

        return { ...rm, topics: updatedTopics };
      });

      let totalSubtopics = 0;
      let completedSubtopics = 0;

      updatedRoadmaps.forEach((rm) => {
        (rm.topics || []).forEach((t) => {
          (t.subtopics || []).forEach((st) => {
            totalSubtopics++;
            if (st.done) completedSubtopics++;
          });
        });
      });

      const overallProgress = totalSubtopics > 0 ? Math.round((completedSubtopics / totalSubtopics) * 100) : 0;

      // Write directly to Firestore, bypassing additional slow getDoc reads
      await updateDoc(wsRef, {
        roadmaps: updatedRoadmaps,
        progress: overallProgress,
        lastActivityAt: now
      });

      if (localWs.isShared && localWs.shareId) {
        const mergedWs = { ...localWs, roadmaps: updatedRoadmaps, progress: overallProgress };
        await syncSharedWorkspace(wsId, mergedWs);
      }

      if (isNowDone) {
        await logProductiveActivity('subtopic');
        if (localRm) {
          const localT = (localRm.topics || []).find(t => t.id === topicId);
          if (localT) {
            const updatedSubtopics = (localT.subtopics || []).map((st) => {
              if (st.id === subtopicId) return { ...st, done: true };
              return st;
            });
            if (updatedSubtopics.every(st => st.done)) {
              await logProductiveActivity('topic');
            }
          }
        }
      } else {
        if (userProfile) {
          const newXp = Math.max(0, (userProfile.xp || 0) - 10);
          await updateDoc(doc(db, 'users', currentUser.uid), { xp: newXp });
          if (userProfile.userId) {
            await setDoc(doc(db, 'leaderboards', userProfile.userId), { xp: newXp }, { merge: true });
          }
        }
      }
    } catch (err) {
      console.error("Error syncing subtopic toggle with Firestore:", err);
      // Revert optimistic updates on error
      setWorkspaces(prev => updateLocalWorkspaces(prev, !isNowDone));
      setCollaboratedWorkspaces(prev => updateLocalWorkspaces(prev, !isNowDone));
    }
  };

  // Detailed Topic Tracking for Semester & Standard Workspaces
  // Supports 'not_started', 'in_progress', 'completed' status
  const updateTopicStatus = async (wsId, roadmapId, topicId, status, subtopicId = null) => {
    if (!currentUser) return;

    const localWs = workspaces.find(w => w.id === wsId) || collaboratedWorkspaces.find(w => w.id === wsId);
    if (!localWs) return;

    const updateRoadmapsData = (roadmaps) => {
      return (roadmaps || []).map((rm) => {
        if (rm.id !== roadmapId) return rm;

        const updatedTopics = (rm.topics || []).map((t) => {
          if (t.id !== topicId) return t;

          if (subtopicId) {
            // Updating a specific subtopic
            const updatedSubtopics = (t.subtopics || []).map((st) => {
              if (st.id !== subtopicId) return st;
              const isDone = status === 'completed';
              return { ...st, status, done: isDone };
            });

            // Derive parent topic status from subtopics
            const allCompleted = updatedSubtopics.length > 0 && updatedSubtopics.every(st => st.status === 'completed' || st.done);
            const hasStarted = updatedSubtopics.some(st => st.status === 'in_progress' || st.status === 'completed' || st.done);
            const parentStatus = allCompleted ? 'completed' : (hasStarted ? 'in_progress' : 'not_started');

            return {
              ...t,
              status: parentStatus,
              done: allCompleted,
              subtopics: updatedSubtopics
            };
          } else {
            // Updating the topic directly
            const isDone = status === 'completed';
            const updatedSubtopics = (t.subtopics || []).map((st) => {
              if (status === 'completed') {
                return { ...st, status: 'completed', done: true };
              } else if (status === 'not_started') {
                return { ...st, status: 'not_started', done: false };
              }
              return st;
            });

            return {
              ...t,
              status,
              done: isDone,
              subtopics: updatedSubtopics
            };
          }
        });

        return { ...rm, topics: updatedTopics };
      });
    };

    const calculateOverallProgress = (roadmaps) => {
      let total = 0;
      let completed = 0;

      roadmaps.forEach((rm) => {
        (rm.topics || []).forEach((t) => {
          if (t.subtopics && t.subtopics.length > 0) {
            t.subtopics.forEach((st) => {
              total++;
              if (st.status === 'completed' || st.done) completed++;
            });
          } else {
            total++;
            if (t.status === 'completed' || t.done) completed++;
          }
        });
      });

      return total > 0 ? Math.round((completed / total) * 100) : 0;
    };

    const now = new Date().toISOString();
    const updatedRoadmaps = updateRoadmapsData(localWs.roadmaps || []);
    const newProgress = calculateOverallProgress(updatedRoadmaps);

    const updateList = (list) => {
      return list.map(ws => {
        if (ws.id !== wsId) return ws;
        return {
          ...ws,
          roadmaps: updatedRoadmaps,
          progress: newProgress,
          lastActivityAt: now
        };
      });
    };

    // Optimistically update states & localStorage
    setWorkspaces(prev => {
      const next = updateList(prev);
      localStorage.setItem('cache_workspaces', JSON.stringify(next));
      return next;
    });
    setCollaboratedWorkspaces(prev => updateList(prev));

    try {
      if (!isGuestMode) {
        const wsRef = doc(db, 'workspaces', wsId);
        await updateDoc(wsRef, {
          roadmaps: updatedRoadmaps,
          progress: newProgress,
          lastActivityAt: now
        });

        if (localWs.isShared && localWs.shareId) {
          const mergedWs = { ...localWs, roadmaps: updatedRoadmaps, progress: newProgress };
          await syncSharedWorkspace(wsId, mergedWs);
        }
      }

      if (status === 'completed') {
        await logProductiveActivity('topic');
      }
    } catch (err) {
      console.error("Error updating topic status:", err);
    }
  };

  // ================= ISOLATED SEM WORKSPACE OPERATIONS =================
  const initSemSubjectWorkspace = async (payload) => {
    if (!currentUser || !payload) return null;
    const semSlug = (payload.semester || 'sem3').toLowerCase().replace(/\s+/g, '');
    const semWsId = `${currentUser.uid}_${semSlug}_${payload.subjectId}`;

    const existing = semWorkspaces.find(w => w.id === semWsId || (w.semester === payload.semester && w.subjectId === payload.subjectId));
    if (existing) return existing;

    const now = new Date().toISOString();
    const newSemWs = {
      ...payload,
      id: semWsId,
      ownerId: currentUser.uid,
      userId: currentUser.uid,
      workspaceType: 'semester',
      unitTodosInitialized: true,
      createdAt: now,
      lastActivityAt: now
    };

    setSemWorkspaces(prev => {
      if (prev.some(w => w.id === semWsId)) return prev;
      const next = [...prev, newSemWs];
      localStorage.setItem('cache_sem_workspaces', JSON.stringify(next));
      return next;
    });

    if (!isGuestMode) {
      try {
        await setDoc(doc(db, 'semWorkspaces', semWsId), newSemWs, { merge: true });
      } catch (err) {
        console.error("Error initializing semWorkspace:", err);
      }
    }
    return newSemWs;
  };

  const updateSemWorkspace = async (semWsId, updatedFields) => {
    if (!currentUser) return;
    const now = new Date().toISOString();
    const fieldsToSave = {
      lastActivityAt: now,
      ...updatedFields
    };

    setSemWorkspaces(prev => {
      const next = prev.map(w => w.id === semWsId ? { ...w, ...fieldsToSave } : w);
      localStorage.setItem('cache_sem_workspaces', JSON.stringify(next));
      return next;
    });

    if (!isGuestMode) {
      try {
        await setDoc(doc(db, 'semWorkspaces', semWsId), fieldsToSave, { merge: true });
      } catch (err) {
        console.error("Error updating semWorkspace:", err);
      }
    }

    const wsObj = semWorkspaces.find(w => w.id === semWsId);
    if (wsObj) {
      const mergedWs = { ...wsObj, ...fieldsToSave };
      if (mergedWs.isShared && mergedWs.shareId) {
        await syncSharedWorkspace(semWsId, mergedWs);
      }
    }
  };

  const updateSemTopicStatus = async (semWsId, roadmapId, topicId, status, subtopicId = null) => {
    if (!currentUser) return;
    const localWs = semWorkspaces.find(w => w.id === semWsId);
    if (!localWs) return;

    const updatedRoadmaps = (localWs.roadmaps || []).map((rm) => {
      if (rm.id !== roadmapId) return rm;
      const updatedTopics = (rm.topics || []).map((t) => {
        if (t.id !== topicId) return t;
        if (subtopicId) {
          const updatedSubtopics = (t.subtopics || []).map((st) => {
            if (st.id !== subtopicId) return st;
            return { ...st, status, done: status === 'completed' };
          });
          const allCompleted = updatedSubtopics.length > 0 && updatedSubtopics.every(st => st.status === 'completed' || st.done);
          const hasStarted = updatedSubtopics.some(st => st.status === 'in_progress' || st.status === 'completed' || st.done);
          const parentStatus = allCompleted ? 'completed' : (hasStarted ? 'in_progress' : 'not_started');
          return { ...t, status: parentStatus, done: allCompleted, subtopics: updatedSubtopics };
        } else {
          const isDone = status === 'completed';
          const updatedSubtopics = (t.subtopics || []).map((st) => {
            if (status === 'completed') return { ...st, status: 'completed', done: true };
            if (status === 'not_started') return { ...st, status: 'not_started', done: false };
            return st;
          });
          return { ...t, status, done: isDone, subtopics: updatedSubtopics };
        }
      });
      return { ...rm, topics: updatedTopics };
    });

    let total = 0;
    let completed = 0;
    updatedRoadmaps.forEach((rm) => {
      (rm.topics || []).forEach((t) => {
        if (t.subtopics && t.subtopics.length > 0) {
          t.subtopics.forEach((st) => {
            total++;
            if (st.status === 'completed' || st.done) completed++;
          });
        } else {
          total++;
          if (t.status === 'completed' || t.done) completed++;
        }
      });
    });
    const newProgress = total > 0 ? Math.round((completed / total) * 100) : 0;

    await updateSemWorkspace(semWsId, {
      roadmaps: updatedRoadmaps,
      progress: newProgress
    });

    if (status === 'completed') {
      await logProductiveActivity('topic');
    }
  };

  // ================= FOLLOW / SOCIAL OPERATIONS =================
  const sendFollowRequest = async (targetId) => {
    if (!currentUser || !userProfile) return;
    const targetUser = allUsers.find(u => u.userId === targetId);
    if (!targetUser) return;
    const targetUid = targetUser.uid;

    if (sentRequests.includes(targetId) || friends.includes(targetId)) return;

    const reqId = `req_${currentUser.uid}_${targetUid}`;
    await setDoc(doc(db, 'friendRequests', reqId), {
      senderUid: currentUser.uid,
      senderUserId: userProfile.userId,
      senderName: userProfile.fullName,
      receiverUid: targetUid,
      receiverUserId: targetId,
      status: 'pending',
      timestamp: new Date().toISOString()
    });

    await addDoc(collection(db, 'notifications'), {
      userId: targetUid,
      text: `Friend request from ${userProfile.fullName}.`,
      type: 'Friends',
      read: false,
      timestamp: new Date().toISOString(),
      meta: { senderId: userProfile.userId, isFriendRequest: true, requestDocId: reqId }
    });

    const sentNotifId = `notif-sent-${Date.now()}`;
    await setDoc(doc(db, 'notifications', sentNotifId), {
      userId: currentUser.uid,
      text: `Follow request sent to ${targetUser.fullName}.`,
      type: 'Friends',
      read: false,
      timestamp: new Date().toISOString(),
      meta: { senderId: targetId }
    });
  };

  const acceptFollowRequest = async (notifId) => {
    if (!currentUser || !userProfile) return;
    const notif = notifications.find((n) => n.id === notifId);
    if (!notif) return;
    
    const senderUserId = notif.meta.senderId;
    const senderUser = allUsers.find(u => u.userId === senderUserId);
    if (!senderUser) return;
    const senderUid = senderUser.uid;

    await deleteDoc(doc(db, 'notifications', notifId));

    const friendshipId = [currentUser.uid, senderUid].sort().join('_');
    await setDoc(doc(db, 'friends', friendshipId), {
      uids: [currentUser.uid, senderUid],
      userIds: [userProfile.userId, senderUserId].sort(),
      timestamp: new Date().toISOString()
    });

    const reqId = `req_${senderUid}_${currentUser.uid}`;
    await deleteDoc(doc(db, 'friendRequests', reqId));

    await addDoc(collection(db, 'notifications'), {
      userId: senderUid,
      text: `${userProfile.fullName} accepted your follow request.`,
      type: 'Friends',
      read: false,
      timestamp: new Date().toISOString(),
      meta: { senderId: userProfile.userId }
    });

    const accNotifId = `notif-acc-${Date.now()}`;
    await setDoc(doc(db, 'notifications', accNotifId), {
      userId: currentUser.uid,
      text: `You accepted ${senderUser.fullName}'s follow request.`,
      type: 'Friends',
      read: false,
      timestamp: new Date().toISOString(),
      meta: { senderId: senderUserId }
    });
  };

  const rejectFollowRequest = async (notifId) => {
    if (!currentUser) return;
    const notif = notifications.find((n) => n.id === notifId);
    if (!notif) return;

    const senderUserId = notif.meta.senderId;
    const senderUser = allUsers.find(u => u.userId === senderUserId);
    if (senderUser) {
      const reqId = `req_${senderUser.uid}_${currentUser.uid}`;
      await deleteDoc(doc(db, 'friendRequests', reqId));
    }

    await deleteDoc(doc(db, 'notifications', notifId));
  };

  const unfollowFriend = async (friendUserId) => {
    if (!currentUser || !userProfile) return;
    const friendUser = allUsers.find(u => u.userId === friendUserId);
    if (!friendUser) return;

    const friendshipId = [currentUser.uid, friendUser.uid].sort().join('_');
    await deleteDoc(doc(db, 'friends', friendshipId));

    const reqId1 = `req_${currentUser.uid}_${friendUser.uid}`;
    const reqId2 = `req_${friendUser.uid}_${currentUser.uid}`;
    await deleteDoc(doc(db, 'friendRequests', reqId1));
    await deleteDoc(doc(db, 'friendRequests', reqId2));
  };

  // ================= CHAT OPERATIONS =================
  const sendChatMessage = async (friendUserId, text, type = 'text', payload = null, replyTo = null) => {
    if (!currentUser || !userProfile) return;
    const friendUser = allUsers.find(u => u.userId === friendUserId);
    if (!friendUser) return;

    const chatRoomId = [userProfile.userId, friendUserId].sort().join('_');

    await setDoc(doc(db, 'chats', chatRoomId), {
      userIds: [userProfile.userId, friendUserId].sort(),
      uids: [currentUser.uid, friendUser.uid].sort(),
      lastMessage: text,
      lastMessageTimestamp: new Date().toISOString()
    }, { merge: true });

    const msgId = `msg-${Date.now()}`;
    const newMsg = {
      senderId: userProfile.userId,
      senderUserId: userProfile.userId,
      text,
      timestamp: new Date().toISOString(),
      seen: false,
      status: 'sent',
      reactions: [],
      type,
      payload,
      replyTo
    };
    await setDoc(doc(db, `chats/${chatRoomId}/messages`, msgId), newMsg);
  };

  const markMessagesAsSeen = async (friendUserId) => {
    if (!currentUser || !userProfile || !userProfile.userId) return;
    const chatRoomId = [userProfile.userId, friendUserId].sort().join('_');
    const friendMessages = chats[friendUserId] || [];
    
    // Find all messages from the friend that are not 'seen'
    const unseenMsgs = friendMessages.filter(
      (msg) => msg.senderId !== userProfile.userId && msg.status !== 'seen'
    );
    
    if (unseenMsgs.length > 0) {
      try {
        const batch = writeBatch(db);
        unseenMsgs.forEach((msg) => {
          batch.update(doc(db, `chats/${chatRoomId}/messages`, msg.id), { 
            status: 'seen', 
            seen: true 
          });
        });
        await batch.commit();
      } catch (err) {
        console.error("Error marking messages as seen:", err);
      }
    }
  };

  const setMyTypingStatus = async (isTyping) => {
    if (!currentUser || !userProfile || !userProfile.userId) return;
    try {
      const typingRef = doc(db, 'typingStatus', userProfile.userId);
      await setDoc(typingRef, {
        typing: isTyping,
        updatedAt: new Date().toISOString()
      }, { merge: true });
    } catch (err) {
      console.error("Error setting typing status:", err);
    }
  };

  const addChatReaction = async (friendUserId, msgIndex, reaction) => {
    if (!currentUser || !userProfile) return;
    const friendMessages = chats[friendUserId] || [];
    const targetMsg = friendMessages[msgIndex];
    if (!targetMsg || !targetMsg.id) return;

    const chatRoomId = [userProfile.userId, friendUserId].sort().join('_');
    const msgRef = doc(db, `chats/${chatRoomId}/messages`, targetMsg.id);
    const msgSnap = await getDoc(msgRef);
    if (msgSnap.exists()) {
      const msg = msgSnap.data();
      const reactions = msg.reactions || [];
      const updatedReactions = reactions.includes(reaction)
        ? reactions.filter(r => r !== reaction)
        : [...reactions, reaction];
      await updateDoc(msgRef, { reactions: updatedReactions });
    }
  };

  // ================= COLLABORATION OPERATIONS =================
  const inviteCollaborator = async (workspaceId, friendUserId, role = 'Editor') => {
    if (!currentUser || !userProfile) return;
    const friendUser = allUsers.find(u => u.userId === friendUserId);
    if (!friendUser) return;

    const list = collaborators[workspaceId] || [];
    if (list.some(c => c.userId === friendUserId)) return;

    const collabRef = doc(db, 'collaborators', workspaceId);
    await setDoc(collabRef, {
      workspaceId,
      users: [...list, { userId: friendUserId, role }]
    }, { merge: true });

    const wsRef = doc(db, 'workspaces', workspaceId);
    const wsSnap = await getDoc(wsRef);
    const wsTitle = wsSnap.exists() ? wsSnap.data().title : 'Workspace';

    await addDoc(collection(db, 'notifications'), {
      userId: friendUser.uid,
      text: `Collaboration invite for workspace: ${wsTitle}.`,
      type: 'Workspace',
      read: false,
      timestamp: new Date().toISOString(),
      meta: { workspaceId, role, senderName: userProfile.fullName, isCollabRequest: true }
    });

    const inviteNotifId = `notif-invite-${Date.now()}`;
    await setDoc(doc(db, 'notifications', inviteNotifId), {
      userId: currentUser.uid,
      text: `Collaboration invite sent to ${friendUser.fullName}.`,
      type: 'Workspace',
      read: false,
      timestamp: new Date().toISOString(),
      meta: { workspaceId, role }
    });
  };

  const acceptCollaborationInvite = async (notifId) => {
    if (!currentUser || !userProfile) return;
    const notif = notifications.find(n => n.id === notifId);
    if (!notif) return;
    const wsId = notif.meta.workspaceId;
    const role = notif.meta.role || 'Editor';

    // If it's a request, the person joining is the requester (meta.requesterUserId)
    // Otherwise, the person joining is the receiver of the invite (userProfile.userId)
    const targetUserId = notif.meta.requesterUserId || userProfile.userId;

    await deleteDoc(doc(db, 'notifications', notifId));

    const collabRef = doc(db, 'collaborators', wsId);
    const collabSnap = await getDoc(collabRef);
    const list = collabSnap.exists() ? (collabSnap.data().users || []) : [];
    
    if (!list.some(c => c.userId === targetUserId)) {
      await setDoc(collabRef, {
        workspaceId: wsId,
        users: [...list, { userId: targetUserId, role }]
      }, { merge: true });
    }

    // Add collaborator userId to the workspace document itself
    const wsRef = doc(db, 'workspaces', wsId);
    const wsSnap = await getDoc(wsRef);
    if (wsSnap.exists()) {
      const wsData = wsSnap.data();
      const currentCollabs = wsData.collaborators || [];
      if (!currentCollabs.includes(targetUserId)) {
        await updateDoc(wsRef, {
          collaborators: [...currentCollabs, targetUserId]
        });
      }
    }

    // Add notification for the user who requested/received access
    if (notif.meta.requesterUserId) {
      const requesterUser = allUsers.find(u => u.userId === targetUserId);
      if (requesterUser) {
        await addDoc(collection(db, 'notifications'), {
          userId: requesterUser.uid,
          text: `Your collaboration request for workspace "${wsSnap.exists() ? wsSnap.data().title : 'Workspace'}" was accepted.`,
          type: 'Workspace',
          read: false,
          timestamp: new Date().toISOString(),
          meta: {}
        });
      }
    } else {
      const joinNotifId = `notif-joined-${Date.now()}`;
      await setDoc(doc(db, 'notifications', joinNotifId), {
        userId: currentUser.uid,
        text: 'You joined a workspace collaboration successfully.',
        type: 'Workspace',
        read: false,
        timestamp: new Date().toISOString(),
        meta: {}
      });
    }
  };

  const rejectCollaborationInvite = async (notifId) => {
    if (!currentUser) return;
    await deleteDoc(doc(db, 'notifications', notifId));
  };

  const removeCollaborator = async (workspaceId, collabUserId) => {
    if (!currentUser) return;
    try {
      // 1. Remove from the workspace document's collaborators array
      const wsRef = doc(db, 'workspaces', workspaceId);
      const wsSnap = await getDoc(wsRef);
      if (wsSnap.exists()) {
        const wsData = wsSnap.data();
        const collaboratorsArray = wsData.collaborators || [];
        const updatedCollaborators = collaboratorsArray.filter(uid => uid !== collabUserId);
        await updateDoc(wsRef, {
          collaborators: updatedCollaborators
        });
      }

      // 2. Remove from the collaborators collection document's users list
      const collabRef = doc(db, 'collaborators', workspaceId);
      const collabSnap = await getDoc(collabRef);
      if (collabSnap.exists()) {
        const collabData = collabSnap.data();
        const usersList = collabData.users || [];
        const updatedUsers = usersList.filter(u => u.userId !== collabUserId);
        await updateDoc(collabRef, {
          users: updatedUsers
        });
      }

      // 3. Send a notification to the removed collaborator
      const removedUser = allUsers.find(u => u.userId === collabUserId);
      if (removedUser) {
        const removeNotifId = `notif-remove-${Date.now()}`;
        await setDoc(doc(db, 'notifications', removeNotifId), {
          userId: removedUser.uid,
          text: `You have been removed from the collaboration on workspace: ${wsSnap.exists() ? wsSnap.data().title : 'Workspace'}.`,
          type: 'Workspace',
          read: false,
          timestamp: new Date().toISOString(),
          meta: { workspaceId }
        });
      }
    } catch (err) {
      console.error("Error removing collaborator:", err);
    }
  };

  // ================= NOTIFICATION UTILITIES =================
  const markNotificationRead = async (notifId) => {
    if (!notifId) return;
    const newRead = new Set(readNotifIds);
    newRead.add(notifId);
    setReadNotifIds(newRead);

    try {
      localStorage.setItem('masteros_read_notifs', JSON.stringify(Array.from(newRead)));
    } catch (_) {}

    if (currentUser) {
      try {
        await updateDoc(doc(db, 'users', currentUser.uid), {
          readNotificationIds: Array.from(newRead)
        });
      } catch (_) {}

      if (!notifId.startsWith('alert-')) {
        try {
          await updateDoc(doc(db, 'notifications', notifId), { read: true });
        } catch (_) {}
      }
    }
  };

  const markAllNotificationsRead = async () => {
    const currentAll = getNotifications();
    const unreadIds = currentAll.filter((n) => !n.read).map((n) => n.id);
    if (unreadIds.length === 0) return;

    const newRead = new Set([...readNotifIds, ...unreadIds]);
    setReadNotifIds(newRead);

    try {
      localStorage.setItem('masteros_read_notifs', JSON.stringify(Array.from(newRead)));
    } catch (_) {}

    if (currentUser) {
      try {
        await updateDoc(doc(db, 'users', currentUser.uid), {
          readNotificationIds: Array.from(newRead)
        });
      } catch (_) {}

      const batch = writeBatch(db);
      let hasBatch = false;
      notifications.forEach((n) => {
        if (!n.read) {
          batch.update(doc(db, 'notifications', n.id), { read: true });
          hasBatch = true;
        }
      });
      if (hasBatch) {
        try {
          await batch.commit();
        } catch (_) {}
      }
    }
  };

  const deleteNotification = async (notifId) => {
    if (!notifId) return;
    const newDel = new Set(deletedNotifIds);
    newDel.add(notifId);
    setDeletedNotifIds(newDel);

    try {
      localStorage.setItem('masteros_deleted_notifs', JSON.stringify(Array.from(newDel)));
    } catch (_) {}

    if (currentUser) {
      try {
        await updateDoc(doc(db, 'users', currentUser.uid), {
          deletedNotificationIds: Array.from(newDel)
        });
      } catch (_) {}

      if (!notifId.startsWith('alert-')) {
        try {
          await deleteDoc(doc(db, 'notifications', notifId));
        } catch (_) {}
      }
    }
  };

  // ================= NOTIFICATION ENGINE COMBINED GETTER =================
  const getNotifications = () => {
    const rawList = [...notifications];

    exams.forEach((exam) => {
      if (exam.status !== 'Completed' && exam.date === tomorrowStr) {
        const id = `alert-exam-${exam.id}`;
        if (!rawList.some((n) => n.id === id)) {
          rawList.push({
            id,
            text: `${exam.name} starts tomorrow.`,
            type: 'Exams',
            read: false,
            timestamp: new Date().toISOString(),
            time: 'Exam Tomorrow'
          });
        }
      }
    });

    assignments.forEach((assign) => {
      if (assign.status !== 'Submitted' && assign.dueDate === tomorrowStr) {
        const id = `alert-assign-${assign.id}`;
        if (!rawList.some((n) => n.id === id)) {
          rawList.push({
            id,
            text: `${assign.name} due in 12 hours.`,
            type: 'Assignments',
            read: false,
            timestamp: new Date().toISOString(),
            time: 'Due Tomorrow'
          });
        }
      }
    });

    tasks.forEach((task) => {
      if (!task.done && !task.workspaceId && task.dueDate && task.dueDate < todayStr) {
        const id = `alert-task-od-${task.id}`;
        if (!rawList.some((n) => n.id === id)) {
          rawList.push({
            id,
            text: `Focus task "${task.text}" is overdue.`,
            type: 'Tasks',
            read: false,
            timestamp: new Date().toISOString(),
            time: 'Overdue'
          });
        }
      }
    });

    tasks.forEach((task) => {
      if (!task.done && task.workspaceId && task.dueDate && task.dueDate < todayStr) {
        const id = `alert-ws-task-od-${task.id}`;
        if (!rawList.some((n) => n.id === id)) {
          rawList.push({
            id,
            text: `Workspace task "${task.text}" deadline is approaching.`,
            type: 'Workspace',
            read: false,
            timestamp: new Date().toISOString(),
            time: 'Overdue'
          });
        }
      }
    });

    const filtered = rawList
      .filter((item) => !deletedNotifIds.has(item.id))
      .map((item) => ({
        ...item,
        read: Boolean(item.read || readNotifIds.has(item.id))
      }));

    return filtered.sort((a, b) => new Date(b.timestamp || 0) - new Date(a.timestamp || 0));
  };

  // ================= DEVELOPER REPORT SUBMISSION =================
  const submitDeveloperReport = async ({ category, subject, description, pageFeature }) => {
    if (!currentUser) throw new Error("User must be logged in to submit a report.");
    
    const reportId = `RPT-${Math.floor(100000 + Math.random() * 900000)}`;
    const reportData = {
      reportId,
      uid: currentUser.uid,
      userEmail: currentUser.email || userProfile?.email || 'unknown@masteros.app',
      userName: userProfile?.fullName || userProfile?.username || 'User',
      category: category || 'Other',
      subject: subject?.trim() || 'No Subject',
      description: description?.trim() || '',
      pageFeature: pageFeature || window.location.pathname,
      createdAt: new Date().toISOString(),
      status: 'Open'
    };

    await addDoc(collection(db, 'developer_reports'), reportData);
    return reportId;
  };

  const initializeUserCollections = async (selectedPresetIds, customWorkspaceNames, profileData) => {
    if (!currentUser) return;
    const uid = currentUser.uid;

    const cleanedProfile = {
      ...profileData,
      xp: 0,
      streak: 0,
      connections: 0,
      workspaces: 0,
      todos: 0,
      activityHistory: {},
      badges: [],
      featuredWorkspaces: []
    };

    // 1. Save user profile doc in Firestore
    const userDocRef = doc(db, 'users', uid);
    await setDoc(userDocRef, cleanedProfile);

    // 2. Save leaderboard entry
    const lbDocRef = doc(db, 'leaderboards', profileData.userId);
    await setDoc(lbDocRef, {
      userId: profileData.userId,
      fullName: profileData.fullName,
      username: profileData.username,
      university: profileData.university,
      xp: 0,
      streak: 0,
      tasksCompleted: 0,
      workspaceCompleted: 0,
      profilePicture: profileData.profilePicture
    });
  };

  return (
    <TaskContext.Provider
      value={{
        currentUser,
        loading,
        authInitializing,
        userDataLoading,
        appReady,
        isOnboarded,
        userProfile,
        setUserProfile: setUserProfileWrapper,
        logout,
        userId: userProfile?.userId || '',
        initializeUserCollections,
        tasks,
        exams,
        assignments,
        workspaces,
        allUsers,
        friends,
        sentRequests,
        chats,
        collaborators,
        collaboratedWorkspaces,
        presenceStates,
        typingStates,
        setMyTypingStatus,
        markMessagesAsSeen,
        privacySettings,
        setPrivacySettings,
        addTask,
        editTask,
        deleteTask,
        toggleTask,
        togglePin,
        addExam,
        editExam,
        deleteExam,
        toggleExam,
        addAssignment,
        editAssignment,
        deleteAssignment,
        toggleAssignment,
        addWorkspace,
        updateWorkspace,
        touchWorkspace,
        deleteWorkspace,
        toggleSubtopic,
        updateTopicStatus,
        semWorkspaces,
        initSemSubjectWorkspace,
        updateSemWorkspace,
        updateSemTopicStatus,
        syncSharedWorkspace,
        verifySharedWorkspace,
        requestCollaboration,
        userRoadmaps,
        addRoadmap,
        updateRoadmap,
        deleteRoadmap,
        setCurrentFocusSkill,
        savedItems,
        addSavedItem: async (item) => {
          const itemId = item.id || `saved-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`;
          const newItem = {
            id: itemId,
            userId: currentUser ? currentUser.uid : 'guest',
            url: item.url || '',
            text: item.text || '',
            title: item.title || 'Saved Resource',
            tags: Array.isArray(item.tags) ? item.tags : [],
            type: item.type || 'link',
            domain: item.domain || '',
            relatedTopicId: item.relatedTopicId || null,
            relatedTopicLabel: item.relatedTopicLabel || null,
            relatedRoadmapId: item.relatedRoadmapId || null,
            relatedWorkspaceId: item.relatedWorkspaceId || null,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
          };
          setSavedItems(prev => [newItem, ...prev]);
          if (currentUser && !isGuestMode) {
            try {
              await setDoc(doc(db, 'savedItems', itemId), newItem);
              await logProductiveActivity('saved_item');
            } catch (err) {
              console.error("Firestore addSavedItem error:", err);
            }
          }
          return itemId;
        },
        updateSavedItem: async (id, updatedFields) => {
          const fieldsToUpdate = {
            ...updatedFields,
            updatedAt: new Date().toISOString()
          };
          setSavedItems(prev => prev.map(item => item.id === id ? { ...item, ...fieldsToUpdate } : item));
          if (currentUser && !isGuestMode) {
            try {
              await updateDoc(doc(db, 'savedItems', id), fieldsToUpdate);
            } catch (err) {
              console.error("Firestore updateSavedItem error:", err);
            }
          }
        },
        deleteSavedItem: async (id) => {
          setSavedItems(prev => prev.filter(item => item.id !== id));
          if (currentUser && !isGuestMode) {
            try {
              await deleteDoc(doc(db, 'savedItems', id));
            } catch (err) {
              console.error("Firestore deleteSavedItem error:", err);
            }
          }
        },
        transferItems,
        addTransferItem: async ({ text = '', url = '', expiryOption = '24h' }) => {
          const transferId = `transfer-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`;
          const expiresAt = calculateExpiryIso(expiryOption);
          const newItem = {
            id: transferId,
            userId: currentUser ? currentUser.uid : 'guest',
            text: text.trim(),
            url: url.trim(),
            expiryOption,
            expiresAt,
            createdAt: new Date().toISOString()
          };
          setTransferItems(prev => [newItem, ...prev]);
          if (currentUser && !isGuestMode) {
            try {
              await setDoc(doc(db, 'transferItems', transferId), newItem);
              await logProductiveActivity('transfer_item');
            } catch (err) {
              console.error("Firestore addTransferItem error:", err);
            }
          }
          return transferId;
        },
        deleteTransferItem: async (id) => {
          setTransferItems(prev => prev.filter(t => t.id !== id));
          if (currentUser && !isGuestMode) {
            try {
              await deleteDoc(doc(db, 'transferItems', id));
            } catch (err) {
              console.error("Firestore deleteTransferItem error:", err);
            }
          }
        },
        saveTransferToGurthu: async (transferItem) => {
          const detectedType = autoDetectSavedType(transferItem.url, transferItem.text);
          const defaultTitle = generateDefaultTitle(transferItem.url, transferItem.text, detectedType);
          
          const itemId = `saved-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`;
          const newItem = {
            id: itemId,
            userId: currentUser ? currentUser.uid : 'guest',
            url: transferItem.url || '',
            text: transferItem.text || '',
            title: defaultTitle,
            tags: [],
            type: detectedType,
            domain: transferItem.url ? extractDomain(transferItem.url) : '',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
          };

          setSavedItems(prev => [newItem, ...prev]);
          setTransferItems(prev => prev.filter(t => t.id !== transferItem.id));

          if (currentUser && !isGuestMode) {
            try {
              await setDoc(doc(db, 'savedItems', itemId), newItem);
              await deleteDoc(doc(db, 'transferItems', transferItem.id));
              await logProductiveActivity('saved_item');
            } catch (err) {
              console.error("Firestore saveTransferToGurthu error:", err);
            }
          }
          return itemId;
        },
        linkSkillToWorkspace,
        workspaceTasksMap,
        sendFollowRequest,
        acceptFollowRequest,
        rejectFollowRequest,
        unfollowFriend,
        sendChatMessage,
        addChatReaction,
        inviteCollaborator,
        acceptCollaborationInvite,
        rejectCollaborationInvite,
        removeCollaborator,
        markNotificationRead,
        markAllNotificationsRead,
        deleteNotification,
        getNotifications,
        submitDeveloperReport,
        logProductiveActivity,
        isAdmin,
        feedbackReports,
        userNotifications,
        submitFeedback,
        updateFeedbackStatus,
        markNotificationAsRead,
        markAllNotificationsAsRead,
        isGuestMode,
        hasPasswordSet,
        hasGoogleConnected,
        loginWithGoogle,
        loginWithEmail,
        registerWithEmail,
        sendResetPasswordEmail,
        linkPasswordToAccount,
        changeUserPassword,
        loginAsGuest,
        exitGuestMode
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};
