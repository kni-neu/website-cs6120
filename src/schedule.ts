export const scheduleData = [
  { 
    week: 1, 
    date: "September 14",
    topic: "Introduction and Applications", 
    videoLink: "https://northeastern-my.sharepoint.com/:v:/g/personal/k_ni_northeastern_edu/IQAspnp0UJGlQLYhDRti3ky_AZTCNohwQXwoTafyYqVrMUc?nav=eyJyZWZlcnJhbEluZm8iOnsicmVmZXJyYWxBcHAiOiJTdHJlYW1XZWJBcHAiLCJyZWZlcnJhbFZpZXciOiJTaGFyZURpYWxvZy1MaW5rIiwicmVmZXJyYWxBcHBQbGF0Zm9ybSI6IldlYiIsInJlZmVycmFsTW9kZSI6InZpZXcifX0%3D&e=tZdbe0",
    slidesLink: "https://docs.google.com/presentation/d/1i-LzFauPDsS27Tz3lkS4xU_EihfJ7ifU5rN5umSEJb4",
    description: "Language is the most efficient and compact way to transfer knowledge is through words, where the window to AGI is through NLP. This lecture is an introduction that takes us through history of how we got to LLMs. We'll also review some applications of NLP, current industry standards, and some of the most impactful approaches and where they are being implemented. Finally, we'll preview what we'll be learning, the logistics of how we'll be doing so, and the expectations for your participation in this class.",
    lecturingTopics: [
      "History of NLP: From Rules to Transformers",
      "Course Logistics & Expectations",
      "Standard NLP Applications",
      "Current Industry Standards"
    ],
    application: "Machine Translation, Summarization, and Chatbots",
    reading: "Jurafsky & Martin Ch. 1",
    lab: "Laboratory - Getting Started on Google Cloud with Your Credits",
    labLink: "pdfs/lab-1.pdf",
    homework: "Assignment 1: A First Look at Processing Language",
    homeworkLink: "/assignments/hw1",
  },
  { 
    week: 2, 
    date: "September 21",
    topic: "ML Foundations and Software Engineering", 
    videoLink: "https://northeastern-my.sharepoint.com/:v:/g/personal/k_ni_northeastern_edu/IQBd5p1FTV4rQrSyUiv_frBcAT4w6-RTxONQlGt8rs7-Xzg?e=A4C3XV",
    slidesLink: "https://docs.google.com/presentation/d/1kUf6y4QVHlbOjudBw7Rzu9eSQsD9fZa4ASNCwAagNss",
    recitationLink: "pdfs/tas/vineeth-la-recitation.pdf",
    description: "As NLP is a specific branch of machine learning, we will review some foundational knowledge that we'll utilize through the course of this class. We'll look at both machine learning and software engineering best practices that will help you build and scale NLP systems later in the course. Because most NLP algorithms today rely heavily on computing resources, we'll dive into distributed compution approaches and cloud-based operations.",
    lecturingTopics: [
      "Foundations of Machine Learning",
      "Software Engineering Practices for Scalable ML",
      "Distributed Computation & Cloud Operations"
    ],
    reading: "Linear Algebra and Gradients (Gradient Notes)",
    readingLink: "https://web.stanford.edu/class/cs224n/readings/gradient-notes.pdf",
    lab: "Laboratory - Containerization in the Cloud",
    labLink: "pdfs/lab-2.pdf",
    homework: "Assignment 2: Text Classification",
    homeworkLink: "/assignments/hw2",
  },
  { 
    week: 3, 
    date: "September 28",
    topic: "Language Classification", 
    videoLink: "https://northeastern-my.sharepoint.com/:v:/g/personal/k_ni_northeastern_edu/IQAwTLbqbe9TRJRDT3QtmjsDAcRT41ednuxfzlbtrwmnIZw?nav=eyJyZWZlcnJhbEluZm8iOnsicmVmZXJyYWxBcHAiOiJTdHJlYW1XZWJBcHAiLCJyZWZlcnJhbFZpZXciOiJTaGFyZURpYWxvZy1MaW5rIiwicmVmZXJyYWxBcHBQbGF0Zm9ybSI6IldlYiIsInJlZmVycmFsTW9kZSI6InZpZXcifX0%3D&e=AMg6Lo",
    slidesLink: "https://docs.google.com/presentation/d/1ir1jpYYVWjfc-xu_ZrhUAJJ29Z_R8tyGaacM1Wnijq8",
    description: "Building upon our review of machine learning, we discuss strategies in feature extraction and generation. Particularly as creating a vocabulary can explode required memory space, our featurization includes NLP-specific techniques (e.g., tokenization, lemmatization, etc.). This week also marks the first week of required reading of seminal papers that have revolutionized not only language processing but also machine learning and artificial intelligence writ large.",
    lecturingTopics: [
      "Building Vocabulary with Stopwords and Stemming",
      "Preprocessing - Tokenization and Lemmatization",
      "Logistic Regression Classifier",
      "Naïve Bayes Classifiers"
    ],
    application: "Sentiment Analysis",
    readingGroup: "Andrej Karpathy's Auto-Research (Git Repo)",
    readingGroupLink: "https://github.com/karpathy/autoresearch",
    reading: "Jurafsky & Martin Ch. 4",
    readingLink: "https://web.stanford.edu/~jurafsky/slp3/4.pdf",
    lab: "Laboratory - Naïve Bayes",
    labLink: "https://colab.research.google.com/drive/14wNBIyAOMTyh5Hnuv8tOBXdyV39H0QYW#",
  },
  { 
    week: 4, 
    date: "October 5",
    topic: "Text Processing Algorithms", 
    videoLink: "https://northeastern-my.sharepoint.com/:v:/g/personal/k_ni_northeastern_edu/IQCTM1EFJem5RoBxZFyyEv8SAa25eoHjzTC4xrf-IwEEVzM?nav=eyJyZWZlcnJhbEluZm8iOnsicmVmZXJyYWxBcHAiOiJTdHJlYW1XZWJBcHAiLCJyZWZlcnJhbFZpZXciOiJTaGFyZURpYWxvZy1MaW5rIiwicmVmZXJyYWxBcHBQbGF0Zm9ybSI6IldlYiIsInJlZmVycmFsTW9kZSI6InZpZXcifX0%3D&e=tQvMxx",
    slidesLink: "https://docs.google.com/presentation/d/1OqnTDJrOS35qFaqzRadq7yf-OxYxzI5x8JLh1PyZ9yE",
    description: "One of the most widely used algorithms in practice today are autocorrecting algorithms that typically have on-device requirements. In this lecture, we'll review elements of dynamic programming, particularly with respect to the minimum edit distance algorithm, and how we can apply these concepts to the autocorrect and subsequently the autocomplete problem.",
    lecturingTopics: [
      "Representations of Language",
      "Comparisons / Differences in Language",
      "Minimum Edit Distance Algorithms",
    ],
    application: "Autocorrect in Practice",
    readingGroups: [
      {
        title: "Model Context Protocol (MCP): Landscape, Security Threats, and Future Research Directions",
        link: "https://arxiv.org/abs/2503.23278"
      },
      {
        title: "Interoperability Protocols: MCP, ACP, A2A, and ANP",
        link: "https://arxiv.org/abs/2505.02279"
      }
    ],
    lab: "Laboratory - Autocorrect Vocabulary Candidates",
    labLink: "https://colab.research.google.com/drive/1M8i7DuIuUMKDHO3Kuu98ZE3xv60zupAV",
    homework: "Assignment 3: Autocorrect",
    homeworkLink: "/assignments/hw3",
  },
  { 
    week: 5, 
    date: "October 12",
    topic: "Indigenous People's Day", 
  },
  { 
    week: 5, 
    date: "October 19",
    topic: "Introduction to Language Modeling", 
    videoLink: "https://tinyurl.com/38sjxea7",
    slidesLink: "https://docs.google.com/presentation/d/1WNInh81pclGLdtQJrZHQWIOPj6QO9Vo8b7NfcoQBi6s",
    description: "Today we'll begin our journey to understanding LLMs by observing its origins. Dropping the 'Large' from the now-ubiquitous term 'Large Language Models', we take a look at the foundational principles that extract the relationships defining what it means to model language and how we might generate text.",
    lecturingTopics: [
      "N-Gram Models, Smoothing, and evaluation",
      "Abstractive vs extractive approaches",
      "Out of Vocabulary (OOV) Handling"
    ],
    application: "Autocompleting words and sentences",
    readingGroup: "Agent Skills for Large Language Models",
    readingGroupLink: "https://arxiv.org/abs/2602.12430",
    reading: "Jurafsky & Martin Ch. 3",
    readingLink: "https://web.stanford.edu/~jurafsky/slp3/3.pdf",
    labs: [
      {
        title: "Data Processing for N-Grams",
        link: "https://colab.research.google.com/drive/1AVRooWlPXLxNrREvGt_DQvfRZS6Q2_8b"
      },
      {
        title: "N-Grams and OOV Words",
        link: "https://colab.research.google.com/drive/1bSeH7jy3F8sgdPTDlYu8gdJW1IvuvucX"
      },
      {
        title: "Building N-Gram Models",
        link: "https://colab.research.google.com/drive/1Ul6HAglGBoc53yAIfui-pgeTso7wMB26"
      }
    ],
    homework: "Assignment 4: Autocomplete",
    homeworkLink: "/assignments/hw4",
  },
  { 
    week: 6, 
    date: "October 26",
    topic: "Word Modeling with Self-Supervision", 
    videoLink: "https://shorturl.at/ZlCFd",
    slidesLink: "https://docs.google.com/presentation/d/1VBswMU5Van3pSyxOJX68jgxJfXC4xJ7nhvvz-f0yFpQ",
    description: "Perhaps the most influential paper to have come out of the natural language community is the word2vec paper. This week's lecture reviews word models (including word2vec as well as continuous bags of words) and the embeddings / representations that they create.",
    lecturingTopics: [
      "Embeddings with Continuous Bag of Words (CBOW)",
      "Skip-gram and Negative Sampling",
      "Intrinsic and Extrinsic Evaluation",
      "From Words to Sentences"
    ],
    readingGroup: "Learning Text Similarity with Siamese Recurrent Networks",
    readingGroupLink: "https://aclanthology.org/W16-1617/",
    labs: [
      {
        title: "Laboratory - Word Embeddings with CBOW",
        link: "https://colab.research.google.com/drive/1gVv-5zFenoJM9My6A3vvqYzte2gSXAT3"
      },
      {
        title: "Laboratory - Mikolov's Word2Vec (Optional)",
        link: "pdfs/lab-6.pdf"
      }
    ],
    homework: "Assignment 5: Word Embeddings",
    homeworkLink: "/assignments/hw5",
    homeworkDue: "November 9",
  },
  { 
    week: 7, 
    date: "November 2",
    topic: "Introduction to Sequential Modeling", 
    videoLink: "https://shorturl.at/BDte5",
    slidesLink: "https://docs.google.com/presentation/d/1O9XM6HCLdlCzU9MjfaVx48HlXnmY81M-_eXkIDC9N2Y",
    description: "Sequence relates to the order by which we see information. This week, we will learn about the modeling of sequences from Hidden Markov Models (HMMs) to Recurrent Neural Networks (RNNs) and memory gating mechanisms like LSTMs.",
    lecturingTopics: [
      "Hidden Markov Models (HMMs) & Viterbi Algorithm",
      "Recurrent Neural Networks (RNNs)",
      "Vanishing and Exploding Gradients",
      "Memory Gating - GRUs and LSTMs"
    ],
    application: "PoS Tagging, NER, and Machine Translation",
    readingGroups: [
      {
        title: "DeepSeek-V3.2: Pushing the Frontier of Open Large Language Models",
        link: "https://arxiv.org/abs/2512.02556"
      },
      {
        title: "Distributed Representations of Words and Phrases and their Compositionality (Mikolov et al.)",
        link: "https://arxiv.org/abs/1310.4546"
      }
    ],
    labs: [
      {
        title: "Laboratory - Serving an LLM (GCP/Cloud)",
        link: "pdfs/lab-7.1-gcp.pdf"
      },
      {
        title: "Laboratory - Serving an LLM (NEU/HPC)",
        link: "pdfs/lab-7.2-hpc.pdf"
      }
    ],
    homework: "Assignment 6: RNN Implementation",
    homeworkLink: "/assignments/hw6",
    homeworkDue: "November 16",
  },
  { 
    week: 8, 
    date: "November 9",
    topic: "Attention and the Transformer Model", 
    videoLink: "https://shorturl.at/ve4By",
    slidesLink: "https://docs.google.com/presentation/d/17N-1L9D8sX0NHtgMlL-itjjgqqdgochR8KHVuLlBkZ8",
    description: "Attention models have been the leap forward that are the fundamental building blocks to modern machine learning today, including the essential ingredients for Large Language Models. We'll go deep into attention layers in neural networks, building our own from scratch.",
    lecturingTopics: [
      "Introduction to Attention Modeling",
      "The Self-Attention Mechanism",
      "The Transformer Modeling Layer",
      "Large Scale Attention Modeling"
    ],
    readingGroups: [
      {
        title: "On the Difficulty of Training RNNs (Pascanu et al.)",
        link: "https://arxiv.org/abs/1211.5063"
      },
      {
        title: "Long Short-Term Memory (Hochreiter & Schmidhuber)",
        link: "https://www.bioinf.jku.at/publications/older/2604.pdf"
      }
    ],
    labs: [
      {
        title: "Dot Products and Attention Masking",
        link: "https://colab.research.google.com/drive/1g8lHyNkHDoO_U-d8GBQMi_ElzQxiK9kr"
      },
      {
        title: "Masking and Multi-Head Attention",
        link: "https://colab.research.google.com/drive/1kglB1WwtoUvifGPiAmv09aBrsIsUab9e"
      },
      {
        title: "Positional Encoding in Transformers",
        link: "https://colab.research.google.com/drive/1m8vo9xpdVyZgaaC7BWZa2oge64Bvdu5Z"
      }
    ],
    homework: "Assignment 7: Transformers",
    homeworkLink: "/assignments/hw7",
    homeworkDue: "November 23",
  },
  { 
    week: 9, 
    date: "November 16",
    topic: "Introduction to Large Language Modeling (LLMs)", 
    videoLink: "http://www.youtube.com",
    slidesLink: "https://docs.google.com/presentation/d/1DEjbhdSk8wxOVjWYKpWEJ79aGTtXpQJo386kEU8eYKM",
    description: "This week, we introduce large language models using the fundamentals that you have learned, from perplexity to transformer layers for pre-training. We'll focus on techniques from OpenAI, Anthropic, Amazon, and Google.",
    lecturingTopics: [
      "System Design for LLM Applications",
      "Pre-training - Masked and Causal Language Modeling",
      "Parameter-Efficient Tuning (PEFT)",
      "Scaling Laws and Emergent Abilities"
    ],
    readingGroups: [
      {
        title: "Attention is All You Need",
        link: "https://arxiv.org/abs/1706.03762"
      },
      {
        title: "BERT: Pre-training of Deep Bidirectional Transformers",
        link: "https://arxiv.org/abs/1810.04805"
      }
    ],
    lab: "Laboratory - SFT with LoRA and Reward Learning (Optional)",
    labLink: "https://colab.research.google.com/drive/15AibeUrZ_p5vd6beYriVOl_-iqCBGuwv",
    homework: "Project Proposal",
    homeworkLink: "/assignments/project-proposal",
  },
  { 
    week: 10, 
    date: "November 23",
    topic: "Practically Leveraging LLMs and Lifecycles", 
    videoLink: "http://www.youtube.com",
    slidesLink: "https://docs.google.com/presentation/d/1EaAI6f5lu2YgMn7-waIb9235zRzYAC6x4izfy6ma2DE",
    description: "Explore common approaches to optimally leverage LLMs for bespoke applications, attacking limitations like knowledge gaps, hallucinations, and logical reasoning problems. We'll also cover RLHF and the lifecycle of system design.",
    lecturingTopics: [
      "Retrieval Augmented Generation (RAG)",
      "In Context Learning and Prompt Engineering",
      "Aligning LLMs via Instruction Following",
      "Reinforcement Learning with Human Feedback (RLHF)"
    ],
    readingGroups: [
      {
        title: "Training Language Models to Follow Instructions with Human Feedback (OpenAI)",
        link: "https://arxiv.org/abs/2203.02155"
      },
      {
        title: "Retrieval Augmented Generation for Knowledge Intensive NLP Tasks (Lewis et al.)",
        link: "https://arxiv.org/abs/2005.11401"
      }
    ],
    // lab: "Laboratory - Instruction Following, RLHF (Optional)",
    // labLink: "https://colab.research.google.com/drive/1ogy2_MEcMEFrJGiS7XwtEElwnV7bY_p5",
    // labLink: "https://colab.research.google.com/github/huggingface/cookbook/blob/main/notebooks/en/fine_tuning_llm_grpo_trl.ipynb",
    lab: "Chain of Thought Reasoning",
    labLink: "https://colab.research.google.com/drive/19pzpGRj8-OSzHlyprvRCIETk-U0VHd_j"
  },
  { 
    week: 11, 
    date: "November 30",
    topic: "Agentic Workflows", 
    videoLink: "http://www.youtube.com",
    slidesLink: "https://docs.google.com/presentation/d/1L5QHFg79vEvSm0DvIwTXfU1xkGmKcPNR2bKnu7qBIsY",
    description: "We discuss the most cutting edge approaches to leveraging LLMs in practice: agentic workflows. We will discuss how to build agents with LLMs and program-aided prompting to create intelligent agents that can perform complex tasks.",
    lecturingTopics: [
      "Intelligent Agents with Program-Aided LLMs",
      "NLP Systems Engineering Diagrams",
      "Creating and Evaluating Agentic Workflows",
      "Agent Communications and Standardization"
    ],
    readingGroups: [
      {
        title: "Chain of Thought Reasoning",
        link: "https://arxiv.org/abs/2201.11903"
      },
      {
        title: "Low Rank Adaptation of Large Language Models (LoRA)",
        link: "https://arxiv.org/abs/2106.09685"
      }
    ],
    labs: [
      {
        title: "Reward Learning with GRPO (Detoxification) - Optional",
        link: "https://colab.research.google.com/drive/15AibeUrZ_p5vd6beYriVOl_-iqCBGuwv"
      },
      {
        title: "Agentic Tool and the ReACT Framework",
        link: "https://colab.research.google.com/drive/1ke2JtAR7gMH6UrRPL-ypO-nYEyKl8Eyi"
      },
      {
        title: "A Chatspace for Humans and Agents",
        link: "https://colab.research.google.com/drive/1PLgySrTog2R7TFC2v8NHj9kaFsnE4Cgr"
      }
    ],
  },
  { 
    week: 12, 
    date: "December 7",
    topic: "Project Demonstrations Day", 
    description: "Deploy and show off your domain-specific LLM and pitch your startup idea! Review the guidelines at the Final Project Website.",
    slidesLink: "https://docs.google.com/presentation/d/1iohRvA9nXzLkggpyO546V1x_0K4W1nuDhS0DKqcPK0s",
    lecturingTopics: [
      "Final Project Presentations (1 minute each)",
      "Future Directions in NLP",
    ],
    homework: "Final Report",
    homeworkLink: "/assignments/final-project",
  },
  { 
    week: 13, 
    date: "December 14",
    topic: "Final Exam", 
  }
];
