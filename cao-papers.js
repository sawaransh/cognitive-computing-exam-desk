const papers = [
  {
    "id": "cao-dec25",
    "code": "UCS510",
    "name": "EST · December 2025",
    "date": "17 December 2025",
    "max": 42,
    "pages": 2,
    "rule": "Attempt any 3 of 4 questions in sequence, with all subparts together. Each full question carries 14 marks.",
    "file": "UCS510_EST_O_DEC25.pdf",
    "group": "Regular exams",
    "priority": "Regular EST"
  },
  {
    "id": "cao-dec24",
    "code": "UCS510",
    "name": "EST · December 2024",
    "date": "4 December 2024",
    "max": 40,
    "pages": 2,
    "rule": "Attempt any 4 of 5 questions in sequence. Each full question carries 10 marks. State assumptions for missing data.",
    "file": "UCS510.PDF",
    "group": "Regular exams",
    "priority": "Regular EST"
  },
  {
    "id": "cao-jul26",
    "code": "UCS510",
    "name": "Summer EST · July 2026",
    "date": "23 July 2026",
    "max": 44,
    "pages": 4,
    "rule": "Attempt any 4 of 5 questions, with all parts together and in order. Each full question carries 11 marks. State assumptions.",
    "file": "UCS510_SUM_EST_E_July2026.pdf",
    "group": "Summer semester",
    "priority": "Summer EST"
  },
  {
    "id": "cao-jul25",
    "code": "UCS510",
    "name": "Summer EST · July 2025",
    "date": "19 July 2025",
    "max": 40,
    "pages": 2,
    "rule": "Attempt any 5 of 6 questions in sequence. Each full question carries 8 marks. State assumptions for missing data.",
    "file": "UCS510_SUM_EST_E_July2025.pdf",
    "group": "Summer semester",
    "priority": "Summer EST"
  }
];
const caoEntries = [
  {
    "number": "1(a)A",
    "marks": 4,
    "page": 1,
    "paper": "cao-dec25",
    "topics": [
      "Pipelining"
    ],
    "subtopic": "Splitting a pipeline stage",
    "prompt": "IF, ID, OF, EX and WB take 10, 10, 12, 30 and 8 ns. Split EX into two 15 ns stages. Find both clock periods and speedups for 100 independent instructions with no latch delay.",
    "links": [
      [
        "cao-pipelining",
        11
      ],
      [
        "cao-pipelining",
        12
      ],
      [
        "cao-pipelining",
        42
      ]
    ],
    "answer": "<div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th>Quantity</th><th>Working and result</th></tr></thead><tbody><tr><td>Sequential reference</td><td>100 × (10 + 10 + 12 + 30 + 8) = 7,000 ns</td></tr><tr><td>Original cycle</td><td>max(10,10,12,30,8) = 30 ns</td></tr><tr><td>Original pipeline</td><td>(100 + 5 − 1) × 30 = 3,120 ns. Speedup = 7,000/3,120 = 2.24×</td></tr><tr><td>Split cycle</td><td>max(10,10,12,15,15,8) = 15 ns</td></tr><tr><td>Split pipeline</td><td>(100 + 6 − 1) × 15 = 1,575 ns. Speedup = 7,000/1,575 = 4.44×</td></tr><tr><td>Improvement over original</td><td>3,120/1,575 = 1.98×. The deeper pipeline takes one extra cycle to fill.</td></tr></tbody></table></div>",
    "runs": [
      [
        "Timing calculation",
        [
          [
            "Sequential reference",
            "Working and result = 100 × (10 + 10 + 12 + 30 + 8) = 7,000 ns"
          ],
          [
            "Original cycle",
            "Working and result = max(10,10,12,30,8) = 30 ns"
          ],
          [
            "Original pipeline",
            "Working and result = (100 + 5 − 1) × 30 = 3,120 ns. Speedup = 7,000/3,120 = 2.24×"
          ],
          [
            "Split cycle",
            "Working and result = max(10,10,12,15,15,8) = 15 ns"
          ],
          [
            "Split pipeline",
            "Working and result = (100 + 6 − 1) × 15 = 1,575 ns. Speedup = 7,000/1,575 = 4.44×"
          ],
          [
            "Improvement over original",
            "Working and result = 3,120/1,575 = 1.98×. The deeper pipeline takes one extra cycle to fill."
          ]
        ]
      ]
    ],
    "scanStart": 0.23,
    "modelPage": 1,
    "modelEnd": 2
  },
  {
    "number": "1(a)B",
    "marks": 3,
    "page": 1,
    "paper": "cao-dec25",
    "topics": [
      "Addressing modes"
    ],
    "subtopic": "Direct, indirect and relative addressing",
    "prompt": "An instruction starts at 500. Word 501 holds Y = 200, M[200] = 900 and X = 40. Determine Z under direct, indirect and relative addressing.",
    "links": [
      [
        "cao-addressing",
        5
      ],
      [
        "cao-addressing",
        7
      ],
      [
        "cao-addressing",
        13
      ]
    ],
    "answer": "<ol><li><strong>Direct.</strong> EA = Y = 200.</li><li><strong>Indirect.</strong> EA = M[Y] = M[200] = 900.</li><li><strong>Relative.</strong> PC after both fetches = 502. EA = 502 + 200 = 702. The index register is unused in these three modes.</li></ol>",
    "runs": [
      [
        "Worked calculation",
        [
          [
            "Direct",
            "EA = Y = 200."
          ],
          [
            "Indirect",
            "EA = M[Y] = M[200] = 900."
          ],
          [
            "Relative",
            "PC after both fetches = 502. EA = 502 + 200 = 702. The index register is unused in these three modes."
          ]
        ]
      ]
    ],
    "scanStart": 0.36,
    "modelPage": 2,
    "modelEnd": 3
  },
  {
    "number": "1(b)A",
    "marks": 5,
    "page": 1,
    "paper": "cao-dec25",
    "topics": [
      "Pipelining"
    ],
    "subtopic": "Load-use and branch hazards",
    "prompt": "For LW R1,0(R2); ADD R3,R1,R4; SUB R5,R3,R6; BEQ R5,R0,LABEL; AND R7,R1,R8 on IF–ID–EX–MEM–WB with forwarding and no branch prediction, identify hazards and remedies.",
    "links": [
      [
        "cao-pipelining",
        29
      ],
      [
        "cao-pipelining",
        33
      ],
      [
        "cao-pipelining",
        36
      ],
      [
        "cao-pipelining",
        38
      ]
    ],
    "answer": "<p>Assume separate instruction/data paths and branch comparison in EX. There are four RAW dependencies, plus a control hazard. No WAR or WAW stalls arise in this in-order sequence.</p><ol><li><strong>LW → ADD on R1.</strong> Load data arrives at the end of MEM. Hold ADD in ID for one cycle, then bypass MEM/WB to EX.</li><li><strong>ADD → SUB on R3.</strong> Forward the ALU result from EX/MEM to EX. No stall.</li><li><strong>SUB → BEQ on R5.</strong> Forward EX/MEM to the EX comparator. A machine comparing in ID needs a suitable bypass or a stall.</li><li><strong>LW → AND on R1.</strong> The later AND also reads R1, but the register has already been written by then.</li><li><strong>BEQ → next fetch.</strong> Without prediction, stop fetching until the next PC is known, or discard any fetched fall-through instruction if the branch is taken. AND executes only on fall-through.</li></ol>",
    "runs": [
      [
        "Worked calculation",
        [
          [
            "LW → ADD on R1",
            "Load data arrives at the end of MEM. Hold ADD in ID for one cycle, then bypass MEM/WB to EX."
          ],
          [
            "ADD → SUB on R3",
            "Forward the ALU result from EX/MEM to EX. No stall."
          ],
          [
            "SUB → BEQ on R5",
            "Forward EX/MEM to the EX comparator. A machine comparing in ID needs a suitable bypass or a stall."
          ],
          [
            "LW → AND on R1",
            "The later AND also reads R1, but the register has already been written by then."
          ],
          [
            "BEQ → next fetch",
            "Without prediction, stop fetching until the next PC is known, or discard any fetched fall-through instruction if the branch is taken. AND executes only on fall-through."
          ]
        ]
      ]
    ],
    "scanStart": 0.47,
    "modelPage": 4,
    "modelEnd": 5
  },
  {
    "number": "1(b)B",
    "marks": 2,
    "page": 1,
    "paper": "cao-dec25",
    "topics": [
      "CPU organization"
    ],
    "subtopic": "RISC and CISC",
    "prompt": "State four logical differences between RISC and CISC with a suitable example.",
    "links": [
      [
        "cao-cpu",
        76
      ],
      [
        "cao-cpu",
        78
      ],
      [
        "cao-cpu",
        80
      ]
    ],
    "answer": "<div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th>Feature</th><th>RISC</th><th>CISC</th></tr></thead><tbody><tr><td>Instruction set</td><td>Small, simple operations</td><td>Larger set, including compound operations</td></tr><tr><td>Encoding and decoding</td><td>Typically fixed-width, easier to decode</td><td>Often variable-length, more complex decoding</td></tr><tr><td>Memory operands</td><td>Load/store move data, arithmetic uses registers</td><td>Arithmetic instructions can also access memory</td></tr><tr><td>Execution</td><td>Regular stages facilitate pipelining</td><td>Complex instructions may take multiple cycles</td></tr></tbody></table></div><p>For example, RISC-V uses a load followed by a register add to add a memory operand. An x86 ADD can name a memory operand directly.</p><p><strong>Instruction example.</strong> A load/store machine uses <code>LW R1, 0(R2)</code> followed by <code>ADD R3, R1, R4</code>. A CISC instruction such as <code>ADD EAX, [RBX]</code> can read memory and add in one instruction.</p>",
    "runs": [],
    "scanStart": 0.56,
    "modelPage": 5,
    "modelEnd": 6
  },
  {
    "number": "2(a)A",
    "marks": 3,
    "page": 1,
    "paper": "cao-dec25",
    "topics": [
      "Memory organization"
    ],
    "subtopic": "Average cache access time",
    "prompt": "Hits cost 1 cycle, misses cost 105 cycles in total, uncached accesses cost 100 cycles. Find AMAT at a 5% miss rate.",
    "links": [
      [
        "cao-memory",
        18
      ]
    ],
    "answer": "<p><strong>Model answer: 6.25 cycles per access.</strong> The key uses AMAT = hit time + miss rate × additional miss penalty.</p><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Quantity</th><th scope=\"col\">Working</th></tr></thead><tbody><tr><td>Hit time</td><td>Each lookup costs 1 cycle.</td></tr><tr><td>Miss rate</td><td>1 − 0.95 = 0.05.</td></tr><tr><td>Model AMAT</td><td>1 + 0.05 × 105 = 6.25 cycles per access.</td></tr></tbody></table></div><p class=\"model-note\"><strong>Reading the key.</strong> The question describes 105 cycles as the total latency on a miss. Under that wording, weighting the two complete paths gives 0.95 × 1 + 0.05 × 105 = 6.20 cycles. The key uses 105 as an additional penalty in part A and as the total miss latency in part B.</p>",
    "runs": [
      [
        "Model calculation",
        [
          [
            "Hit time",
            "Each lookup costs 1 cycle."
          ],
          [
            "Miss rate",
            "1 − 0.95 = 0.05."
          ],
          [
            "Model AMAT",
            "1 + 0.05 × 105 = 6.25 cycles per access."
          ]
        ]
      ],
      [
        "Total-latency interpretation",
        [
          [
            "Weight hits",
            "0.95 × 1 = 0.95 cycles."
          ],
          [
            "Weight misses",
            "0.05 × 105 = 5.25 cycles. The stated miss latency already includes the lookup."
          ],
          [
            "Average",
            "0.95 + 5.25 = 6.20 cycles per data access."
          ]
        ]
      ]
    ],
    "scanStart": 0.63,
    "modelPage": 6,
    "modelEnd": 7
  },
  {
    "number": "2(a)B",
    "marks": 4,
    "page": 1,
    "paper": "cao-dec25",
    "topics": [
      "Memory organization"
    ],
    "subtopic": "Random accesses and locality",
    "prompt": "With the same latencies, accesses independently select random elements across a 256 MB array. Estimate AMAT for a 64 KB L1 cache and justify the result.",
    "links": [
      [
        "cao-memory",
        16
      ],
      [
        "cao-memory",
        18
      ]
    ],
    "answer": "<ol><li><strong>Model residency.</strong> Assume a full warm cache containing array data and uniform independent references. The probability the requested block is resident is the fraction of the array held.</li><li><strong>Hit probability.</strong> 64 KiB / 256 MiB = 1/4096. Miss probability = 4095/4096.</li><li><strong>Average.</strong> (1 + 4095 × 105)/4096 = 104.9746 cycles, nearly 105. Random selection gives almost no reuse or neighboring accesses; the lookup makes this slower than the 100-cycle uncached path.</li></ol>",
    "runs": [
      [
        "Worked calculation",
        [
          [
            "Model residency",
            "Assume a full warm cache containing array data and uniform independent references. The probability the requested block is resident is the fraction of the array held."
          ],
          [
            "Hit probability",
            "64 KiB / 256 MiB = 1/4096. Miss probability = 4095/4096."
          ],
          [
            "Average",
            "(1 + 4095 × 105)/4096 = 104.9746 cycles, nearly 105. Random selection gives almost no reuse or neighboring accesses; the lookup makes this slower than the 100-cycle uncached path."
          ]
        ]
      ]
    ],
    "scanStart": 0.72,
    "modelPage": 7,
    "modelEnd": 7
  },
  {
    "number": "2(b)A",
    "marks": 3,
    "page": 2,
    "paper": "cao-dec25",
    "topics": [
      "Memory organization"
    ],
    "subtopic": "Direct-mapped cache fields",
    "prompt": "A 32-bit byte address has a 64-byte block and a 20-bit direct-mapped tag. Find the address format, main-memory blocks, cache blocks and tag storage.",
    "links": [
      [
        "cao-memory",
        21
      ],
      [
        "cao-memory",
        22
      ]
    ],
    "answer": "<ol><li><strong>Offset.</strong> 64 = 2⁶ bytes, so the offset takes 6 bits. Main memory has 2³²/2⁶ = 2²⁶ blocks.</li><li><strong>Index.</strong> 32 − 20 − 6 = 6 index bits select 64 lines. Format: tag 20 | index 6 | offset 6.</li><li><strong>Directory.</strong> 64 × 20 = 1,280 bits = 160 bytes of tags; the question specifies no extra status bits.</li></ol>",
    "runs": [
      [
        "Worked calculation",
        [
          [
            "Offset",
            "64 = 2⁶ bytes, so the offset takes 6 bits. Main memory has 2³²/2⁶ = 2²⁶ blocks."
          ],
          [
            "Index",
            "32 − 20 − 6 = 6 index bits select 64 lines. Format: tag 20 | index 6 | offset 6."
          ],
          [
            "Directory",
            "64 × 20 = 1,280 bits = 160 bytes of tags; the question specifies no extra status bits."
          ]
        ]
      ]
    ],
    "scanStart": 0.06,
    "modelPage": 8,
    "modelEnd": 8
  },
  {
    "number": "2(b)B",
    "marks": 4,
    "page": 2,
    "paper": "cao-dec25",
    "topics": [
      "Memory organization"
    ],
    "subtopic": "Four-way cache fields",
    "prompt": "For the same 32-bit address and 64-byte blocks, use a four-way set-associative cache with a 9-bit tag. Find sets, ways, lines and tag storage.",
    "links": [
      [
        "cao-memory",
        24
      ],
      [
        "cao-memory",
        25
      ]
    ],
    "answer": "<ol><li><strong>Partition.</strong> Tag 9 | set 17 | offset 6 because 32 − 9 − 6 = 17.</li><li><strong>Count lines.</strong> 2¹⁷ = 131,072 sets, 4 lines per set, 524,288 lines total.</li><li><strong>Tag storage.</strong> 524,288 × 9 = 4,718,592 bits = 589,824 bytes = 576 KiB.</li></ol>",
    "runs": [
      [
        "Worked calculation",
        [
          [
            "Partition",
            "Tag 9 | set 17 | offset 6 because 32 − 9 − 6 = 17."
          ],
          [
            "Count lines",
            "2¹⁷ = 131,072 sets, 4 lines per set, 524,288 lines total."
          ],
          [
            "Tag storage",
            "524,288 × 9 = 4,718,592 bits = 589,824 bytes = 576 KiB."
          ]
        ]
      ]
    ],
    "scanStart": 0.15,
    "modelPage": 8,
    "modelEnd": 9
  },
  {
    "number": "3(a)A",
    "marks": 5,
    "page": 2,
    "paper": "cao-dec25",
    "topics": [
      "I/O and DMA"
    ],
    "subtopic": "DMA output of a 70 MB file",
    "prompt": "Explain transfer of a 70 MB file from memory to I/O with the controller diagram, signals, registers and pins.",
    "links": [
      [
        "cao-io-dma",
        15
      ],
      [
        "cao-io-dma",
        14
      ],
      [
        "cao-io-dma",
        16
      ]
    ],
    "answer": "<p><strong>Direct memory access (DMA)</strong> moves the block between memory and the peripheral. The CPU sets up the transfer and receives its completion interrupt.</p><figure class=\"model-figure\"><a href=\"model-solutions/dma-bus.webp\" target=\"_blank\" rel=\"noopener\"><img src=\"model-solutions/dma-bus.webp\" alt=\"CPU bus handoff and DMA controller signal paths\" loading=\"lazy\"></a><figcaption>CPU bus handoff and DMA controller signal paths · Open full size</figcaption></figure><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Signal</th><th scope=\"col\">Direction</th><th scope=\"col\">Purpose</th></tr></thead><tbody><tr><td>DRQ / DACK</td><td>Device → DMA / DMA → device</td><td>Request service / acknowledge the device.</td></tr><tr><td>BR / BG</td><td>DMA → CPU / CPU → DMA</td><td>Request / grant bus ownership (HOLD / HLDA).</td></tr><tr><td>MEMR / MEMW</td><td>DMA → memory</td><td>Read / write the addressed memory location.</td></tr><tr><td>IOR / IOW</td><td>DMA → device</td><td>Read / write the peripheral port.</td></tr><tr><td>INT</td><td>DMA → CPU</td><td>Report completion.</td></tr></tbody></table></div><p>The CPU programs the controller with the starting memory address (AR), transfer length in words (word-count register) and direction in the control register, then issues GO. A ready peripheral requests service. The controller asserts BR/HOLD. After completing its current bus cycle the CPU grants BG/HLDA and releases its address, data and control bus drivers. DMA now drives the address and read/write controls.</p><p>For memory → device, put AR on the address bus, assert memory read, latch the word in the data buffer, and assert I/O write when the device is ready. Disassemble the word if the port is narrower. For device → memory, use I/O read and memory write. After each transfer advance AR by one word and decrement the count. At zero release BR, return bus ownership to the CPU and signal completion by interrupt. A narrow count register requires successive blocks.</p><p>Using the lecture convention, 70 MiB = 73,400,320 bytes. With w bytes per transfer initialize the total word count to 73,400,320/w for an integral number of words, dividing into controller-sized blocks as needed.</p><figure class=\"cao-slide\"><a target=\"_blank\" rel=\"noopener\" href=\"cao-lectures.html?deck=cao-io-dma&amp;slide=15\"><img loading=\"lazy\" src=\"lectures/cao-io-dma/15.webp\" alt=\"DMA output of a 70 MB file — original lecture illustration, slide 15\"></a><figcaption>Original lecture illustration · <a href=\"cao-lectures.html?deck=cao-io-dma&amp;slide=15\" target=\"_blank\" rel=\"noopener\">Open slide 15</a></figcaption></figure><figure class=\"cao-slide\"><a target=\"_blank\" rel=\"noopener\" href=\"cao-lectures.html?deck=cao-io-dma&amp;slide=14\"><img loading=\"lazy\" src=\"lectures/cao-io-dma/14.webp\" alt=\"DMA output of a 70 MB file — original lecture illustration, slide 14\"></a><figcaption>Original lecture illustration · <a href=\"cao-lectures.html?deck=cao-io-dma&amp;slide=14\" target=\"_blank\" rel=\"noopener\">Open slide 14</a></figcaption></figure>",
    "runs": [
      [
        "One DMA block",
        [
          [
            "Program the controller",
            "CPU loads starting word address A, count N and direction. Issue GO."
          ],
          [
            "Arbitrate",
            "The device is ready. DMA asserts BR; CPU completes its current bus cycle, releases the bus and asserts BG."
          ],
          [
            "Read one word",
            "For output, DMA drives address A and memory-read. The data buffer receives M[A]."
          ],
          [
            "Write to the peripheral",
            "DMA asserts I/O write as the device accepts the buffered word or its component bytes."
          ],
          [
            "Advance",
            "Address becomes A+1 and count becomes N−1. In cycle stealing release the bus; in burst mode retain it for the next word."
          ],
          [
            "Finish",
            "After N transfers the count is zero. Release the bus and raise the completion interrupt."
          ]
        ]
      ]
    ],
    "scanStart": 0.27,
    "modelPage": 9,
    "modelEnd": 11
  },
  {
    "number": "3(a)B",
    "marks": 3,
    "page": 2,
    "paper": "cao-dec25",
    "topics": [
      "I/O and DMA"
    ],
    "subtopic": "DMA modes and real-time behavior",
    "prompt": "Compare at least two DMA modes for CPU starvation, memory latency and suitability for real-time applications.",
    "links": [
      [
        "cao-io-dma",
        17
      ],
      [
        "cao-io-dma",
        18
      ]
    ],
    "answer": "<div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Mode</th><th scope=\"col\">Bus use</th><th scope=\"col\">CPU starvation</th><th scope=\"col\">CPU memory latency</th><th scope=\"col\">Real-time suitability in the key</th></tr></thead><tbody><tr><td>Burst</td><td>Keep the bus for the block.</td><td>Very high</td><td>High</td><td>Poor</td></tr><tr><td>Cycle stealing</td><td>Transfer one unit, then return the bus.</td><td>Low</td><td>Moderate</td><td>Good</td></tr><tr><td>Demand</td><td>Continue while DRQ is high. Release when it falls and resume on a new request.</td><td>Medium–high</td><td>Medium–high</td><td>Moderate</td></tr><tr><td>Transparent</td><td>Wait for bus cycles the CPU does not use.</td><td>None</td><td>Very low</td><td>Excellent for CPU response; peripheral timing depends on idle cycles.</td></tr></tbody></table></div>",
    "runs": [],
    "scanStart": 0.36,
    "modelPage": 11,
    "modelEnd": 11
  },
  {
    "number": "3(b)A",
    "marks": 3,
    "page": 2,
    "paper": "cao-dec25",
    "topics": [
      "I/O and DMA"
    ],
    "subtopic": "Interrupt-driven versus programmed I/O",
    "prompt": "Give six differences between interrupt-driven and programmed I/O.",
    "links": [
      [
        "cao-io-dma",
        11
      ],
      [
        "cao-io-dma",
        12
      ]
    ],
    "answer": "<div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Aspect</th><th scope=\"col\">Programmed I/O</th><th scope=\"col\">Interrupt-driven I/O</th></tr></thead><tbody><tr><td>Readiness</td><td>CPU repeatedly polls the status register.</td><td>The device signals readiness.</td></tr><tr><td>While waiting</td><td>CPU spends cycles in the polling loop.</td><td>CPU can execute other work.</td></tr><tr><td>Hardware</td><td>A status register suffices for polling.</td><td>Requires an interrupt request and handling hardware.</td></tr><tr><td>Complexity and cost</td><td>Simpler control and generally lower cost.</td><td>Additional hardware and service routines add complexity.</td></tr><tr><td>Priority</td><td>Software determines polling order.</td><td>Interrupt priorities can select between pending requests.</td></tr><tr><td>Locating the handler</td><td>Polling code branches to the transfer routine.</td><td>A vectored implementation uses an interrupt vector table.</td></tr></tbody></table></div>",
    "runs": [],
    "scanStart": 0.46,
    "modelPage": 11,
    "modelEnd": 12
  },
  {
    "number": "3(b)B",
    "marks": 3,
    "page": 2,
    "paper": "cao-dec25",
    "topics": [
      "I/O and DMA"
    ],
    "subtopic": "Cycle stealing at 9,600 bits/s",
    "prompt": "A cycle-stealing DMA receives 9,600 bits/s. A processor fetches one million instructions/s. Find processor slowdown.",
    "links": [
      [
        "cao-io-dma",
        18
      ],
      [
        "cao-dma-numericals",
        2
      ]
    ],
    "answer": "<ol><li><strong>Convert units.</strong> Assume 8-bit characters and one stolen fetch slot per character. 9,600/8 = 1,200 characters/s.</li><li><strong>Count stolen slots.</strong> 1,200 DMA transfers displace 1,200 of 1,000,000 instruction fetches per second.</li><li><strong>Slowdown.</strong> 1,200/1,000,000 × 100 = 0.12% lost instruction capacity (998,800 fetches/s remain).</li></ol>",
    "runs": [
      [
        "Worked calculation",
        [
          [
            "Convert units",
            "Assume 8-bit characters and one stolen fetch slot per character. 9,600/8 = 1,200 characters/s."
          ],
          [
            "Count stolen slots",
            "1,200 DMA transfers displace 1,200 of 1,000,000 instruction fetches per second."
          ],
          [
            "Slowdown",
            "1,200/1,000,000 × 100 = 0.12% lost instruction capacity (998,800 fetches/s remain)."
          ]
        ]
      ]
    ],
    "scanStart": 0.49,
    "modelPage": 12,
    "modelEnd": 12
  },
  {
    "number": "4(a)A",
    "marks": 5,
    "page": 2,
    "paper": "cao-dec25",
    "topics": [
      "Register transfer"
    ],
    "subtopic": "Six-input datapath selector",
    "prompt": "Build the selection truth table for R5 ← R0, R1, R2+R3, R4 AND R1, or MUX-A(R0–R3), under T0–T4 respectively. Use the sixth input when none is active.",
    "links": [
      [
        "cao-register-transfer",
        77
      ],
      [
        "cao-register-transfer",
        87
      ],
      [
        "cao-multiplexer",
        7
      ]
    ],
    "answer": "<div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th>Case</th><th>T0…T4</th><th>M2 M1 M0</th><th>Selected input</th><th>LD5</th></tr></thead><tbody><tr><td>T0</td><td>10000</td><td>000</td><td>R0</td><td>1</td></tr><tr><td>T1</td><td>01000</td><td>001</td><td>R1</td><td>1</td></tr><tr><td>T2</td><td>00100</td><td>010</td><td>R2 + R3 (low 16 bits)</td><td>1</td></tr><tr><td>T3</td><td>00010</td><td>011</td><td>R4 ∧ R1</td><td>1</td></tr><tr><td>T4</td><td>00001</td><td>100</td><td>MUX-A output</td><td>1</td></tr><tr><td>Idle</td><td>00000</td><td>101</td><td>Unused / tie to zero</td><td>0</td></tr></tbody></table></div><p>Inputs I0–I5 are numbered in binary. Only one timing line can be asserted. Select codes 110 and 111 are unused.</p>",
    "runs": [
      [
        "Select R5 input",
        [
          [
            "T0",
            "T0…T4 = 10000. Select 000 → R0. LD5 = 1."
          ],
          [
            "T1",
            "T0…T4 = 01000. Select 001 → R1. LD5 = 1."
          ],
          [
            "T2",
            "T0…T4 = 00100. Select 010 → R2 + R3 (low 16 bits). LD5 = 1."
          ],
          [
            "T3",
            "T0…T4 = 00010. Select 011 → R4 ∧ R1. LD5 = 1."
          ],
          [
            "T4",
            "T0…T4 = 00001. Select 100 → MUX-A output. LD5 = 1."
          ],
          [
            "Idle",
            "T0…T4 = 00000. Select 101 → Unused / tie to zero. LD5 = 0."
          ]
        ]
      ]
    ],
    "scanStart": 0.56,
    "modelPage": 13,
    "modelEnd": 13
  },
  {
    "number": "4(a)B",
    "marks": 4,
    "page": 2,
    "paper": "cao-dec25",
    "topics": [
      "Register transfer"
    ],
    "subtopic": "Select and load-enable equations",
    "prompt": "For the Q4(a) datapath, design the minterm equations for M2, M1, M0 and LD5.",
    "links": [
      [
        "cao-register-transfer",
        84
      ],
      [
        "cao-register-transfer",
        86
      ]
    ],
    "answer": "<p>Order the five minterm variables as T0,T1,T2,T3,T4 with T0 most significant. Active cases have indices 16,8,4,2,1 and idle has index 0. Multi-active patterns are outside the specification.</p><ol><li><strong>M2.</strong> High on T4 and idle: Σm(1,0) = T4 ∨ idle on valid inputs.</li><li><strong>M1.</strong> High on T2 and T3: Σm(4,2) = T2 ∨ T3.</li><li><strong>M0.</strong> High on T1, T3 and idle: Σm(8,2,0) = T1 ∨ T3 ∨ idle.</li><li><strong>LD5.</strong> Σm(16,8,4,2,1) = T0 ∨ T1 ∨ T2 ∨ T3 ∨ T4. Generate idle = ¬LD5.</li></ol><p class=\"model-note\"><strong>Reading the key.</strong> The printed M0 = T1 + T3 gives 0 in the idle row. Including idle in M0 reproduces the key’s select code 101. LD5 is low during idle, so R5 holds its value.</p>",
    "runs": [
      [
        "Worked calculation",
        [
          [
            "M2",
            "High on T4 and idle: Σm(1,0) = T4 ∨ idle on valid inputs."
          ],
          [
            "M1",
            "High on T2 and T3: Σm(4,2) = T2 ∨ T3."
          ],
          [
            "M0",
            "High on T1, T3 and idle: Σm(8,2,0) = T1 ∨ T3 ∨ idle."
          ],
          [
            "LD5",
            "Σm(16,8,4,2,1) = T0 ∨ T1 ∨ T2 ∨ T3 ∨ T4. Generate idle = ¬LD5."
          ]
        ]
      ]
    ],
    "scanStart": 0.75,
    "modelPage": 13,
    "modelEnd": 13
  },
  {
    "number": "4(b)",
    "marks": 5,
    "page": 2,
    "paper": "cao-dec25",
    "topics": [
      "Register transfer"
    ],
    "subtopic": "Complete R5 datapath",
    "prompt": "Draw the full datapath from Q4(a), including MUX-A, all five transfers, the final 6-to-1 mux, timing lines and R5 load control.",
    "links": [
      [
        "cao-register-transfer",
        87
      ],
      [
        "cao-multiplexer",
        5
      ]
    ],
    "answer": "<p>Wire the following 16-bit paths. The upper four rows of MUX-A use S1S0 = 00,01,10,11 to select R0,R1,R2,R3 respectively. The select encoder implements the equations in Q4(a).</p><figure class=\"model-figure\"><a href=\"model-solutions/register-path.svg\" target=\"_blank\" rel=\"noopener\"><img src=\"model-solutions/register-path.svg\" alt=\"Six 16-bit input paths, the select encoder and the load enable for R5\" loading=\"lazy\"></a><figcaption>Six 16-bit input paths, the select encoder and the load enable for R5 · Open full size</figcaption></figure><p>On the active clock edge R5 captures the selected word only if LD5 = 1. An idle cycle selects I5 and holds R5. Drop the carry-out from the 16-bit sum.</p><figure class=\"cao-slide\"><a target=\"_blank\" rel=\"noopener\" href=\"cao-lectures.html?deck=cao-register-transfer&amp;slide=87\"><img loading=\"lazy\" src=\"lectures/cao-register-transfer/87.webp\" alt=\"Complete R5 datapath — original lecture illustration, slide 87\"></a><figcaption>Original lecture illustration · <a href=\"cao-lectures.html?deck=cao-register-transfer&amp;slide=87\" target=\"_blank\" rel=\"noopener\">Open slide 87</a></figcaption></figure>",
    "runs": [],
    "scanStart": 0.79,
    "modelPage": 13,
    "modelEnd": 14
  },
  {
    "number": "1A",
    "marks": 6,
    "page": 1,
    "paper": "cao-dec24",
    "topics": [
      "Addressing modes"
    ],
    "subtopic": "Effective addresses and accumulator loads",
    "prompt": "A two-word load starts at 345, its address field is 350, R1 = 538, BR = 250, and data memory follows M[x] = x + 401. Find the effective address and accumulator value for each mode. The model key lists immediate, register indirect, auto-decrement, indirect, relative and base-register addressing.",
    "links": [
      [
        "cao-addressing",
        4
      ],
      [
        "cao-addressing",
        11
      ],
      [
        "cao-addressing",
        13
      ],
      [
        "cao-addressing",
        16
      ],
      [
        "cao-addressing",
        20
      ]
    ],
    "answer": "<p>The two-word instruction occupies 345 and 346, so the next PC is 347. Each row starts with the given registers. For the data addresses in the question, M[x] = x + 401.</p><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Mode</th><th scope=\"col\">Address calculation</th><th scope=\"col\">AC after load</th></tr></thead><tbody><tr><td>Immediate</td><td>346 contains the literal</td><td>350</td></tr><tr><td>Register indirect</td><td>R1 = 538</td><td>M[538] = 939</td></tr><tr><td>Auto-decrement</td><td>R1 − 1 = 537</td><td>M[537] = 938</td></tr><tr><td>Indirect</td><td>M[350] = 751</td><td>M[751] = 1152</td></tr><tr><td>Relative</td><td>347 + 350 = 697</td><td>M[697] = 1098</td></tr><tr><td>Base register</td><td>250 + 350 = 600</td><td>M[600] = 1001</td></tr></tbody></table></div><p class=\"model-note\"><strong>Reading the key.</strong> The paper prints “indirect relative”. The six-row marking table treats indirect and relative as separate modes. The immediate value is embedded in the instruction at 346.</p>",
    "runs": [
      [
        "Address calculations",
        [
          [
            "Immediate",
            "346 contains the literal. AC ← 350."
          ],
          [
            "Register indirect",
            "R1 = 538. AC ← M[538] = 939."
          ],
          [
            "Auto-decrement",
            "R1 − 1 = 537. AC ← M[537] = 938."
          ],
          [
            "Indirect",
            "M[350] = 751. AC ← M[751] = 1152."
          ],
          [
            "Relative",
            "347 + 350 = 697. AC ← M[697] = 1098."
          ],
          [
            "Base register",
            "250 + 350 = 600. AC ← M[600] = 1001."
          ]
        ]
      ]
    ],
    "scanStart": 0.28,
    "modelPage": 1,
    "modelEnd": 2
  },
  {
    "number": "1B",
    "marks": 4,
    "page": 1,
    "paper": "cao-dec24",
    "topics": [
      "CPU organization"
    ],
    "subtopic": "Processor families and I/O addressing",
    "prompt": "Give four differences for each pair: RISC versus CISC and memory-mapped versus I/O-mapped I/O (2 + 2 marks).",
    "links": [
      [
        "cao-cpu",
        80
      ],
      [
        "cao-io-dma",
        7
      ]
    ],
    "answer": "<div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th>Feature</th><th>RISC</th><th>CISC</th></tr></thead><tbody><tr><td>Instruction set</td><td>Small, simple operations</td><td>Larger set, including compound operations</td></tr><tr><td>Encoding and decoding</td><td>Typically fixed-width, easier to decode</td><td>Often variable-length, more complex decoding</td></tr><tr><td>Memory operands</td><td>Load/store move data, arithmetic uses registers</td><td>Arithmetic instructions can also access memory</td></tr><tr><td>Execution</td><td>Regular stages facilitate pipelining</td><td>Complex instructions may take multiple cycles</td></tr></tbody></table></div><p>For example, RISC-V uses a load followed by a register add to add a memory operand. An x86 ADD can name a memory operand directly.</p><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th>Aspect</th><th>Memory-mapped</th><th>Isolated / I/O-mapped</th></tr></thead><tbody><tr><td>Address space</td><td>Device registers share memory address space</td><td>Separate I/O address space</td></tr><tr><td>Instructions</td><td>Ordinary memory access instructions</td><td>Special I/O instructions such as IN/OUT</td></tr><tr><td>Control signals</td><td>Memory read/write</td><td>Distinct I/O read/write controls</td></tr><tr><td>Address capacity</td><td>Device addresses occupy part of the memory map</td><td>Same numeric port and memory address may coexist</td></tr></tbody></table></div><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Other textbook contrasts</th><th scope=\"col\">Typical RISC design</th><th scope=\"col\">Typical CISC design</th></tr></thead><tbody><tr><td>Fetch and operands</td><td>Regular instruction length and operand count.</td><td>Fetch length and operand count can vary.</td></tr><tr><td>Control and compilation</td><td>Often hardwired control; compiler combines simpler operations.</td><td>Often microprogrammed control; single instructions can perform more work.</td></tr><tr><td>Program length and pipelining</td><td>May require more instructions; regular stages ease pipelining.</td><td>May require fewer instructions; variable execution times complicate pipelining.</td></tr></tbody></table></div><figure class=\"model-figure\"><a href=\"model-solutions/io-buses.webp\" target=\"_blank\" rel=\"noopener\"><img src=\"model-solutions/io-buses.webp\" alt=\"Isolated I/O and memory-mapped I/O bus arrangements\" loading=\"lazy\"></a><figcaption>Isolated I/O and memory-mapped I/O bus arrangements · Open full size</figcaption></figure>",
    "runs": [],
    "scanStart": 0.58,
    "modelPage": 2,
    "modelEnd": 3
  },
  {
    "number": "2A",
    "marks": 6,
    "page": 1,
    "paper": "cao-dec24",
    "topics": [
      "Pipelining"
    ],
    "subtopic": "Unequal stage and latch delays",
    "prompt": "Five stage delays are 150,100,160,180,80 ps with corresponding latch delays 5,10,9,3,8 ps. Find speedup, both times for 500 items, throughput, and speedup after splitting stage 4 into 110 and 70 ps.",
    "links": [
      [
        "cao-pipelining",
        11
      ],
      [
        "cao-pipelining",
        12
      ],
      [
        "cao-pipelining",
        42
      ]
    ],
    "answer": "<div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th>Quantity</th><th>Working and result</th></tr></thead><tbody><tr><td>Sequential baseline</td><td>150 + 100 + 160 + 180 + 80 = 670 ps/item. 500 items take 335,000 ps.</td></tr><tr><td>Clock period</td><td>Stage plus its latch: 155,110,169,183,88 ps. Slowest = 183 ps.</td></tr><tr><td>Time and speedup</td><td>504 × 183 = 92,232 ps. 335,000/92,232 = 3.63×. Limiting speedup = 670/183 = 3.66×.</td></tr><tr><td>Throughput</td><td>Steady state: 1/(183 ps) = 5.46 billion items/s. Batch average: 500/(92,232 ps) = 5.42 billion/s.</td></tr><tr><td>Split stage</td><td>Assume the added latch is 3 ps, as for the original stage. The 113 and 73 ps stages are both below 169 ps. New period = 169 ps.</td></tr><tr><td>New speedup</td><td>505 × 169 = 85,345 ps. Speedup over sequential = 3.93× (limit 3.96×); over the original 500-item pipeline = 1.08×.</td></tr></tbody></table></div><p class=\"model-note\"><strong>Reading the key.</strong> The handwritten result gives about 3.92× after splitting. Using the displayed times, 335,000 ÷ 85,345 rounds to 3.93×.</p>",
    "runs": [
      [
        "Timing calculation",
        [
          [
            "Sequential baseline",
            "Working and result = 150 + 100 + 160 + 180 + 80 = 670 ps/item. 500 items take 335,000 ps."
          ],
          [
            "Clock period",
            "Working and result = Stage plus its latch: 155,110,169,183,88 ps. Slowest = 183 ps."
          ],
          [
            "Time and speedup",
            "Working and result = 504 × 183 = 92,232 ps. 335,000/92,232 = 3.63×. Limiting speedup = 670/183 = 3.66×."
          ],
          [
            "Throughput",
            "Working and result = Steady state: 1/(183 ps) = 5.46 billion items/s. Batch average: 500/(92,232 ps) = 5.42 billion/s."
          ],
          [
            "Split stage",
            "Working and result = Assume the added latch is 3 ps, as for the original stage. The 113 and 73 ps stages are both below 169 ps. New period = 169 ps."
          ],
          [
            "New speedup",
            "Working and result = 505 × 169 = 85,345 ps. Speedup over sequential = 3.93× (limit 3.96×); over the original 500-item pipeline = 1.08×."
          ]
        ]
      ]
    ],
    "scanStart": 0.65,
    "modelPage": 3,
    "modelEnd": 4
  },
  {
    "number": "2B",
    "marks": 4,
    "page": 1,
    "paper": "cao-dec24",
    "topics": [
      "CPU organization"
    ],
    "subtopic": "Widths and functions of eight registers",
    "prompt": "For 8,192 words of 32 bits, explain PC, AR, DR, TR, IR, AC, INPR and OUTR and determine each width.",
    "links": [
      [
        "cao-basic-organization",
        13
      ],
      [
        "cao-basic-organization",
        14
      ]
    ],
    "answer": "<p>8,192 = 2¹³, so a word address needs 13 bits. Use the basic computer’s one-word instruction and 8-bit character ports.</p><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th>Register</th><th>Bits</th><th>Function</th></tr></thead><tbody><tr><td>PC</td><td>13</td><td>Address of the next instruction; advanced during fetch.</td></tr><tr><td>AR</td><td>13</td><td>Address presented to memory for a read/write.</td></tr><tr><td>DR</td><td>32</td><td>Holds a word read from or to be written to memory.</td></tr><tr><td>TR</td><td>32</td><td>Temporary storage during a sequence of microoperations.</td></tr><tr><td>IR</td><td>32</td><td>Holds the fetched instruction for decoding.</td></tr><tr><td>AC</td><td>32</td><td>Working operand and result for ALU operations.</td></tr><tr><td>INPR</td><td>8</td><td>Receives one character from the input device.</td></tr><tr><td>OUTR</td><td>8</td><td>Holds a character destined for the output device.</td></tr></tbody></table></div><figure class=\"cao-slide\"><a target=\"_blank\" rel=\"noopener\" href=\"cao-lectures.html?deck=cao-basic-organization&amp;slide=14\"><img loading=\"lazy\" src=\"lectures/cao-basic-organization/14.webp\" alt=\"Widths and functions of eight registers — original lecture illustration, slide 14\"></a><figcaption>Original lecture illustration · <a href=\"cao-lectures.html?deck=cao-basic-organization&amp;slide=14\" target=\"_blank\" rel=\"noopener\">Open slide 14</a></figcaption></figure>",
    "runs": [],
    "scanStart": 0.83,
    "modelPage": 5,
    "modelEnd": 5
  },
  {
    "number": "3A",
    "marks": 5,
    "page": 2,
    "paper": "cao-dec24",
    "topics": [
      "Pipelining"
    ],
    "subtopic": "Multicycle execute with and without forwarding",
    "prompt": "Schedule MUL R5,R0,R1; DIV R6,R2,R3; ADD R7,R5,R6; SUB R8,R7,R4 in IF, OF, PO, WB. PO takes 3/5/1/1 cycles respectively, other stages one. Draw both schedules with and without PO→OF forwarding.",
    "links": [
      [
        "cao-pipelining",
        33
      ],
      [
        "cao-pipelining",
        43
      ]
    ],
    "answer": "<p><strong>15 cycles without forwarding; 13 cycles with PO → OF forwarding.</strong> IF fetches and decodes, OF reads operands, PO performs the operation, and WB writes the result. The shared PO unit executes MUL for three cycles and DIV for five. A dot marks a held instruction.</p><h4>Without forwarding · 15 cycles</h4><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Instruction</th><th scope=\"col\">1</th><th scope=\"col\">2</th><th scope=\"col\">3</th><th scope=\"col\">4</th><th scope=\"col\">5</th><th scope=\"col\">6</th><th scope=\"col\">7</th><th scope=\"col\">8</th><th scope=\"col\">9</th><th scope=\"col\">10</th><th scope=\"col\">11</th><th scope=\"col\">12</th><th scope=\"col\">13</th><th scope=\"col\">14</th><th scope=\"col\">15</th></tr></thead><tbody><tr><td>MUL</td><td>IF</td><td>OF</td><td>PO</td><td>PO</td><td>PO</td><td>WB</td><td>–</td><td>–</td><td>–</td><td>–</td><td>–</td><td>–</td><td>–</td><td>–</td><td>–</td></tr><tr><td>DIV</td><td>–</td><td>IF</td><td>OF</td><td>·</td><td>·</td><td>PO</td><td>PO</td><td>PO</td><td>PO</td><td>PO</td><td>WB</td><td>–</td><td>–</td><td>–</td><td>–</td></tr><tr><td>ADD</td><td>–</td><td>–</td><td>IF</td><td>·</td><td>·</td><td>·</td><td>·</td><td>·</td><td>·</td><td>·</td><td>OF</td><td>PO</td><td>WB</td><td>–</td><td>–</td></tr><tr><td>SUB</td><td>–</td><td>–</td><td>–</td><td>–</td><td>–</td><td>–</td><td>–</td><td>–</td><td>–</td><td>–</td><td>IF</td><td>·</td><td>OF</td><td>PO</td><td>WB</td></tr></tbody></table></div><p>ADD reads the DIV result when DIV writes back in cycle 11. SUB likewise reads the ADD result in cycle 13, then writes back in cycle 15. This schedule permits a write and subsequent register read in the same cycle.</p><h4>With forwarding · 13 cycles</h4><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Instruction</th><th scope=\"col\">1</th><th scope=\"col\">2</th><th scope=\"col\">3</th><th scope=\"col\">4</th><th scope=\"col\">5</th><th scope=\"col\">6</th><th scope=\"col\">7</th><th scope=\"col\">8</th><th scope=\"col\">9</th><th scope=\"col\">10</th><th scope=\"col\">11</th><th scope=\"col\">12</th><th scope=\"col\">13</th></tr></thead><tbody><tr><td>MUL</td><td>IF</td><td>OF</td><td>PO</td><td>PO</td><td>PO</td><td>WB</td><td>–</td><td>–</td><td>–</td><td>–</td><td>–</td><td>–</td><td>–</td></tr><tr><td>DIV</td><td>–</td><td>IF</td><td>OF</td><td>·</td><td>·</td><td>PO</td><td>PO</td><td>PO</td><td>PO</td><td>PO</td><td>WB</td><td>–</td><td>–</td></tr><tr><td>ADD</td><td>–</td><td>–</td><td>IF</td><td>·</td><td>·</td><td>·</td><td>·</td><td>·</td><td>·</td><td>OF</td><td>PO</td><td>WB</td><td>–</td></tr><tr><td>SUB</td><td>–</td><td>–</td><td>–</td><td>–</td><td>–</td><td>–</td><td>–</td><td>–</td><td>–</td><td>IF</td><td>OF</td><td>PO</td><td>WB</td></tr></tbody></table></div><p>DIV finishes PO in cycle 10. ADD receives its operands in OF in that cycle and computes in 11. SUB receives the ADD result in 11 and writes back in 13.</p>",
    "runs": [
      [
        "Without forwarding",
        [
          [
            "Cycle 1",
            "MUL: IF"
          ],
          [
            "Cycle 2",
            "MUL: OF, DIV: IF"
          ],
          [
            "Cycle 3",
            "MUL: PO, DIV: OF, ADD: IF"
          ],
          [
            "Cycle 4",
            "MUL: PO, DIV: waiting, ADD: waiting"
          ],
          [
            "Cycle 5",
            "MUL: PO, DIV: waiting, ADD: waiting"
          ],
          [
            "Cycle 6",
            "MUL: WB, DIV: PO, ADD: waiting"
          ],
          [
            "Cycle 7",
            "DIV: PO, ADD: waiting"
          ],
          [
            "Cycle 8",
            "DIV: PO, ADD: waiting"
          ],
          [
            "Cycle 9",
            "DIV: PO, ADD: waiting"
          ],
          [
            "Cycle 10",
            "DIV: PO, ADD: waiting"
          ],
          [
            "Cycle 11",
            "DIV: WB, ADD: OF, SUB: IF"
          ],
          [
            "Cycle 12",
            "ADD: PO, SUB: waiting"
          ],
          [
            "Cycle 13",
            "ADD: WB, SUB: OF"
          ],
          [
            "Cycle 14",
            "SUB: PO"
          ],
          [
            "Cycle 15",
            "SUB: WB"
          ]
        ]
      ],
      [
        "With forwarding",
        [
          [
            "Cycle 1",
            "MUL: IF"
          ],
          [
            "Cycle 2",
            "MUL: OF, DIV: IF"
          ],
          [
            "Cycle 3",
            "MUL: PO, DIV: OF, ADD: IF"
          ],
          [
            "Cycle 4",
            "MUL: PO, DIV: waiting, ADD: waiting"
          ],
          [
            "Cycle 5",
            "MUL: PO, DIV: waiting, ADD: waiting"
          ],
          [
            "Cycle 6",
            "MUL: WB, DIV: PO, ADD: waiting"
          ],
          [
            "Cycle 7",
            "DIV: PO, ADD: waiting"
          ],
          [
            "Cycle 8",
            "DIV: PO, ADD: waiting"
          ],
          [
            "Cycle 9",
            "DIV: PO, ADD: waiting"
          ],
          [
            "Cycle 10",
            "DIV: PO, ADD: OF, SUB: IF"
          ],
          [
            "Cycle 11",
            "DIV: WB, ADD: PO, SUB: OF"
          ],
          [
            "Cycle 12",
            "ADD: WB, SUB: PO"
          ],
          [
            "Cycle 13",
            "SUB: WB"
          ]
        ]
      ]
    ],
    "scanStart": 0.06,
    "modelPage": 5,
    "modelEnd": 6
  },
  {
    "number": "3B",
    "marks": 5,
    "page": 2,
    "paper": "cao-dec24",
    "topics": [
      "Pipelining"
    ],
    "subtopic": "Pipeline hazards and prevention",
    "prompt": "Explain each type of pipeline hazard, give an example, and give remedies for each.",
    "links": [
      [
        "cao-pipelining",
        29
      ],
      [
        "cao-pipelining",
        30
      ],
      [
        "cao-pipelining",
        33
      ],
      [
        "cao-pipelining",
        35
      ],
      [
        "cao-pipelining",
        38
      ]
    ],
    "answer": "<div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th>Hazard</th><th>Why it occurs and example</th><th>Remedy</th></tr></thead><tbody><tr><td>Structural</td><td>Two stages need the same hardware, e.g. instruction fetch and a load share one memory port.</td><td>Serialize conflicting accesses or give them separate ports/resources.</td></tr><tr><td>Data</td><td>ADD writes R1 and the next SUB reads it (RAW). Writing before an older instruction has read its operand (WAR), or reversing two writes to the same register (WAW), also matters in machines that reorder operations.</td><td>Forward available results; interlock and stall until a missing value is ready. Schedule independent work in the gap. Preserve read/write order for name dependencies.</td></tr><tr><td>Control</td><td>A branch changes the next PC while younger instructions have already been fetched.</td><td>Stall until resolved or predict and flush the wrong path. Earlier resolution reduces the penalty.</td></tr></tbody></table></div><figure class=\"cao-slide\"><a target=\"_blank\" rel=\"noopener\" href=\"cao-lectures.html?deck=cao-pipelining&amp;slide=33\"><img loading=\"lazy\" src=\"lectures/cao-pipelining/33.webp\" alt=\"Pipeline hazards and prevention — original lecture illustration, slide 33\"></a><figcaption>Original lecture illustration · <a href=\"cao-lectures.html?deck=cao-pipelining&amp;slide=33\" target=\"_blank\" rel=\"noopener\">Open slide 33</a></figcaption></figure><h4>How to recognize the three data dependencies</h4><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Type</th><th scope=\"col\">Instruction order</th><th scope=\"col\">What must be preserved</th></tr></thead><tbody><tr><td>RAW</td><td>ADD R1,R2,R3 then SUB R4,R1,R5</td><td>SUB needs the new R1. Forward it or insert a bubble.</td></tr><tr><td>WAR</td><td>ADD R3,R1,R2 then SUB R1,R4,R5</td><td>ADD must read the old R1 before SUB overwrites it.</td></tr><tr><td>WAW</td><td>ADD R1,R2,R3 then SUB R1,R4,R5</td><td>The younger SUB must leave its value in R1.</td></tr></tbody></table></div><p>For a branch, a static predictor follows a fixed rule. A dynamic predictor uses past outcomes, and a branch target buffer caches target addresses. A wrong prediction requires flushing younger instructions. On an architecture with a branch delay slot, the compiler can fill it with an independent instruction or a NOP.</p>",
    "runs": [],
    "scanStart": 0.33,
    "modelPage": 6,
    "modelEnd": 9
  },
  {
    "number": "4A",
    "marks": 4,
    "page": 2,
    "paper": "cao-dec24",
    "topics": [
      "Memory organization"
    ],
    "subtopic": "Four-block sets and tag directory",
    "prompt": "A 256-line cache uses four-block sets. Main memory contains 32,768 blocks of 256 eight-bit words. Find address width, tag/set/word widths and tag directory size.",
    "links": [
      [
        "cao-memory",
        24
      ],
      [
        "cao-memory",
        25
      ]
    ],
    "answer": "<ol><li><strong>Main address.</strong> 32,768 × 256 = 2¹⁵ × 2⁸ = 2²³ words. Each address is 23 bits.</li><li><strong>Split the fields.</strong> 256/4 = 64 sets → 6 set bits. Word offset = 8 bits. Tag = 23 − 6 − 8 = 9 bits.</li><li><strong>Tag directory.</strong> Each of 256 lines stores one tag. 256 × 9 = 2,304 bits = 288 bytes, excluding unspecified status bits.</li></ol>",
    "runs": [
      [
        "Worked calculation",
        [
          [
            "Main address",
            "32,768 × 256 = 2¹⁵ × 2⁸ = 2²³ words. Each address is 23 bits."
          ],
          [
            "Split the fields",
            "256/4 = 64 sets → 6 set bits. Word offset = 8 bits. Tag = 23 − 6 − 8 = 9 bits."
          ],
          [
            "Tag directory",
            "Each of 256 lines stores one tag. 256 × 9 = 2,304 bits = 288 bytes, excluding unspecified status bits."
          ]
        ]
      ]
    ],
    "scanStart": 0.41,
    "modelPage": 9,
    "modelEnd": 9
  },
  {
    "number": "4B.i",
    "marks": 3,
    "page": 2,
    "paper": "cao-dec24",
    "topics": [
      "Memory organization"
    ],
    "subtopic": "Block refill and average access time",
    "prompt": "A 2 MB direct cache has 512-byte blocks, 64-bit words, 3 ns hits and a 96% hit rate. Main memory supplies the first word in 20 ns and subsequent words in 5 ns. Find average access time.",
    "links": [
      [
        "cao-memory",
        18
      ],
      [
        "cao-memory",
        49
      ]
    ],
    "answer": "<ol><li><strong>Words per block.</strong> 64 bits = 8 bytes; 512/8 = 64 words.</li><li><strong>Full refill penalty.</strong> 20 + (64 − 1) × 5 = 335 ns. Assume the miss waits for the whole block.</li><li><strong>AMAT.</strong> 3 + 0.04 × 335 = 16.4 ns. Cache capacity does not enter once the hit rate is given.</li></ol>",
    "runs": [
      [
        "Worked calculation",
        [
          [
            "Words per block",
            "64 bits = 8 bytes; 512/8 = 64 words."
          ],
          [
            "Full refill penalty",
            "20 + (64 − 1) × 5 = 335 ns. Assume the miss waits for the whole block."
          ],
          [
            "AMAT",
            "3 + 0.04 × 335 = 16.4 ns. Cache capacity does not enter once the hit rate is given."
          ]
        ]
      ]
    ],
    "scanStart": 0.54,
    "modelPage": 9,
    "modelEnd": 10
  },
  {
    "number": "4B.ii",
    "marks": 3,
    "page": 2,
    "paper": "cao-dec24",
    "topics": [
      "Memory organization"
    ],
    "subtopic": "Two-level average memory access time",
    "prompt": "L1, L2 and main memory take 2, 20 and 600 ns. Hit rates are 70% and 80%. Find the average ignoring search time within the cache.",
    "links": [
      [
        "cao-memory",
        18
      ],
      [
        "cao-memory",
        47
      ]
    ],
    "answer": "<ol><li><strong>Outcome probabilities.</strong> Treat 80% as local to L2. P(L1 hit) = 0.70; P(L2 hit) = 0.30 × 0.80 = 0.24; P(memory) = 0.30 × 0.20 = 0.06.</li><li><strong>Ignore failed searches as requested.</strong> Weight the latency of the serving level: 0.70 × 2 + 0.24 × 20 + 0.06 × 600 = 42.2 ns.</li><li><strong>If latencies are incremental.</strong> The lecture’s serial-lookup convention would give 2 + 0.30 × (20 + 0.20 × 600) = 44 ns, including failed lookups.</li></ol>",
    "runs": [
      [
        "Worked calculation",
        [
          [
            "Outcome probabilities",
            "Treat 80% as local to L2. P(L1 hit) = 0.70; P(L2 hit) = 0.30 × 0.80 = 0.24; P(memory) = 0.30 × 0.20 = 0.06."
          ],
          [
            "Ignore failed searches as requested",
            "Weight the latency of the serving level: 0.70 × 2 + 0.24 × 20 + 0.06 × 600 = 42.2 ns."
          ],
          [
            "If latencies are incremental",
            "The lecture’s serial-lookup convention would give 2 + 0.30 × (20 + 0.20 × 600) = 44 ns, including failed lookups."
          ]
        ]
      ]
    ],
    "scanStart": 0.64,
    "modelPage": 10,
    "modelEnd": 10
  },
  {
    "number": "5A",
    "marks": 6,
    "page": 2,
    "paper": "cao-dec24",
    "topics": [
      "I/O and DMA"
    ],
    "subtopic": "DMA transfer of a 50 MB file",
    "prompt": "Explain step by step how DMA transfers 50 MB from memory to I/O, including the signals, registers, pins and transfer modes.",
    "links": [
      [
        "cao-io-dma",
        15
      ],
      [
        "cao-io-dma",
        14
      ],
      [
        "cao-io-dma",
        16
      ],
      [
        "cao-io-dma",
        18
      ]
    ],
    "answer": "<figure class=\"model-figure\"><a href=\"model-solutions/dma-registers.webp\" target=\"_blank\" rel=\"noopener\"><img src=\"model-solutions/dma-registers.webp\" alt=\"DMA controller buffers, internal bus, registers and handshake pins\" loading=\"lazy\"></a><figcaption>DMA controller buffers, internal bus, registers and handshake pins · Open full size</figcaption></figure><p>With BG = 0 the CPU programs the controller. DS selects the chip, RS selects a register, and RD/WR control the read or write. With BG = 1 the DMA controller becomes bus master. Its address buffer drives the address bus and its data buffer connects the internal and external buses.</p><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Signal</th><th scope=\"col\">Direction</th><th scope=\"col\">Purpose</th></tr></thead><tbody><tr><td>DRQ / DACK</td><td>Device → DMA / DMA → device</td><td>Request service / acknowledge the device.</td></tr><tr><td>BR / BG</td><td>DMA → CPU / CPU → DMA</td><td>Request / grant bus ownership (HOLD / HLDA).</td></tr><tr><td>MEMR / MEMW</td><td>DMA → memory</td><td>Read / write the addressed memory location.</td></tr><tr><td>IOR / IOW</td><td>DMA → device</td><td>Read / write the peripheral port.</td></tr><tr><td>INT</td><td>DMA → CPU</td><td>Report completion.</td></tr></tbody></table></div><p>The CPU programs the controller with the starting memory address (AR), transfer length in words (word-count register) and direction in the control register, then issues GO. A ready peripheral requests service. The controller asserts BR/HOLD. After completing its current bus cycle the CPU grants BG/HLDA and releases its address, data and control bus drivers. DMA now drives the address and read/write controls.</p><p>For memory → device, put AR on the address bus, assert memory read, latch the word in the data buffer, and assert I/O write when the device is ready. Disassemble the word if the port is narrower. For device → memory, use I/O read and memory write. After each transfer advance AR by one word and decrement the count. At zero release BR, return bus ownership to the CPU and signal completion by interrupt. A narrow count register requires successive blocks.</p><p>50 × 2²⁰ = 52,428,800 bytes. With w-byte transfers the total count is 52,428,800/w. The block size per command depends on the count-register width.</p><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th scope=\"col\">Mode</th><th scope=\"col\">Bus use</th><th scope=\"col\">CPU starvation</th><th scope=\"col\">CPU memory latency</th><th scope=\"col\">Real-time suitability in the key</th></tr></thead><tbody><tr><td>Burst</td><td>Keep the bus for the block.</td><td>Very high</td><td>High</td><td>Poor</td></tr><tr><td>Cycle stealing</td><td>Transfer one unit, then return the bus.</td><td>Low</td><td>Moderate</td><td>Good</td></tr><tr><td>Demand</td><td>Continue while DRQ is high. Release when it falls and resume on a new request.</td><td>Medium–high</td><td>Medium–high</td><td>Moderate</td></tr><tr><td>Transparent</td><td>Wait for bus cycles the CPU does not use.</td><td>None</td><td>Very low</td><td>Excellent for CPU response; peripheral timing depends on idle cycles.</td></tr></tbody></table></div><figure class=\"cao-slide\"><a target=\"_blank\" rel=\"noopener\" href=\"cao-lectures.html?deck=cao-io-dma&amp;slide=15\"><img loading=\"lazy\" src=\"lectures/cao-io-dma/15.webp\" alt=\"DMA transfer of a 50 MB file — original lecture illustration, slide 15\"></a><figcaption>Original lecture illustration · <a href=\"cao-lectures.html?deck=cao-io-dma&amp;slide=15\" target=\"_blank\" rel=\"noopener\">Open slide 15</a></figcaption></figure><figure class=\"cao-slide\"><a target=\"_blank\" rel=\"noopener\" href=\"cao-lectures.html?deck=cao-io-dma&amp;slide=14\"><img loading=\"lazy\" src=\"lectures/cao-io-dma/14.webp\" alt=\"DMA transfer of a 50 MB file — original lecture illustration, slide 14\"></a><figcaption>Original lecture illustration · <a href=\"cao-lectures.html?deck=cao-io-dma&amp;slide=14\" target=\"_blank\" rel=\"noopener\">Open slide 14</a></figcaption></figure>",
    "runs": [
      [
        "One DMA block",
        [
          [
            "Program the controller",
            "CPU loads starting word address A, count N and direction. Issue GO."
          ],
          [
            "Arbitrate",
            "The device is ready. DMA asserts BR; CPU completes its current bus cycle, releases the bus and asserts BG."
          ],
          [
            "Read one word",
            "For output, DMA drives address A and memory-read. The data buffer receives M[A]."
          ],
          [
            "Write to the peripheral",
            "DMA asserts I/O write as the device accepts the buffered word or its component bytes."
          ],
          [
            "Advance",
            "Address becomes A+1 and count becomes N−1. In cycle stealing release the bus; in burst mode retain it for the next word."
          ],
          [
            "Finish",
            "After N transfers the count is zero. Release the bus and raise the completion interrupt."
          ]
        ]
      ]
    ],
    "scanStart": 0.74,
    "modelPage": 10,
    "modelEnd": 11
  },
  {
    "number": "5B",
    "marks": 4,
    "page": 2,
    "paper": "cao-dec24",
    "topics": [
      "I/O and DMA"
    ],
    "subtopic": "Device bit rate from stolen cycles",
    "prompt": "A 2 MHz processor loses 0.5% of its cycles to DMA. Each stolen cycle writes one 8-bit character. Find device bit rate.",
    "links": [
      [
        "cao-io-dma",
        18
      ],
      [
        "cao-dma-numericals",
        2
      ]
    ],
    "answer": "<ol><li><strong>Cycles available.</strong> 2 MHz = 2,000,000 cycles per second.</li><li><strong>Transfers.</strong> 0.005 × 2,000,000 = 10,000 stolen cycles/s = 10,000 characters/s.</li><li><strong>Device rate.</strong> 10,000 × 8 = 80,000 bits/s (80 kbit/s).</li></ol>",
    "runs": [
      [
        "Worked calculation",
        [
          [
            "Cycles available",
            "2 MHz = 2,000,000 cycles per second."
          ],
          [
            "Transfers",
            "0.005 × 2,000,000 = 10,000 stolen cycles/s = 10,000 characters/s."
          ],
          [
            "Device rate",
            "10,000 × 8 = 80,000 bits/s (80 kbit/s)."
          ]
        ]
      ]
    ],
    "scanStart": 0.84,
    "modelPage": 12,
    "modelEnd": 12
  },
  {
    "number": "1A",
    "marks": 3,
    "page": 1,
    "paper": "cao-jul26",
    "topics": [
      "Digital logic"
    ],
    "subtopic": "Boolean simplification with named laws",
    "prompt": "Minimize using algebra, naming each law: F1 = AB + A′C + BC; F2 = (A+B)(A+B′)(A′+C); F3 = [(A+B)(A′+C)]′ + A′C′.",
    "links": [
      [
        "cao-logic-gates",
        20
      ],
      [
        "cao-logic-gates",
        24
      ]
    ],
    "answer": "<ol><li><strong>F1 · consensus.</strong> BC = (A + A′)BC by complement. Distribute: AB + ABC + A′C + A′BC. Twice apply X + XY = X to obtain AB + A′C.</li><li><strong>F2 · distributive and complement.</strong> (A+B)(A+B′) = A + BB′ = A. Then A(A′+C) = AA′ + AC = AC.</li><li><strong>F3 · De Morgan.</strong> [(A+B)(A′+C)]′ = (A+B)′ + (A′+C)′ = A′B′ + AC′.</li><li><strong>F3 · factor.</strong> A′B′ + AC′ + A′C′ = A′B′ + C′(A + A′) = A′B′ + C′.</li></ol>",
    "runs": [
      [
        "Worked calculation",
        [
          [
            "F1 · consensus",
            "BC = (A + A′)BC by complement. Distribute: AB + ABC + A′C + A′BC. Twice apply X + XY = X to obtain AB + A′C."
          ],
          [
            "F2 · distributive and complement",
            "(A+B)(A+B′) = A + BB′ = A. Then A(A′+C) = AA′ + AC = AC."
          ],
          [
            "F3 · De Morgan",
            "[(A+B)(A′+C)]′ = (A+B)′ + (A′+C)′ = A′B′ + AC′."
          ],
          [
            "F3 · factor",
            "A′B′ + AC′ + A′C′ = A′B′ + C′(A + A′) = A′B′ + C′."
          ]
        ]
      ]
    ],
    "scanStart": 0.29
  },
  {
    "number": "1B",
    "marks": 4,
    "page": 1,
    "paper": "cao-jul26",
    "topics": [
      "Register transfer"
    ],
    "subtopic": "Independent logic and circular shifts",
    "prompt": "R1 = 11010110, R2 = 01101011. Start afresh for selective set, selective complement, mask (clear), and circular left then circular right. Name the operation and give R1.",
    "links": [
      [
        "cao-register-transfer",
        49
      ],
      [
        "cao-register-transfer",
        51
      ],
      [
        "cao-register-transfer",
        52
      ],
      [
        "cao-register-transfer",
        59
      ]
    ],
    "answer": "<ol><li><strong>Selective set · OR.</strong> 11010110 OR 01101011 = 11111111. A one in R2 forces that bit high.</li><li><strong>Selective complement · XOR.</strong> 11010110 XOR 01101011 = 10111101. A one in R2 toggles the bit.</li><li><strong>Mask · AND.</strong> 11010110 AND 01101011 = 01000010. The slide calls this masking (clear where the mask is zero). If “clear” means selective-clear instead, use R1 AND NOT R2 = 10010100.</li><li><strong>Circular shifts.</strong> Rotate left: 11010110 → 10101101 (old MSB enters LSB). Rotate right: 10101101 → 11010110.</li></ol>",
    "runs": [
      [
        "Worked calculation",
        [
          [
            "Selective set · OR",
            "11010110 OR 01101011 = 11111111. A one in R2 forces that bit high."
          ],
          [
            "Selective complement · XOR",
            "11010110 XOR 01101011 = 10111101. A one in R2 toggles the bit."
          ],
          [
            "Mask · AND",
            "11010110 AND 01101011 = 01000010. The slide calls this masking (clear where the mask is zero). If “clear” means selective-clear instead, use R1 AND NOT R2 = 10010100."
          ],
          [
            "Circular shifts",
            "Rotate left: 11010110 → 10101101 (old MSB enters LSB). Rotate right: 10101101 → 11010110."
          ]
        ]
      ]
    ],
    "scanStart": 0.41
  },
  {
    "number": "1C",
    "marks": 4,
    "page": 1,
    "paper": "cao-jul26",
    "topics": [
      "Register transfer"
    ],
    "subtopic": "Four-bit arithmetic circuit",
    "prompt": "Design a four-bit arithmetic circuit with binary adders and 4:1 muxes for eight operations. Draw one stage and give S1,S0,Cin,Y and the full function table.",
    "links": [
      [
        "cao-register-transfer",
        42
      ],
      [
        "cao-register-transfer",
        39
      ]
    ],
    "answer": "<p>At bit i connect mux inputs I0=Bᵢ, I1=¬Bᵢ, I2=0, I3=1. Its output Yᵢ, Aᵢ and Cᵢ drive a full adder. Take Fᵢ as the result bit and ripple Cᵢ₊₁ to the next stage. Replicate four times, share S1,S0 and set C₀=Cin. Thus F=A+Y+Cin modulo 16. The 11 input selects four ones, equivalent to −1.</p><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th>S1S0</th><th>Cin</th><th>Y</th><th>F</th><th>Operation</th></tr></thead><tbody><tr><td>00</td><td>0</td><td>B</td><td>A+B</td><td>Add</td></tr><tr><td>00</td><td>1</td><td>B</td><td>A+B+1</td><td>Add with carry</td></tr><tr><td>01</td><td>0</td><td>B′</td><td>A−B−1</td><td>Subtract with borrow</td></tr><tr><td>01</td><td>1</td><td>B′</td><td>A−B</td><td>Subtract</td></tr><tr><td>10</td><td>0</td><td>0</td><td>A</td><td>Transfer</td></tr><tr><td>10</td><td>1</td><td>0</td><td>A+1</td><td>Increment</td></tr><tr><td>11</td><td>0</td><td>1111</td><td>A−1</td><td>Decrement</td></tr><tr><td>11</td><td>1</td><td>1111</td><td>A (Cout=1)</td><td>Transfer with carry</td></tr></tbody></table></div><figure class=\"cao-slide\"><a target=\"_blank\" rel=\"noopener\" href=\"cao-lectures.html?deck=cao-register-transfer&amp;slide=42\"><img loading=\"lazy\" src=\"lectures/cao-register-transfer/42.webp\" alt=\"Four-bit arithmetic circuit — original lecture illustration, slide 42\"></a><figcaption>Original lecture illustration · <a href=\"cao-lectures.html?deck=cao-register-transfer&amp;slide=42\" target=\"_blank\" rel=\"noopener\">Open slide 42</a></figcaption></figure>",
    "runs": [
      [
        "Select an operation",
        [
          [
            "Add",
            "S1S0=00, Cin=0. Y=B, so F=A+B."
          ],
          [
            "Add with carry",
            "S1S0=00, Cin=1. Y=B, so F=A+B+1."
          ],
          [
            "Subtract with borrow",
            "S1S0=01, Cin=0. Y=B′, so F=A−B−1."
          ],
          [
            "Subtract",
            "S1S0=01, Cin=1. Y=B′, so F=A−B."
          ],
          [
            "Transfer",
            "S1S0=10, Cin=0. Y=0, so F=A."
          ],
          [
            "Increment",
            "S1S0=10, Cin=1. Y=0, so F=A+1."
          ],
          [
            "Decrement",
            "S1S0=11, Cin=0. Y=1111, so F=A−1."
          ],
          [
            "Transfer with carry",
            "S1S0=11, Cin=1. Y=1111, so F=A (Cout=1)."
          ]
        ]
      ]
    ],
    "scanStart": 0.59
  },
  {
    "number": "2A",
    "marks": 4,
    "page": 2,
    "paper": "cao-jul26",
    "topics": [
      "Addressing modes"
    ],
    "subtopic": "Effective addresses and accumulator loads",
    "prompt": "A two-word load starts at 420, its address field is 500, R1 = 800, BR = 250, and data memory follows M[x] = x + 600. Find EA and AC in immediate, register-indirect, auto-decrement, indirect-relative and base-register modes.",
    "links": [
      [
        "cao-addressing",
        4
      ],
      [
        "cao-addressing",
        11
      ],
      [
        "cao-addressing",
        13
      ],
      [
        "cao-addressing",
        16
      ],
      [
        "cao-addressing",
        20
      ]
    ],
    "answer": "<p>After fetching both words PC = 422. Treat addresses as word addresses and each mode as an independent experiment. For indirect relative, first form the PC-relative pointer address, then dereference it. Immediate uses the instruction literal itself.</p><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th>Mode</th><th>Effective address / operation</th><th>AC after load</th></tr></thead><tbody><tr><td>Immediate</td><td>Literal in instruction</td><td>500</td></tr><tr><td>Register indirect</td><td>800</td><td>1400</td></tr><tr><td>Auto-decrement</td><td>R1 ← 800 − 1 = 799</td><td>1399</td></tr><tr><td>Indirect relative</td><td>M[422 + 500] = 1522</td><td>M[1522] = 2122</td></tr><tr><td>Base register</td><td>250 + 500 = 750</td><td>1350</td></tr></tbody></table></div>",
    "runs": [
      [
        "Address calculations",
        [
          [
            "Immediate",
            "Effective address / operation = Literal in instruction · AC after load = 500"
          ],
          [
            "Register indirect",
            "Effective address / operation = 800 · AC after load = 1400"
          ],
          [
            "Auto-decrement",
            "Effective address / operation = R1 ← 800 − 1 = 799 · AC after load = 1399"
          ],
          [
            "Indirect relative",
            "Effective address / operation = M[422 + 500] = 1522 · AC after load = M[1522] = 2122"
          ],
          [
            "Base register",
            "Effective address / operation = 250 + 500 = 750 · AC after load = 1350"
          ]
        ]
      ]
    ],
    "scanStart": 0.09
  },
  {
    "number": "2B",
    "marks": 3,
    "page": 2,
    "paper": "cao-jul26",
    "topics": [
      "Memory organization"
    ],
    "subtopic": "Locality and cache write policies",
    "prompt": "Distinguish temporal and spatial locality with examples, explain how cache exploits both, compare write-through and write-back with an advantage and disadvantage each, and define the dirty bit.",
    "links": [
      [
        "cao-memory",
        16
      ],
      [
        "cao-memory",
        27
      ],
      [
        "cao-memory",
        28
      ],
      [
        "cao-memory",
        29
      ]
    ],
    "answer": "<p>Temporal locality means recently accessed data is likely to be reused soon, e.g. a loop counter. Keeping its block in cache turns later accesses into hits. Spatial locality means nearby addresses are likely to be accessed soon, e.g. successive array elements. Fetching an entire block brings neighboring elements in with the first miss. Both reduce the miss fraction in AMAT = hit time + miss rate × penalty.</p><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th>Policy</th><th>On a cached write</th><th>Benefit</th><th>Cost</th></tr></thead><tbody><tr><td>Write-through</td><td>Update cache and lower memory immediately.</td><td>Lower memory remains current.</td><td>More write traffic and potential stalls.</td></tr><tr><td>Write-back</td><td>Update the cached word and set its dirty bit. Write the block back on eviction if dirty.</td><td>Repeated writes can be combined into one lower-memory write.</td><td>Eviction may need an extra transfer; lower memory can be stale.</td></tr></tbody></table></div><p>A dirty bit is per cached line: 1 means it was modified since loading or the last write-back. A clean victim can be discarded. This test is needed for write-back.</p>",
    "runs": [],
    "scanStart": 0.47
  },
  {
    "number": "2C",
    "marks": 4,
    "page": 2,
    "paper": "cao-jul26",
    "topics": [
      "CPU organization"
    ],
    "subtopic": "Interrupt cycle and return",
    "prompt": "Draw the basic-computer interrupt flowchart. Explain IEN, FGI, FGO, R, list interrupt microoperations, and show how execution returns.",
    "links": [
      [
        "cao-basic-organization",
        75
      ],
      [
        "cao-basic-organization",
        80
      ],
      [
        "cao-basic-organization",
        78
      ]
    ],
    "answer": "<p>FGI means input is ready, FGO means the output register is ready, IEN enables interrupts, and R latches an interrupt request. At the instruction boundary set R if IEN ∧ (FGI ∨ FGO). If R is clear, fetch the next instruction normally.</p><ol><li><strong>RT0.</strong> AR ← 0, TR ← PC. PC holds the address to resume.</li><li><strong>RT1.</strong> M[AR] ← TR, PC ← 0. The return address is now in memory word 0.</li><li><strong>RT2.</strong> PC ← PC + 1, IEN ← 0, R ← 0, SC ← 0. Fetch the service routine entry at address 1.</li><li><strong>Return.</strong> Service the ready device, clear its serviced condition and re-enable interrupts when appropriate. Execute indirect branch BUN 0 I to load PC from M[0].</li></ol><figure class=\"cao-slide\"><a target=\"_blank\" rel=\"noopener\" href=\"cao-lectures.html?deck=cao-basic-organization&amp;slide=75\"><img loading=\"lazy\" src=\"lectures/cao-basic-organization/75.webp\" alt=\"Interrupt cycle and return — original lecture illustration, slide 75\"></a><figcaption>Original lecture illustration · <a href=\"cao-lectures.html?deck=cao-basic-organization&amp;slide=75\" target=\"_blank\" rel=\"noopener\">Open slide 75</a></figcaption></figure>",
    "runs": [
      [
        "Worked calculation",
        [
          [
            "RT0",
            "AR ← 0, TR ← PC. PC holds the address to resume."
          ],
          [
            "RT1",
            "M[AR] ← TR, PC ← 0. The return address is now in memory word 0."
          ],
          [
            "RT2",
            "PC ← PC + 1, IEN ← 0, R ← 0, SC ← 0. Fetch the service routine entry at address 1."
          ],
          [
            "Return",
            "Service the ready device, clear its serviced condition and re-enable interrupts when appropriate. Execute indirect branch BUN 0 I to load PC from M[0]."
          ]
        ]
      ]
    ],
    "scanStart": 0.68
  },
  {
    "number": "3A",
    "marks": 6,
    "page": 3,
    "paper": "cao-jul26",
    "topics": [
      "Number representation"
    ],
    "subtopic": "Eight-bit ALU status and branches",
    "prompt": "For signed two’s-complement A=10010101 and B=01101100, compute A−B and A+B. Show C,S,Z,V, justify overflow using carries, and decide BC, BZ, BNC and BV after subtraction.",
    "links": [
      [
        "cao-twos-complement",
        10
      ],
      [
        "cao-twos-complement",
        12
      ],
      [
        "cao-cpu",
        67
      ],
      [
        "cao-cpu",
        68
      ]
    ],
    "answer": "<ol><li><strong>Interpret operands.</strong> A = 149 − 256 = −107. B = +108. Signed range is −128…127.</li><li><strong>Negate B.</strong> Invert 01101100 to 10010011 and add one → 10010100.</li><li><strong>Subtract.</strong> 10010101 + 10010100 = 1 00101001. The low byte is 41, but the true result −215 is outside range.</li><li><strong>Subtraction flags.</strong> Lower seven bits: 0010101 + 0010100 = 0101001, so carry into sign = 0. Carry out = 1. Thus C=1 (raw carry, no borrow), S=0, Z=0, V=0 XOR 1=1.</li><li><strong>Branches.</strong> BC taken, BZ skipped, BNC skipped, BV taken.</li><li><strong>Add.</strong> 10010101 + 01101100 = 1 00000001. Lower seven bits 21+108=129 give carry-in 1; carry-out is 1. Result +1; C=1, S=0, Z=0, V=0.</li></ol>",
    "runs": [
      [
        "Worked calculation",
        [
          [
            "Interpret operands",
            "A = 149 − 256 = −107. B = +108. Signed range is −128…127."
          ],
          [
            "Negate B",
            "Invert 01101100 to 10010011 and add one → 10010100."
          ],
          [
            "Subtract",
            "10010101 + 10010100 = 1 00101001. The low byte is 41, but the true result −215 is outside range."
          ],
          [
            "Subtraction flags",
            "Lower seven bits: 0010101 + 0010100 = 0101001, so carry into sign = 0. Carry out = 1. Thus C=1 (raw carry, no borrow), S=0, Z=0, V=0 XOR 1=1."
          ],
          [
            "Branches",
            "BC taken, BZ skipped, BNC skipped, BV taken."
          ],
          [
            "Add",
            "10010101 + 01101100 = 1 00000001. Lower seven bits 21+108=129 give carry-in 1; carry-out is 1. Result +1; C=1, S=0, Z=0, V=0."
          ]
        ]
      ],
      [
        "Bit-by-bit subtraction (A + NOT B + 1)",
        [
          [
            "Bit 0",
            "1 + 1 + carry 1 = 3. Write 1, pass carry 1. Low 1 result bit(s): 1."
          ],
          [
            "Bit 1",
            "0 + 1 + carry 1 = 2. Write 0, pass carry 1. Low 2 result bit(s): 01."
          ],
          [
            "Bit 2",
            "1 + 0 + carry 1 = 2. Write 0, pass carry 1. Low 3 result bit(s): 001."
          ],
          [
            "Bit 3",
            "0 + 0 + carry 1 = 1. Write 1, pass carry 0. Low 4 result bit(s): 1001."
          ],
          [
            "Bit 4",
            "1 + 1 + carry 0 = 2. Write 0, pass carry 1. Low 5 result bit(s): 01001."
          ],
          [
            "Bit 5",
            "0 + 0 + carry 1 = 1. Write 1, pass carry 0. Low 6 result bit(s): 101001."
          ],
          [
            "Bit 6",
            "0 + 0 + carry 0 = 0. Write 0, pass carry 0. Low 7 result bit(s): 0101001."
          ],
          [
            "Bit 7 · sign",
            "1 + 1 + carry 0 = 2. Write 0, pass carry 1. Low 8 result bit(s): 00101001."
          ]
        ]
      ],
      [
        "Bit-by-bit addition",
        [
          [
            "Bit 0",
            "1 + 0 + carry 0 = 1. Write 1, pass carry 0. Low 1 result bit(s): 1."
          ],
          [
            "Bit 1",
            "0 + 0 + carry 0 = 0. Write 0, pass carry 0. Low 2 result bit(s): 01."
          ],
          [
            "Bit 2",
            "1 + 1 + carry 0 = 2. Write 0, pass carry 1. Low 3 result bit(s): 001."
          ],
          [
            "Bit 3",
            "0 + 1 + carry 1 = 2. Write 0, pass carry 1. Low 4 result bit(s): 0001."
          ],
          [
            "Bit 4",
            "1 + 0 + carry 1 = 2. Write 0, pass carry 1. Low 5 result bit(s): 00001."
          ],
          [
            "Bit 5",
            "0 + 1 + carry 1 = 2. Write 0, pass carry 1. Low 6 result bit(s): 000001."
          ],
          [
            "Bit 6",
            "0 + 1 + carry 1 = 2. Write 0, pass carry 1. Low 7 result bit(s): 0000001."
          ],
          [
            "Bit 7 · sign",
            "1 + 0 + carry 1 = 2. Write 0, pass carry 1. Low 8 result bit(s): 00000001."
          ]
        ]
      ]
    ],
    "scanStart": 0.1
  },
  {
    "number": "3B",
    "marks": 5,
    "page": 3,
    "paper": "cao-jul26",
    "topics": [
      "Pipelining"
    ],
    "subtopic": "RAW dependencies and forwarding paths",
    "prompt": "Schedule LOAD R1,0(R2); ADD R3,R1,R4; SUB R5,R3,R1; AND R6,R5,R3; STORE R6,4(R2). Show all RAW dependencies, stalls, forwarding paths and total cycles. Reads are in ID, writes in WB, with no split-cycle register file.",
    "links": [
      [
        "cao-pipelining",
        29
      ],
      [
        "cao-pipelining",
        33
      ],
      [
        "cao-pipelining",
        43
      ]
    ],
    "answer": "<p>Six RAW edges: LOAD→ADD and LOAD→SUB on R1; ADD→SUB and ADD→AND on R3; SUB→AND on R5; AND→STORE on R6. STORE reads R6 as data. In the grids repeated IF/ID means a hold. “end” counts the store’s unused fifth slot; its memory write finishes one cycle earlier.</p><h4>No forwarding · 21 cycles (write in 20)</h4><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th>Instruction</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th><th>11</th><th>12</th><th>13</th><th>14</th><th>15</th><th>16</th><th>17</th><th>18</th><th>19</th><th>20</th><th>21</th></tr></thead><tbody><tr><td>LOAD</td><td>IF</td><td>ID</td><td>EX</td><td>MEM</td><td>WB</td><td>–</td><td>–</td><td>–</td><td>–</td><td>–</td><td>–</td><td>–</td><td>–</td><td>–</td><td>–</td><td>–</td><td>–</td><td>–</td><td>–</td><td>–</td><td>–</td></tr><tr><td>ADD</td><td>–</td><td>IF</td><td>ID</td><td>ID</td><td>ID</td><td>ID</td><td>EX</td><td>MEM</td><td>WB</td><td>–</td><td>–</td><td>–</td><td>–</td><td>–</td><td>–</td><td>–</td><td>–</td><td>–</td><td>–</td><td>–</td><td>–</td></tr><tr><td>SUB</td><td>–</td><td>–</td><td>IF</td><td>IF</td><td>IF</td><td>IF</td><td>ID</td><td>ID</td><td>ID</td><td>ID</td><td>EX</td><td>MEM</td><td>WB</td><td>–</td><td>–</td><td>–</td><td>–</td><td>–</td><td>–</td><td>–</td><td>–</td></tr><tr><td>AND</td><td>–</td><td>–</td><td>–</td><td>–</td><td>–</td><td>–</td><td>IF</td><td>IF</td><td>IF</td><td>IF</td><td>ID</td><td>ID</td><td>ID</td><td>ID</td><td>EX</td><td>MEM</td><td>WB</td><td>–</td><td>–</td><td>–</td><td>–</td></tr><tr><td>STORE</td><td>–</td><td>–</td><td>–</td><td>–</td><td>–</td><td>–</td><td>–</td><td>–</td><td>–</td><td>–</td><td>IF</td><td>IF</td><td>IF</td><td>IF</td><td>ID</td><td>ID</td><td>ID</td><td>ID</td><td>EX</td><td>MEM</td><td>end</td></tr></tbody></table></div><p>A consumer can read only in the cycle after the producer’s WB. For example LOAD writes in 5; ADD reads in 6 and executes in 7. Each adjacent dependence delays issue by three cycles.</p><h4>Full bypass network · 10 cycles (write in 9)</h4><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th>Instruction</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th></tr></thead><tbody><tr><td>LOAD</td><td>IF</td><td>ID</td><td>EX</td><td>MEM</td><td>WB</td><td>–</td><td>–</td><td>–</td><td>–</td><td>–</td></tr><tr><td>ADD</td><td>–</td><td>IF</td><td>ID</td><td>ID</td><td>EX</td><td>MEM</td><td>WB</td><td>–</td><td>–</td><td>–</td></tr><tr><td>SUB</td><td>–</td><td>–</td><td>IF</td><td>IF</td><td>ID</td><td>EX</td><td>MEM</td><td>WB</td><td>–</td><td>–</td></tr><tr><td>AND</td><td>–</td><td>–</td><td>–</td><td>–</td><td>IF</td><td>ID</td><td>EX</td><td>MEM</td><td>WB</td><td>–</td></tr><tr><td>STORE</td><td>–</td><td>–</td><td>–</td><td>–</td><td>–</td><td>IF</td><td>ID</td><td>EX</td><td>MEM</td><td>end</td></tr></tbody></table></div><p>LOAD→ADD needs one bubble: load data arrives after MEM4 and bypasses MEM/WB→EX5. ADD→SUB, SUB→AND and AND→STORE use EX/MEM→EX; the store carries its forwarded data to MEM. ADD→AND uses MEM/WB→EX7. LOAD→SUB needs special care: SUB is in ID5 when LOAD writes back. A separate WB→ID bypass (or retained write-back value) supplies R1 despite the register-file restriction.</p><h4>If only the two named EX bypasses exist · 12 cycles (write in 11)</h4><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th>Instruction</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th><th>11</th><th>12</th></tr></thead><tbody><tr><td>LOAD</td><td>IF</td><td>ID</td><td>EX</td><td>MEM</td><td>WB</td><td>–</td><td>–</td><td>–</td><td>–</td><td>–</td><td>–</td><td>–</td></tr><tr><td>ADD</td><td>–</td><td>IF</td><td>ID</td><td>ID</td><td>EX</td><td>MEM</td><td>WB</td><td>–</td><td>–</td><td>–</td><td>–</td><td>–</td></tr><tr><td>SUB</td><td>–</td><td>–</td><td>IF</td><td>IF</td><td>ID</td><td>ID</td><td>EX</td><td>MEM</td><td>WB</td><td>–</td><td>–</td><td>–</td></tr><tr><td>AND</td><td>–</td><td>–</td><td>–</td><td>–</td><td>IF</td><td>IF</td><td>ID</td><td>ID</td><td>EX</td><td>MEM</td><td>WB</td><td>–</td></tr><tr><td>STORE</td><td>–</td><td>–</td><td>–</td><td>–</td><td>–</td><td>–</td><td>IF</td><td>IF</td><td>ID</td><td>EX</td><td>MEM</td><td>end</td></tr></tbody></table></div><p>With no WB→ID path and no split cycle, SUB must wait to read R1 in ID6 and enters EX7. SUB gets R3 by MEM/WB→EX7. AND is then in ID7 when ADD writes R3: without any retained value it too must wait to read R3 in ID8. The strict two-path schedule shown accounts for both holds.</p>",
    "runs": [
      [
        "No forwarding",
        [
          [
            "Cycle 1",
            "LOAD: IF"
          ],
          [
            "Cycle 2",
            "LOAD: ID, ADD: IF"
          ],
          [
            "Cycle 3",
            "LOAD: EX, ADD: ID, SUB: IF"
          ],
          [
            "Cycle 4",
            "LOAD: MEM, ADD: ID, SUB: IF"
          ],
          [
            "Cycle 5",
            "LOAD: WB, ADD: ID, SUB: IF"
          ],
          [
            "Cycle 6",
            "ADD: ID, SUB: IF"
          ],
          [
            "Cycle 7",
            "ADD: EX, SUB: ID, AND: IF"
          ],
          [
            "Cycle 8",
            "ADD: MEM, SUB: ID, AND: IF"
          ],
          [
            "Cycle 9",
            "ADD: WB, SUB: ID, AND: IF"
          ],
          [
            "Cycle 10",
            "SUB: ID, AND: IF"
          ],
          [
            "Cycle 11",
            "SUB: EX, AND: ID, STORE: IF"
          ],
          [
            "Cycle 12",
            "SUB: MEM, AND: ID, STORE: IF"
          ],
          [
            "Cycle 13",
            "SUB: WB, AND: ID, STORE: IF"
          ],
          [
            "Cycle 14",
            "AND: ID, STORE: IF"
          ],
          [
            "Cycle 15",
            "AND: EX, STORE: ID"
          ],
          [
            "Cycle 16",
            "AND: MEM, STORE: ID"
          ],
          [
            "Cycle 17",
            "AND: WB, STORE: ID"
          ],
          [
            "Cycle 18",
            "STORE: ID"
          ],
          [
            "Cycle 19",
            "STORE: EX"
          ],
          [
            "Cycle 20",
            "STORE: MEM"
          ],
          [
            "Cycle 21",
            "STORE: end"
          ]
        ]
      ],
      [
        "Full bypass including WB→ID",
        [
          [
            "Cycle 1",
            "LOAD: IF"
          ],
          [
            "Cycle 2",
            "LOAD: ID, ADD: IF"
          ],
          [
            "Cycle 3",
            "LOAD: EX, ADD: ID, SUB: IF"
          ],
          [
            "Cycle 4",
            "LOAD: MEM, ADD: ID, SUB: IF"
          ],
          [
            "Cycle 5",
            "LOAD: WB, ADD: EX, SUB: ID, AND: IF"
          ],
          [
            "Cycle 6",
            "ADD: MEM, SUB: EX, AND: ID, STORE: IF"
          ],
          [
            "Cycle 7",
            "ADD: WB, SUB: MEM, AND: EX, STORE: ID"
          ],
          [
            "Cycle 8",
            "SUB: WB, AND: MEM, STORE: EX"
          ],
          [
            "Cycle 9",
            "AND: WB, STORE: MEM"
          ],
          [
            "Cycle 10",
            "STORE: end"
          ]
        ]
      ],
      [
        "Only the two EX bypass paths",
        [
          [
            "Cycle 1",
            "LOAD: IF"
          ],
          [
            "Cycle 2",
            "LOAD: ID, ADD: IF"
          ],
          [
            "Cycle 3",
            "LOAD: EX, ADD: ID, SUB: IF"
          ],
          [
            "Cycle 4",
            "LOAD: MEM, ADD: ID, SUB: IF"
          ],
          [
            "Cycle 5",
            "LOAD: WB, ADD: EX, SUB: ID, AND: IF"
          ],
          [
            "Cycle 6",
            "ADD: MEM, SUB: ID, AND: IF"
          ],
          [
            "Cycle 7",
            "ADD: WB, SUB: EX, AND: ID, STORE: IF"
          ],
          [
            "Cycle 8",
            "SUB: MEM, AND: ID, STORE: IF"
          ],
          [
            "Cycle 9",
            "SUB: WB, AND: EX, STORE: ID"
          ],
          [
            "Cycle 10",
            "AND: MEM, STORE: EX"
          ],
          [
            "Cycle 11",
            "AND: WB, STORE: MEM"
          ],
          [
            "Cycle 12",
            "STORE: end"
          ]
        ]
      ]
    ],
    "scanStart": 0.42
  },
  {
    "number": "4A",
    "marks": 6,
    "page": 4,
    "paper": "cao-jul26",
    "topics": [
      "Memory organization"
    ],
    "subtopic": "Direct, eight-way and fully associative cache",
    "prompt": "A 32-bit byte address feeds a 512 KB cache with 64-byte lines and one valid bit per line. Find line count, offset, field widths and tag comparators for each mapping, plus direct-mapped tag directory size.",
    "links": [
      [
        "cao-memory",
        20
      ],
      [
        "cao-memory",
        21
      ],
      [
        "cao-memory",
        24
      ]
    ],
    "answer": "<ol><li><strong>Common quantities.</strong> 512 KiB / 64 = 8192 = 2¹³ lines. Offset = log₂64 = 6 bits.</li><li><strong>Direct mapping.</strong> Tag 13 | index 13 | offset 6. Index selects one line: one comparator. Directory = 8192 × (13+1) = 114,688 bits = 14 KiB.</li><li><strong>Eight-way.</strong> 8192/8 = 1024 sets. Tag 16 | set 10 | offset 6. Compare the selected set’s eight tags in parallel: 8 comparators.</li><li><strong>Fully associative.</strong> One set, no index. Tag 26 | offset 6. Parallel search compares all 8192 line tags: 8192 comparators.</li></ol>",
    "runs": [
      [
        "Worked calculation",
        [
          [
            "Common quantities",
            "512 KiB / 64 = 8192 = 2¹³ lines. Offset = log₂64 = 6 bits."
          ],
          [
            "Direct mapping",
            "Tag 13 | index 13 | offset 6. Index selects one line: one comparator. Directory = 8192 × (13+1) = 114,688 bits = 14 KiB."
          ],
          [
            "Eight-way",
            "8192/8 = 1024 sets. Tag 16 | set 10 | offset 6. Compare the selected set’s eight tags in parallel: 8 comparators."
          ],
          [
            "Fully associative",
            "One set, no index. Tag 26 | offset 6. Parallel search compares all 8192 line tags: 8192 comparators."
          ]
        ]
      ]
    ],
    "scanStart": 0.09
  },
  {
    "number": "4B",
    "marks": 5,
    "page": 4,
    "paper": "cao-jul26",
    "topics": [
      "Memory organization"
    ],
    "subtopic": "Content-addressable memory and interleaving",
    "prompt": "Draw and explain CAM, its argument, key and match registers and one application. Diagram high- versus low-order interleaving and explain which improves effective bandwidth.",
    "links": [
      [
        "cao-memory",
        12
      ],
      [
        "cao-memory",
        14
      ],
      [
        "cao-memory",
        33
      ],
      [
        "cao-memory",
        49
      ]
    ],
    "answer": "<p>CAM searches by content. Put the search word into argument register A and a mask into key register K. For every stored row compare all enabled bit positions in parallel. Kⱼ=1 requires equality, Kⱼ=0 ignores that bit. Match-register bit Mᵢ is set when every enabled position of row i matches. The match vector identifies candidate rows. An associative page table uses this to look up a page number quickly.</p><p>Interleaving splits memory among banks that can work on overlapping accesses. For four banks and sixteen word addresses, the address wiring gives the following diagram.</p><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th>Bank</th><th>Low-order bank bits (address mod 4)</th><th>High-order bank bits (address div 4)</th></tr></thead><tbody><tr><td>0</td><td>0, 4, 8, 12</td><td>0, 1, 2, 3</td></tr><tr><td>1</td><td>1, 5, 9, 13</td><td>4, 5, 6, 7</td></tr><tr><td>2</td><td>2, 6, 10, 14</td><td>8, 9, 10, 11</td></tr><tr><td>3</td><td>3, 7, 11, 15</td><td>12, 13, 14, 15</td></tr></tbody></table></div><p>For a sequential block, low-order interleaving spreads consecutive words over different banks, so bank access times overlap. High-order selection keeps a contiguous range in one bank and successive accesses contend there. The lecture’s four-bank refill example takes 44 cycles versus 116 for its serial organization.</p><figure class=\"cao-slide\"><a target=\"_blank\" rel=\"noopener\" href=\"cao-lectures.html?deck=cao-memory&amp;slide=12\"><img loading=\"lazy\" src=\"lectures/cao-memory/12.webp\" alt=\"Content-addressable memory and interleaving — original lecture illustration, slide 12\"></a><figcaption>Original lecture illustration · <a href=\"cao-lectures.html?deck=cao-memory&amp;slide=12\" target=\"_blank\" rel=\"noopener\">Open slide 12</a></figcaption></figure><figure class=\"cao-slide\"><a target=\"_blank\" rel=\"noopener\" href=\"cao-lectures.html?deck=cao-memory&amp;slide=49\"><img loading=\"lazy\" src=\"lectures/cao-memory/49.webp\" alt=\"Content-addressable memory and interleaving — original lecture illustration, slide 49\"></a><figcaption>Original lecture illustration · <a href=\"cao-lectures.html?deck=cao-memory&amp;slide=49\" target=\"_blank\" rel=\"noopener\">Open slide 49</a></figcaption></figure>",
    "runs": [],
    "scanStart": 0.46
  },
  {
    "number": "5A",
    "marks": 5,
    "page": 4,
    "paper": "cao-jul26",
    "topics": [
      "I/O and DMA"
    ],
    "subtopic": "DMA controller and bus handover",
    "prompt": "Draw DMA controller registers and BR/BG lines. Explain initialization, bus release, transfer, termination and burst versus cycle stealing.",
    "links": [
      [
        "cao-io-dma",
        15
      ],
      [
        "cao-io-dma",
        14
      ],
      [
        "cao-io-dma",
        16
      ],
      [
        "cao-io-dma",
        17
      ]
    ],
    "answer": "<p>The CPU programs the controller with the starting memory address (AR), transfer length in words (word-count register) and direction in the control register, then issues GO. A ready peripheral requests service. The controller asserts BR/HOLD. After completing its current bus cycle the CPU grants BG/HLDA and releases its address, data and control bus drivers. DMA now drives the address and read/write controls.</p><p>For memory → device, put AR on the address bus, assert memory read, latch the word in the data buffer, and assert I/O write when the device is ready. Disassemble the word if the port is narrower. For device → memory, use I/O read and memory write. After each transfer advance AR by one word and decrement the count. At zero release BR, return bus ownership to the CPU and signal completion by interrupt. A narrow count register requires successive blocks.</p><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th>Mode</th><th>Bus ownership and CPU wait</th><th>Timing and use</th></tr></thead><tbody><tr><td>Burst / block</td><td>Retains the bus for a block. CPU memory requests wait for the burst and long bursts can starve the CPU.</td><td>Contiguous transfers give high device throughput; bound burst length if CPU deadlines matter.</td></tr><tr><td>Cycle stealing</td><td>Grants one transfer at a time and returns the bus between grants.</td><td>Adds short delays to CPU accesses; suits a periodic stream with interleaved CPU work, provided the device rate fits available cycles.</td></tr></tbody></table></div><figure class=\"cao-slide\"><a target=\"_blank\" rel=\"noopener\" href=\"cao-lectures.html?deck=cao-io-dma&amp;slide=15\"><img loading=\"lazy\" src=\"lectures/cao-io-dma/15.webp\" alt=\"DMA controller and bus handover — original lecture illustration, slide 15\"></a><figcaption>Original lecture illustration · <a href=\"cao-lectures.html?deck=cao-io-dma&amp;slide=15\" target=\"_blank\" rel=\"noopener\">Open slide 15</a></figcaption></figure><figure class=\"cao-slide\"><a target=\"_blank\" rel=\"noopener\" href=\"cao-lectures.html?deck=cao-io-dma&amp;slide=14\"><img loading=\"lazy\" src=\"lectures/cao-io-dma/14.webp\" alt=\"DMA controller and bus handover — original lecture illustration, slide 14\"></a><figcaption>Original lecture illustration · <a href=\"cao-lectures.html?deck=cao-io-dma&amp;slide=14\" target=\"_blank\" rel=\"noopener\">Open slide 14</a></figcaption></figure>",
    "runs": [
      [
        "One DMA block",
        [
          [
            "Program the controller",
            "CPU loads starting word address A, count N and direction. Issue GO."
          ],
          [
            "Arbitrate",
            "The device is ready. DMA asserts BR; CPU completes its current bus cycle, releases the bus and asserts BG."
          ],
          [
            "Read one word",
            "For output, DMA drives address A and memory-read. The data buffer receives M[A]."
          ],
          [
            "Write to the peripheral",
            "DMA asserts I/O write as the device accepts the buffered word or its component bytes."
          ],
          [
            "Advance",
            "Address becomes A+1 and count becomes N−1. In cycle stealing release the bus; in burst mode retain it for the next word."
          ],
          [
            "Finish",
            "After N transfers the count is zero. Release the bus and raise the completion interrupt."
          ]
        ]
      ]
    ],
    "scanStart": 0.6
  },
  {
    "number": "5B",
    "marks": 6,
    "page": 4,
    "paper": "cao-jul26",
    "topics": [
      "I/O and DMA"
    ],
    "subtopic": "I/O transfer modes and 16-bit cycle stealing",
    "prompt": "Compare CPU involvement and one use for programmed I/O, interrupt I/O and DMA. A 9,600-character/s device sends 8-bit characters packed into 16-bit DMA words. A 2 MIPS CPU needs one memory access per instruction. Find slowdown.",
    "links": [
      [
        "cao-io-dma",
        11
      ],
      [
        "cao-io-dma",
        12
      ],
      [
        "cao-io-dma",
        16
      ],
      [
        "cao-io-dma",
        18
      ]
    ],
    "answer": "<div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th>Mode</th><th>CPU involvement</th><th>Example</th></tr></thead><tbody><tr><td>Programmed</td><td>Polls and copies every item</td><td>Simple device with short predictable waits</td></tr><tr><td>Interrupt</td><td>Works until notified, then handler copies data</td><td>Sporadic keyboard input</td></tr><tr><td>DMA</td><td>Programs block and handles completion; controller transfers data</td><td>Disk block or continuous high-rate stream</td></tr></tbody></table></div><ol><li><strong>Pack characters.</strong> Each 16-bit word holds two 8-bit characters. 9,600/2 = 4,800 words/s.</li><li><strong>Count stolen accesses.</strong> One stolen cycle per word gives 4,800 memory accesses/s. CPU demand = 2,000,000 accesses/s.</li><li><strong>Capacity loss.</strong> 100 × 4800/2,000,000 = 0.24%. Here 9,600 is characters/s, not bits/s.</li></ol>",
    "runs": [
      [
        "Worked calculation",
        [
          [
            "Pack characters",
            "Each 16-bit word holds two 8-bit characters. 9,600/2 = 4,800 words/s."
          ],
          [
            "Count stolen accesses",
            "One stolen cycle per word gives 4,800 memory accesses/s. CPU demand = 2,000,000 accesses/s."
          ],
          [
            "Capacity loss",
            "100 × 4800/2,000,000 = 0.24%. Here 9,600 is characters/s, not bits/s."
          ]
        ]
      ]
    ],
    "scanStart": 0.76
  },
  {
    "number": "1A",
    "marks": 7,
    "page": 1,
    "paper": "cao-jul25",
    "topics": [
      "Addressing modes"
    ],
    "subtopic": "Seven addressing modes",
    "prompt": "A two-word load starts at 200, M[201] holds its address field 500, R1=400, BR=100 and data memory follows M[x]=x+600. Determine EA and operand for direct, immediate, indirect, PC-relative, register, register-indirect and autoincrement.",
    "links": [
      [
        "cao-addressing",
        5
      ],
      [
        "cao-addressing",
        7
      ],
      [
        "cao-addressing",
        9
      ],
      [
        "cao-addressing",
        11
      ],
      [
        "cao-addressing",
        13
      ],
      [
        "cao-addressing",
        17
      ]
    ],
    "answer": "<p>PC points to 202 after fetch. Assume word addressing, so one word advances R1 by one. Each mode starts from the original state. BR is supplied but no requested mode uses it.</p><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th>Mode</th><th>Effective address</th><th>AC / update</th></tr></thead><tbody><tr><td>Direct</td><td>500</td><td>M[500] = 1100</td></tr><tr><td>Immediate</td><td>Literal</td><td>500</td></tr><tr><td>Indirect</td><td>M[500] = 1100</td><td>M[1100] = 1700</td></tr><tr><td>PC-relative</td><td>202 + 500 = 702</td><td>M[702] = 1302</td></tr><tr><td>Register</td><td>R1 (no memory EA)</td><td>400</td></tr><tr><td>Register indirect</td><td>R1 = 400</td><td>M[400] = 1000</td></tr><tr><td>Autoincrement</td><td>Use old R1 = 400</td><td>1000; then R1 ← 401</td></tr></tbody></table></div>",
    "runs": [
      [
        "Address calculations",
        [
          [
            "Direct",
            "Effective address = 500 · AC / update = M[500] = 1100"
          ],
          [
            "Immediate",
            "Effective address = Literal · AC / update = 500"
          ],
          [
            "Indirect",
            "Effective address = M[500] = 1100 · AC / update = M[1100] = 1700"
          ],
          [
            "PC-relative",
            "Effective address = 202 + 500 = 702 · AC / update = M[702] = 1302"
          ],
          [
            "Register",
            "Effective address = R1 (no memory EA) · AC / update = 400"
          ],
          [
            "Register indirect",
            "Effective address = R1 = 400 · AC / update = M[400] = 1000"
          ],
          [
            "Autoincrement",
            "Effective address = Use old R1 = 400 · AC / update = 1000; then R1 ← 401"
          ]
        ]
      ]
    ],
    "scanStart": 0.23
  },
  {
    "number": "1B",
    "marks": 1,
    "page": 1,
    "paper": "cao-jul25",
    "topics": [
      "CPU organization"
    ],
    "subtopic": "Expanding the opcode",
    "prompt": "Instructions have 32 bits and addresses have 12 bits. With 250 two-address instructions, how many one-address instructions can be formulated?",
    "links": [
      [
        "cao-cpu",
        26
      ],
      [
        "cao-cpu",
        31
      ]
    ],
    "answer": "<ol><li><strong>Count prefixes.</strong> 32 − 2 × 12 = 8 opcode bits for two-address instructions. Of 256 prefixes, 256 − 250 = 6 remain.</li><li><strong>Extend each unused prefix.</strong> A one-address instruction frees another 12 bits. 6 × 2¹² = 24,576 distinct one-address opcodes.</li></ol>",
    "runs": [
      [
        "Worked calculation",
        [
          [
            "Count prefixes",
            "32 − 2 × 12 = 8 opcode bits for two-address instructions. Of 256 prefixes, 256 − 250 = 6 remain."
          ],
          [
            "Extend each unused prefix",
            "A one-address instruction frees another 12 bits. 6 × 2¹² = 24,576 distinct one-address opcodes."
          ]
        ]
      ]
    ],
    "scanStart": 0.65
  },
  {
    "number": "2A",
    "marks": 2,
    "page": 1,
    "paper": "cao-jul25",
    "topics": [
      "Number representation"
    ],
    "subtopic": "Sixteen-bit signed representations",
    "prompt": "Represent +512 and −29 in both 16-bit sign/magnitude and two’s complement.",
    "links": [
      [
        "cao-number-systems",
        37
      ],
      [
        "cao-twos-complement",
        5
      ]
    ],
    "answer": "<ol><li><strong>Positive 512.</strong> 512 = 2⁹. Both forms are 0000 0010 0000 0000.</li><li><strong>Sign/magnitude of −29.</strong> 29 = 16+8+4+1 = 11101₂. Set only the sign bit on its padded magnitude: 1000 0000 0001 1101.</li><li><strong>Two’s complement of −29.</strong> Invert 0000 0000 0001 1101 → 1111 1111 1110 0010, then add 1 → 1111 1111 1110 0011.</li></ol>",
    "runs": [
      [
        "Worked calculation",
        [
          [
            "Positive 512",
            "512 = 2⁹. Both forms are 0000 0010 0000 0000."
          ],
          [
            "Sign/magnitude of −29",
            "29 = 16+8+4+1 = 11101₂. Set only the sign bit on its padded magnitude: 1000 0000 0001 1101."
          ],
          [
            "Two’s complement of −29",
            "Invert 0000 0000 0001 1101 → 1111 1111 1110 0010, then add 1 → 1111 1111 1110 0011."
          ]
        ]
      ]
    ],
    "scanStart": 0.71
  },
  {
    "number": "2B",
    "marks": 4,
    "page": 1,
    "paper": "cao-jul25",
    "topics": [
      "Number representation"
    ],
    "subtopic": "Eight-bit signed sums and differences",
    "prompt": "Show 8-bit two’s-complement working and decimal results for 6+13, −6+13, 6−13 and −6−13.",
    "links": [
      [
        "cao-twos-complement",
        7
      ],
      [
        "cao-twos-complement",
        10
      ]
    ],
    "answer": "<ol><li><strong>Encode operands.</strong> +6=00000110, +13=00001101. Complement and add one: −6=11111010, −13=11110011.</li><li><strong>6 + 13.</strong> 00000110 + 00001101 = 00010011 = +19.</li><li><strong>−6 + 13.</strong> 11111010 + 00001101 = 1 00000111. Drop the carry: +7.</li><li><strong>6 − 13.</strong> 00000110 + 11110011 = 11111001. Complement and add one gives magnitude 7: result −7.</li><li><strong>−6 − 13.</strong> 11111010 + 11110011 = 1 11101101. Keep the low byte: −19. All four results fit.</li></ol>",
    "runs": [
      [
        "Worked calculation",
        [
          [
            "Encode operands",
            "+6=00000110, +13=00001101. Complement and add one: −6=11111010, −13=11110011."
          ],
          [
            "6 + 13",
            "00000110 + 00001101 = 00010011 = +19."
          ],
          [
            "−6 + 13",
            "11111010 + 00001101 = 1 00000111. Drop the carry: +7."
          ],
          [
            "6 − 13",
            "00000110 + 11110011 = 11111001. Complement and add one gives magnitude 7: result −7."
          ],
          [
            "−6 − 13",
            "11111010 + 11110011 = 1 11101101. Keep the low byte: −19. All four results fit."
          ]
        ]
      ]
    ],
    "scanStart": 0.75
  },
  {
    "number": "2C",
    "marks": 2,
    "page": 1,
    "paper": "cao-jul25",
    "topics": [
      "I/O and DMA"
    ],
    "subtopic": "Polling versus interrupts",
    "prompt": "Give four differences between interrupt-driven and programmed I/O.",
    "links": [
      [
        "cao-io-dma",
        11
      ],
      [
        "cao-io-dma",
        12
      ]
    ],
    "answer": "<div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th>Aspect</th><th>Programmed I/O</th><th>Interrupt-driven I/O</th></tr></thead><tbody><tr><td>Readiness</td><td>CPU repeatedly reads a status flag</td><td>Device raises an interrupt request</td></tr><tr><td>CPU while waiting</td><td>Busy-waits in polling loop</td><td>Runs other instructions</td></tr><tr><td>Control flow</td><td>Normal polling loop branches when ready</td><td>CPU saves return state and enters a service routine</td></tr><tr><td>Overhead</td><td>A status test on every poll</td><td>Interrupt entry, service and return per event</td></tr></tbody></table></div>",
    "runs": [],
    "scanStart": 0.83
  },
  {
    "number": "3A",
    "marks": 4,
    "page": 2,
    "paper": "cao-jul25",
    "topics": [
      "Pipelining"
    ],
    "subtopic": "Three pipeline hazards",
    "prompt": "Briefly discuss the different pipeline hazards with examples.",
    "links": [
      [
        "cao-pipelining",
        26
      ],
      [
        "cao-pipelining",
        29
      ],
      [
        "cao-pipelining",
        34
      ],
      [
        "cao-pipelining",
        36
      ]
    ],
    "answer": "<div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th>Hazard</th><th>Why it occurs and example</th><th>Remedy</th></tr></thead><tbody><tr><td>Structural</td><td>Two stages need the same hardware, e.g. instruction fetch and a load share one memory port.</td><td>Serialize conflicting accesses or give them separate ports/resources.</td></tr><tr><td>Data</td><td>ADD writes R1 and the next SUB reads it (RAW). Writing before an older instruction has read its operand (WAR), or reversing two writes to the same register (WAW), also matters in machines that reorder operations.</td><td>Forward available results; interlock and stall until a missing value is ready. Schedule independent work in the gap. Preserve read/write order for name dependencies.</td></tr><tr><td>Control</td><td>A branch changes the next PC while younger instructions have already been fetched.</td><td>Stall until resolved or predict and flush the wrong path. Earlier resolution reduces the penalty.</td></tr></tbody></table></div>",
    "runs": [],
    "scanStart": 0.13
  },
  {
    "number": "3B",
    "marks": 4,
    "page": 2,
    "paper": "cao-jul25",
    "topics": [
      "I/O and DMA"
    ],
    "subtopic": "Operation of a DMA controller",
    "prompt": "Explain the detailed working of the DMA controller with a neat diagram.",
    "links": [
      [
        "cao-io-dma",
        15
      ],
      [
        "cao-io-dma",
        14
      ],
      [
        "cao-io-dma",
        16
      ]
    ],
    "answer": "<p>The CPU programs the controller with the starting memory address (AR), transfer length in words (word-count register) and direction in the control register, then issues GO. A ready peripheral requests service. The controller asserts BR/HOLD. After completing its current bus cycle the CPU grants BG/HLDA and releases its address, data and control bus drivers. DMA now drives the address and read/write controls.</p><p>For memory → device, put AR on the address bus, assert memory read, latch the word in the data buffer, and assert I/O write when the device is ready. Disassemble the word if the port is narrower. For device → memory, use I/O read and memory write. After each transfer advance AR by one word and decrement the count. At zero release BR, return bus ownership to the CPU and signal completion by interrupt. A narrow count register requires successive blocks.</p><figure class=\"cao-slide\"><a target=\"_blank\" rel=\"noopener\" href=\"cao-lectures.html?deck=cao-io-dma&amp;slide=15\"><img loading=\"lazy\" src=\"lectures/cao-io-dma/15.webp\" alt=\"Operation of a DMA controller — original lecture illustration, slide 15\"></a><figcaption>Original lecture illustration · <a href=\"cao-lectures.html?deck=cao-io-dma&amp;slide=15\" target=\"_blank\" rel=\"noopener\">Open slide 15</a></figcaption></figure><figure class=\"cao-slide\"><a target=\"_blank\" rel=\"noopener\" href=\"cao-lectures.html?deck=cao-io-dma&amp;slide=14\"><img loading=\"lazy\" src=\"lectures/cao-io-dma/14.webp\" alt=\"Operation of a DMA controller — original lecture illustration, slide 14\"></a><figcaption>Original lecture illustration · <a href=\"cao-lectures.html?deck=cao-io-dma&amp;slide=14\" target=\"_blank\" rel=\"noopener\">Open slide 14</a></figcaption></figure>",
    "runs": [
      [
        "One DMA block",
        [
          [
            "Program the controller",
            "CPU loads starting word address A, count N and direction. Issue GO."
          ],
          [
            "Arbitrate",
            "The device is ready. DMA asserts BR; CPU completes its current bus cycle, releases the bus and asserts BG."
          ],
          [
            "Read one word",
            "For output, DMA drives address A and memory-read. The data buffer receives M[A]."
          ],
          [
            "Write to the peripheral",
            "DMA asserts I/O write as the device accepts the buffered word or its component bytes."
          ],
          [
            "Advance",
            "Address becomes A+1 and count becomes N−1. In cycle stealing release the bus; in burst mode retain it for the next word."
          ],
          [
            "Finish",
            "After N transfers the count is zero. Release the bus and raise the completion interrupt."
          ]
        ]
      ]
    ],
    "scanStart": 0.15
  },
  {
    "number": "4A",
    "marks": 6,
    "page": 2,
    "paper": "cao-jul25",
    "topics": [
      "Pipelining"
    ],
    "subtopic": "Pipeline timing for 1,000 tasks",
    "prompt": "Four phases take 60, 50, 90 and 80 ns with a 10 ns latch. Find cycle time, sequential time per task, speedup, both times for 1,000 tasks and throughput.",
    "links": [
      [
        "cao-pipelining",
        11
      ],
      [
        "cao-pipelining",
        12
      ],
      [
        "cao-pipelining",
        42
      ]
    ],
    "answer": "<div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th>Quantity</th><th>Working and result</th></tr></thead><tbody><tr><td>Pipeline clock</td><td>max(60,50,90,80) + 10 = 100 ns.</td></tr><tr><td>Sequential time</td><td>60 + 50 + 90 + 80 = 280 ns per task.</td></tr><tr><td>Pipeline batch</td><td>(1000 + 4 − 1) × 100 = 100,300 ns.</td></tr><tr><td>Sequential batch</td><td>1000 × 280 = 280,000 ns.</td></tr><tr><td>Speedup</td><td>Batch: 280,000/100,300 ≈ 2.792×. Limiting speedup: 280/100 = 2.8×.</td></tr><tr><td>Throughput</td><td>Steady state = 1/100 ns = 10 million tasks/s. Batch = 1000/100,300 ns ≈ 9.97 million/s.</td></tr></tbody></table></div>",
    "runs": [
      [
        "Timing calculation",
        [
          [
            "Pipeline clock",
            "Working and result = max(60,50,90,80) + 10 = 100 ns."
          ],
          [
            "Sequential time",
            "Working and result = 60 + 50 + 90 + 80 = 280 ns per task."
          ],
          [
            "Pipeline batch",
            "Working and result = (1000 + 4 − 1) × 100 = 100,300 ns."
          ],
          [
            "Sequential batch",
            "Working and result = 1000 × 280 = 280,000 ns."
          ],
          [
            "Speedup",
            "Working and result = Batch: 280,000/100,300 ≈ 2.792×. Limiting speedup: 280/100 = 2.8×."
          ],
          [
            "Throughput",
            "Working and result = Steady state = 1/100 ns = 10 million tasks/s. Batch = 1000/100,300 ns ≈ 9.97 million/s."
          ]
        ]
      ]
    ],
    "scanStart": 0.19
  },
  {
    "number": "4B",
    "marks": 2,
    "page": 2,
    "paper": "cao-jul25",
    "topics": [
      "Memory organization"
    ],
    "subtopic": "Read-only average access time",
    "prompt": "Read hits are 60%, cache takes 30 ns and main memory 100 ns. Half of operations are reads. Find average access time for a read.",
    "links": [
      [
        "cao-memory",
        18
      ],
      [
        "cao-memory",
        47
      ]
    ],
    "answer": "<ol><li><strong>Read paths.</strong> Hit costs 30 ns; miss costs 30 + 100 = 130 ns for serial lookup.</li><li><strong>Conditional average.</strong> 0.60 × 30 + 0.40 × 130 = 70 ns per read. The 50% read fraction would matter for a combined read/write average only.</li></ol>",
    "runs": [
      [
        "Worked calculation",
        [
          [
            "Read paths",
            "Hit costs 30 ns; miss costs 30 + 100 = 130 ns for serial lookup."
          ],
          [
            "Conditional average",
            "0.60 × 30 + 0.40 × 130 = 70 ns per read. The 50% read fraction would matter for a combined read/write average only."
          ]
        ]
      ]
    ],
    "scanStart": 0.32
  },
  {
    "number": "5A",
    "marks": 5,
    "page": 2,
    "paper": "cao-jul25",
    "topics": [
      "Memory organization"
    ],
    "subtopic": "Word-addressed direct cache",
    "prompt": "Main memory is 64K × 16. A direct cache holds 1K words in four-word blocks. Find tag, index, block and word fields, bits per cache word, cache size and number of blocks.",
    "links": [
      [
        "cao-memory",
        21
      ],
      [
        "cao-memory",
        22
      ],
      [
        "cao-memory",
        48
      ]
    ],
    "answer": "<ol><li><strong>Address space.</strong> 64K words = 2¹⁶ word addresses. Each block holds 4 words: 2 offset bits, 14 bits for the main-memory block number.</li><li><strong>Select a line.</strong> 1K/4 = 256 cache lines ⇒ 8 line-index bits. Tag = 14 − 8 = 6. Address = tag 6 | index 8 | word 2. In the alternative lecture notation the 10-bit cache-word index comprises block 8 + word 2.</li><li><strong>Capacity.</strong> Each data word is 16 bits; each line holds 4 × 16 = 64 data bits plus one shared 6-bit tag. Data size = 1024 × 16 = 16,384 bits (2 KiB).</li><li><strong>Include tag storage.</strong> 256 × (64+6) = 17,920 bits = 2,240 bytes including tags. If a valid bit per line is assumed, add 256 bits.</li></ol>",
    "runs": [
      [
        "Worked calculation",
        [
          [
            "Address space",
            "64K words = 2¹⁶ word addresses. Each block holds 4 words: 2 offset bits, 14 bits for the main-memory block number."
          ],
          [
            "Select a line",
            "1K/4 = 256 cache lines ⇒ 8 line-index bits. Tag = 14 − 8 = 6. Address = tag 6 | index 8 | word 2. In the alternative lecture notation the 10-bit cache-word index comprises block 8 + word 2."
          ],
          [
            "Capacity",
            "Each data word is 16 bits; each line holds 4 × 16 = 64 data bits plus one shared 6-bit tag. Data size = 1024 × 16 = 16,384 bits (2 KiB)."
          ],
          [
            "Include tag storage",
            "256 × (64+6) = 17,920 bits = 2,240 bytes including tags. If a valid bit per line is assumed, add 256 bits."
          ]
        ]
      ]
    ],
    "scanStart": 0.4
  },
  {
    "number": "5B",
    "marks": 3,
    "page": 2,
    "paper": "cao-jul25",
    "topics": [
      "Memory organization"
    ],
    "subtopic": "RAM expansion and chip selection",
    "prompt": "Build 2,048 bytes from 128 × 8 RAM chips. Find chip count, total address lines, shared lines and the chip-select decoder size.",
    "links": [
      [
        "cao-memory",
        8
      ],
      [
        "cao-memory",
        9
      ],
      [
        "cao-memory",
        41
      ]
    ],
    "answer": "<ol><li><strong>Chips.</strong> Each chip holds 128 bytes. 2048/128 = 16 chips, linked to the same 8-bit data bus.</li><li><strong>Address bus.</strong> 2,048 = 2¹¹ needs 11 address lines. A0–A6 go to all chips to select one of 128 internal locations.</li><li><strong>Decode chip select.</strong> A7–A10 (4 lines) feed one 4-to-16 decoder. Each output enables one chip, avoiding multiple active outputs.</li></ol><figure class=\"cao-slide\"><a target=\"_blank\" rel=\"noopener\" href=\"cao-lectures.html?deck=cao-memory&amp;slide=8\"><img loading=\"lazy\" src=\"lectures/cao-memory/8.webp\" alt=\"RAM expansion and chip selection — original lecture illustration, slide 8\"></a><figcaption>Original lecture illustration · <a href=\"cao-lectures.html?deck=cao-memory&amp;slide=8\" target=\"_blank\" rel=\"noopener\">Open slide 8</a></figcaption></figure>",
    "runs": [
      [
        "Worked calculation",
        [
          [
            "Chips",
            "Each chip holds 128 bytes. 2048/128 = 16 chips, linked to the same 8-bit data bus."
          ],
          [
            "Address bus",
            "2,048 = 2¹¹ needs 11 address lines. A0–A6 go to all chips to select one of 128 internal locations."
          ],
          [
            "Decode chip select",
            "A7–A10 (4 lines) feed one 4-to-16 decoder. Each output enables one chip, avoiding multiple active outputs."
          ]
        ]
      ]
    ],
    "scanStart": 0.52
  },
  {
    "number": "6",
    "marks": 8,
    "page": 2,
    "paper": "cao-jul25",
    "topics": [
      "CPU organization"
    ],
    "subtopic": "Four instruction formats for an expression",
    "prompt": "Write three-, two-, one- and zero-address programs for X = (A−B+C×(D×E−F))/(G+H×K).",
    "links": [
      [
        "cao-cpu",
        32
      ],
      [
        "cao-cpu",
        33
      ],
      [
        "cao-cpu",
        34
      ],
      [
        "cao-cpu",
        35
      ]
    ],
    "answer": "<p>Use destination-first notation. Three-address pseudocode follows the lecture’s general-register notation for named operands. On a load/store machine, first load memory variables into registers and store the final result. For stack SUB and DIV, pop the right operand first. Assume G+H×K is nonzero.</p><h4>Three addresses</h4><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th>Instruction</th><th>State after execution</th></tr></thead><tbody><tr><td>SUB R1,A,B</td><td>R1 = A−B</td></tr><tr><td>MUL R2,D,E</td><td>R2 = D×E</td></tr><tr><td>SUB R2,R2,F</td><td>R2 = D×E−F</td></tr><tr><td>MUL R2,C,R2</td><td>R2 = C×(D×E−F)</td></tr><tr><td>ADD R1,R1,R2</td><td>R1 = numerator</td></tr><tr><td>MUL R2,H,K</td><td>R2 = H×K</td></tr><tr><td>ADD R2,G,R2</td><td>R2 = denominator</td></tr><tr><td>DIV X,R1,R2</td><td>X = numerator / denominator</td></tr></tbody></table></div><h4>Two addresses</h4><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th>Instruction</th><th>State after execution</th></tr></thead><tbody><tr><td>MOV R1,A</td><td>R1 = A</td></tr><tr><td>SUB R1,B</td><td>R1 = A−B</td></tr><tr><td>MOV R2,D</td><td>R2 = D</td></tr><tr><td>MUL R2,E</td><td>R2 = D×E</td></tr><tr><td>SUB R2,F</td><td>R2 = D×E−F</td></tr><tr><td>MUL R2,C</td><td>R2 = C×(D×E−F)</td></tr><tr><td>ADD R1,R2</td><td>R1 = numerator</td></tr><tr><td>MOV R2,H</td><td>R2 = H</td></tr><tr><td>MUL R2,K</td><td>R2 = H×K</td></tr><tr><td>ADD R2,G</td><td>R2 = denominator</td></tr><tr><td>DIV R1,R2</td><td>R1 = quotient</td></tr><tr><td>MOV X,R1</td><td>Store X</td></tr></tbody></table></div><h4>One address</h4><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th>Instruction</th><th>State after execution</th></tr></thead><tbody><tr><td>LOAD D</td><td>AC = D</td></tr><tr><td>MUL E</td><td>AC = D×E</td></tr><tr><td>SUB F</td><td>AC = D×E−F</td></tr><tr><td>MUL C</td><td>AC = C×(D×E−F)</td></tr><tr><td>STORE T</td><td>Save term in T</td></tr><tr><td>LOAD A</td><td>AC = A</td></tr><tr><td>SUB B</td><td>AC = A−B</td></tr><tr><td>ADD T</td><td>AC = numerator</td></tr><tr><td>STORE N</td><td>Save numerator</td></tr><tr><td>LOAD H</td><td>AC = H</td></tr><tr><td>MUL K</td><td>AC = H×K</td></tr><tr><td>ADD G</td><td>AC = denominator</td></tr><tr><td>STORE T</td><td>Save denominator</td></tr><tr><td>LOAD N</td><td>AC = numerator</td></tr><tr><td>DIV T</td><td>AC = N/T</td></tr><tr><td>STORE X</td><td>Store quotient</td></tr></tbody></table></div><h4>Zero addresses</h4><div class=\"trace-table-wrap\"><table class=\"solution-table\"><thead><tr><th>Instruction</th><th>State after execution</th></tr></thead><tbody><tr><td>PUSH A</td><td>Stack bottom → top: A</td></tr><tr><td>PUSH B</td><td>Stack bottom → top: A, B</td></tr><tr><td>SUB</td><td>Stack bottom → top: (A−B)</td></tr><tr><td>PUSH C</td><td>Stack bottom → top: (A−B), C</td></tr><tr><td>PUSH D</td><td>Stack bottom → top: (A−B), C, D</td></tr><tr><td>PUSH E</td><td>Stack bottom → top: (A−B), C, D, E</td></tr><tr><td>MUL</td><td>Stack bottom → top: (A−B), C, (D×E)</td></tr><tr><td>PUSH F</td><td>Stack bottom → top: (A−B), C, (D×E), F</td></tr><tr><td>SUB</td><td>Stack bottom → top: (A−B), C, ((D×E)−F)</td></tr><tr><td>MUL</td><td>Stack bottom → top: (A−B), (C×((D×E)−F))</td></tr><tr><td>ADD</td><td>Stack bottom → top: ((A−B)+(C×((D×E)−F)))</td></tr><tr><td>PUSH G</td><td>Stack bottom → top: ((A−B)+(C×((D×E)−F))), G</td></tr><tr><td>PUSH H</td><td>Stack bottom → top: ((A−B)+(C×((D×E)−F))), G, H</td></tr><tr><td>PUSH K</td><td>Stack bottom → top: ((A−B)+(C×((D×E)−F))), G, H, K</td></tr><tr><td>MUL</td><td>Stack bottom → top: ((A−B)+(C×((D×E)−F))), G, (H×K)</td></tr><tr><td>ADD</td><td>Stack bottom → top: ((A−B)+(C×((D×E)−F))), (G+(H×K))</td></tr><tr><td>DIV</td><td>Stack bottom → top: (((A−B)+(C×((D×E)−F)))/(G+(H×K)))</td></tr><tr><td>POP X</td><td>Result stored at X; stack empty.</td></tr></tbody></table></div>",
    "runs": [
      [
        "Three addresses",
        [
          [
            "SUB R1,A,B",
            "R1 = A−B"
          ],
          [
            "MUL R2,D,E",
            "R2 = D×E"
          ],
          [
            "SUB R2,R2,F",
            "R2 = D×E−F"
          ],
          [
            "MUL R2,C,R2",
            "R2 = C×(D×E−F)"
          ],
          [
            "ADD R1,R1,R2",
            "R1 = numerator"
          ],
          [
            "MUL R2,H,K",
            "R2 = H×K"
          ],
          [
            "ADD R2,G,R2",
            "R2 = denominator"
          ],
          [
            "DIV X,R1,R2",
            "X = numerator / denominator"
          ]
        ]
      ],
      [
        "Two addresses",
        [
          [
            "MOV R1,A",
            "R1 = A"
          ],
          [
            "SUB R1,B",
            "R1 = A−B"
          ],
          [
            "MOV R2,D",
            "R2 = D"
          ],
          [
            "MUL R2,E",
            "R2 = D×E"
          ],
          [
            "SUB R2,F",
            "R2 = D×E−F"
          ],
          [
            "MUL R2,C",
            "R2 = C×(D×E−F)"
          ],
          [
            "ADD R1,R2",
            "R1 = numerator"
          ],
          [
            "MOV R2,H",
            "R2 = H"
          ],
          [
            "MUL R2,K",
            "R2 = H×K"
          ],
          [
            "ADD R2,G",
            "R2 = denominator"
          ],
          [
            "DIV R1,R2",
            "R1 = quotient"
          ],
          [
            "MOV X,R1",
            "Store X"
          ]
        ]
      ],
      [
        "One address",
        [
          [
            "LOAD D",
            "AC = D"
          ],
          [
            "MUL E",
            "AC = D×E"
          ],
          [
            "SUB F",
            "AC = D×E−F"
          ],
          [
            "MUL C",
            "AC = C×(D×E−F)"
          ],
          [
            "STORE T",
            "Save term in T"
          ],
          [
            "LOAD A",
            "AC = A"
          ],
          [
            "SUB B",
            "AC = A−B"
          ],
          [
            "ADD T",
            "AC = numerator"
          ],
          [
            "STORE N",
            "Save numerator"
          ],
          [
            "LOAD H",
            "AC = H"
          ],
          [
            "MUL K",
            "AC = H×K"
          ],
          [
            "ADD G",
            "AC = denominator"
          ],
          [
            "STORE T",
            "Save denominator"
          ],
          [
            "LOAD N",
            "AC = numerator"
          ],
          [
            "DIV T",
            "AC = N/T"
          ],
          [
            "STORE X",
            "Store quotient"
          ]
        ]
      ],
      [
        "Zero addresses",
        [
          [
            "PUSH A",
            "Stack bottom → top: A"
          ],
          [
            "PUSH B",
            "Stack bottom → top: A, B"
          ],
          [
            "SUB",
            "Stack bottom → top: (A−B)"
          ],
          [
            "PUSH C",
            "Stack bottom → top: (A−B), C"
          ],
          [
            "PUSH D",
            "Stack bottom → top: (A−B), C, D"
          ],
          [
            "PUSH E",
            "Stack bottom → top: (A−B), C, D, E"
          ],
          [
            "MUL",
            "Stack bottom → top: (A−B), C, (D×E)"
          ],
          [
            "PUSH F",
            "Stack bottom → top: (A−B), C, (D×E), F"
          ],
          [
            "SUB",
            "Stack bottom → top: (A−B), C, ((D×E)−F)"
          ],
          [
            "MUL",
            "Stack bottom → top: (A−B), (C×((D×E)−F))"
          ],
          [
            "ADD",
            "Stack bottom → top: ((A−B)+(C×((D×E)−F)))"
          ],
          [
            "PUSH G",
            "Stack bottom → top: ((A−B)+(C×((D×E)−F))), G"
          ],
          [
            "PUSH H",
            "Stack bottom → top: ((A−B)+(C×((D×E)−F))), G, H"
          ],
          [
            "PUSH K",
            "Stack bottom → top: ((A−B)+(C×((D×E)−F))), G, H, K"
          ],
          [
            "MUL",
            "Stack bottom → top: ((A−B)+(C×((D×E)−F))), G, (H×K)"
          ],
          [
            "ADD",
            "Stack bottom → top: ((A−B)+(C×((D×E)−F))), (G+(H×K))"
          ],
          [
            "DIV",
            "Stack bottom → top: (((A−B)+(C×((D×E)−F)))/(G+(H×K)))"
          ],
          [
            "POP X",
            "Result stored at X; stack empty."
          ]
        ]
      ]
    ],
    "scanStart": 0.65
  }
];

const questions = caoEntries.map((entry,order) => ({
  ...entry, id:entry.paper+'-'+entry.number, paper:papers.find(p=>p.id === entry.paper),
  lastPage:entry.page, refs:entry.links.map(([deck,page])=>deck+' · '+page), data:'', order
}));
const solutions = Object.fromEntries(questions.map(q=>[q.id,q.answer]));
const slideReferences = {};
const questionLectureSlides = Object.fromEntries(questions.map(q=>[q.id,q.links.map(([deck,page])=>{
  const key = deck+'-'+page;
  slideReferences[key] = [deck,page,deck.slice(4).replaceAll('-',' ')];
  return key;
})]));
