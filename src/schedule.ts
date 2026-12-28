export const scheduleData = [
  {
    week: 1,
    date: "January 18",
    topic: "Martin Luther King, Jr. Day (Holiday)",
  },
  {
    week: 2,
    date: "January 25",
    topic: "Introduction to NLP and ML Review",
    slidesLink: "https://docs.google.com/presentation/d/1hv5sHzB6u73KI4pocn-PWdTUYgCKWtI3FT5hRlDk1M4/",
    description: "Language is the most efficient and compact way to transfer knowledge, where the window to AGI is through NLP. This lecture introduces the history of how we got to LLMs, course logistics, and standard NLP applications, alongside a foundational review of machine learning, scalable software engineering, and cloud/HPC compute workflows.",
    lecturingTopics: [
      "History of NLP: From Rules to Transformers",
      "Course Logistics, Expectations & Standard Applications",
      "Foundations of Machine Learning",
      "Software Engineering & Cloud/HPC Compute Operations"
    ],
    application: "Machine Translation, Summarization, and Chatbots",
    reading: "Jurafsky & Martin Ch. 1; Linear Algebra and Gradients",
    readingLink: "https://web.stanford.edu/class/cs224n/readings/gradient-notes.pdf",
    labs: [
      {
        title: "Intro to GCP",
        link: "pdfs/lab-1.pdf"
      },
      {
        title: "Intro to NEU HPC"
      },
      {
        title: "Docker Containerization",
        link: "pdfs/lab-2-docker.pdf"
      },
      {
        title: "Apptainer Containerization",
	link: "pdfs/lab-2-apptainer.pdf"
      }
    ],
  },
  {
    week: 3,
    date: "February 1",
    topic: "Language Classification",
    slidesLink: "https://docs.google.com/presentation/d/1-Bzqkk1iuivIO4sHUYm_oXOuc1Juoy_K5Rnkf6Did68",
    description: "Building upon our review of machine learning, we discuss strategies in feature extraction and generation. Particularly as creating a vocabulary can explode required memory space, our featurization includes NLP-specific techniques (e.g., tokenization, lemmatization, etc.). This week also marks the first week of required reading of seminal papers and recent breakthroughs.",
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
    labLink: "https://colab.research.google.com/drive/1U6W0FAV1iBCb1Qvf2oK5CT_c6drkGPPo",
    homework: "Assignment 1: A First Look at Processing Language",
    homeworkLink: "/assignments/hw1",
    homeworkReleased: "January 25",
  },
  {
    week: 4,
    date: "February 8",
    topic: "Low Latency Text Processing",
    slidesLink: "https://docs.google.com/presentation/d/1NaaiOkdFXizWyrBv9lYZHUMPb3waDygW",
    description: "One of the most widely used algorithms in practice today are autocorrecting algorithms that typically have on-device, low-latency requirements. In this lecture, we'll review elements of dynamic programming, particularly with respect to the minimum edit distance algorithm, and how we can apply these concepts to the autocorrect and autocomplete problems.",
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
        title: "Speculative Decoding",
        link: "https://arxiv.org/abs/2302.01318"
      }
    ],
    labs: [
      {
        title: "Autocorrect",
        link: "https://colab.research.google.com/drive/1-5XQIq_mUEBfoB80T_XG6XjfNzEUJBvk"
      },
      {
        title: "GPU Lab - Training"
      }
    ],
    homework: "Assignment 2: Text Classification",
    homeworkLink: "/assignments/hw2",
    homeworkReleased: "February 1",
  },
  {
    week: 5,
    date: "February 15",
    topic: "Presidents' Day (Holiday)",
  },
  {
    week: 6,
    date: "February 22",
    topic: "Intro to Language Modeling",
    slidesLink: "https://docs.google.com/presentation/d/1Bil62cMryeAIHDX9CcWZqbakle6Or3b3/edit?usp=drive_web&ouid=117230435864186314036",
    description: "Today we'll begin our journey to understanding LLMs by observing its origins. Dropping the 'Large' from the now-ubiquitous term 'Large Language Models', we take a look at the foundational principles that extract the relationships defining what it means to model language and how we might generate text.",
    lecturingTopics: [
      "N-Gram Models, Smoothing, and Evaluation",
      "Abstractive vs Extractive Approaches",
      "Out of Vocabulary (OOV) Handling"
    ],
    application: "Autocompleting words and sentences",
    readingGroups: [
      {
        title: "Interoperability Protocols: MCP, ACP, A2A, and ANP",
        link: "https://arxiv.org/abs/2505.02279"
      },
      {
        title: "Chinchilla Scaling Laws",
        link: "https://arxiv.org/abs/2203.15556"
      }
    ],
    reading: "Jurafsky & Martin Ch. 3",
    readingLink: "https://web.stanford.edu/~jurafsky/slp3/3.pdf",
    labs: [
      {
        title: "N-Grams Data Processing",
        link: "https://colab.research.google.com/drive/1nkPz_18SdRtd6-fg0bbMRLxZX3cpbBPE"
      },
      {
        title: "N-Grams OOV Words",
        link: "https://colab.research.google.com/drive/1weCuQF4h66iBAsqNMVXynSXgo6kg8oiL"
      },
      {
        title: "Building N-Gram Models",
        link: "https://colab.research.google.com/drive/1zbnUhylOp6psg5nZTU-ZS9NBKLVMR0jy"
      }
    ],
    homework: "Assignment 3: Autocorrect",
    homeworkLink: "/assignments/hw3",
    homeworkReleased: "February 8",
  },
  {
    week: 7,
    date: "March 1",
    topic: "Midterm Exam",
  },
  {
    week: 8,
    date: "March 8",
    topic: "Spring Break (Holiday)",
  },
  {
    week: 9,
    date: "March 15",
    topic: "Word Modeling",
    slidesLink: "https://docs.google.com/presentation/d/1kesXmMT5rdxPMdeQ1EnKvcfwk8Z8vJez/",
    description: "Perhaps the most influential paper to have come out of the natural language community is the word2vec paper. This week's lecture reviews word models (including word2vec as well as continuous bags of words) and the embeddings / representations that they create.",
    lecturingTopics: [
      "Embeddings with Continuous Bag of Words (CBOW)",
      "Skip-gram and Negative Sampling",
      "Intrinsic and Extrinsic Evaluation",
      "From Words to Sentences"
    ],
    readingGroups: [
      {
        title: "Word2Vec (Mikolov et al.)",
        link: "https://proceedings.neurips.cc/paper_files/paper/2013/file/9aa42b31882ec039965f3c4923ce901b-Paper.pdf"
      },
      {
        title: "JEPA",
        link: "https://arxiv.org/abs/2509.14252"
      }
    ],
    labs: [
      {
        title: "CBOW Word Embeddings",
        link: "https://colab.research.google.com/drive/1_rq7b3VFTwsg_hHV633N6AFvE2dWDPj8"
      },
      {
        title: "Word2Vec in C (Optional)",
        link: "pdfs/lab-6.pdf"
      }
    ],
    homework: "Assignment 4: Autocomplete",
    homeworkLink: "/assignments/hw4",
    homeworkReleased: "February 22",
  },
  {
    week: 10,
    date: "March 22",
    topic: "Transformer Modeling",
    slidesLink: "https://docs.google.com/presentation/d/1L2UfukJVr2f6Lf3A6v3OIaPp9upmjqdP",
    description: "Attention models have been the leap forward that are the fundamental building blocks to modern machine learning today, including the essential ingredients for Large Language Models. We'll go deep into attention layers in neural networks, building our own from scratch.",
    lecturingTopics: [
      "Introduction to Attention Modeling",
      "The Self-Attention Mechanism",
      "The Transformer Modeling Layer",
      "Large Scale Attention Modeling"
    ],
    readingGroups: [
      {
        title: "Sparse Mixture of Experts (DeepSeek Paper)",
        link: "https://arxiv.org/abs/2412.19437v2"
      },
      {
        title: "Alignment (OpenAI)",
        link: "https://arxiv.org/abs/2203.02155"
      }
    ],
    labs: [
      {
        title: "Dot Products and Attention Masking",
        link: "https://colab.research.google.com/drive/1PK8oHW9FXVleji2PRgMaLWs_C_ee4gyP"
      },
      {
        title: "Masking and Multi-Head Attention",
        link: "https://colab.research.google.com/drive/1qkZYraT71nV0YyMp9PBHJ6wbi0HSB4QO"
      },
      {
        title: "Positional Encoding in Transformers",
        link: "https://colab.research.google.com/drive/1ZaOYvuyz-duhVQIVicCBLuav9EvpekQ-"
      }
    ],
  },
  {
    week: 11,
    date: "March 29",
    topic: "LLM Introduction",
    slidesLink: "https://docs.google.com/presentation/d/1nMyC1w6ItzDjDw3xXLJeRN0DOyZu1QiAh9lDMe-mn3A",
    description: "This week, we introduce large language models using the fundamentals that you have learned, from perplexity to transformer layers for pre-training. We'll focus on techniques from OpenAI, Anthropic, Amazon, and Google.",
    lecturingTopics: [
      "System Design for LLM Applications",
      "Pre-training - Masked and Causal Language Modeling",
      "Parameter-Efficient Tuning (PEFT)",
      "Scaling Laws and Emergent Abilities"
    ],
    readingGroups: [
      {
        title: "RAG (Lewis et al.)",
        link: "https://arxiv.org/abs/2005.11401"
      },
      {
        title: "Chain of Thought Reasoning",
        link: "https://arxiv.org/abs/2201.11903"
      }
    ],
    labs: [
      {
        title: "LLM Serve (GCP)",
        link: "pdfs/lab-7.1-gcp.pdf"
      },
      {
        title: "LLM Serve (HPC)",
        link: "pdfs/lab-7.2-hpc.pdf"
      },
      {
        title: "SFT with LoRA and Reward Learning (Optional)",
        link: "https://colab.research.google.com/drive/19Hguje7qoc6C9ZQFVMpU61dRFuAK9wRU"
      }
    ],
    homeworks: [
      {
        title: "Assignment 5: Word Embeddings",
        link: "/assignments/hw5",
        released: "March 15",
      },
      {
        title: "Project Proposal",
        link: "/assignments/project-proposal",
      },
    ],
  },
  {
    week: 12,
    date: "April 5",
    topic: "LLM Systems",
    slidesLink: "https://docs.google.com/presentation/d/1Kh1rLlQ3rAK4BuRPPyWXG5d_Ba_39n-_/",
    description: "Explore common approaches to optimally leverage LLMs for bespoke applications, attacking limitations like knowledge gaps, hallucinations, and logical reasoning problems. We'll also cover RLHF and the lifecycle of LLM system design.",
    lecturingTopics: [
      "Retrieval Augmented Generation (RAG)",
      "In-Context Learning and Prompt Engineering",
      "Aligning LLMs via Instruction Following",
      "Reinforcement Learning with Human Feedback (RLHF)"
    ],
    readingGroups: [
      {
        title: "RSI",
        link: "https://arxiv.org/abs/2607.07663"
      },
      {
        title: "LLM Diffusion Models (LLaDA)",
        link: "https://arxiv.org/abs/2502.09992"
      }
    ],
    lab: "Chain of Thought Reasoning",
    labLink: "https://colab.research.google.com/drive/1rkP-82bx0mnSlCiW8smO05A1SpHYABTF",
    homework: "Assignment 6: Transformers",
    homeworkLink: "/assignments/hw6",
    homeworkReleased: "March 22",
  },
  {
    week: 13,
    date: "April 12",
    topic: "Agents and Applications",
    description: "We discuss the most cutting-edge approaches to leveraging LLMs in practice: agentic workflows. We will discuss how to build agents with LLMs, tool calling, and multi-agent architectures to create intelligent systems that can perform complex tasks.",
    lecturingTopics: [
      "Intelligent Agents and Tool-Use Loops",
      "NLP Systems Engineering Diagrams",
      "Creating and Evaluating Agentic Workflows",
      "Agent Communications and Standardization"
    ],
    readingGroups: [
      {
        title: "Agent Swarms and Multi-Agent",
        link: "https://arxiv.org/abs/2305.14325"
      },
      {
        title: "Agent Skills",
        link: "https://arxiv.org/abs/2602.12430"
      }
    ],
    labs: [
      {
        title: "Reward Learning (GRPO-Detoxification) - Optional",
        link: "https://colab.research.google.com/drive/19Hguje7qoc6C9ZQFVMpU61dRFuAK9wRU"
      },
      {
        title: "Agentic Tool and the ReACT Framework",
        link: "https://colab.research.google.com/drive/1OnudyoPAMo6q0V4rGlRDXd2V15EdZzLb"
      },
      {
        title: "A Chatspace for Humans and Agents",
        link: "https://colab.research.google.com/drive/1ORzCdoWXc5le_xPEyJmmcDN_QuLxe2Tx"
      }
    ],
  },
  {
    week: 14,
    date: "April 19",
    topic: "Project Presentations",
    slidesLink: "https://docs.google.com/presentation/d/1cbfkMDNZVq5iklhuAhR1gzlYX29g2Ithx6TcYoTOKqA",
    description: "Deploy and show off your domain-specific LLM and pitch your project! Review the guidelines on the Final Project page.",
    lecturingTopics: [
      "Final Project Presentations",
      "Future Directions in NLP",
    ],
    homework: "Final Report",
    homeworkLink: "/assignments/final-project",
  },
  {
    week: 15,
    date: "April 26",
    topic: "Final Examination",
  }
];
