const diagramCatalog = [
  {
    "id": "cao-introduction-5",
    "deck": "cao-introduction",
    "slide": 5,
    "type": "Diagram",
    "title": "A computer’s functional units",
    "context": "Follow program instructions and data between the processor, memory and input/output."
  },
  {
    "id": "cao-introduction-9",
    "deck": "cao-introduction",
    "slide": 9,
    "type": "Diagram",
    "title": "CPU, memory, storage and peripherals",
    "context": "Locate each part of a complete computer system and distinguish working memory from persistent storage."
  },
  {
    "id": "cao-number-systems-2",
    "deck": "cao-number-systems",
    "slide": 2,
    "type": "Table",
    "title": "Positional number systems",
    "context": "Compare the radix and available digits for decimal, binary, octal and hexadecimal."
  },
  {
    "id": "cao-number-systems-17",
    "deck": "cao-number-systems",
    "slide": 17,
    "type": "Table",
    "title": "Repeated division for integer conversion",
    "context": "Read the remainders upward to recover the binary representation of 239."
  },
  {
    "id": "cao-number-systems-19",
    "deck": "cao-number-systems",
    "slide": 19,
    "type": "Table",
    "title": "Repeated multiplication for fractional conversion",
    "context": "Read successive integer parts downward to construct the binary fraction."
  },
  {
    "id": "cao-number-systems-29",
    "deck": "cao-number-systems",
    "slide": 29,
    "type": "Diagram",
    "title": "Hexadecimal to octal via binary",
    "context": "Regroup the same bit string into sets of four and three without changing its value."
  },
  {
    "id": "cao-number-systems-36",
    "deck": "cao-number-systems",
    "slide": 36,
    "type": "Table",
    "title": "Signed number encodings",
    "context": "Compare representations of the same values across signed encoding conventions."
  },
  {
    "id": "cao-floating-point-3",
    "deck": "cao-floating-point",
    "slide": 3,
    "type": "Diagram",
    "title": "IEEE 754 single-precision layout",
    "context": "Identify the sign, biased exponent and fraction fields of a 32-bit word."
  },
  {
    "id": "cao-floating-point-4",
    "deck": "cao-floating-point",
    "slide": 4,
    "type": "Diagram",
    "title": "IEEE 754 double-precision layout",
    "context": "Compare the 64-bit field boundaries with the single-precision format."
  },
  {
    "id": "cao-floating-point-8",
    "deck": "cao-floating-point",
    "slide": 8,
    "type": "Table",
    "title": "IEEE 754 special values",
    "context": "Decode zero, subnormal numbers, infinity and NaN from the exponent and fraction patterns."
  },
  {
    "id": "cao-twos-complement-5",
    "deck": "cao-twos-complement",
    "slide": 5,
    "type": "Diagram",
    "title": "Two’s-complement number wheel",
    "context": "Trace the signed sequence around the wraparound boundary and locate the single zero."
  },
  {
    "id": "cao-twos-complement-6",
    "deck": "cao-twos-complement",
    "slide": 6,
    "type": "Table",
    "title": "Binary signed-integer representations",
    "context": "Compare the bit patterns for positive and negative values under each convention."
  },
  {
    "id": "cao-twos-complement-10",
    "deck": "cao-twos-complement",
    "slide": 10,
    "type": "Table",
    "title": "Two’s-complement arithmetic examples",
    "context": "Follow the aligned operands and retained result bits for addition and subtraction."
  },
  {
    "id": "cao-twos-complement-13",
    "deck": "cao-twos-complement",
    "slide": 13,
    "type": "Diagram",
    "title": "Sign extension",
    "context": "See how copying the sign bit into new high-order positions preserves the signed value."
  },
  {
    "id": "cao-twos-complement-16",
    "deck": "cao-twos-complement",
    "slide": 16,
    "type": "Diagram",
    "title": "Byte and word addressing",
    "context": "Relate byte locations to word boundaries in the 32-bit organization."
  },
  {
    "id": "cao-twos-complement-19",
    "deck": "cao-twos-complement",
    "slide": 19,
    "type": "Diagram",
    "title": "Big-endian and little-endian storage",
    "context": "Track which byte of a multibyte word occupies the lowest memory address."
  },
  {
    "id": "cao-logic-gates-8",
    "deck": "cao-logic-gates",
    "slide": 8,
    "type": "Table",
    "title": "AND and OR gate symbols and truth tables",
    "context": "Match each gate symbol and algebraic expression to its input/output combinations."
  },
  {
    "id": "cao-logic-gates-9",
    "deck": "cao-logic-gates",
    "slide": 9,
    "type": "Table",
    "title": "Inverter and buffer",
    "context": "Compare complemented and unchanged outputs for one input bit."
  },
  {
    "id": "cao-logic-gates-10",
    "deck": "cao-logic-gates",
    "slide": 10,
    "type": "Table",
    "title": "NAND and NOR gates",
    "context": "Use the output bubble to interpret the complemented AND and OR truth tables."
  },
  {
    "id": "cao-logic-gates-11",
    "deck": "cao-logic-gates",
    "slide": 11,
    "type": "Table",
    "title": "XOR and XNOR gates",
    "context": "Compare the outputs for equal versus unequal input bits."
  },
  {
    "id": "cao-logic-gates-19",
    "deck": "cao-logic-gates",
    "slide": 19,
    "type": "Diagram",
    "title": "From Boolean expression to gate network",
    "context": "Connect a symbolic function to its logic circuit and truth table."
  },
  {
    "id": "cao-logic-gates-21",
    "deck": "cao-logic-gates",
    "slide": 21,
    "type": "Table",
    "title": "Boolean identities",
    "context": "Use the paired identities to simplify expressions before drawing a gate network."
  },
  {
    "id": "cao-logic-gates-25",
    "deck": "cao-logic-gates",
    "slide": 25,
    "type": "Diagram",
    "title": "Gate equivalents under De Morgan’s laws",
    "context": "Follow how inverting the inputs changes AND into OR and vice versa."
  },
  {
    "id": "cao-logic-gates-31",
    "deck": "cao-logic-gates",
    "slide": 31,
    "type": "Diagram",
    "title": "Two-, three- and four-variable Karnaugh maps",
    "context": "Use the Gray-code ordering to locate neighboring minterms."
  },
  {
    "id": "cao-logic-gates-35",
    "deck": "cao-logic-gates",
    "slide": 35,
    "type": "Diagram",
    "title": "Three-variable K-map grouping",
    "context": "Read the product term contributed by each completed grouping of ones."
  },
  {
    "id": "cao-logic-gates-38",
    "deck": "cao-logic-gates",
    "slide": 38,
    "type": "Diagram",
    "title": "Four-variable K-map simplification",
    "context": "Follow the marked groups from adjacent cells to a reduced sum of products."
  },
  {
    "id": "cao-logic-gates-50",
    "deck": "cao-logic-gates",
    "slide": 50,
    "type": "Diagram",
    "title": "Product-of-sums K-map",
    "context": "Group zeros and read the sum term contributed by each group."
  },
  {
    "id": "cao-logic-gates-71",
    "deck": "cao-logic-gates",
    "slide": 71,
    "type": "Diagram",
    "title": "Five-variable reflection map",
    "context": "Follow the completed loops across the reflected halves of the five-variable map."
  },
  {
    "id": "cao-logic-gates-76",
    "deck": "cao-logic-gates",
    "slide": 76,
    "type": "Diagram",
    "title": "Five-variable overlay map",
    "context": "Identify cells that can be combined between layers of a five-variable map."
  },
  {
    "id": "cao-logic-gates-80",
    "deck": "cao-logic-gates",
    "slide": 80,
    "type": "Diagram",
    "title": "Using don’t-care cells",
    "context": "Use optional cells to enlarge a group and eliminate literals."
  },
  {
    "id": "cao-logic-gates-84",
    "deck": "cao-logic-gates",
    "slide": 84,
    "type": "Diagram",
    "title": "Half-adder circuit and truth table",
    "context": "Trace the XOR path for sum and the AND path for carry."
  },
  {
    "id": "cao-logic-gates-85",
    "deck": "cao-logic-gates",
    "slide": 85,
    "type": "Diagram",
    "title": "Full-adder circuit and truth table",
    "context": "Follow all three inputs through the sum and carry-out networks."
  },
  {
    "id": "cao-five-variable-kmap-2",
    "deck": "cao-five-variable-kmap",
    "slide": 2,
    "type": "Diagram",
    "title": "Minterm assignments on a reflection map",
    "context": "Locate five-variable minterms by their reflected position before forming groups."
  },
  {
    "id": "cao-five-variable-kmap-5",
    "deck": "cao-five-variable-kmap",
    "slide": 5,
    "type": "Diagram",
    "title": "Worked overlay-map grouping",
    "context": "Compare the highlighted groups on the two layers with the resulting implicants."
  },
  {
    "id": "cao-flip-flops-4",
    "deck": "cao-flip-flops",
    "slide": 4,
    "type": "Table",
    "title": "Flip-flop versus latch",
    "context": "Compare clock sensitivity and the conditions under which stored state changes."
  },
  {
    "id": "cao-flip-flops-6",
    "deck": "cao-flip-flops",
    "slide": 6,
    "type": "Diagram",
    "title": "SR storage circuit and state tables",
    "context": "Relate set, reset and the forbidden combination to the next state."
  },
  {
    "id": "cao-flip-flops-7",
    "deck": "cao-flip-flops",
    "slide": 7,
    "type": "Diagram",
    "title": "JK flip-flop and characteristic table",
    "context": "Trace the feedback that turns the both-high input into a toggle."
  },
  {
    "id": "cao-flip-flops-8",
    "deck": "cao-flip-flops",
    "slide": 8,
    "type": "Table",
    "title": "JK excitation table",
    "context": "Work backward from present and desired next state to permissible J and K inputs."
  },
  {
    "id": "cao-flip-flops-9",
    "deck": "cao-flip-flops",
    "slide": 9,
    "type": "Diagram",
    "title": "D flip-flop implementation",
    "context": "Follow the data and complemented data inputs into the storage element."
  },
  {
    "id": "cao-flip-flops-10",
    "deck": "cao-flip-flops",
    "slide": 10,
    "type": "Table",
    "title": "D characteristic and excitation tables",
    "context": "Relate the requested next state directly to the D input."
  },
  {
    "id": "cao-flip-flops-11",
    "deck": "cao-flip-flops",
    "slide": 11,
    "type": "Diagram",
    "title": "T flip-flop implementation",
    "context": "Trace hold and toggle behavior through the circuit and state table."
  },
  {
    "id": "cao-flip-flops-12",
    "deck": "cao-flip-flops",
    "slide": 12,
    "type": "Table",
    "title": "T characteristic and excitation tables",
    "context": "Determine whether a transition needs a toggle or a hold."
  },
  {
    "id": "cao-multiplexer-4",
    "deck": "cao-multiplexer",
    "slide": 4,
    "type": "Diagram",
    "title": "2-to-1 multiplexer",
    "context": "Read the select table and trace the enabled input through the AND–OR network."
  },
  {
    "id": "cao-multiplexer-6",
    "deck": "cao-multiplexer",
    "slide": 6,
    "type": "Diagram",
    "title": "4-to-1 multiplexer",
    "context": "Match the two select bits to one of four data paths."
  },
  {
    "id": "cao-multiplexer-8",
    "deck": "cao-multiplexer",
    "slide": 8,
    "type": "Diagram",
    "title": "8-to-1 multiplexer",
    "context": "Relate the three-bit select code to the active input and gate network."
  },
  {
    "id": "cao-multiplexer-10",
    "deck": "cao-multiplexer",
    "slide": 10,
    "type": "Diagram",
    "title": "Building an 8-to-1 mux in two levels",
    "context": "Follow the two 4-to-1 outputs into the final 2-to-1 selector."
  },
  {
    "id": "cao-multiplexer-12",
    "deck": "cao-multiplexer",
    "slide": 12,
    "type": "Diagram",
    "title": "16-to-1 multiplexer",
    "context": "Match the four selection inputs to the sixteen data-input combinations."
  },
  {
    "id": "cao-multiplexer-14",
    "deck": "cao-multiplexer",
    "slide": 14,
    "type": "Diagram",
    "title": "Cascaded 16-to-1 multiplexer",
    "context": "Divide selection between two eight-input banks and the final two-input selector."
  },
  {
    "id": "cao-multiplexer-17",
    "deck": "cao-multiplexer",
    "slide": 17,
    "type": "Diagram",
    "title": "1-to-2 demultiplexer",
    "context": "Follow the single data input to the output enabled by the select line."
  },
  {
    "id": "cao-multiplexer-19",
    "deck": "cao-multiplexer",
    "slide": 19,
    "type": "Diagram",
    "title": "1-to-4 demultiplexer",
    "context": "Use two select bits to route the input to one of four outputs."
  },
  {
    "id": "cao-multiplexer-21",
    "deck": "cao-multiplexer",
    "slide": 21,
    "type": "Diagram",
    "title": "1-to-8 demultiplexer",
    "context": "Connect the selection table to the individual gated outputs."
  },
  {
    "id": "cao-multiplexer-23",
    "deck": "cao-multiplexer",
    "slide": 23,
    "type": "Diagram",
    "title": "Cascading demultiplexers for eight outputs",
    "context": "Trace the bank-select signal and the selection within each bank."
  },
  {
    "id": "cao-multiplexer-27",
    "deck": "cao-multiplexer",
    "slide": 27,
    "type": "Diagram",
    "title": "Cascading demultiplexers for sixteen outputs",
    "context": "Follow the first split into the two eight-output branches."
  },
  {
    "id": "cao-decoder-4",
    "deck": "cao-decoder",
    "slide": 4,
    "type": "Diagram",
    "title": "2-to-4 decoder",
    "context": "Match each input code to the single asserted output and its minterm."
  },
  {
    "id": "cao-decoder-6",
    "deck": "cao-decoder",
    "slide": 6,
    "type": "Diagram",
    "title": "3-to-8 decoder",
    "context": "Trace each three-bit minterm from the truth table to an output gate."
  },
  {
    "id": "cao-decoder-8",
    "deck": "cao-decoder",
    "slide": 8,
    "type": "Diagram",
    "title": "4-to-16 decoder",
    "context": "Relate the four input bits to sixteen mutually exclusive output lines."
  },
  {
    "id": "cao-decoder-11",
    "deck": "cao-decoder",
    "slide": 11,
    "type": "Diagram",
    "title": "4-to-2 encoder",
    "context": "Read the two-bit output code for each asserted input line."
  },
  {
    "id": "cao-decoder-13",
    "deck": "cao-decoder",
    "slide": 13,
    "type": "Diagram",
    "title": "8-to-3 encoder",
    "context": "Trace one-hot input lines into the three OR networks for the binary code."
  },
  {
    "id": "cao-adder-numericals-3",
    "deck": "cao-adder-numericals",
    "slide": 3,
    "type": "Diagram",
    "title": "Truth table to simplified circuit",
    "context": "Follow the specified input combinations through a K-map into the final gate network."
  },
  {
    "id": "cao-adder-numericals-5",
    "deck": "cao-adder-numericals",
    "slide": 5,
    "type": "Diagram",
    "title": "Majority function in a K-map",
    "context": "Locate the combinations with a majority of ones and group them into implicants."
  },
  {
    "id": "cao-register-transfer-12",
    "deck": "cao-register-transfer",
    "slide": 12,
    "type": "Diagram",
    "title": "Register block and bit notation",
    "context": "Read a register as a whole word or as individually numbered fields."
  },
  {
    "id": "cao-register-transfer-17",
    "deck": "cao-register-transfer",
    "slide": 17,
    "type": "Diagram",
    "title": "Conditional register transfer",
    "context": "Trace the data connection, clock and control signal that enable a register load."
  },
  {
    "id": "cao-register-transfer-18",
    "deck": "cao-register-transfer",
    "slide": 18,
    "type": "Table",
    "title": "Register-transfer notation",
    "context": "Decode the symbols for registers, subscripts, transfers and simultaneous operations."
  },
  {
    "id": "cao-register-transfer-24",
    "deck": "cao-register-transfer",
    "slide": 24,
    "type": "Diagram",
    "title": "Four-register common bus",
    "context": "Follow the four multiplexers and selector table to see how one register drives the bus."
  },
  {
    "id": "cao-register-transfer-30",
    "deck": "cao-register-transfer",
    "slide": 30,
    "type": "Diagram",
    "title": "Bus line with three-state buffers",
    "context": "See how a decoder enables one source and leaves the others at high impedance."
  },
  {
    "id": "cao-register-transfer-38",
    "deck": "cao-register-transfer",
    "slide": 38,
    "type": "Table",
    "title": "Arithmetic microoperations",
    "context": "Translate register-transfer expressions into arithmetic operations."
  },
  {
    "id": "cao-register-transfer-39",
    "deck": "cao-register-transfer",
    "slide": 39,
    "type": "Diagram",
    "title": "Four-bit ripple-carry adder",
    "context": "Trace carry propagation from the least significant stage to the final carry."
  },
  {
    "id": "cao-register-transfer-40",
    "deck": "cao-register-transfer",
    "slide": 40,
    "type": "Diagram",
    "title": "Binary adder–subtractor",
    "context": "Follow the common mode bit into the XOR gates and initial carry input."
  },
  {
    "id": "cao-register-transfer-41",
    "deck": "cao-register-transfer",
    "slide": 41,
    "type": "Diagram",
    "title": "Four-bit incrementer",
    "context": "Trace the carry chain when a register value is increased by one."
  },
  {
    "id": "cao-register-transfer-42",
    "deck": "cao-register-transfer",
    "slide": 42,
    "type": "Diagram",
    "title": "Arithmetic circuit and function table",
    "context": "Match mux selection and carry-in to the arithmetic result at the full adders."
  },
  {
    "id": "cao-register-transfer-46",
    "deck": "cao-register-transfer",
    "slide": 46,
    "type": "Table",
    "title": "Sixteen logic microoperations",
    "context": "Compare the possible bitwise functions of two register operands."
  },
  {
    "id": "cao-register-transfer-48",
    "deck": "cao-register-transfer",
    "slide": 48,
    "type": "Diagram",
    "title": "Hardware for logic microoperations",
    "context": "Use the selector to choose one of the gate outputs for each result bit."
  },
  {
    "id": "cao-register-transfer-60",
    "deck": "cao-register-transfer",
    "slide": 60,
    "type": "Diagram",
    "title": "Circular left shift",
    "context": "Follow the outgoing high bit back into the low-order position."
  },
  {
    "id": "cao-register-transfer-63",
    "deck": "cao-register-transfer",
    "slide": 63,
    "type": "Diagram",
    "title": "Arithmetic right shift",
    "context": "Watch the sign bit replicate while the remaining bits shift right."
  },
  {
    "id": "cao-register-transfer-67",
    "deck": "cao-register-transfer",
    "slide": 67,
    "type": "Diagram",
    "title": "Bidirectional shifter circuit",
    "context": "Match the select lines to the source bit routed into each output."
  },
  {
    "id": "cao-register-transfer-71",
    "deck": "cao-register-transfer",
    "slide": 71,
    "type": "Diagram",
    "title": "Arithmetic logic shift unit",
    "context": "Trace the arithmetic, logic and shift paths through the output selector and function table."
  },
  {
    "id": "cao-register-transfer-87",
    "deck": "cao-register-transfer",
    "slide": 87,
    "type": "Diagram",
    "title": "Timing-controlled transfer into R5",
    "context": "Follow the source mux and the timing-derived select and load-enable circuitry."
  },
  {
    "id": "cao-register-transfer-93",
    "deck": "cao-register-transfer",
    "slide": 93,
    "type": "Diagram",
    "title": "Common-bus implementation with buffers",
    "context": "Compare the multiplexer organization with its three-state bus implementation."
  },
  {
    "id": "cao-register-transfer-113",
    "deck": "cao-register-transfer",
    "slide": 113,
    "type": "Diagram",
    "title": "Conditional datapath and load control",
    "context": "Follow the completed exercise circuit from data inputs to the register load signal."
  },
  {
    "id": "cao-register-transfer-119",
    "deck": "cao-register-transfer",
    "slide": 119,
    "type": "Diagram",
    "title": "Four-bit decrementer",
    "context": "Follow the half-adder chain used to subtract one from a binary word."
  },
  {
    "id": "cao-register-transfer-134",
    "deck": "cao-register-transfer",
    "slide": 134,
    "type": "Diagram",
    "title": "Selectable logic circuit",
    "context": "Trace the gate outputs into the selector and use its table to identify the function."
  },
  {
    "id": "cao-basic-organization-8",
    "deck": "cao-basic-organization",
    "slide": 8,
    "type": "Diagram",
    "title": "Stored-program computer",
    "context": "See where an instruction and its operand reside relative to the processor."
  },
  {
    "id": "cao-basic-organization-11",
    "deck": "cao-basic-organization",
    "slide": 11,
    "type": "Diagram",
    "title": "Instruction operand addressing",
    "context": "Compare the paths from an instruction field to its operand across addressing modes."
  },
  {
    "id": "cao-basic-organization-14",
    "deck": "cao-basic-organization",
    "slide": 14,
    "type": "Table",
    "title": "Basic-computer register organization",
    "context": "Match each register to its width and purpose in the basic computer."
  },
  {
    "id": "cao-basic-organization-16",
    "deck": "cao-basic-organization",
    "slide": 16,
    "type": "Diagram",
    "title": "Basic-computer common bus",
    "context": "Trace register, memory and ALU connections to the shared bus."
  },
  {
    "id": "cao-basic-organization-18",
    "deck": "cao-basic-organization",
    "slide": 18,
    "type": "Diagram",
    "title": "Three instruction formats",
    "context": "Locate the opcode and distinguish memory-reference, register-reference and I/O encodings."
  },
  {
    "id": "cao-basic-organization-22",
    "deck": "cao-basic-organization",
    "slide": 22,
    "type": "Table",
    "title": "Basic-computer instruction set",
    "context": "Match opcodes and hexadecimal encodings to the machine operations."
  },
  {
    "id": "cao-basic-organization-28",
    "deck": "cao-basic-organization",
    "slide": 28,
    "type": "Diagram",
    "title": "Control unit and timing decoder",
    "context": "Follow the instruction register, sequence counter and decoders into control logic."
  },
  {
    "id": "cao-basic-organization-35",
    "deck": "cao-basic-organization",
    "slide": 35,
    "type": "Diagram",
    "title": "Control timing waveforms",
    "context": "Relate clock edges, decoded timing pulses and sequence-counter clearing."
  },
  {
    "id": "cao-basic-organization-43",
    "deck": "cao-basic-organization",
    "slide": 43,
    "type": "Diagram",
    "title": "Fetch-phase datapath",
    "context": "Follow PC, AR, memory and IR through instruction fetch."
  },
  {
    "id": "cao-basic-organization-44",
    "deck": "cao-basic-organization",
    "slide": 44,
    "type": "Flowchart",
    "title": "Instruction-cycle dispatch",
    "context": "Follow fetch and decode to the appropriate instruction class and addressing path."
  },
  {
    "id": "cao-basic-organization-47",
    "deck": "cao-basic-organization",
    "slide": 47,
    "type": "Table",
    "title": "Memory-reference instructions",
    "context": "Match each opcode to its symbol and register-transfer description."
  },
  {
    "id": "cao-basic-organization-56",
    "deck": "cao-basic-organization",
    "slide": 56,
    "type": "Diagram",
    "title": "Branch and save return address",
    "context": "Compare the memory and PC contents before and after BSA executes."
  },
  {
    "id": "cao-basic-organization-59",
    "deck": "cao-basic-organization",
    "slide": 59,
    "type": "Flowchart",
    "title": "Memory-reference execution paths",
    "context": "Follow each decoded instruction through its timed microoperations."
  },
  {
    "id": "cao-basic-organization-62",
    "deck": "cao-basic-organization",
    "slide": 62,
    "type": "Table",
    "title": "Register-reference microoperations",
    "context": "Look up the accumulator, carry and skip actions selected by instruction bits."
  },
  {
    "id": "cao-basic-organization-65",
    "deck": "cao-basic-organization",
    "slide": 65,
    "type": "Diagram",
    "title": "Basic-computer I/O configuration",
    "context": "Trace input and output registers, flags and accumulator connections."
  },
  {
    "id": "cao-basic-organization-69",
    "deck": "cao-basic-organization",
    "slide": 69,
    "type": "Table",
    "title": "Input/output instructions",
    "context": "Relate each instruction to its flag, register or interrupt-enable action."
  },
  {
    "id": "cao-basic-organization-75",
    "deck": "cao-basic-organization",
    "slide": 75,
    "type": "Flowchart",
    "title": "Interrupt cycle",
    "context": "Follow the tests of the enable and device flags through entry into interrupt service."
  },
  {
    "id": "cao-basic-organization-79",
    "deck": "cao-basic-organization",
    "slide": 79,
    "type": "Diagram",
    "title": "Saving and restoring the program address",
    "context": "Trace the return address through memory during an interrupt."
  },
  {
    "id": "cao-basic-organization-82",
    "deck": "cao-basic-organization",
    "slide": 82,
    "type": "Flowchart",
    "title": "Complete basic-computer instruction cycle",
    "context": "Follow normal execution and interrupt service on the same control-flow diagram."
  },
  {
    "id": "cao-basic-organization-85",
    "deck": "cao-basic-organization",
    "slide": 85,
    "type": "Table",
    "title": "Control functions and microoperations",
    "context": "Read the timing and control conditions beside their register transfers."
  },
  {
    "id": "cao-basic-organization-86",
    "deck": "cao-basic-organization",
    "slide": 86,
    "type": "Table",
    "title": "Execution control functions, continued",
    "context": "Continue the control table for the remaining decoded operations."
  },
  {
    "id": "cao-basic-organization-124",
    "deck": "cao-basic-organization",
    "slide": 124,
    "type": "Table",
    "title": "Worked register-state trace",
    "context": "Compare the register contents across the completed instruction exercise."
  },
  {
    "id": "cao-basic-organization-141",
    "deck": "cao-basic-organization",
    "slide": 141,
    "type": "Table",
    "title": "Indirect ISZ register trace",
    "context": "Follow the effective address, incremented word and skip decision through the timing steps."
  },
  {
    "id": "cao-basic-organization-179",
    "deck": "cao-basic-organization",
    "slide": 179,
    "type": "Diagram",
    "title": "Completed instruction-control circuit",
    "context": "Follow the exercise’s decoded control lines into the completed hardware."
  },
  {
    "id": "cao-register-reference-2",
    "deck": "cao-register-reference",
    "slide": 2,
    "type": "Table",
    "title": "Register-reference instruction encodings",
    "context": "Identify the operation from a bit in the register-reference instruction field."
  },
  {
    "id": "cao-unit3-questions-5",
    "deck": "cao-unit3-questions",
    "slide": 5,
    "type": "Table",
    "title": "Worked basic-computer timing table",
    "context": "Check the PC, AR, DR, AC, IR and sequence counter at successive steps."
  },
  {
    "id": "cao-cpu-8",
    "deck": "cao-cpu",
    "slide": 8,
    "type": "Diagram",
    "title": "Seven-register CPU bus organization",
    "context": "Trace the two source buses through the ALU and back to the selected destination."
  },
  {
    "id": "cao-cpu-10",
    "deck": "cao-cpu",
    "slide": 10,
    "type": "Table",
    "title": "Control-word encoding",
    "context": "Decode source, destination and operation fields to specify a register microoperation."
  },
  {
    "id": "cao-cpu-11",
    "deck": "cao-cpu",
    "slide": 11,
    "type": "Table",
    "title": "ALU operation codes",
    "context": "Match the operation-select field to the available arithmetic and logic functions."
  },
  {
    "id": "cao-cpu-16",
    "deck": "cao-cpu",
    "slide": 16,
    "type": "Diagram",
    "title": "Register stack and stack pointer",
    "context": "Locate the stack pointer and data register during push and pop."
  },
  {
    "id": "cao-cpu-18",
    "deck": "cao-cpu",
    "slide": 18,
    "type": "Diagram",
    "title": "Memory stack organization",
    "context": "Relate stack locations and the stack pointer to the rest of main memory."
  },
  {
    "id": "cao-cpu-23",
    "deck": "cao-cpu",
    "slide": 23,
    "type": "Diagram",
    "title": "Postfix expression on a stack",
    "context": "Follow the stack contents as operands and arithmetic operators are processed."
  },
  {
    "id": "cao-cpu-30",
    "deck": "cao-cpu",
    "slide": 30,
    "type": "Diagram",
    "title": "Instruction-format fields",
    "context": "Distinguish the operation field from operand and addressing information."
  },
  {
    "id": "cao-cpu-50",
    "deck": "cao-cpu",
    "slide": 50,
    "type": "Table",
    "title": "Effective address and operand comparison",
    "context": "Compare the worked addresses and operand values for the same instruction."
  },
  {
    "id": "cao-cpu-57",
    "deck": "cao-cpu",
    "slide": 57,
    "type": "Table",
    "title": "Data-transfer instructions",
    "context": "Match transfer mnemonics to their register-transfer actions."
  },
  {
    "id": "cao-cpu-67",
    "deck": "cao-cpu",
    "slide": 67,
    "type": "Diagram",
    "title": "Processor status flags",
    "context": "Relate ALU results to the condition flags used for subsequent branches."
  },
  {
    "id": "cao-cpu-68",
    "deck": "cao-cpu",
    "slide": 68,
    "type": "Table",
    "title": "Conditional branch instructions",
    "context": "Read the tested status condition for each branch mnemonic."
  },
  {
    "id": "cao-cpu-73",
    "deck": "cao-cpu",
    "slide": 73,
    "type": "Diagram",
    "title": "Interrupt classification",
    "context": "Distinguish the interrupt sources and their branches in the classification diagram."
  },
  {
    "id": "cao-cpu-80",
    "deck": "cao-cpu",
    "slide": 80,
    "type": "Table",
    "title": "RISC versus CISC",
    "context": "Compare instruction encoding, execution and architectural choices side by side."
  },
  {
    "id": "cao-addressing-4",
    "deck": "cao-addressing",
    "slide": 4,
    "type": "Diagram",
    "title": "Immediate addressing",
    "context": "Find the operand in the instruction itself."
  },
  {
    "id": "cao-addressing-5",
    "deck": "cao-addressing",
    "slide": 5,
    "type": "Diagram",
    "title": "Direct addressing",
    "context": "Follow the instruction address field directly to the operand in memory."
  },
  {
    "id": "cao-addressing-8",
    "deck": "cao-addressing",
    "slide": 8,
    "type": "Diagram",
    "title": "Indirect addressing",
    "context": "Follow the extra memory reference from pointer to effective address."
  },
  {
    "id": "cao-addressing-10",
    "deck": "cao-addressing",
    "slide": 10,
    "type": "Diagram",
    "title": "Register-direct addressing",
    "context": "Locate the operand in the selected processor register."
  },
  {
    "id": "cao-addressing-12",
    "deck": "cao-addressing",
    "slide": 12,
    "type": "Diagram",
    "title": "Register-indirect addressing",
    "context": "Use the register contents as the address of a memory operand."
  },
  {
    "id": "cao-addressing-13",
    "deck": "cao-addressing",
    "slide": 13,
    "type": "Diagram",
    "title": "Relative addressing",
    "context": "Trace the displacement and program counter into the effective-address addition."
  },
  {
    "id": "cao-addressing-15",
    "deck": "cao-addressing",
    "slide": 15,
    "type": "Diagram",
    "title": "Indexed addressing",
    "context": "Follow the index register and address field into the operand lookup."
  },
  {
    "id": "cao-addressing-16",
    "deck": "cao-addressing",
    "slide": 16,
    "type": "Diagram",
    "title": "Base-register addressing",
    "context": "Trace the base and displacement to the final memory location."
  },
  {
    "id": "cao-addressing-18",
    "deck": "cao-addressing",
    "slide": 18,
    "type": "Diagram",
    "title": "Auto-increment addressing",
    "context": "Follow the memory reference and subsequent update of the pointer register."
  },
  {
    "id": "cao-addressing-21",
    "deck": "cao-addressing",
    "slide": 21,
    "type": "Diagram",
    "title": "Auto-decrement addressing",
    "context": "Follow the pointer update that precedes the memory reference."
  },
  {
    "id": "cao-pipelining-7",
    "deck": "cao-pipelining",
    "slide": 7,
    "type": "Diagram",
    "title": "Pipeline stages and register boundaries",
    "context": "Track a task through the stage hardware and its cycle-by-cycle schedule."
  },
  {
    "id": "cao-pipelining-9",
    "deck": "cao-pipelining",
    "slide": 9,
    "type": "Diagram",
    "title": "Sequential and pipelined execution",
    "context": "Read the overlap of successive instructions across time."
  },
  {
    "id": "cao-pipelining-17",
    "deck": "cao-pipelining",
    "slide": 17,
    "type": "Diagram",
    "title": "Instruction-pipeline flow and timing",
    "context": "Connect the instruction stages to the occupied cells of the space-time diagram."
  },
  {
    "id": "cao-pipelining-22",
    "deck": "cao-pipelining",
    "slide": 22,
    "type": "Flowchart",
    "title": "Floating-point addition pipeline",
    "context": "Track alignment, addition and normalization through successive arithmetic stages."
  },
  {
    "id": "cao-pipelining-28",
    "deck": "cao-pipelining",
    "slide": 28,
    "type": "Diagram",
    "title": "Read-after-write dependency",
    "context": "Locate the consumer that reaches a stage before its source value is available."
  },
  {
    "id": "cao-pipelining-33",
    "deck": "cao-pipelining",
    "slide": 33,
    "type": "Diagram",
    "title": "Data-hazard scheduling",
    "context": "See where bubbles delay a dependent instruction relative to its producer."
  },
  {
    "id": "cao-pipelining-35",
    "deck": "cao-pipelining",
    "slide": 35,
    "type": "Diagram",
    "title": "Structural hazard in the pipeline",
    "context": "Compare the conflicting and stalled schedules for a shared resource."
  },
  {
    "id": "cao-pipelining-37",
    "deck": "cao-pipelining",
    "slide": 37,
    "type": "Diagram",
    "title": "Branch and control hazards",
    "context": "Trace the effect of a changed program counter on instructions already in flight."
  },
  {
    "id": "cao-pipelining-43",
    "deck": "cao-pipelining",
    "slide": 43,
    "type": "Table",
    "title": "Six-stage space-time schedule",
    "context": "Read each task across the stages to count fill, overlap and drain cycles."
  },
  {
    "id": "cao-multiplication-3",
    "deck": "cao-multiplication",
    "slide": 3,
    "type": "Diagram",
    "title": "Binary multiplication hardware",
    "context": "Follow the multiplicand, multiplier and partial-product registers through add and shift."
  },
  {
    "id": "cao-multiplication-5",
    "deck": "cao-multiplication",
    "slide": 5,
    "type": "Flowchart",
    "title": "Add-and-shift multiplication",
    "context": "Follow the multiplier-bit decision, shift and iteration-count test."
  },
  {
    "id": "cao-multiplication-6",
    "deck": "cao-multiplication",
    "slide": 6,
    "type": "Table",
    "title": "Register trace for 23 × 19",
    "context": "Track the partial product and multiplier bits after each add or shift."
  },
  {
    "id": "cao-multiplication-8",
    "deck": "cao-multiplication",
    "slide": 8,
    "type": "Diagram",
    "title": "Booth multiplier hardware",
    "context": "Locate the accumulator, multiplier and extra bit used to detect transitions."
  },
  {
    "id": "cao-multiplication-10",
    "deck": "cao-multiplication",
    "slide": 10,
    "type": "Flowchart",
    "title": "Booth multiplication algorithm",
    "context": "Choose add, subtract or shift from the low-order bit pair and follow the loop."
  },
  {
    "id": "cao-multiplication-11",
    "deck": "cao-multiplication",
    "slide": 11,
    "type": "Table",
    "title": "Booth trace for −9 × −13",
    "context": "Check the signed partial products after each arithmetic right shift."
  },
  {
    "id": "cao-memory-3",
    "deck": "cao-memory",
    "slide": 3,
    "type": "Diagram",
    "title": "Memory hierarchy pyramid",
    "context": "Relate the position of each storage level to its speed and capacity."
  },
  {
    "id": "cao-memory-6",
    "deck": "cao-memory",
    "slide": 6,
    "type": "Diagram",
    "title": "RAM and ROM chip interfaces",
    "context": "Identify address, data and control pins and the chip-enable combinations."
  },
  {
    "id": "cao-memory-8",
    "deck": "cao-memory",
    "slide": 8,
    "type": "Diagram",
    "title": "Connecting memory chips to the CPU",
    "context": "Trace address decoding, chip select and the shared data bus."
  },
  {
    "id": "cao-memory-9",
    "deck": "cao-memory",
    "slide": 9,
    "type": "Table",
    "title": "Memory address assignment",
    "context": "Map address ranges and high-order address bits to individual RAM and ROM chips."
  },
  {
    "id": "cao-memory-12",
    "deck": "cao-memory",
    "slide": 12,
    "type": "Diagram",
    "title": "Content-addressable memory organization",
    "context": "Relate argument, key and match registers to the array of stored words."
  },
  {
    "id": "cao-memory-14",
    "deck": "cao-memory",
    "slide": 14,
    "type": "Diagram",
    "title": "Associative match logic",
    "context": "Follow the masked comparisons across one stored word to its match output."
  },
  {
    "id": "cao-memory-20",
    "deck": "cao-memory",
    "slide": 20,
    "type": "Diagram",
    "title": "Fully associative cache mapping",
    "context": "Trace the memory tag into a search across cache entries."
  },
  {
    "id": "cao-memory-21",
    "deck": "cao-memory",
    "slide": 21,
    "type": "Diagram",
    "title": "Direct cache mapping",
    "context": "Identify the index-selected line and the tag comparison on an access."
  },
  {
    "id": "cao-memory-24",
    "deck": "cao-memory",
    "slide": 24,
    "type": "Diagram",
    "title": "Set-associative cache mapping",
    "context": "Compare multiple tag-and-data entries within the selected set."
  },
  {
    "id": "cao-memory-32",
    "deck": "cao-memory",
    "slide": 32,
    "type": "Diagram",
    "title": "Paged address translation",
    "context": "Follow the virtual page number through the mapping table and combine it with the word offset."
  },
  {
    "id": "cao-memory-33",
    "deck": "cao-memory",
    "slide": 33,
    "type": "Table",
    "title": "Associative page table",
    "context": "Find the frame corresponding to a virtual page by its stored page tag."
  },
  {
    "id": "cao-memory-35",
    "deck": "cao-memory",
    "slide": 35,
    "type": "Diagram",
    "title": "Page-fault service and replacement",
    "context": "Follow the victim page out to backing storage and the incoming page into the freed frame, updating the page table."
  },
  {
    "id": "cao-memory-36",
    "deck": "cao-memory",
    "slide": 36,
    "type": "Table",
    "title": "FIFO and optimal page-replacement traces",
    "context": "Compare the frame contents when eviction uses arrival order or the farthest future reference."
  },
  {
    "id": "cao-memory-37",
    "deck": "cao-memory",
    "slide": 37,
    "type": "Table",
    "title": "Least recently used page-replacement trace",
    "context": "Track the reference string and identify the resident page whose last use was farthest in the past."
  },
  {
    "id": "cao-memory-38",
    "deck": "cao-memory",
    "slide": 38,
    "type": "Diagram",
    "title": "Tracking LRU with a stack",
    "context": "Follow a referenced page to the top of the recency stack and locate the replacement candidate at the bottom."
  },
  {
    "id": "cao-memory-39",
    "deck": "cao-memory",
    "slide": 39,
    "type": "Diagram",
    "title": "Segmented address translation",
    "context": "Follow the segment number and offset through the segment table."
  },
  {
    "id": "cao-io-dma-4",
    "deck": "cao-io-dma",
    "slide": 4,
    "type": "Diagram",
    "title": "I/O bus and interface modules",
    "context": "Trace how multiple peripherals attach through interface modules to a shared bus."
  },
  {
    "id": "cao-io-dma-7",
    "deck": "cao-io-dma",
    "slide": 7,
    "type": "Diagram",
    "title": "Isolated and memory-mapped I/O",
    "context": "Compare the address spaces and control paths used to select device registers."
  },
  {
    "id": "cao-io-dma-8",
    "deck": "cao-io-dma",
    "slide": 8,
    "type": "Diagram",
    "title": "I/O interface registers",
    "context": "Trace address decoding, control signals and the data path between buses and device."
  },
  {
    "id": "cao-io-dma-11",
    "deck": "cao-io-dma",
    "slide": 11,
    "type": "Flowchart",
    "title": "Program-controlled I/O",
    "context": "Follow the ready-flag polling loop before the CPU transfers an item."
  },
  {
    "id": "cao-io-dma-14",
    "deck": "cao-io-dma",
    "slide": 14,
    "type": "Diagram",
    "title": "DMA bus request and grant",
    "context": "Trace BR and BG between the controller and CPU as ownership of the bus changes."
  },
  {
    "id": "cao-io-dma-15",
    "deck": "cao-io-dma",
    "slide": 15,
    "type": "Diagram",
    "title": "DMA controller and peripheral interface",
    "context": "Locate the address, word-count and control registers and follow the bus and handshake lines."
  }
];
