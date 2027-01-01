# Project Proposal: Agentic NLP System

## Overview
The project proposal is your first step toward building a functional **Agentic NLP System** powered by a local open-weight LLM. It should clearly define the problem you are solving, the track you have selected, the tools and data your agent will use, and how you will evaluate it against a baseline.

## Requirements
Your proposal (max 2–3 pages) should cover the following points:

1. **Selected Track & Objective:** State which track you are pursuing (**Agentic RAG / Deep Research**, **Code-Execution / Data Analysis Agent**, **Tool-Using / MCP Workflow Agent**, or **Multi-Agent System**) and summarize the problem you are solving in 1–2 sentences.
2. **Background & Motivation:** Explain why the problem matters (optional reference: [Heilmeier Catechism](https://www.darpa.mil/about/heilmeier-catechism)), why it requires an agentic loop rather than a single prompt, and relevant prior work.
3. **Data, Environment & Tools:** Describe your dataset(s) or environment (with download links, scale, and characteristics) and the **2–3+ real tools** your agent will dynamically choose between (e.g., retrieval, sandboxed Python/SQL execution, MCP/API tools).
4. **Proposed Agentic Architecture:** Outline your local open-weight LLM, agent loop (planning, tool calling, error recovery), **bounded execution** (step/turn budgets and sandboxing), and **verifiability** mechanism (clickable citations and/or inspectable code and tool traces).
5. **Evaluation & Baseline Plan:** Describe your planned **20–50 task test set**, the simpler baseline you will compare against (e.g., plain local LLM or single-shot RAG), and the metrics you will report (e.g., success rate, groundedness, latency/steps).

## Submission
* **Team Size:** Individual or groups of up to 4 (one submission per team, listing all teammates and emails).
* **Template:** [LaTeX source](https://github.com/kni-neu/hw-labs-cs6120/tree/main/Project) · [PDF template](https://github.com/kni-neu/hw-labs-cs6120/blob/PDFs/Project/proposal-template.pdf)
* **Format:** PDF (2–3 pages max).
* **Platform:** Submit via [Gradescope](https://www.gradescope.com) as a single team submission.

---
*CS 6120 / Spring 2027 / Northeastern University*
