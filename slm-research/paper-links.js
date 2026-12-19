/* Paper links: every claim on the page that comes from the paper gets a small (i).
   Hover a claim: it lights up and a card shows the paragraph it comes from, with the page and the spot marked.
   Click (i): the paper opens in a window at that page, with the paragraph highlighted.
   The PDF is the paper itself (arXiv 2506.02153v3, CC BY 4.0), hosted next to this page. */
(() => {
  const CLAIMS = {"pos":{"s":"Abstract","p":1,"para":[{"p":1,"r":[[140.4,255.7,472.9,502.3]]}],"key":{"p":1,"r":[[277.8,312.3,469.6,325.4],[142.4,323.1,469.6,336.1],[142.4,334.0,273.0,347.0]]},"k":"small language models (SLMs) are sufficiently powerful, inherently more suitable, and necessarily more economical for many invocations in agentic systems","x":"… The rise of agentic AI systems is, however, ushering in a mass of applications in which language models perform a small number of specialized tasks repetitively and with little variation. Here we lay out the position that small language models (SLMs) are sufficiently powerful, inherently more suitable, and necessarily more economical for many invocations in agentic systems, and are therefore the future of agentic AI. …"},"elab":{"s":"2.3 Elaboration","p":3,"para":[{"p":3,"r":[[105.0,72.2,508.7,130.0]]}],"key":{"p":3,"r":[[201.5,72.8,506.7,85.9],[106.5,83.8,272.9,96.8]]},"k":"the majority of agentic subtasks in deployed agentic systems are repetitive, scoped, and non-conversational","x":"conversational fluency, the majority of agentic subtasks in deployed agentic systems are repetitive, scoped, and non-conversational—calling for models that are efficient, predictable, and inexpensive. …"},"hetero":{"s":"2.3 Elaboration","p":3,"para":[{"p":3,"r":[[105.0,192.4,508.7,239.1]]}],"key":{"p":3,"r":[[261.9,203.8,505.9,216.8],[106.5,214.7,166.0,227.8]]},"k":"SLMs are used by default and LLMs are invoked selectively and sparingly","x":"Moreover, in cases where general reasoning or open-domain dialogue is essential, we advocate for heterogeneous agentic systems, where SLMs are used by default and LLMs are invoked selectively and sparingly. …"},"moral":{"s":"2.3 Elaboration","p":3,"para":[{"p":3,"r":[[105.0,192.4,508.7,239.1],[105.0,241.5,507.0,299.2]]}],"key":{"p":3,"r":[[356.9,252.9,458.4,266.0]]},"k":"a Humean moral ought","x":"… Ultimately, we observe that shifting the paradigm from LLM-centric to SLM-first architectures represents to many not only a technical refinement but also a Humean moral ought. …"},"def":{"s":"2.1 Definitions","p":2,"para":[{"p":2,"r":[[113.7,329.6,507.0,343.7],[113.7,340.6,504.2,368.5],[104.5,373.0,507.0,408.8]]}],"key":{"p":2,"r":[[106.5,395.3,335.1,408.3]]},"k":"most models below 10bn parameters in size to be SLMs","x":"… We justify the wording of these definitions in Section A, but note that their choice has little bearing on the essence of our position. We note that as of 2025, we would be comfortable with considering most models below 10bn parameters in size to be SLMs."},"v1":{"s":"2.2 Statement","p":2,"para":[{"p":2,"r":[[104.5,509.3,224.2,523.2],[123.7,527.7,508.6,541.7],[123.7,538.6,507.0,580.5],[140.9,577.4,467.1,591.4],[105.0,595.9,415.9,609.8]]}],"key":{"p":2,"r":[[142.4,528.2,507.1,541.2],[142.4,539.1,178.6,552.1]]},"k":"principally sufficiently powerful to handle language modeling errands of agentic applications","x":"We contend that SLMs are V1 principally sufficiently powerful to handle language modeling errands of agentic applications; V2 inherently more operationally suitable for use in agentic systems than LLMs; V3 necessarily more economical for the vast majority of LM uses in agentic systems than …"},"v2":{"s":"2.2 Statement","p":2,"para":[{"p":2,"r":[[104.5,509.3,224.2,523.2],[123.7,527.7,508.6,541.7],[123.7,538.6,507.0,580.5],[140.9,577.4,467.1,591.4],[105.0,595.9,415.9,609.8]]}],"key":{"p":2,"r":[[142.4,553.1,468.2,566.0]]},"k":"inherently more operationally suitable for use in agentic systems than LLMs","x":"We contend that SLMs are V1 principally sufficiently powerful to handle language modeling errands of agentic applications; V2 inherently more operationally suitable for use in agentic systems than LLMs; V3 necessarily more economical for the vast majority of LM uses in agentic systems than their general-purpose LLM counterparts by the virtue of their smaller size; and …"},"v3":{"s":"2.2 Statement","p":2,"para":[{"p":2,"r":[[104.5,509.3,224.2,523.2],[123.7,527.7,508.6,541.7],[123.7,538.6,507.0,580.5],[140.9,577.4,467.1,591.4],[105.0,595.9,415.9,609.8]]}],"key":{"p":2,"r":[[142.4,567.0,483.6,580.0]]},"k":"necessarily more economical for the vast majority of LM uses in agentic systems","x":"… e contend that SLMs are V1 principally sufficiently powerful to handle language modeling errands of agentic applications; V2 inherently more operationally suitable for use in agentic systems than LLMs; V3 necessarily more economical for the vast majority of LM uses in agentic systems than their general-purpose LLM counterparts by the virtue of their smaller size; and that on the basis of views V1–V3 SLMs are the future of agentic AI."},"a1":{"s":"3.1 Argument A1","p":3,"para":[{"p":3,"r":[[123.7,392.0,507.0,406.0],[140.9,402.9,263.9,416.9],[104.6,426.7,508.7,495.3]]}],"key":{"p":3,"r":[[142.4,392.6,446.0,405.5]]},"k":"SLMs are sufficiently powerful to take the place of LLMs in agentic systems","x":"A1 SLMs are sufficiently powerful to take the place of LLMs in agentic systems. …"},"a2":{"s":"3.2 Argument A2","p":4,"para":[{"p":4,"r":[[123.7,572.0,508.7,586.1],[132.4,644.6,508.7,724.4]]},{"p":5,"r":[[132.4,72.4,508.2,108.2]]}],"key":{"p":4,"r":[[229.9,645.5,507.2,658.5],[142.4,656.3,317.4,669.4]]},"k":"Serving a 7bn SLM is 10–30× cheaper (in latency, energy consumption, and FLOPs) than a 70–175bn LLM","x":"A2 SLMs are more economical than LLMs in agentic systems. This argument supports view V3. • Inference efficiency. Serving a 7bn SLM is 10–30× cheaper (in latency, energy consumption, and FLOPs) than a 70–175bn LLM, enabling real-time agentic responses at scale [70, 68, 36, 53]. …"},"a3":{"s":"3.3 Argument A3","p":5,"para":[{"p":5,"r":[[123.7,414.0,507.0,428.1],[140.9,424.9,272.0,439.0],[105.0,446.6,508.2,525.9]]}],"key":{"p":5,"r":[[142.4,414.6,418.0,427.6]]},"k":"SLMs possess greater operational flexibility in comparison to LLMs","x":"A3 SLMs possess greater operational flexibility in comparison to LLMs. …"},"a4":{"s":"3.4 Argument A4","p":5,"para":[{"p":5,"r":[[123.7,645.2,507.0,659.3],[140.6,656.1,218.3,670.2],[104.6,677.7,508.2,724.4]]},{"p":6,"r":[[105.0,72.4,507.0,108.2]]}],"key":{"p":5,"r":[[142.4,645.8,446.0,658.8]]},"k":"Agentic applications are interfaces to a limited subset of LM capabilities","x":"A4 Agentic applications are interfaces to a limited subset of LM capabilities. …"},"a5":{"s":"3.5 Argument A5","p":6,"para":[{"p":6,"r":[[123.7,179.1,491.2,193.1],[104.6,201.6,507.3,335.6]]}],"key":{"p":6,"r":[[128.9,158.9,381.0,171.9]]},"k":"Agentic interactions necessitate close behavioral alignment","x":"A5 Agentic interactions necessitate close behavioral alignment. …"},"a6":{"s":"3.6 Argument A6","p":6,"para":[{"p":6,"r":[[123.7,368.2,508.7,382.3],[140.6,379.1,249.5,393.2],[104.6,401.6,507.0,492.0]]}],"key":{"p":6,"r":[[142.4,368.8,507.2,381.8]]},"k":"Agentic systems naturally allow for heterogeneity in the selection of models that they use","x":"A6 Agentic systems naturally allow for heterogeneity in the selection of models that they use. …"},"a7":{"s":"3.7 Argument A7","p":6,"para":[{"p":6,"r":[[123.7,524.7,507.0,538.8],[140.9,535.6,298.1,549.6],[104.6,558.1,507.4,670.3]]}],"key":{"p":6,"r":[[142.4,525.2,471.8,538.3]]},"k":"Agentic interactions are a good source for data for future model improvement","x":"A7 Agentic interactions are a good source for data for future model improvement. …"},"phi2":{"s":"3.1 Phi series","p":3,"para":[{"p":3,"r":[[132.4,586.8,507.0,633.6]]}],"key":{"p":3,"r":[[237.6,587.4,505.5,600.4],[142.4,598.0,433.3,611.3]]},"k":"Phi-2 (2.7bn) achieves commonsense reasoning scores and code generation scores on par with 30bn models while running ∼15× faster","x":"• Microsoft Phi series. Phi-2 (2.7bn) achieves commonsense reasoning scores and code generation scores on par with 30bn models while running ∼15× faster [37]. …"},"phi3":{"s":"3.1 Phi series","p":3,"para":[{"p":3,"r":[[132.4,586.8,507.0,633.6]]}],"key":{"p":3,"r":[[455.8,598.3,505.5,611.3],[142.0,609.2,505.5,622.2],[142.4,620.2,346.0,633.1]]},"k":"Phi-3 small (7bn) [3] achieves language understanding and commonsense reasoning on par with and code generation scores running up to 70bn models","x":"• Microsoft Phi series. Phi-2 (2.7bn) achieves commonsense reasoning scores and code generation scores on par with 30bn models while running ∼15× faster [37]. Phi-3 small (7bn) [3] achieves language understanding and commonsense reasoning on par with and code generation scores running up to 70bn models of the same generation."},"smol":{"s":"3.1 SmolLM2","p":3,"para":[{"p":3,"r":[[132.4,677.6,508.2,724.4]]}],"key":{"p":3,"r":[[324.6,689.1,506.7,702.1],[142.4,700.1,442.0,713.0]]},"k":"each run up in their language understanding, tool calling, and instruction following performance to 14bn contemporaries","x":"• Huggingface SmolLM2 series. SmolLM2 family of compact language models with sizes ranging from 125mn to 1.7bn parameters [6] each run up in their language understanding, tool calling, and instruction following performance to 14bn contemporaries while matching 70bn models of 2 years prior."},"hymba":{"s":"3.1 Hymba","p":4,"para":[{"p":4,"r":[[132.4,273.9,508.6,429.3]]}],"key":{"p":4,"r":[[195.8,296.4,440.5,309.3]]},"k":"On instruction following, it outperforms larger 13bn models","x":"… This Mamba-attention hybrid-head SLM demonstrates best instruction accuracy and 3.5× greater token throughput than comparably-sized transformer models [23]. On instruction following, it outperforms larger 13bn models. …"},"retro":{"s":"3.1 RETRO","p":4,"para":[{"p":4,"r":[[132.4,273.9,508.6,429.3]]}],"key":{"p":4,"r":[[408.6,368.7,505.5,381.7],[142.4,379.7,485.6,392.6]]},"k":"achieving performance comparable to GPT-3 (175B) on language modeling while using 25× fewer parameters","x":"… • DeepMind RETRO-7.5B: Retrieval-Enhanced Transformer (RETRO) is a 7.5bn parameter model augmented with an extensive external text database, achieving performance comparable to GPT-3 (175B) on language modeling while using 25× fewer parameters [10]. …"},"others":{"s":"3.1 Nemotron-H, DeepSeek, xLAM","p":4,"para":[{"p":3,"r":[[132.4,637.7,507.0,673.6]]},{"p":4,"r":[[132.4,273.9,508.6,429.3]]}],"key":{"p":4,"r":[[332.5,332.5,505.5,345.5],[142.4,343.5,502.9,356.4]]},"k":"the DeepSeek-R1-Distill-Qwen-7B model outperforms large proprietary models such as Claude-3.5-Sonnet-1022 and GPT-4o-0513","x":"… DeepSeek-R1-Distill is a family of reasoning models featuring 1.5-8bn sizes, trained on samples generated by DeepSeek-R1 [19]. They demonstrate strong commonsense reasoning capabilities. Notably, the DeepSeek-R1-Distill-Qwen-7B model outperforms large proprietary models such as Claude-3.5-Sonnet-1022 and GPT-4o-0513. …"},"tool":{"s":"3.1 Toolformer","p":4,"para":[{"p":4,"r":[[104.6,435.4,508.2,493.0]]}],"key":{"p":4,"r":[[296.4,457.7,505.5,470.7],[106.1,468.6,142.0,481.6]]},"k":"Toolformer (6.7bn) outperforms GPT-3 (175bn) via API use","x":"… ote that on top of competitive off-the-shelf performance, the reasoning capabilities of SLMs can be enhanced by light-weight selective finetuning [45] or at inference time with self-consistency, verifier feedback, or tool augmentation — e.g., Toolformer (6.7bn) outperforms GPT-3 (175bn) via API use [65], and appropriately prompted language models rival directly applied LLMs on math problems [84]."},"av1":{"s":"4.1 Alternative view AV1","p":7,"para":[{"p":7,"r":[[118.0,92.0,507.0,106.4],[140.9,102.9,507.0,128.2],[105.0,403.5,508.2,428.5],[104.5,430.8,462.9,444.9],[123.7,449.3,507.0,463.3],[123.7,460.4,507.0,510.0],[118.7,506.6,507.3,545.8],[140.9,542.7,507.0,578.5]]}],"key":{"p":7,"r":[[317.4,103.8,505.5,116.8],[142.4,114.7,182.8,127.7]]},"k":"The performance of L on T will always trump that of S","x":"AV1 Let T be a single task using general language and let L, S be a large and a small language model of the same generation, respectively. The performance of L on T will always trump that of S. …"},"av2":{"s":"4.2 Alternative view AV2","p":8,"para":[{"p":7,"r":[[118.0,699.4,507.0,713.5],[140.9,710.4,341.0,724.4]]},{"p":8,"r":[[105.0,72.4,507.0,97.3],[116.5,102.6,507.0,116.7],[116.5,113.6,508.6,141.7],[140.6,138.6,508.6,185.3],[104.6,190.6,507.0,226.6]]}],"key":{"p":8,"r":[[317.7,202.3,505.5,215.1],[106.3,213.1,151.3,226.1]]},"k":"We believe that the jury is still out on alternative view AV2","x":"… Acknowledgment. We acknowledge that alternative view AV2 is a valid view, with the exact economical considerations being highly case-specific. We believe that the jury is still out on alternative view AV2, but that several factors hint that view V3 might prevail:"},"av3":{"s":"4.3 Alternative view AV3","p":8,"para":[{"p":8,"r":[[118.0,318.6,507.0,332.7],[140.5,329.6,507.0,365.4],[104.6,370.8,507.0,406.6]]}],"key":{"p":8,"r":[[185.9,371.3,438.4,384.3]]},"k":"We acknowledge alternative view AV3 as a distinct possibility","x":"… V3 Both the agentic world utilizing SLMs and agentic world utilizing LLMs are equally possible worlds, but the “LLM agentic world” has a considerable head start in terms of deployment practice and optimization, and the industry inertia already funnels efforts into innovation solely in that direction. Acknowledgment. We acknowledge alternative view AV3 as a distinct possibility, but maintain the position that the weight of advantages described across arguments A1–A7 can plausibily overturn the present state of affairs."},"invest":{"s":"1 Introduction","p":2,"para":[{"p":2,"r":[[105.0,72.4,507.0,140.9]]}],"key":{"p":2,"r":[[431.4,94.7,505.5,107.7],[106.5,105.7,129.0,118.6]]},"k":"estimated at USD 57bn","x":"… This operational model is deeply ingrained in the industry. In fact, it forms the foundation of substantial capital investment in the hosting cloud infrastructure – estimated at USD 57bn [16]. …"},"b2":{"s":"5 Barrier B2","p":8,"para":[{"p":8,"r":[[124.3,499.7,507.3,571.5],[124.3,568.4,507.3,629.3]]}],"key":{"p":8,"r":[[142.4,557.9,457.8,570.9]]},"k":"Use of generalist benchmarks in SLM training, design, and evaluation","x":"… As such, the industry has been much quicker at building the tools and infrastructure to that end, omitting any considerations for the possibility that more decentralized SLM or on-device inference might be equally feasible in the near future. B2 Use of generalist benchmarks in SLM training, design, and evaluation. …"},"b3":{"s":"5 Barrier B3","p":8,"para":[{"p":8,"r":[[124.3,568.4,507.3,629.3],[140.9,626.2,499.8,640.1]]}],"key":{"p":8,"r":[[142.4,615.6,265.0,628.7]]},"k":"Lack of popular awareness","x":"… On this point, [23] notes that if one focuses solely on benchmarks measuring the agentic utility of agents, the studied SLMs easily outperform larger models. B3 Lack of popular awareness. …"},"s1":{"s":"6 Step S1","p":9,"para":[{"p":9,"r":[[125.4,140.2,507.0,154.3],[140.9,151.2,507.0,209.1]]}],"key":{"p":9,"r":[[142.4,140.7,269.4,153.7]]},"k":"Secure usage data collection","x":"S1 Secure usage data collection. …"},"s2":{"s":"6 Step S2","p":9,"para":[{"p":9,"r":[[125.4,210.8,507.0,224.9],[140.5,221.7,508.2,312.1]]}],"key":{"p":9,"r":[[339.7,222.2,505.7,235.3],[142.4,233.1,257.6,246.2]]},"k":"10k-100k examples being sufficient for fine-tuning of small models","x":"S2 Data curation and filtering. Begin collecting data through the pipelines of step S1. Once a satisfactory amount of data has been collected (10k-100k examples being sufficient for fine-tuning of small models as a rule of thumb [5, 22]), it is necessary to remove any PII, PHI, or any other application-specific sensitive data that could cause a data leak across user accounts once used to produce a SLM specialist. …"},"s3":{"s":"6 Step S3","p":9,"para":[{"p":9,"r":[[125.4,314.0,507.0,328.2],[140.9,325.0,507.0,382.7]]}],"key":{"p":9,"r":[[217.2,314.6,505.5,327.7]]},"k":"Employ unsupervised clustering techniques on the collected prompts","x":"S3 Task clustering. Employ unsupervised clustering techniques on the collected prompts and agent actions to identify recurring patterns of requests or internal agent operations [35, 42, 21]. …"},"s4":{"s":"6 Step S4","p":9,"para":[{"p":9,"r":[[125.4,384.6,507.2,398.8],[140.9,395.6,508.2,442.4]]}],"key":{"p":9,"r":[[209.5,385.2,457.4,398.3]]},"k":"For each identified task, select one or more candidate SLMs","x":"S4 SLM selection. For each identified task, select one or more candidate SLMs. …"},"s5":{"s":"6 Step S5","p":9,"para":[{"p":9,"r":[[125.4,444.3,508.2,458.4],[140.9,455.3,508.7,545.7]]}],"key":{"p":9,"r":[[354.9,466.7,505.5,479.7],[142.4,477.7,207.5,490.6]]},"k":"PEFT techniques such as LoRA [34] or QLoRA [20]","x":"… For each selected task and corresponding SLM candidate, prepare a task-specific dataset from the curated data collected in steps S2 and S3. Then, finetune the chosen SLMs on these specialized datasets. PEFT techniques such as LoRA [34] or QLoRA [20] can be leveraged to reduce computational costs and memory requirements associated with fine-tuning, making the process more accessible. …"},"s6":{"s":"6 Step S6","p":9,"para":[{"p":9,"r":[[125.4,547.6,507.3,561.7],[140.5,558.6,507.0,583.5]]}],"key":{"p":9,"r":[[266.6,570.0,451.4,582.9]]},"k":"returning to step S2 or step S4 as appropriate","x":"… One may retrain the SLMs and the router model periodically with new data to maintain performance and adapt to evolving usage patterns. This forms a continuous improvement loop, returning to step S2 or step S4 as appropriate."},"cases":{"s":"Appendix B","p":16,"para":[{"p":16,"r":[[104.7,96.2,507.0,142.8]]}],"key":{"p":16,"r":[[106.5,129.3,360.1,142.3]]},"k":"concludes with an estimated percentage of replaceable queries","x":"… his appendix assesses the potential extent of replacing large language model invocations with small language models in three popular open-source agents: MetaGPT, Open Operator, and Cradle. Each case study examines the use of LLMs, evaluates where SLMs may be viable replacements, and concludes with an estimated percentage of replaceable queries."},"metagpt":{"s":"B.1 MetaGPT","p":16,"para":[{"p":16,"r":[[105.0,382.6,508.7,440.3],[105.0,450.3,507.0,475.3]]}],"key":{"p":16,"r":[[270.6,450.9,505.5,464.0],[106.5,461.9,174.0,474.8]]},"k":"we estimate that about 60% of its LLM queries could be reliably handled","x":"… However, they would require further fine-tuning data to reliably perform more complex tasks, such as architectural reasoning and adaptive planning or debugging, which would initially benefit from the broader contextual understanding and the generality of LLMs. Conclusion. In the case of MetaGPT, we estimate that about 60% of its LLM queries could be reliably handled by appropriately specialized SLMs."},"openop":{"s":"B.2 Open Operator","p":17,"para":[{"p":16,"r":[[104.6,666.8,507.0,724.4]]},{"p":17,"r":[[105.0,72.4,507.0,97.3]]}],"key":{"p":17,"r":[[283.0,73.0,505.5,85.8],[106.5,83.8,174.0,96.8]]},"k":"we estimate that about 40% of its LLM queries could be reliably handled","x":"… They could be meeting their limitations when dealing with more complex tasks that would require multi-step reasoning or the ability to maintain conversation flow and context over time—areas where LLMs would continue to offer significant advantages. Conclusion. In the case of Open Operator, we estimate that about 40% of its LLM queries could be reliably handled by appropriately specialized SLMs."},"cradle":{"s":"B.3 Cradle","p":17,"para":[{"p":17,"r":[[104.6,281.1,508.2,328.0],[105.0,337.1,507.4,362.0]]}],"key":{"p":17,"r":[[249.5,337.7,505.9,350.6],[106.5,348.5,141.0,361.5]]},"k":"we estimate that about 70% of its LLM queries could be reliably handled","x":"… However, they would face challenges when it comes to tasks involving dynamic GUI adaptation or unstructured error resolution, which would require a higher degree of contextual understanding typically provided by LLMs. Conclusion In the case of Cradle, we estimate that about 70% of its LLM queries could be reliably handled by appropriately specialized SLMs."}};
  const ROOT = (document.currentScript && document.currentScript.src || location.href).replace(/[^/]*([?#].*)?$/, '');
  const PDF_URL = ROOT + 'paper/2506.02153v3.pdf';
  const ARXIV = 'https://arxiv.org/abs/2506.02153v3';
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const HOVER = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const PW = 612, PH = 792, PAGES = 17;
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------- which part of the page carries which claim ---------- */
  const MODEL = { 'Phi-2': 'phi2', 'Phi-3 small': 'phi3', 'SmolLM2': 'smol', 'Hymba': 'hymba', 'RETRO': 'retro', 'Toolformer': 'tool' };
  const CASE = { 'Cradle': 'cradle', 'MetaGPT': 'metagpt', 'Open Operator': 'openop' };
  const MAP = [
    // [selector, claim id or resolver(el), placement: 'corner' | 'inline']
    ['#paper .head h2', 'elab', 'inline'],
    ['#paper .head .lede', 'hetero', 'inline'],
    ['#paper .facts > div:first-child', 'pos', 'corner'],
    ['#claim .g3 > .panel:nth-child(1)', 'v1', 'corner'],
    ['#claim .g3 > .panel:nth-child(2)', 'v2', 'corner'],
    ['#claim .g3 > .panel:nth-child(3)', 'v3', 'corner'],
    ['#claim .g2 > .panel:nth-child(1)', 'def', 'corner'],
    ['#claim .g2 > .panel:nth-child(2)', 'moral', 'corner'],
    ...[1, 2, 3, 4, 5, 6, 7].map(i => [`#rgrid > .reason:nth-child(${i})`, 'a' + i, 'corner']),
    [() => $('#bellnote')?.parentElement, () => { const b = $('#bellnote b'); return (b && MODEL[b.textContent.split(',')[0].trim()]) || 'a1'; }, 'corner'],
    [() => $('#bellnote')?.parentElement.querySelector('.note'), 'others', 'inline'],
    ...[0, 1, 2].map(i => [() => $$('#critics .round')[i], ['av1', 'av2', 'av3'][i], 'corner']),
    ['#critics .g3 > .tint:nth-child(1)', 'invest', 'corner'],
    ['#critics .g3 > .tint:nth-child(2)', 'b2', 'corner'],
    ['#critics .g3 > .tint:nth-child(3)', 'b3', 'corner'],
    ['#recipe .panel.loop', () => { const m = /Step (\d)/.exec($('#stepcard .stn')?.textContent || ''); return m ? 's' + m[1] : 's1'; }, 'corner'],
    ['#evidence .head .lede', 'cases', 'inline'],
    ...Object.keys(CASE).map(n => [() => $$('#cases .hbar').find(h => h.querySelector('b')?.textContent.trim() === n), CASE[n], 'corner']),
    ...Object.keys(CASE).map(n => [() => $$('#evidence table tbody tr').find(r => r.querySelector('td b')?.textContent.trim() === n), CASE[n], 'row'])
  ];
  const claimOf = el => { const f = el.__claim; return typeof f === 'function' ? f(el) : f; };

  /* ---------- the (i) buttons ---------- */
  function mark() {
    for (const [sel, id, place] of MAP) {
      const el = typeof sel === 'function' ? sel() : $(sel);
      if (!el || el.__claim) continue;
      el.__claim = id;
      el.classList.add('pc', 'pc-' + place);
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'pc-i'; b.textContent = 'i';
      b.setAttribute('aria-label', 'Show where the paper says this');
      b.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); hideCard(true); openViewer(claimOf(el), b); });
      if (place === 'row') { const td = el.querySelector('td'); td.style.position = 'relative'; td.append(b); }
      else el.append(b);
      if (HOVER) {
        // the paper preview opens from the (i) only, not from the whole claim
        b.addEventListener('mouseenter', () => hot(el, true));
        b.addEventListener('mouseleave', () => hot(el, false));
      }
      b.addEventListener('focus', () => hot(el, true));
      b.addEventListener('blur', () => hot(el, false));
    }
  }

  /* ---------- hover card: the paragraph, its page, and the spot on the page ---------- */
  let card, cardFor = null, showT = 0, hideT = 0;
  function hot(el, on) {
    clearTimeout(showT); clearTimeout(hideT);
    if (on) {
      document.querySelectorAll('.pc-hot').forEach(x => x !== el && x.classList.remove('pc-hot'));
      el.classList.add('pc-hot');
      showT = setTimeout(() => showCard(el), cardFor && cardFor !== el ? 60 : 280);
    } else {
      el.classList.remove('pc-hot');
      hideT = setTimeout(() => hideCard(), 220);
    }
  }
  function ensureCard() {
    if (card) return card;
    card = document.createElement('div');
    card.className = 'pc-card'; card.setAttribute('role', 'tooltip');
    card.addEventListener('mouseenter', () => { clearTimeout(hideT); cardFor?.classList.add('pc-hot'); });
    card.addEventListener('mouseleave', () => { cardFor?.classList.remove('pc-hot'); hideT = setTimeout(hideCard, 200); });
    card.addEventListener('click', e => { const b = e.target.closest('[data-open]'); if (b && cardFor) { const f = cardFor; hideCard(true); openViewer(claimOf(f), f.querySelector('.pc-i')); } });
    document.body.append(card);
    return card;
  }
  function excerpt(c) {
    const x = esc(c.x), k = esc(c.k);
    const i = x.toLowerCase().indexOf(k.toLowerCase());
    return i < 0 ? x : x.slice(0, i) + '<mark>' + x.slice(i, i + k.length) + '</mark>' + x.slice(i + k.length);
  }
  function showCard(el) {
    const id = claimOf(el), c = CLAIMS[id];
    if (!c) return;
    const k = ensureCard();
    cardFor = el;
    k.innerHTML = `<div class="pc-thumb" data-open title="Open this page"><canvas></canvas><div class="pc-tl"></div><span>p. ${c.p}</span></div>
      <div class="pc-body"><div class="pc-src">From the paper (latest version, 22 Sep 2026) · Section ${esc(c.s)} · page ${c.p}</div><p>${excerpt(c)}</p>
      <button type="button" class="pc-open" data-open><b>i</b> Open the page with this paragraph marked</button></div>`;
    const tl = k.querySelector('.pc-tl');
    for (const blk of c.para.filter(b => b.p === c.p)) for (const r of blk.r) tl.append(box(r, 'pv-para'));
    for (const r of c.key.r) tl.append(box(r, 'pv-key'));
    thumb(c.p, k.querySelector('canvas'));
    const ib = el.querySelector('.pc-i').getBoundingClientRect();
    const w = Math.min(460, innerWidth - 24);
    k.style.width = w + 'px';
    k.classList.add('on');
    const h = k.offsetHeight;
    let x = Math.min(Math.max(12, ib.right - w), innerWidth - w - 12), y = ib.bottom + 10, below = true;
    if (y + h > innerHeight - 12) { y = ib.top - h - 10; below = false; }
    if (y < 70) { y = Math.max(70, Math.min(innerHeight - h - 12, ib.bottom + 10)); }
    k.style.left = x + 'px'; k.style.top = y + 'px';
    k.style.setProperty('--ax', Math.max(18, Math.min(w - 18, ib.left + ib.width / 2 - x)) + 'px');
    k.classList.toggle('up', !below);
  }
  function hideCard(now) {
    if (!card) return;
    card.classList.remove('on');
    if (now) card.style.transition = 'none', requestAnimationFrame(() => card.style.transition = '');
    cardFor = null;
  }
  const box = (r, cls) => { const d = document.createElement('i'); d.className = cls;
    Object.assign(d.style, { left: r[0] / PW * 100 + '%', top: r[1] / PH * 100 + '%', width: (r[2] - r[0]) / PW * 100 + '%', height: (r[3] - r[1]) / PH * 100 + '%' }); return d; };

  /* ---------- pdf.js, loaded the first time it's needed ---------- */
  let pdfP = null;
  const loadPdf = () => pdfP || (pdfP = (async () => {
    const lib = await import(ROOT + 'vendor/pdfjs/pdf.min.mjs');
    lib.GlobalWorkerOptions.workerSrc = ROOT + 'vendor/pdfjs/pdf.worker.min.mjs';
    return lib.getDocument({ url: PDF_URL, isEvalSupported: false }).promise;
  })().catch(e => { pdfP = null; throw e; }));
  const thumbs = {};
  async function thumb(p, cv) {
    try {
      if (!thumbs[p]) thumbs[p] = (async () => {
        const doc = await loadPdf(), page = await doc.getPage(p), vp = page.getViewport({ scale: 260 / PW });
        const c = document.createElement('canvas'); c.width = vp.width; c.height = vp.height;
        await page.render({ canvasContext: c.getContext('2d'), viewport: vp }).promise;
        return c;
      })();
      const src = await thumbs[p];
      cv.width = src.width; cv.height = src.height; cv.getContext('2d').drawImage(src, 0, 0);
      cv.parentElement.classList.add('ready');
    } catch (e) { cv.parentElement.classList.add('fail'); }
  }

  /* ---------- the viewer window ---------- */
  let V = null, cur = null, zoom = 1, lastFocus = null, io = null, rendered = {}, pageEls = [];
  function buildViewer() {
    V = document.createElement('div');
    V.className = 'pv'; V.hidden = true;
    V.innerHTML = `<div class="pv-back" data-close></div>
      <div class="pv-win" role="dialog" aria-modal="true" aria-labelledby="pv-t">
        <header class="pv-top">
          <div class="pv-ttl"><b id="pv-t">Small Language Models are the Future of Agentic AI</b><small>Latest version (v3), 22 Sep 2026 · Belcak et al., NVIDIA Research and Georgia Tech · arXiv 2506.02153v3 · CC BY 4.0</small></div>
          <div class="pv-ctl">
            <button type="button" data-z="-1" aria-label="Zoom out">−</button><button type="button" data-z="1" aria-label="Zoom in">+</button>
            <span class="pv-pg" aria-live="polite">p. <b>1</b> / ${PAGES}</span>
            <a class="pv-ext" href="${ARXIV}" target="_blank" rel="noopener">arXiv ↗</a>
            <button type="button" class="pv-x" data-close aria-label="Close the paper">×</button>
          </div>
        </header>
        <div class="pv-claim"></div>
        <div class="pv-body" tabindex="-1"><div class="pv-pages"></div><div class="pv-msg">Loading the paper…</div></div>
      </div>`;
    document.body.append(V);
    V.addEventListener('click', e => {
      if (e.target.closest('[data-close]')) closeViewer();
      const z = e.target.closest('[data-z]'); if (z) setZoom(zoom * (z.dataset.z > 0 ? 1.2 : 1 / 1.2));
      if (e.target.closest('[data-goto]')) goToClaim(true);
    });
    V.addEventListener('keydown', e => {
      if (e.key === 'Escape') { e.preventDefault(); closeViewer(); }
      if (e.key === 'Tab') { const f = $$('button,a[href],[tabindex="0"]', V.querySelector('.pv-win')).filter(x => !x.disabled && x.offsetParent); if (!f.length) return;
        const a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } }
    });
    const body = V.querySelector('.pv-body'), wrap = V.querySelector('.pv-pages');
    for (let p = 1; p <= PAGES; p++) {
      const d = document.createElement('div'); d.className = 'pv-page'; d.dataset.p = p;
      d.innerHTML = `<canvas></canvas><div class="pv-hl"></div><span class="pv-n">${p}</span>`;
      wrap.append(d); pageEls.push(d);
    }
    io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) renderPage(+e.target.dataset.p); }), { root: body, rootMargin: '600px 0px' });
    pageEls.forEach(d => io.observe(d));
    body.addEventListener('scroll', () => {
      const y = body.scrollTop + body.clientHeight * .35;
      let p = 1; for (const d of pageEls) if (d.offsetTop <= y) p = +d.dataset.p;
      V.querySelector('.pv-pg b').textContent = p;
    }, { passive: true });
    addEventListener('resize', () => { if (!V.hidden) layout(); });
  }
  const pageW = () => { const body = V.querySelector('.pv-body'); return Math.round(Math.min(body.clientWidth - (innerWidth < 640 ? 16 : 48), 860) * zoom); };
  function layout() {
    const w = pageW();
    V.querySelector('.pv-pages').style.setProperty('--pw', w + 'px');
    for (const p in rendered) if (rendered[p] && Math.abs(rendered[p] - w) > 40) { rendered[p] = 0; }
    pageEls.forEach(d => { const r = d.getBoundingClientRect(), b = V.querySelector('.pv-body').getBoundingClientRect(); if (r.bottom > b.top - 600 && r.top < b.bottom + 600) renderPage(+d.dataset.p); });
  }
  function setZoom(z) {
    const body = V.querySelector('.pv-body'), f = (body.scrollTop + body.clientHeight / 2) / body.scrollHeight;
    zoom = Math.max(.6, Math.min(2.4, z)); layout();
    body.scrollTop = f * body.scrollHeight - body.clientHeight / 2;
  }
  const busy = {};
  async function renderPage(p) {
    const w = pageW();
    if (busy[p] || (rendered[p] && Math.abs(rendered[p] - w) <= 40)) return;
    busy[p] = true;
    try {
      const doc = await loadPdf(), page = await doc.getPage(p);
      const dpr = Math.min(devicePixelRatio || 1, 2.5), vp = page.getViewport({ scale: w / PW * dpr });
      const cv = pageEls[p - 1].querySelector('canvas'), tmp = document.createElement('canvas');
      tmp.width = vp.width; tmp.height = vp.height;
      await page.render({ canvasContext: tmp.getContext('2d'), viewport: vp }).promise;
      cv.width = tmp.width; cv.height = tmp.height; cv.getContext('2d').drawImage(tmp, 0, 0);
      pageEls[p - 1].classList.add('ready');
      rendered[p] = w;
      V.querySelector('.pv-msg').hidden = true;
    } catch (e) {
      const m = V.querySelector('.pv-msg'); m.hidden = false;
      m.innerHTML = `The paper couldn't be loaded here. <a href="${ARXIV}" target="_blank" rel="noopener">Open it on arXiv</a> and go to page ${cur ? CLAIMS[cur].p : 1}.`;
    } finally { busy[p] = false; }
  }
  function paint(id) {
    const c = CLAIMS[id];
    pageEls.forEach(d => d.querySelector('.pv-hl').replaceChildren());
    for (const blk of c.para) for (const r of blk.r) pageEls[blk.p - 1].querySelector('.pv-hl').append(box(r, 'pv-para'));
    for (const r of c.key.r) pageEls[c.key.p - 1].querySelector('.pv-hl').append(box(r, 'pv-key'));
    V.querySelector('.pv-claim').innerHTML = `<span class="pv-sec">Section ${esc(c.s)} · page ${c.p}</span><p>${excerpt(c)}</p><button type="button" data-goto>Back to the highlight</button>`;
  }
  function goToClaim(smooth) {
    const c = CLAIMS[cur], body = V.querySelector('.pv-body'), pg = pageEls[c.key.p - 1];
    const y = pg.offsetTop + c.key.r[0][1] / PH * pg.offsetHeight;
    body.scrollTo({ top: Math.max(0, y - body.clientHeight * .32), behavior: smooth && !RM ? 'smooth' : 'auto' });
    pageEls.forEach(d => d.classList.remove('pv-flash')); void pg.offsetWidth; pg.classList.add('pv-flash');
  }
  async function openViewer(id, from) {
    if (!CLAIMS[id]) return;
    if (!V) buildViewer();
    cur = id; lastFocus = from || document.activeElement;
    const r = from ? from.getBoundingClientRect() : { left: innerWidth / 2, top: innerHeight / 2, width: 0, height: 0 };
    const win = V.querySelector('.pv-win');
    V.hidden = false;
    document.documentElement.classList.add('pv-lock');
    const wr = win.getBoundingClientRect();
    win.style.transformOrigin = `${r.left + r.width / 2 - wr.left}px ${r.top + r.height / 2 - wr.top}px`;
    paint(id);
    layout();
    requestAnimationFrame(() => { V.classList.add('open'); V.querySelector('.pv-x').focus({ preventScroll: true }); });
    goToClaim(false);
    // the target page may not be drawn yet: once it is, settle on the highlight again
    const p = CLAIMS[id].key.p;
    const wait = setInterval(() => { if (rendered[p] || V.hidden) { clearInterval(wait); if (!V.hidden) goToClaim(true); } }, 120);
    setTimeout(() => clearInterval(wait), 8000);
  }
  function closeViewer() {
    if (!V || V.hidden) return;
    V.classList.remove('open');
    document.documentElement.classList.remove('pv-lock');
    setTimeout(() => { V.hidden = true; }, RM ? 0 : 320);
    lastFocus?.focus?.({ preventScroll: true });
  }

  /* ---------- links to papers and websites open in a window on the page ---------- */
  let LW = null, lwFocus = null;
  const MAIN = /arxiv\.org\/(abs|html|pdf)\/2506\.02153/;
  function lwTarget(href) {
    const m = /^https?:\/\/arxiv\.org\/abs\/([^?#]+)/.exec(href);
    return m ? 'https://arxiv.org/pdf/' + m[1] : href;   // arXiv abstract pages refuse frames; their PDFs don't
  }
  function buildLW() {
    LW = document.createElement('div');
    LW.className = 'pv lw'; LW.hidden = true;
    LW.innerHTML = `<div class="pv-back" data-close></div>
      <div class="pv-win lw-win" role="dialog" aria-modal="true" aria-labelledby="lw-t">
        <header class="pv-top"><div class="pv-ttl"><b id="lw-t"></b><small class="lw-dom"></small></div>
          <div class="pv-ctl"><a class="pv-ext lw-ext" target="_blank" rel="noopener">New tab ↗</a><button type="button" class="pv-x" data-close aria-label="Close">×</button></div></header>
        <div class="lw-note">Page blank or refused? Some sites don't allow being shown inside other pages. <a class="lw-ext2" target="_blank" rel="noopener">Open it in a new tab ↗</a></div>
        <div class="lw-body"><div class="lw-load">Loading…</div><iframe title="Linked page" referrerpolicy="no-referrer" loading="eager"></iframe></div>
      </div>`;
    document.body.append(LW);
    LW.addEventListener('click', e => { if (e.target.closest('[data-close]')) closeLW(); });
    LW.addEventListener('keydown', e => { if (e.key === 'Escape') { e.preventDefault(); closeLW(); } });
    LW.querySelector('iframe').addEventListener('load', () => LW.querySelector('.lw-load').hidden = true);
  }
  function openLW(a) {
    if (!LW) buildLW();
    lwFocus = a;
    const href = a.href, url = lwTarget(href), host = new URL(href).hostname.replace(/^www\./, '');
    LW.querySelector('#lw-t').textContent = (a.textContent || host).trim().replace(/\s+/g, ' ').slice(0, 140);
    LW.querySelector('.lw-dom').textContent = host + (url !== href ? ' · PDF' : '');
    LW.querySelectorAll('.lw-ext,.lw-ext2').forEach(x => x.href = href);
    LW.querySelector('.lw-load').hidden = false;
    LW.querySelector('iframe').src = url;
    const r = a.getBoundingClientRect(), win = LW.querySelector('.pv-win');
    LW.hidden = false; document.documentElement.classList.add('pv-lock');
    const wr = win.getBoundingClientRect();
    win.style.transformOrigin = `${r.left + r.width / 2 - wr.left}px ${r.top + r.height / 2 - wr.top}px`;
    requestAnimationFrame(() => { LW.classList.add('open'); LW.querySelector('.pv-x').focus({ preventScroll: true }); });
  }
  function closeLW() {
    if (!LW || LW.hidden) return;
    LW.classList.remove('open'); document.documentElement.classList.remove('pv-lock');
    setTimeout(() => { LW.hidden = true; LW.querySelector('iframe').src = 'about:blank'; }, RM ? 0 : 320);
    lwFocus?.focus?.({ preventScroll: true });
  }
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="http"]');
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (a.closest('.pv') || a.hasAttribute('data-nopop')) return;
    e.preventDefault();
    if (MAIN.test(a.href)) { hideCard(true); openViewer('pos', a); return; }   // the NVIDIA paper itself: our PDF window
    openLW(a);
  });

  /* ---------- start ---------- */
  const start = () => { mark(); setTimeout(mark, 1500); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
  window.PaperLinks = { open: openViewer, claims: CLAIMS };
})();
