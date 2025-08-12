import { QuizQuestion } from '@/types/quiz';

// Quiz Questions Database
export const networkingQuestions: QuizQuestion[] = [
  {
    id: '1-1',
    question: 'What does IP stand for in networking?',
    category: 'Networking',
    difficulty: 'easy',
    options: [
      { id: 'a', text: 'Internet Protocol', isCorrect: true },
      { id: 'b', text: 'Internal Process', isCorrect: false },
      { id: 'c', text: 'Information Processing', isCorrect: false },
      { id: 'd', text: 'Integrated Program', isCorrect: false }
    ],
    explanation: 'IP stands for Internet Protocol, which is a set of rules for routing and addressing packets of data.'
  },
  {
    id: '1-2',
    question: 'Which layer of the OSI model handles routing?',
    category: 'Networking',
    difficulty: 'medium',
    options: [
      { id: 'a', text: 'Physical Layer', isCorrect: false },
      { id: 'b', text: 'Data Link Layer', isCorrect: false },
      { id: 'c', text: 'Network Layer', isCorrect: true },
      { id: 'd', text: 'Transport Layer', isCorrect: false }
    ],
    explanation: 'The Network Layer (Layer 3) of the OSI model is responsible for routing packets between different networks.'
  },
  {
    id: '1-3',
    question: 'What is the default port for HTTP?',
    category: 'Networking',
    difficulty: 'easy',
    options: [
      { id: 'a', text: '21', isCorrect: false },
      { id: 'b', text: '25', isCorrect: false },
      { id: 'c', text: '80', isCorrect: true },
      { id: 'd', text: '443', isCorrect: false }
    ],
    explanation: 'HTTP (HyperText Transfer Protocol) uses port 80 by default, while HTTPS uses port 443.'
  },
  {
    id: '1-4',
    question: 'Which protocol is used for secure web browsing?',
    category: 'Networking',
    difficulty: 'easy',
    options: [
      { id: 'a', text: 'HTTP', isCorrect: false },
      { id: 'b', text: 'HTTPS', isCorrect: true },
      { id: 'c', text: 'FTP', isCorrect: false },
      { id: 'd', text: 'SMTP', isCorrect: false }
    ],
    explanation: 'HTTPS (HTTP Secure) is the secure version of HTTP that uses SSL/TLS encryption.'
  },
  {
    id: '1-5',
    question: 'What does DNS stand for?',
    category: 'Networking',
    difficulty: 'easy',
    options: [
      { id: 'a', text: 'Domain Name System', isCorrect: true },
      { id: 'b', text: 'Dynamic Network Service', isCorrect: false },
      { id: 'c', text: 'Digital Network Security', isCorrect: false },
      { id: 'd', text: 'Data Network Server', isCorrect: false }
    ],
    explanation: 'DNS (Domain Name System) translates domain names into IP addresses.'
  },
  {
    id: '1-6',
    question: 'What is the maximum number of devices that can be connected to a single subnet with a /24 CIDR notation?',
    category: 'Networking',
    difficulty: 'medium',
    options: [
      { id: 'a', text: '254', isCorrect: true },
      { id: 'b', text: '255', isCorrect: false },
      { id: 'c', text: '256', isCorrect: false },
      { id: 'd', text: '253', isCorrect: false }
    ],
    explanation: 'A /24 subnet has 8 host bits (32-24=8), giving 2^8 = 256 total addresses. Subtract 2 for network and broadcast addresses, leaving 254 usable host addresses.'
  },
  {
    id: '1-7',
    question: 'Which protocol is used for email transmission?',
    category: 'Networking',
    difficulty: 'easy',
    options: [
      { id: 'a', text: 'SMTP', isCorrect: true },
      { id: 'b', text: 'HTTP', isCorrect: false },
      { id: 'c', text: 'FTP', isCorrect: false },
      { id: 'd', text: 'TCP', isCorrect: false }
    ],
    explanation: 'SMTP (Simple Mail Transfer Protocol) is used for sending emails between mail servers.'
  },
  {
    id: '1-8',
    question: 'What is the purpose of a firewall in network security?',
    category: 'Networking',
    difficulty: 'medium',
    options: [
      { id: 'a', text: 'To increase network speed', isCorrect: false },
      { id: 'b', text: 'To filter and control network traffic', isCorrect: true },
      { id: 'c', text: 'To provide wireless connectivity', isCorrect: false },
      { id: 'd', text: 'To store network data', isCorrect: false }
    ],
    explanation: 'A firewall monitors and controls incoming and outgoing network traffic based on predetermined security rules.'
  },
  {
    id: '1-9',
    question: 'Which layer of the OSI model is responsible for data encryption?',
    category: 'Networking',
    difficulty: 'hard',
    options: [
      { id: 'a', text: 'Physical Layer', isCorrect: false },
      { id: 'b', text: 'Data Link Layer', isCorrect: false },
      { id: 'c', text: 'Presentation Layer', isCorrect: true },
      { id: 'd', text: 'Application Layer', isCorrect: false }
    ],
    explanation: 'The Presentation Layer (Layer 6) handles data encryption, decryption, compression, and formatting.'
  },
  {
    id: '1-10',
    question: 'What does DHCP stand for?',
    category: 'Networking',
    difficulty: 'easy',
    options: [
      { id: 'a', text: 'Dynamic Host Configuration Protocol', isCorrect: true },
      { id: 'b', text: 'Direct Host Communication Protocol', isCorrect: false },
      { id: 'c', text: 'Distributed Hardware Control Protocol', isCorrect: false },
      { id: 'd', text: 'Dynamic Hardware Configuration Protocol', isCorrect: false }
    ],
    explanation: 'DHCP automatically assigns IP addresses and other network configuration parameters to devices on a network.'
  }
];

export const systemAdminQuestions: QuizQuestion[] = [
  {
    id: '2-1',
    question: 'Which command is used to change file permissions in Linux?',
    category: 'System Administration',
    difficulty: 'easy',
    options: [
      { id: 'a', text: 'chown', isCorrect: false },
      { id: 'b', text: 'chmod', isCorrect: true },
      { id: 'c', text: 'chgrp', isCorrect: false },
      { id: 'd', text: 'ls', isCorrect: false }
    ],
    explanation: 'chmod (change mode) is used to change file and directory permissions in Linux.'
  },
  {
    id: '2-2',
    question: 'What does the "ls -la" command do in Linux?',
    category: 'System Administration',
    difficulty: 'easy',
    options: [
      { id: 'a', text: 'Lists files in current directory', isCorrect: false },
      { id: 'b', text: 'Lists all files including hidden ones with detailed information', isCorrect: true },
      { id: 'c', text: 'Lists only directories', isCorrect: false },
      { id: 'd', text: 'Lists files in alphabetical order', isCorrect: false }
    ],
    explanation: 'The "ls -la" command lists all files (including hidden files starting with .) with detailed information like permissions, ownership, size, and date.'
  },
  {
    id: '2-3',
    question: 'Which file contains user account information in Linux?',
    category: 'System Administration',
    difficulty: 'medium',
    options: [
      { id: 'a', text: '/etc/passwd', isCorrect: true },
      { id: 'b', text: '/etc/shadow', isCorrect: false },
      { id: 'c', text: '/etc/group', isCorrect: false },
      { id: 'd', text: '/etc/hosts', isCorrect: false }
    ],
    explanation: '/etc/passwd contains user account information, while /etc/shadow contains encrypted passwords.'
  },
  {
    id: '2-4',
    question: 'What command is used to display running processes in Linux?',
    category: 'System Administration',
    difficulty: 'easy',
    options: [
      { id: 'a', text: 'ps', isCorrect: true },
      { id: 'b', text: 'ls', isCorrect: false },
      { id: 'c', text: 'cd', isCorrect: false },
      { id: 'd', text: 'pwd', isCorrect: false }
    ],
    explanation: 'The "ps" command displays information about running processes. "ps aux" shows all processes.'
  },
  {
    id: '2-5',
    question: 'Which command is used to create a new directory in Linux?',
    category: 'System Administration',
    difficulty: 'easy',
    options: [
      { id: 'a', text: 'mkdir', isCorrect: true },
      { id: 'b', text: 'rmdir', isCorrect: false },
      { id: 'c', text: 'touch', isCorrect: false },
      { id: 'd', text: 'cd', isCorrect: false }
    ],
    explanation: 'The "mkdir" command creates new directories in Linux.'
  },
  {
    id: '2-6',
    question: 'What does the "grep" command do in Linux?',
    category: 'System Administration',
    difficulty: 'medium',
    options: [
      { id: 'a', text: 'Searches for patterns in files', isCorrect: true },
      { id: 'b', text: 'Compresses files', isCorrect: false },
      { id: 'c', text: 'Changes file permissions', isCorrect: false },
      { id: 'd', text: 'Copies files', isCorrect: false }
    ],
    explanation: 'The "grep" command searches for specific patterns or text within files.'
  },
  {
    id: '2-7',
    question: 'Which file system is commonly used in modern Linux distributions?',
    category: 'System Administration',
    difficulty: 'medium',
    options: [
      { id: 'a', text: 'NTFS', isCorrect: false },
      { id: 'b', text: 'FAT32', isCorrect: false },
      { id: 'c', text: 'ext4', isCorrect: true },
      { id: 'd', text: 'HFS+', isCorrect: false }
    ],
    explanation: 'ext4 (fourth extended filesystem) is the most commonly used file system in modern Linux distributions.'
  },
  {
    id: '2-8',
    question: 'What is the purpose of the "cron" service in Linux?',
    category: 'System Administration',
    difficulty: 'medium',
    options: [
      { id: 'a', text: 'To manage user accounts', isCorrect: false },
      { id: 'b', text: 'To schedule automated tasks', isCorrect: true },
      { id: 'c', text: 'To monitor network traffic', isCorrect: false },
      { id: 'd', text: 'To backup files', isCorrect: false }
    ],
    explanation: 'Cron is a time-based job scheduler that allows users to schedule commands or scripts to run automatically at specified times.'
  },
  {
    id: '2-9',
    question: 'Which command displays disk usage for directories?',
    category: 'System Administration',
    difficulty: 'easy',
    options: [
      { id: 'a', text: 'df', isCorrect: false },
      { id: 'b', text: 'du', isCorrect: true },
      { id: 'c', text: 'ls', isCorrect: false },
      { id: 'd', text: 'ps', isCorrect: false }
    ],
    explanation: 'The "du" (disk usage) command shows the disk space used by directories and files.'
  },
  {
    id: '2-10',
    question: 'What does sudo stand for in Linux?',
    category: 'System Administration',
    difficulty: 'easy',
    options: [
      { id: 'a', text: 'Super User Do', isCorrect: true },
      { id: 'b', text: 'System User Directory Operations', isCorrect: false },
      { id: 'c', text: 'Secure User Data Operations', isCorrect: false },
      { id: 'd', text: 'Switch User Directory Options', isCorrect: false }
    ],
    explanation: 'sudo stands for "Super User Do" and allows authorized users to execute commands as another user, typically the root user.'
  }
];

export const programmingQuestions: QuizQuestion[] = [
  {
    id: '3-1',
    question: 'Which of the following is a JavaScript framework?',
    category: 'Programming',
    difficulty: 'easy',
    options: [
      { id: 'a', text: 'React', isCorrect: true },
      { id: 'b', text: 'Python', isCorrect: false },
      { id: 'c', text: 'MySQL', isCorrect: false },
      { id: 'd', text: 'Apache', isCorrect: false }
    ],
    explanation: 'React is a popular JavaScript library/framework for building user interfaces.'
  },
  {
    id: '3-2',
    question: 'What does API stand for?',
    category: 'Programming',
    difficulty: 'easy',
    options: [
      { id: 'a', text: 'Application Programming Interface', isCorrect: true },
      { id: 'b', text: 'Advanced Programming Integration', isCorrect: false },
      { id: 'c', text: 'Automated Program Instruction', isCorrect: false },
      { id: 'd', text: 'Application Process Integration', isCorrect: false }
    ],
    explanation: 'API stands for Application Programming Interface, which allows different software applications to communicate with each other.'
  },
  {
    id: '3-3',
    question: 'Which HTTP method is used to retrieve data?',
    category: 'Programming',
    difficulty: 'easy',
    options: [
      { id: 'a', text: 'POST', isCorrect: false },
      { id: 'b', text: 'PUT', isCorrect: false },
      { id: 'c', text: 'GET', isCorrect: true },
      { id: 'd', text: 'DELETE', isCorrect: false }
    ],
    explanation: 'GET is the HTTP method used to retrieve data from a server without modifying it.'
  },
  {
    id: '3-4',
    question: 'What is the purpose of version control systems like Git?',
    category: 'Programming',
    difficulty: 'medium',
    options: [
      { id: 'a', text: 'To compile code', isCorrect: false },
      { id: 'b', text: 'To track changes in code over time', isCorrect: true },
      { id: 'c', text: 'To debug applications', isCorrect: false },
      { id: 'd', text: 'To deploy applications', isCorrect: false }
    ],
    explanation: 'Version control systems like Git track changes in code over time, allowing developers to collaborate and manage different versions of their projects.'
  },
  {
    id: '3-5',
    question: 'Which of the following is NOT a JavaScript data type?',
    category: 'Programming',
    difficulty: 'easy',
    options: [
      { id: 'a', text: 'string', isCorrect: false },
      { id: 'b', text: 'boolean', isCorrect: false },
      { id: 'c', text: 'integer', isCorrect: true },
      { id: 'd', text: 'undefined', isCorrect: false }
    ],
    explanation: 'JavaScript has number, string, boolean, undefined, null, object, and symbol data types, but not specifically "integer".'
  },
  {
    id: '3-6',
    question: 'What does CSS stand for?',
    category: 'Programming',
    difficulty: 'easy',
    options: [
      { id: 'a', text: 'Cascading Style Sheets', isCorrect: true },
      { id: 'b', text: 'Computer Style Sheets', isCorrect: false },
      { id: 'c', text: 'Creative Style Sheets', isCorrect: false },
      { id: 'd', text: 'Colorful Style Sheets', isCorrect: false }
    ],
    explanation: 'CSS stands for Cascading Style Sheets, used for styling HTML elements.'
  },
  {
    id: '3-7',
    question: 'Which programming paradigm does JavaScript primarily support?',
    category: 'Programming',
    difficulty: 'medium',
    options: [
      { id: 'a', text: 'Only object-oriented', isCorrect: false },
      { id: 'b', text: 'Only functional', isCorrect: false },
      { id: 'c', text: 'Multi-paradigm', isCorrect: true },
      { id: 'd', text: 'Only procedural', isCorrect: false }
    ],
    explanation: 'JavaScript is a multi-paradigm language supporting object-oriented, functional, and procedural programming styles.'
  },
  {
    id: '3-8',
    question: 'What is the difference between "==" and "===" in JavaScript?',
    category: 'Programming',
    difficulty: 'medium',
    options: [
      { id: 'a', text: 'No difference', isCorrect: false },
      { id: 'b', text: '=== checks type and value, == only checks value', isCorrect: true },
      { id: 'c', text: '== checks type and value, === only checks value', isCorrect: false },
      { id: 'd', text: '=== is faster than ==', isCorrect: false }
    ],
    explanation: '=== is strict equality that checks both type and value, while == is loose equality that performs type coercion.'
  },
  {
    id: '3-9',
    question: 'Which of the following is a Python web framework?',
    category: 'Programming',
    difficulty: 'easy',
    options: [
      { id: 'a', text: 'Django', isCorrect: true },
      { id: 'b', text: 'React', isCorrect: false },
      { id: 'c', text: 'Angular', isCorrect: false },
      { id: 'd', text: 'Vue.js', isCorrect: false }
    ],
    explanation: 'Django is a popular Python web framework for building web applications.'
  },
  {
    id: '3-10',
    question: 'What does OOP stand for in programming?',
    category: 'Programming',
    difficulty: 'easy',
    options: [
      { id: 'a', text: 'Object-Oriented Programming', isCorrect: true },
      { id: 'b', text: 'Operational Object Programming', isCorrect: false },
      { id: 'c', text: 'Optimized Object Processing', isCorrect: false },
      { id: 'd', text: 'Organized Object Procedures', isCorrect: false }
    ],
    explanation: 'OOP stands for Object-Oriented Programming, a programming paradigm based on objects and classes.'
  },
  {
    id: '3-11',
    question: 'Which HTTP status code indicates a successful request?',
    category: 'Programming',
    difficulty: 'easy',
    options: [
      { id: 'a', text: '404', isCorrect: false },
      { id: 'b', text: '500', isCorrect: false },
      { id: 'c', text: '200', isCorrect: true },
      { id: 'd', text: '301', isCorrect: false }
    ],
    explanation: 'HTTP status code 200 indicates that the request was successful.'
  },
  {
    id: '3-12',
    question: 'What is a function in programming?',
    category: 'Programming',
    difficulty: 'easy',
    options: [
      { id: 'a', text: 'A reusable block of code that performs a specific task', isCorrect: true },
      { id: 'b', text: 'A type of variable', isCorrect: false },
      { id: 'c', text: 'A programming language', isCorrect: false },
      { id: 'd', text: 'A database operation', isCorrect: false }
    ],
    explanation: 'A function is a reusable block of code designed to perform a particular task.'
  }
];

export const databaseQuestions: QuizQuestion[] = [
  {
    id: '4-1',
    question: 'What does SQL stand for?',
    category: 'Database',
    difficulty: 'easy',
    options: [
      { id: 'a', text: 'Structured Query Language', isCorrect: true },
      { id: 'b', text: 'Simple Query Language', isCorrect: false },
      { id: 'c', text: 'Standard Query Logic', isCorrect: false },
      { id: 'd', text: 'System Query Language', isCorrect: false }
    ],
    explanation: 'SQL stands for Structured Query Language, used for managing and querying relational databases.'
  },
  {
    id: '4-2',
    question: 'Which SQL command is used to retrieve data from a database?',
    category: 'Database',
    difficulty: 'easy',
    options: [
      { id: 'a', text: 'INSERT', isCorrect: false },
      { id: 'b', text: 'UPDATE', isCorrect: false },
      { id: 'c', text: 'SELECT', isCorrect: true },
      { id: 'd', text: 'DELETE', isCorrect: false }
    ],
    explanation: 'SELECT is the SQL command used to retrieve data from database tables.'
  },
  {
    id: '4-3',
    question: 'What is a primary key in a database?',
    category: 'Database',
    difficulty: 'medium',
    options: [
      { id: 'a', text: 'A field that can contain duplicate values', isCorrect: false },
      { id: 'b', text: 'A unique identifier for each record in a table', isCorrect: true },
      { id: 'c', text: 'A field that can be null', isCorrect: false },
      { id: 'd', text: 'A field that references another table', isCorrect: false }
    ],
    explanation: 'A primary key is a unique identifier for each record in a database table. It cannot be null and must be unique.'
  },
  {
    id: '4-4',
    question: 'What is a foreign key in database design?',
    category: 'Database',
    difficulty: 'medium',
    options: [
      { id: 'a', text: 'A key from another database', isCorrect: false },
      { id: 'b', text: 'A field that references the primary key of another table', isCorrect: true },
      { id: 'c', text: 'A backup copy of the primary key', isCorrect: false },
      { id: 'd', text: 'An encrypted key for security', isCorrect: false }
    ],
    explanation: 'A foreign key is a field that references the primary key of another table, establishing relationships between tables.'
  },
  {
    id: '4-5',
    question: 'Which SQL clause is used to filter records?',
    category: 'Database',
    difficulty: 'easy',
    options: [
      { id: 'a', text: 'WHERE', isCorrect: true },
      { id: 'b', text: 'ORDER BY', isCorrect: false },
      { id: 'c', text: 'GROUP BY', isCorrect: false },
      { id: 'd', text: 'HAVING', isCorrect: false }
    ],
    explanation: 'The WHERE clause is used to filter records based on specified conditions.'
  },
  {
    id: '4-6',
    question: 'What does ACID stand for in database transactions?',
    category: 'Database',
    difficulty: 'hard',
    options: [
      { id: 'a', text: 'Atomicity, Consistency, Isolation, Durability', isCorrect: true },
      { id: 'b', text: 'Authentication, Compression, Integration, Distribution', isCorrect: false },
      { id: 'c', text: 'Access, Control, Identity, Data', isCorrect: false },
      { id: 'd', text: 'Automatic, Concurrent, Independent, Distributed', isCorrect: false }
    ],
    explanation: 'ACID represents the four key properties of database transactions: Atomicity, Consistency, Isolation, and Durability.'
  },
  {
    id: '4-7',
    question: 'Which SQL command is used to add new records to a table?',
    category: 'Database',
    difficulty: 'easy',
    options: [
      { id: 'a', text: 'ADD', isCorrect: false },
      { id: 'b', text: 'INSERT', isCorrect: true },
      { id: 'c', text: 'CREATE', isCorrect: false },
      { id: 'd', text: 'APPEND', isCorrect: false }
    ],
    explanation: 'The INSERT command is used to add new records (rows) to a database table.'
  },
  {
    id: '4-8',
    question: 'What is normalization in database design?',
    category: 'Database',
    difficulty: 'medium',
    options: [
      { id: 'a', text: 'Making all data the same format', isCorrect: false },
      { id: 'b', text: 'Organizing data to reduce redundancy and improve integrity', isCorrect: true },
      { id: 'c', text: 'Backing up the database', isCorrect: false },
      { id: 'd', text: 'Encrypting sensitive data', isCorrect: false }
    ],
    explanation: 'Normalization is the process of organizing database tables to reduce data redundancy and improve data integrity.'
  },
  {
    id: '4-9',
    question: 'Which type of database relationship connects one record to many records?',
    category: 'Database',
    difficulty: 'medium',
    options: [
      { id: 'a', text: 'One-to-One', isCorrect: false },
      { id: 'b', text: 'One-to-Many', isCorrect: true },
      { id: 'c', text: 'Many-to-Many', isCorrect: false },
      { id: 'd', text: 'None-to-All', isCorrect: false }
    ],
    explanation: 'A One-to-Many relationship means one record in a table can be associated with multiple records in another table.'
  },
  {
    id: '4-10',
    question: 'What is the purpose of an index in a database?',
    category: 'Database',
    difficulty: 'medium',
    options: [
      { id: 'a', text: 'To store backup data', isCorrect: false },
      { id: 'b', text: 'To improve query performance', isCorrect: true },
      { id: 'c', text: 'To encrypt data', isCorrect: false },
      { id: 'd', text: 'To validate data types', isCorrect: false }
    ],
    explanation: 'Database indexes improve query performance by creating a faster path to locate specific data in tables.'
  }
];

export const securityQuestions: QuizQuestion[] = [
  {
    id: '5-1',
    question: 'What does VPN stand for?',
    category: 'Security',
    difficulty: 'easy',
    options: [
      { id: 'a', text: 'Virtual Private Network', isCorrect: true },
      { id: 'b', text: 'Very Protected Network', isCorrect: false },
      { id: 'c', text: 'Verified Public Network', isCorrect: false },
      { id: 'd', text: 'Variable Protocol Network', isCorrect: false }
    ],
    explanation: 'VPN stands for Virtual Private Network, which creates a secure connection over the internet.'
  },
  {
    id: '5-2',
    question: 'Which of the following is a common type of malware?',
    category: 'Security',
    difficulty: 'easy',
    options: [
      { id: 'a', text: 'Virus', isCorrect: true },
      { id: 'b', text: 'Browser', isCorrect: false },
      { id: 'c', text: 'Router', isCorrect: false },
      { id: 'd', text: 'Server', isCorrect: false }
    ],
    explanation: 'A virus is a type of malware that can replicate itself and spread to other computers.'
  },
  {
    id: '5-3',
    question: 'What is two-factor authentication (2FA)?',
    category: 'Security',
    difficulty: 'medium',
    options: [
      { id: 'a', text: 'Using two passwords', isCorrect: false },
      { id: 'b', text: 'Using two different security methods to verify identity', isCorrect: true },
      { id: 'c', text: 'Logging in twice', isCorrect: false },
      { id: 'd', text: 'Using two different browsers', isCorrect: false }
    ],
    explanation: '2FA requires two different authentication factors, such as something you know (password) and something you have (phone).'
  },
  {
    id: '5-4',
    question: 'What is a phishing attack?',
    category: 'Security',
    difficulty: 'medium',
    options: [
      { id: 'a', text: 'A physical break-in', isCorrect: false },
      { id: 'b', text: 'An attempt to steal sensitive information through deceptive emails or websites', isCorrect: true },
      { id: 'c', text: 'A network hardware failure', isCorrect: false },
      { id: 'd', text: 'A software update process', isCorrect: false }
    ],
    explanation: 'Phishing is a cyber attack that uses disguised emails or fake websites to steal sensitive information like passwords or credit card numbers.'
  },
  {
    id: '5-5',
    question: 'What is the purpose of encryption?',
    category: 'Security',
    difficulty: 'easy',
    options: [
      { id: 'a', text: 'To compress files', isCorrect: false },
      { id: 'b', text: 'To protect data by converting it into an unreadable format', isCorrect: true },
      { id: 'c', text: 'To speed up data transmission', isCorrect: false },
      { id: 'd', text: 'To organize files', isCorrect: false }
    ],
    explanation: 'Encryption converts readable data into an encoded format that can only be decoded with the correct key.'
  },
  {
    id: '5-6',
    question: 'Which of the following is considered a strong password practice?',
    category: 'Security',
    difficulty: 'easy',
    options: [
      { id: 'a', text: 'Using your name and birth year', isCorrect: false },
      { id: 'b', text: 'Using the same password for all accounts', isCorrect: false },
      { id: 'c', text: 'Using a combination of letters, numbers, and special characters', isCorrect: true },
      { id: 'd', text: 'Writing passwords on sticky notes', isCorrect: false }
    ],
    explanation: 'Strong passwords should include a mix of uppercase and lowercase letters, numbers, and special characters.'
  }
];

// Export all questions grouped by category
export const allQuestions = {
  networking: networkingQuestions,
  systemAdmin: systemAdminQuestions,
  programming: programmingQuestions,
  database: databaseQuestions,
  security: securityQuestions
};

// Helper function to get questions by category
export function getQuestionsByCategory(category: string): QuizQuestion[] {
  switch (category.toLowerCase()) {
    case 'networking':
      return networkingQuestions;
    case 'system administration':
      return systemAdminQuestions;
    case 'programming':
      return programmingQuestions;
    case 'database':
      return databaseQuestions;
    case 'security':
      return securityQuestions;
    default:
      return [];
  }
}

// Helper function to get a random selection of questions
export function getRandomQuestions(category: string, count: number): QuizQuestion[] {
  const questions = getQuestionsByCategory(category);
  const shuffled = [...questions].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, Math.min(count, questions.length));
}
