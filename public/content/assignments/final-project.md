# Final Project Hub: Build an Agentic NLP System

## Overview
Welcome to the final project page. Rather than limiting the course project to a single-track Retrieval Augmented Generation (RAG) pipeline, you will design, build, evaluate, and serve a **real-time Agentic NLP System** powered by a **local open-weight LLM**.

Keeping the LLM local (on GCP, Northeastern's Explorer HPC, or your own metal) is an intentional engineering constraint: it forces you to design strong retrieval, clean tool schemas, disciplined context management, and robust error recovery instead of relying on a frontier API to mask brittle architecture. Refer to the GCP, Docker/Apptainer, and LLM serving labs earlier in the course for setting up your inference server.

## Project Tracks
Choose **one** of the following tracks for your project:

1. **Agentic RAG / Deep Research:** Operate over a substantial corpus (typically 1k–10k+ documents/entries) where the agent iteratively plans queries, retrieves, refines, and synthesizes answers rather than running a single-shot top-$k$ RAG pipeline.
2. **Code-Execution / Data Analysis Agent (modern PAL / CodeAct):** Operate over structured data (e.g., SQLite/DuckDB, CSVs, scientific/financial datasets, or math/symbolic problems) by writing and executing code in a sandbox and iterating on errors and outputs.
3. **Tool-Using / MCP Workflow Agent:** Connect a local LLM to a defined set of real tools (via Model Context Protocol (MCP) or custom Python tools — e.g., codebase, filesystem, APIs, databases) to complete multi-step tasks end-to-end.
4. **Multi-Agent System *(optional stretch)*:** Coordinate multiple specialized agents (e.g., Planner + Worker + Verifier/Critic), provided you explicitly justify and empirically demonstrate why multiple agents outperform a single agent on your task.

## Project Requirements
You may work individually or in groups of **up to four** (one submission per team). Your writeup must include a **Contributions** section detailing what each member built, as well as a **systems architecture diagram**. Your solution must be produced by your own code and models you serve yourself.

To ensure projects are substantive (not thin prompt wrappers) and comparable across tracks, every project must satisfy the following:

* **Local Open-Weight LLM:** Core inference must run locally (on GCP, NEU Explorer HPC, or bare metal — no frontier closed-API shortcuts for core reasoning).
* **True Agentic Loop + 2–3 Real Tools:** Your system must dynamically decide between **at least 2–3 real tools** (e.g., search/retrieval, sandboxed code execution, SQL/database queries, API/MCP tools) with multi-step iteration and error recovery — not a hardcoded single-shot pipeline.
* **Verifiable Outputs (Grounding):** Every answer must expose its grounding so users and graders can check for hallucinations:
  * *Agentic RAG / Deep Research:* clickable citations to the source document and passage.
  * *Code / Workflow / Multi-Agent:* executed code, queries, and inspectable tool traces/outputs.
* **Evaluation & Baseline Comparison:** Evaluate your agent on a **20–50 task test set** comparing it against a simpler baseline (e.g., plain local LLM or single-shot RAG). Report quantitative metrics (e.g., task success rate, groundedness/faithfulness, latency, average steps) along with a brief **failure-mode analysis**.
* **Bounded Execution & Sandboxing:** Enforce explicit step/turn budgets and timeouts (and proper sandboxing if executing code) so local agents fail gracefully instead of looping indefinitely.
* **Interactive Front End:** Provide a usable front end (e.g., Streamlit, Gradio, or a lightweight web UI) that shows both final answers and grounding/tool traces.
* **Reproducible & Containerized:** Containerize your solution with Docker (or Apptainer where appropriate) and include automated setup/data instructions so TAs and the instructor can reproduce your system.

You may store your data in any backend (SQL, DuckDB, knowledge graph, vector database, key/value store, etc.) and orchestrate with any framework (MCP, LangGraph, Ollama, vLLM, Haystack, or a custom Python harness).

## Submission Instructions
Commit all your code to your repository, and submit via Gradescope — **one submission per team** — along with the following artifacts:

* **Project Writeup (PDF Format)**
  * Use [project-template.tex](https://github.com/kni-neu/hw-labs-cs6120/tree/main/Project) (the `include/` folder is in the same directory).
  * Review the [Heilmeier Catechism](https://www.darpa.mil/about/heilmeier-catechism) when framing your motivation and impact.
* **Slides Linked to Master Deck**
  * Link your slide deck to the master presentation slide deck on slide 2.
  * Your elevator pitch should be **at most three minutes**. We will be strict on timelines.
* **Project Repository (GitHub URL)**
  * Include a clear `README.md` explaining how to set up, download/prepare data, and run the project.
  * Containerize your solution with Docker so graders do not need to manually install environment-specific libraries.
* **Live Demonstration (DNS unnecessary)**
  * Your interactive server must be up and reachable on presentation day (an IP address or tunneled endpoint is fine).

## Rubric and Criteria
There are two components to your project grade: **Documentation & Presentation (40%)** and **Technical Delivery (60%)**. To receive technical credit, your system must include a working real-time local inference and tool-use demonstration.

### 40% : Documentation — Written and Oral Delivery
* **Project Writeup — [PDF template](https://github.com/kni-neu/hw-labs-cs6120/blob/PDFs/Project/project-template.pdf) (30%)**
  * *Motivation & Impact:* Clear problem framing and track choice.
  * *Background & Related Work:* Well-researched grounding in relevant LLM/agent literature and data/tool provenance.
  * *Agentic Architecture & Methodology:* Clear systems diagram, tool design, loop/termination logic, error recovery, and sandboxing.
  * *Evaluation & Failure-Mode Analysis:* Rigorous 20–50 task benchmark against a simpler baseline, with quantitative metrics and concrete failure cases.
* **Oral Delivery & Slide Deck (10%)**

### 60% : Technical — Live Demo, Engineering Quality, and Corner-Case Handling
* **Accessibility, Latency & Bounded Execution:** The endpoint is accessible during demo, responds in a reasonable time, enforces step/turn limits, and handles timeouts/errors gracefully.
* **Problem Complexity & Track Depth:** Non-trivial data scale (e.g., 1k–10k+ docs for RAG or meaningfully complex schemas/tool environments) and genuine multi-step reasoning across 2–3+ tools.
* **Accuracy & Groundedness:** Outputs are accurate, avoid ungrounded hallucinations, and handle edge cases or low-confidence situations appropriately.
* **Code / Data Provenance:**
  * *Reproducibility:* Containerized setup, clear `README.md`, and cited/accessible datasets or mockable tool environments.
  * *Verifiability:* Graders can directly inspect citations, executed code/queries, and tool traces to verify every claim.

---
*CS 6120 / Spring 2027 / Northeastern University*
