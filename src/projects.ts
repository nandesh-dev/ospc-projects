export type IndividualDeveloper = {
  name: string;
  registration: string;
  projects: IndividualDeveloperProject[];
};

export type IndividualDeveloperProject = {
  name: string;
  description: string;
  link: string;
};

export type GroupProjectDeveloper = {
  name: string;
  role: string;
};

export type GroupProject = {
  name: string;
  description: string;
  link: string;
  developers: GroupProjectDeveloper[];
};

export const IndividualProjects: IndividualDeveloper[] = [
  {
    name: "Gaurav Agarwalla",
    registration: "24BCE1222",
    projects: [
      {
        name: "Injury Prediction In Atheletes",
        description:
          "Injury Prediction In Athelete is a robust machine learning framework designed to analyze complex athlete movement data and predict potential injury risks based on pose estimation and engineered biomechanical features. (Research paper going on this too)",
        link: "https://github.com/gauravag18/Injury-Prediction-In-Athelete",
      },
      {
        name: "Zerodha",
        description:
          " A full stack trading platform - Built a full-stack trading platform implementing JWT based authentication, secure session handling, and protecting 4 API routes to ensure authenticated access and data integrity.",
        link: "https://github.com/gauravag18/Zerodha-Clone",
      },
      {
        name: "PingMe",
        description:
          " A realtime 1:1 chat application - Built a 1:1 real-time chat system using Socket.io, reducing message latency through optimized socket events and background delivery queues.",
        link: "https://github.com/gauravag18/PingMe",
      },
    ],
  },
  {
    name: "Patnala Venkata Phani Kumar",
    registration: "24BCE5466",
    projects: [
      {
        name: "ASTRA",
        description:
          "The goal of this project is to predict the spectrum of a galaxy from its multi-band images. The model processes the images by dividing them into patches, encoding these patches using a CNN, and then applying a Transformer encoder to learn spatial and spectral relationships. Finally, a decoder generates the predicted spectrum.  Dataset by him: https://github.com/notPhani/AstroPixel_Spectra",
        link: "https://github.com/notPhani/ASTRA",
      },
      {
        name: "BakeLight",
        description:
          "ML-guided path tracing renderer combining classical ray tracing with learned path generation and diffusion-based refinement. Featured in AI Challenge 2025 Hitesh Malhotra. Novelity is that I used something called path spaces instead of incremental path tracing. It uses a diffusion model as the creator and a Re enforcement model with physics rules as the detector, basically a GAN for Ray tracing. ",
        link: "https://github.com/notPhani/Optimizing-Ray-Tracing",
      },
      {
        name: "QtorchX",
        description:
          'QtorchX is a noise-aware quantum simulation research framework designed for the NISQ era. It focuses on accurately modeling real hardware noise dynamics while still enabling compiler-level acceleration. It uses something called "Phi fields" which I have invented and am about to patent. "QNaF : A spatiotemporal Formalism for High fidelity Quantum Simulations". Here is the derivation of the Formalism I wrote : https://github.com/notPhani/QTorch-Formalism',
        link: "https://github.com/notPhani/QtorchX",
      },
    ],
  },
  {
    name: "R ARUSH",
    registration: "24BCE1551",
    projects: [
      {
        name: "algoneon",
        description:
          "Using computer algorithms to automatically place, manage, and exit trades in financial markets (stocks, crypto, forex, etc.) based on predefined rules.",
        link: "https://github.com/Arush-1956/algo-neon",
      },
      {
        name: "STOCK FORECAST",
        description:
          "deep learning–based stock price forecasting system using LSTM and GRU neural networks to model time-series market data. Historical stock prices are preprocessed, normalized, and converted into sequences, then trained on LSTM/GRU architectures to capture temporal patterns and long-term dependencies in price movements",
        link: "https://github.com/rarush1956/stock-forecast-deep-learning",
      },
      {
        name: "Liver Disease prediction using SMOTE Data Balancing",
        description:
          "machine learning model to predict liver disease using clinical dataset features such as age, bilirubin levels, and enzyme values. Since medical datasets are often imbalanced, SMOTE (Synthetic Minority Over-sampling Technique) is applied to balance classes and improve model performance",
        link: "https://github.com/rarush1956/liver-disease-ml",
      },
    ],
  },
  {
    name: "NAVEEN M N",
    registration: "24BLC1144",
    projects: [
      {
        name: "WEBSCOUT",
        description:
          "WebScout is a self-driven, full-stack CRM application that automates the discovery, scoring, and management of local business leads using geospatial visualization. This project was built as a personal engineering and learning project to explore real-world full-stack architecture, data pipelines, and workflow design.",
        link: "https://github.com/The-Natri/webscout-crm",
      },
    ],
  },
  {
    name: "GANESHVAR K S",
    registration: "24BCE1410",
    projects: [
      {
        name: "VSEND",
        description:
          "peer-to-peer (P2P) file sharing system similar to LimeWire, enabling users to upload, search, and download files directly between devices without a central storage server. The system uses a distributed architecture with peer discovery, metadata indexing, and secure file transfer protocols to allow fast and decentralized sharing.",
        link: "https://github.com/Gnxshxvr/vsendfinal",
      },
    ],
  },
  {
    name: "Aditya Srikanth",
    registration: "24BRS1437",
    projects: [
      {
        name: "GYM N FITNESS TRACKER",
        description:
          "Developed a Gym Workout and Fitness Tracker App that allows users to log exercises, track sets, reps, and weights, and monitor progress over time. The app helps users stay consistent with their workout routines and achieve their fitness goals through organized tracking and performance history",
        link: "https://github.com/ADS0307/Gym_And_Fitness_Tracker_App",
      },
    ],
  },
  {
    name: "AARON GEORGE VARGHESE",
    registration: "24BCE1295",
    projects: [
      {
        name: "AskMyDoc",
        description:
          "AskMyDoc is an interactive Document Question Answering app built with Streamlit and powered by Google Gemini. It lets you upload PDFs or images, automatically extracts their text, and lets you chat with your documents in real time , making it easy to summarize, search, and understand content instantly.",
        link: "https://github.com/ka0s01/AskMyDoc",
      },
      {
        name: "algoneon",
        description:
          "Using computer algorithms to automatically place, manage, and exit trades in financial markets (stocks, crypto, forex, etc.) based on predefined rules.",
        link: "https://github.com/Arush-1956/algo-neon",
      },
    ],
  },
  {
    name: "SHYAM",
    registration: "24BCE1113",
    projects: [
      {
        name: "Liver Disease prediction using SMOTE Data Balancing",
        description:
          "machine learning model to predict liver disease using clinical dataset features such as age, bilirubin levels, and enzyme values. Since medical datasets are often imbalanced, SMOTE (Synthetic Minority Over-sampling Technique) is applied to balance classes and improve model performance",
        link: "https://github.com/rarush1956/liver-disease-ml",
      },
      {
        name: "algoneon",
        description:
          "Using computer algorithms to automatically place, manage, and exit trades in financial markets (stocks, crypto, forex, etc.) based on predefined rules.",
        link: "https://github.com/Arush-1956/algo-neon",
      },
    ],
  },
  {
    name: "MIRTTUL S",
    registration: "24BRS1438",
    projects: [
      {
        name: "Organ Detection for Laparoscopic Surgery",
        description:
          "Real-Time Organ Detection for Laparoscopic Surgery using YOLOv11n This project implements a lightweight, high-performance organ detection model for live laparoscopic surgery using YOLOv11n. The goal is to support AI-assisted surgical workflows by providing accurate, low-latency organ localization during minimally invasive procedures",
        link: "https://github.com/MIRTTUL07/Model_ADB",
      },
      {
        name: "Mircoin",
        description:
          "Mircoin is a lightweight cryptocurrency and blockchain network built entirely in Python using Flask. It demonstrates the key building blocks of a decentralized crypto system—block creation, proof-of-work mining, transaction handling, peer-to-peer node synchronization, and now an ICO (Initial Coin Offering) smart contract for token distribution.",
        link: "https://github.com/MIRTTUL07/MIRCOIN",
      },
      {
        name: "Cricket Playing XI Suitability AnalyzeR",
        description:
          "Cricket Playing XI Suitability Analyzer (Powered by Gemini AI) This is a cricket analytics app that helps users evaluate how well their selected Playing XI fits for a randomly assigned pitch condition and match format (T20, ODI, or Test).",
        link: "https://github.com/MIRTTUL07/Cric_11s",
      },
    ],
  },
  {
    name: "Derrick Rajkumar",
    registration: "24BCE1441",
    projects: [
      {
        name: "Churn Analysis In telecom sector:",
        description:
          "In industries like telecommunications, retaining customers is often more profitable than acquiring new ones. This project is a Churn Prediction System designed to identify customers who are likely to stop using a service.Using historical customer data, I built a machine learning model to predict churn probability and identifying key indicators (churn drivers). The final output is an interactive dashboard that allows business decision-makers to assess risk and take proactive retention measures.",
        link: "https://github.com/derrickrajkumar10/Churn-Analysis-in-Telecom-Sector",
      },
      {
        name: "AI - Powered Sales Forecasting",
        description:
          "This project presents an end-to-end AI-driven retail sales forecasting system designed to help businesses make proactive, data-driven inventory and operational decisions. Using four years of historical transaction data, the system leverages Facebook Prophet to generate accurate three-month sales forecasts while automatically detecting seasonal and trend-based patterns in retail demand.",
        link: "https://github.com/derrickrajkumar10/AI-powered-Sales-Forecasting",
      },
    ],
  },
  {
    name: "Vishwa Thangapandiyan",
    registration: "24BCE1415",
    projects: [
      {
        name: ": Synth Data — Synthetic Dataset Generator",
        description:
          "Synth Data is a full-stack web app that generates synthetic datasets from natural language descriptions. The frontend is built with HTML, CSS, GSAP, and Three.js, while the backend uses Flask to serve a dataset-generation API. It enables rapid prototyping of privacy-safe datasets for ML experiments and data analysis.",
        link: "https://github.com/Vishwa-Thangapandiyan/Synthetic-dataset-generator",
      },
    ],
  },
  {
    name: "KRITAGYA",
    registration: "24BCE5083",
    projects: [
      {
        name: "InsuTrac",
        description: "diabetic patients app",
        link: "https://www.figma.com/proto/2XZ8u2LMPnmYcIohmHI95K?node-id=4-4267",
      },
      {
        name: "SideKick",
        description: "college students for part time earning",
        link: "https://sidekickk.netlify.app/",
      },
    ],
  },
  {
    name: "NEEHARIKHA P V",
    registration: "24BCE5061",
    projects: [
      {
        name: "VBUCKS",
        description:
          "A desktop-based financial management system developed using Python,MySQL and CustomTkinter to enable users to create their own accounts, login to them and add their financial goals. The app generates a financial plan suitable for the user.",
        link: "https://github.com/PV-Neeharikha/VBUCKS-Financial-Management-App",
      },
    ],
  },
  {
    name: "Lohita Lakshmi L S",
    registration: "23BCE1178",
    projects: [
      {
        name: "SmartAgri: Intelligent Crop Recommendation, Yield Prediction, and Rotation Planning System",
        description:
          "SmartAgri is an AI-powered web platform that optimizes farming productivity through data-driven crop recommendations, yield predictions, and sustainable rotation planning.",
        link: "",
      },
    ],
  },
  {
    name: "Jayashuriya J",
    registration: "24BAI1058",
    projects: [
      {
        name: "Behavioral Cloning for Steering Angle Prediction",
        description:
          "This project implements an end-to-end vision-based autonomous steering system using behavioral cloning.",
        link: "https://github.com/Sambarlasagna/Behavioral-Cloning-for-Steering-Angle-Prediction",
      },
      {
        name: "DQN Agent",
        description:
          "This project is a hands-on introduction to Reinforcement Learning, where I implemented a Deep Q-Network (DQN) agent from scratch using PyTorch to run Flappy Bird and CartPole",
        link: "https://github.com/Sambarlasagna/DQN-Agents-FlappyBird-CartPole",
      },
      {
        name: "Facial Emotion Recognition",
        description:
          "A deep learning–based real-time facial emotion recognition system that detects human faces from a webcam feed and classifies their emotions using convolutional neural networks (CNNs)",
        link: "https://github.com/Sambarlasagna/Facial_Emotion_Recognition",
      },
    ],
  },
  {
    name: "Aadhitya Ayyappan",
    registration: "24BAI1080",
    projects: [
      {
        name: "IMDB Sentiment Analysis",
        description:
          "This repository contains an IMDb movie reviews dataset and code for sentiment analysis. It includes data preprocessing, model training, evaluation notebooks, and a saved model to classify reviews as positive or negative using machine learning. 3 models, 2 in scikitlearn (Logistic regression and linearsvc) one in pytorch (lstm)",
        link: "https://github.com/Addy0606/imdbdataset",
      },
      {
        name: "Stock Sentiment Analysis",
        description:
          "The Sentiment Analyser Dashboard is a data-driven web application built with Streamlit that collects Reddit posts and news articles, performs sentiment analysis, and provides interactive visualizations to help users understand market sentiment around specific keywords.",
        link: "https://github.com/Addy0606/sentimentanalyser",
      },
      {
        name: "Lunar Lander v3",
        description:
          "This repository contains a trained Proximal Policy Optimization (PPO) agent for the LunarLander-v3 environment from Gymnasium. The model is trained using Stable Baselines3, and demonstrates how a model-free RL algorithm can learn complex continuous control tasks through interaction with the environment.",
        link: "https://huggingface.co/addy0606/ppo-LunarLander-v3/tree/main",
      },
    ],
  },
  {
    name: "Raghav S",
    registration: "24BCE1965",
    projects: [
      {
        name: "Marketing Copy Generator",
        description:
          "This project is an AI-powered Marketing Copywriter that turns product ideas into platform-ready content in seconds. By pairing Groq’s speed with LangChain’s logic, it instantly transforms a basic product idea into targeted, platform-ready copy. It’s built for creators and founders who need high-quality drafts—from snappy social posts to professional emails—without the creative burnout of starting from scratch.",
        link: "https://huggingface.co/spaces/raghav-s/MarketingCopyGenerator",
      },
      {
        name: "IC Scratch Identifier",
        description:
          'This system utilizes a ResNet18 CNN architecture in PyTorch to perform binary classification, distinguishing between "Genuine" and "Defective" microchips by analyzing surface patterns. It leverages transfer learning and the Adam optimizer to refine its detection capabilities across 20 training epochs, ensuring high accuracy even with subtle physical flaws. A Streamlit-powered interface handles the final deployment, allowing users to upload images for real-time inference and confidence-scored predictions. ',
        link: "https://github.com/raghav-404/ic-scratch-identifier-using-pytorch",
      },
      {
        name: "Marine Species Classifier",
        description:
          "This marine species identifier provides an easy-to-use platform for nature enthusiasts and researchers to instantly name underwater animals simply by uploading a photo. Under the hood, it utilizes a PyTorch Convolutional Neural Network (CNN) featuring a series of 3x3 kernels for feature extraction, Adaptive Average Pooling for input size flexibility, and Dropout regularization to ensure high classification accuracy across the five distinct marine classes.",
        link: "https://github.com/raghav-404/marine-species-identifier",
      },
    ],
  },
  {
    name: "SAKAPURAM PRASHANTH",
    registration: "24BPS1151",
    projects: [
      {
        name: "Event Management and Reporting System",
        description:
          "The system uses a Node.js, Express, and MongoDB backend with JWT-based authentication and role-based access. Admins can create and track events, while users can browse, filter, and register for them through a responsive frontend built with HTML, CSS, and JavaScript.",
        link: "https://github.com/Prashanth-DevO/Event-Management-and-Reporting-System.git",
      },
    ],
  },
  {
    name: "Randheer ravanam",
    registration: "24BPS1092",
    projects: [
      {
        name: "Event Management and Reporting System",
        description:
          "The system uses a Node.js, Express, and MongoDB backend with JWT-based authentication and role-based access. Admins can create and track events, while users can browse, filter, and register for them through a responsive frontend built with HTML, CSS, and JavaScript.",
        link: "https://github.com/Prashanth-DevO/Event-Management-and-Reporting-System.git",
      },
    ],
  },
  {
    name: "TATHIREDDY SAI KUMAR",
    registration: "24BAI1057",
    projects: [
      {
        name: "Event Management and Reporting System",
        description:
          "The system uses a Node.js, Express, and MongoDB backend with JWT-based authentication and role-based access. Admins can create and track events, while users can browse, filter, and register for them through a responsive frontend built with HTML, CSS, and JavaScript.",
        link: "https://github.com/Prashanth-DevO/Event-Management-and-Reporting-System.git",
      },
    ],
  },
  {
    name: "Sohini Banerjee",
    registration: "24BAI1328",
    projects: [
      {
        name: "ML-IDS: The Immortal Digital Shield",
        description:
          "Static defenses die; ML-IDS evolves. By fusing cybersecurity with advanced Learning, this system doesn't just block known threats it learns the DNA of an attack in real-time. It transforms your network from a passive target into a predatory ecosystem that actively hunts down anomalies, zero-day exploits, and malicious patterns before they even breach the surface.",
        link: "https://github.com/sosush/ML-IDS",
      },
      {
        name: "Genesis: The Code of Creation",
        description:
          "True to its name, Genesis is where it begins. This isn't just a tool; it’s an architectural engine designed to redefine the boundaries of what's possible. Whether it's birthing complex environments or serving as the foundational singularity for next-gen development, Genesis provides the ultimate sandbox for innovation, turning raw data and abstract logic into a living, breathing digital reality.",
        link: "https://github.com/sosush/Genesis",
      },
    ],
  },
  {
    name: "Swanand",
    registration: "24BRS1358",
    projects: [
      {
        name: "Health Hub Express",
        description:
          "It is a complete, production-ready pharmacy web app built with React, Node.js, Express, and MongoDB Atlas, featuring secure JWT authentication and clean REST APIs. What makes it stand out is its real-world deployment architecture—separate cloud hosting, role-based access, and seamless frontend-backend integration that mirrors industry-level systems.",
        link: "https://github.com/swanand70/health-hub-express.git",
      },
    ],
  },
];

export const GroupProjects: GroupProject[] = [
  {
    name: "Open source yearbook",
    description:
      "A fully open source yearbook website that allows users to login and store, edit and delete multiple profiles. Presented using a neat modern UI design and profile cards in the main page, it comes in handy when trying to store all your memories in one place so that you can visit in the near future and cherish on them forever :D",
    link: "https://github.com/Rucarido/Open-Source-Yearbook",
    developers: [
      {
        name: "Aakash Hariram",
        role: "Login and register pages setup with backend along with finishing touch-ups",
      },
      {
        name: "Gaurav Agarwalla",
        role: "Contributed in frontend part of the site - animation and styling",
      },
      {
        name: "Atreyi",
        role: "Contributed in frontend and backend interface - routing, background effects and mongoDB interface",
      },
      {
        name: "Kritagy",
        role: "Yearbook page contribution - navigation, profile creation, editing and deleting",
      },
    ],
  },
  {
    name: "Cheatsheet website for programmers",
    description:
      "Cheatstacks is useful for programmers because it provides quick access to essential syntax, commands, and coding patterns in one place, eliminating the need to search through long documentation. Its clean and structured cheatsheets make the content easier to read and understand, helping developers stay focused and productive while coding. It works as a fast revision tool for beginners and a reliable reference for experienced programmers, saving time and making everyday programming more efficient.",
    link: "https://github.com/sai-sandeep-seelam/CheatStacks",
    developers: [
      {
        name: "Seelam Sai Sandeep",
        role: "Site structure, overall layout, feature planning, and integration",
      },
      {
        name: "Avinash Vaddepally",
        role: "UI components, navigation, responsiveness, and styling improvements.",
      },
      {
        name: "Alavala Jaswanth Kumar",
        role: "Authentication-related pages, user profile handling, and bookmarks functionality.",
      },
      {
        name: "Likhit Sai Chalikonda",
        role: "tools section, feature additions, and content organization support.",
      },
      {
        name: "Sai Rushil",
        role: "Hosting setup, build configuration, and performance-related tweaks.",
      },
    ],
  },
  {
    name: "College Event WebScraper",
    description:
      "A college event aggregator that scrapes all public VIT Chennai event announcements, allows admin verification, and displays approved events in one centralized platform. It saves students time by providing real-time, verified information on workshops, hackathons, fests, and seminars in a single view.",
    link: "https://github.com/Nithin-250/College_webscrapper_ospc.git",
    developers: [
      {
        name: "Nithin S",
        role: "UI design,frontend-backend integration and deployment",
      },
      {
        name: "Ganeshvar KS",
        role: "Contributed to the contents in frontend of site",
      },
      {
        name: "NG Ananyalakshmi",
        role: "Debugging,Testing and performance optimization",
      },
      {
        name: "Sriram R",
        role: "Contributed in Backend,REST API Development and Data Modelling",
      },
      {
        name: "Shourya Agarwal",
        role: "Scraping Algorithms,Excel Processing and Data Extraction",
      },
    ],
  },
  {
    name: "Open Source Tools Dashboard",
    description:
      "Open Source Tools Dashboard is an online platform that compiles and catalogs various open-source tools ranging across different sectors, including development, AI/ML, design, DevOps, data, security, and productivity. The platform assists users in searching for useful tools conveniently all under one roof. The project is implemented using HTML, CSS, and JavaScript programming languages, with tool information stored in JSON files. The project is aimed at being simple with an openness for contributions, hence scalable.",
    link: "https://github.com/Vishwa-Thangapandiyan/Open-Source-Tools-Dashboard",
    developers: [
      {
        name: "Vishwa Thangapandiyan",
        role: "UI layout design, HTML structure and CSS styling",
      },
      {
        name: "Derrick Rajkumar",
        role: "Frontend coding and tool card implementation",
      },
      {
        name: "Swanand Siknis",
        role: "Tool research, categorization and frontend content integration",
      },
      { name: "Muhilan", role: "Testing, debugging and final UI refinements" },
    ],
  },
  {
    name: "VIT Chennai Teammate Finder Portal",
    description:
      "VIT Chennai Teammate Finder Portal is a web-based platform designed to help students find suitable teammates for academic projects, hackathons, research work, and competitions. The portal allows students to create profiles highlighting their skills, interests, and availability, and intelligently match with peers based on shared goals and complementary skill sets. By reducing the time and effort required to form effective teams, the platform promotes collaboration, innovation, and interdisciplinary learning within the VIT Chennai student community.",
    link: "https://github.com/MIRTTUL07/teamup-vit",
    developers: [
      {
        name: "S.Mirttul",
        role: "Backend development support and integration of core functionalities",
      },
      {
        name: "Shradha Raj P S",
        role: "Frontend design support and UI layout implementation",
      },
      {
        name: "Aadhitya Ayyappan",
        role: "Assisted in frontend development and feature integration",
      },
      {
        name: "Gayatri P K",
        role: "Testing, debugging, and validation of application features",
      },
      {
        name: "Jayashuriya",
        role: "Frontend content integration, feature testing, and documentation support",
      },
    ],
  },
  {
    name: "Campus Lost and Found App",
    description:
      "VIT Chennai Lost & Found is a real-time campus utility app that allows authenticated VIT students to securely post, search, and track lost or found items with live updates, location details, and a clean, modern interface.",
    link: "https://github.com/rarush1956/vit-chennai-lost-and-found",
    developers: [
      {
        name: "R Arush",
        role: "Real-time Data Synchronization & Firebase Integration (High)",
      },
      {
        name: "Abhik",
        role: "Authentication with Google Sign-In (Medium-High)",
      },
      {
        name: "Ronil Singh",
        role: "Responsive & Modern UI/UX Design (Medium)",
      },
      { name: "Dheeraj D", role: "Deployment & Live Hosting (Low-Medium)" },
    ],
  },
  {
    name: "Social Media Content Aggregator",
    description:
      "Social Media Content Aggregator is an application which provides a unified view over various social medias like Facebook, X and Instagram. It facilitates productivity enhancements throguh not having to login to different apps.",
    link: "https://github.com/Srihari-Raghavan-C/SMCA",
    developers: [
      {
        name: "Srihari Raghavan C",
        role: "Reactnative environment setup, UI flow constructs, Instagram integration",
      },
      {
        name: "Roshan",
        role: "Reactnative environment setup, Facebook itegration",
      },
      {
        name: "Raghvendra V",
        role: "Development environment setup, Twitter integration",
      },
      {
        name: "Shyam Charan Bharthi",
        role: "Productiopn build setup and APK generation",
      },
      {
        name: "Aditya Srikanth",
        role: "Development environment setup, Node and Android Studio Development",
      },
    ],
  },
  {
    name: "Git Commit Mood Tracker",
    description:
      "When a developer saves their work in Git, they write a commit message. This message can show their mood, like being happy, tired, stressed, or excited. The mood tracker reads these messages and finds the mood.",
    link: "https://github.com/ShanmukaPriyan-V2025/GIT_COMMIT_MOOD_TRACKER_Version2",
    developers: [
      {
        name: "Sharan",
        role: "Designed overall project architecture. Developed core logic to read Git commit history. Implemented commit message parsing and mood detection rules",
      },
      {
        name: "Shanmuka Priyan",
        role: "Wrote installation and usage guidelines. Performed unit testing and bug fixing. Assisted in deployment and final project presentation.",
      },
      {
        name: "Ranadheer",
        role: "Created dashboard to display commit moods (happy, stressed, neutral). Implemented charts/graphs for mood trends over time",
      },
      {
        name: "Sakapuram Prashanth",
        role: "Designed user interface for mood visualization. Tested analyzed results",
      },
    ],
  },
  {
    name: "Smart Event Scheduler",
    description:
      "A modern, full-featured event management system built for VIT to streamline event organization, registration, and management. The project provides a comprehensive solution for managing university events with real-time notifications, venue conflict detection, and automated email systems.",
    link: "https://github.com/vizarrd/vit-event-scheduler-public",
    developers: [
      {
        name: "Visweshwaran K",
        role: "Implemented a secure login system with club-specific authentication and access control to ensure authorised usage",
      },
      {
        name: "Tharun",
        role: "Implemented the Supabase backend infrastructure to manage event data",
      },
      {
        name: "Thathireddy Sai Kumar Reddy",
        role: "Built a responsive frontend using React and Typescript for seamless event scheduling",
      },
      {
        name: "Raghav S",
        role: "Automated event reminder emails using EmailJS for timely notification",
      },
    ],
  },
  {
    name: "Community Forum",
    description:
      "A modern, user-friendly community forum where users can create posts, comment, and engage in discussions. This project is being collaboratively developed to learn and implement React, Firebase, and modern web development best practices.",
    link: "https://github.com/IppiliSahasra08/community_forum",
    developers: [
      {
        name: "Sai Sahasra Ippili",
        role: "Developed the React-based frontend and implemented the Firebase backend for the community forum website.",
      },
      {
        name: "sanjai",
        role: "Prepared the project report and documentation.",
      },
      {
        name: "kishore priyan",
        role: "Collected and finalized the website requirements and content for both frontend and backend.",
      },
      {
        name: "m bharadwaj",
        role: "helped in report documentation and final touches in project",
      },
    ],
  },
  {
    name: "Code review buddy",
    description:
      "An AI-powered code editor with a Docker-based isolated terminal supporting essential bash commands for file and folder management. It offers instant AI chatbot assistance to analyze and improve code in real time. The Monaco interface delivers a VS Code–like experience, while Piston API integration enables multi-language support for scripting and rapid prototyping.",
    link: "https://github.com/DuMbBeSt-MaN/codeReviewBuddy.git",
    developers: [
      {
        name: "Rohan C",
        role: "Built the docker based isolated terminal and integrated AI",
      },
      {
        name: "Naveen N M",
        role: "Built the dark and light mode and enhanced the UI better",
      },
      {
        name: "Vishal Balaji",
        role: "Added more responsiveness to the UI and improved the features",
      },
      {
        name: "Dilip",
        role: "Helped in building UI with react and helped with planning and suggested features",
      },
      {
        name: "Abi Abishek",
        role: "Helped with building UI with react and suggested features",
      },
    ],
  },
  {
    name: "GitHub Contribution Tracker & Leaderboard",
    description:
      "The primary purpose of the GitHub Contribution Tracker is to provide a structured platform for analyzing a developer’s activity on GitHub in a clear, organized, and visual way. The system helps users view their GitHub profile, projects, and contribution metrics in one place, and enables comparison through a dynamic leaderboard. It aims to simplify developer evaluation, highlight coding consistency, and offer an easy way for students, recruiters, and contributors to track growth and showcase their GitHub presence.",
    link: "https://github.com/Rashi-08/GitHub-Contribution-Tracker-Leaderboard.git",
    developers: [
      {
        name: "Tejaswini V",
        role: "Developed the home and leaderboard interfaces with full responsiveness.",
      },
      {
        name: "Patnala Venkata Phani Kumar",
        role: "Led the FastAPI backend development, including leaderboard computation and sorting logic.",
      },
      {
        name: "Aaron George Varghese",
        role: "Designed the database schema and implemented GitHub data fetching and storage.",
      },
      {
        name: "Neeharikha P V",
        role: "Implemented GitHub OAuth authentication and user login flow.",
      },
      {
        name: "Rashi Gindodia",
        role: "Built the core frontend and profile module with responsive design.",
      },
    ],
  },
  {
    name: "Resume builder with AI Enhancer",
    description: "",
    link: "https://github.com/Lucifiend/ospc-proj",
    developers: [
      {
        name: "Devarag Kuyattil Panjikal",
        role: "Worked out a in-page renderer using a typst package, Worked on the backend logic for rendering and displaying the document, and the ai intergration",
      },
      {
        name: "Supreeth Kadaba",
        role: "Worked on the front-end/ui logic along with ai integration and testing.",
      },
    ],
  },
];
