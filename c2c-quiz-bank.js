const c2cQuizBank = [
  {
    "id": "cash-flow-1",
    "name": "operating cash flow under the direct method",
    "sources": {
      "c2c-cash-flow": 6
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">O</mi></mrow><mo>&#x0003D;</mo><mi>R</mi><mo>&#x02212;</mo><mi>P</mi></mrow><annotation encoding=\"application/x-tex\">\\mathrm{CFO}=R-P</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">O</mi></mrow><mo>&#x0003D;</mo><mi>P</mi><mo>&#x02212;</mo><mi>R</mi></mrow><annotation encoding=\"application/x-tex\">\\mathrm{CFO}=P-R</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">O</mi></mrow><mo>&#x0003D;</mo><mi>R</mi><mo>&#x0002B;</mo><mi>P</mi></mrow><annotation encoding=\"application/x-tex\">\\mathrm{CFO}=R+P</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">O</mi></mrow><mo>&#x0003D;</mo><mfrac><mrow><mi>R</mi></mrow><mrow><mi>P</mi></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\mathrm{CFO}=\\frac{R}{P}</annotation></semantics></math>"
    ],
    "reason": "Subtract operating cash payments from operating cash receipts."
  },
  {
    "id": "cash-flow-2",
    "name": "operating cash flow under the indirect method",
    "sources": {
      "c2c-cash-flow": 7
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">O</mi></mrow><mo>&#x0003D;</mo><mrow><mi mathvariant=\"normal\">N</mi><mi mathvariant=\"normal\">I</mi></mrow><mo>&#x0002B;</mo><mi>D</mi><mo>&#x02212;</mo><mi>&#x00394;</mi><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">A</mi></mrow><mo>&#x0002B;</mo><mi>&#x00394;</mi><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">L</mi></mrow></mrow><annotation encoding=\"application/x-tex\">\\mathrm{CFO}=\\mathrm{NI}+D-\\Delta\\mathrm{CA}+\\Delta\\mathrm{CL}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">O</mi></mrow><mo>&#x0003D;</mo><mrow><mi mathvariant=\"normal\">N</mi><mi mathvariant=\"normal\">I</mi></mrow><mo>&#x02212;</mo><mi>D</mi><mo>&#x02212;</mo><mi>&#x00394;</mi><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">A</mi></mrow><mo>&#x0002B;</mo><mi>&#x00394;</mi><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">L</mi></mrow></mrow><annotation encoding=\"application/x-tex\">\\mathrm{CFO}=\\mathrm{NI}-D-\\Delta\\mathrm{CA}+\\Delta\\mathrm{CL}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">O</mi></mrow><mo>&#x0003D;</mo><mrow><mi mathvariant=\"normal\">N</mi><mi mathvariant=\"normal\">I</mi></mrow><mo>&#x0002B;</mo><mi>D</mi><mo>&#x0002B;</mo><mi>&#x00394;</mi><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">A</mi></mrow><mo>&#x02212;</mo><mi>&#x00394;</mi><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">L</mi></mrow></mrow><annotation encoding=\"application/x-tex\">\\mathrm{CFO}=\\mathrm{NI}+D+\\Delta\\mathrm{CA}-\\Delta\\mathrm{CL}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">O</mi></mrow><mo>&#x0003D;</mo><mrow><mi mathvariant=\"normal\">N</mi><mi mathvariant=\"normal\">I</mi></mrow><mo>&#x0002B;</mo><mi>D</mi><mo>&#x02212;</mo><mi>&#x00394;</mi><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">A</mi></mrow><mo>&#x02212;</mo><mi>&#x00394;</mi><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">L</mi></mrow></mrow><annotation encoding=\"application/x-tex\">\\mathrm{CFO}=\\mathrm{NI}+D-\\Delta\\mathrm{CA}-\\Delta\\mathrm{CL}</annotation></semantics></math>"
    ],
    "reason": "Start with net income (NI), add depreciation (D), subtract increases in non-cash operating current assets (CA), and add increases in operating current liabilities (CL)."
  },
  {
    "id": "cash-flow-3",
    "name": "the change in a balance",
    "sources": {
      "c2c-cash-flow": 7
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mi>&#x00394;</mi><mi>X</mi><mo>&#x0003D;</mo><msub><mi>X</mi><mrow><mrow><mi mathvariant=\"normal\">e</mi><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">d</mi></mrow></mrow></msub><mo>&#x02212;</mo><msub><mi>X</mi><mrow><mrow><mi mathvariant=\"normal\">s</mi><mi mathvariant=\"normal\">t</mi><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">r</mi><mi mathvariant=\"normal\">t</mi></mrow></mrow></msub></mrow><annotation encoding=\"application/x-tex\">\\Delta X=X_{\\mathrm{end}}-X_{\\mathrm{start}}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mi>&#x00394;</mi><mi>X</mi><mo>&#x0003D;</mo><msub><mi>X</mi><mrow><mrow><mi mathvariant=\"normal\">s</mi><mi mathvariant=\"normal\">t</mi><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">r</mi><mi mathvariant=\"normal\">t</mi></mrow></mrow></msub><mo>&#x02212;</mo><msub><mi>X</mi><mrow><mrow><mi mathvariant=\"normal\">e</mi><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">d</mi></mrow></mrow></msub></mrow><annotation encoding=\"application/x-tex\">\\Delta X=X_{\\mathrm{start}}-X_{\\mathrm{end}}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mi>&#x00394;</mi><mi>X</mi><mo>&#x0003D;</mo><msub><mi>X</mi><mrow><mrow><mi mathvariant=\"normal\">e</mi><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">d</mi></mrow></mrow></msub><mo>&#x0002B;</mo><msub><mi>X</mi><mrow><mrow><mi mathvariant=\"normal\">s</mi><mi mathvariant=\"normal\">t</mi><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">r</mi><mi mathvariant=\"normal\">t</mi></mrow></mrow></msub></mrow><annotation encoding=\"application/x-tex\">\\Delta X=X_{\\mathrm{end}}+X_{\\mathrm{start}}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mi>&#x00394;</mi><mi>X</mi><mo>&#x0003D;</mo><mfrac><mrow><msub><mi>X</mi><mrow><mrow><mi mathvariant=\"normal\">e</mi><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">d</mi></mrow></mrow></msub></mrow><mrow><msub><mi>X</mi><mrow><mrow><mi mathvariant=\"normal\">s</mi><mi mathvariant=\"normal\">t</mi><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">r</mi><mi mathvariant=\"normal\">t</mi></mrow></mrow></msub></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\Delta X=\\frac{X_{\\mathrm{end}}}{X_{\\mathrm{start}}}</annotation></semantics></math>"
    ],
    "reason": "Calculate the change before applying the cash flow adjustment sign."
  },
  {
    "id": "cash-flow-4",
    "name": "net investing cash flow",
    "sources": {
      "c2c-cash-flow": 8
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">I</mi></mrow><mo>&#x0003D;</mo><msub><mi>I</mi><mrow><mrow><mi mathvariant=\"normal\">i</mi><mi mathvariant=\"normal\">n</mi></mrow></mrow></msub><mo>&#x02212;</mo><msub><mi>I</mi><mrow><mrow><mi mathvariant=\"normal\">o</mi><mi mathvariant=\"normal\">u</mi><mi mathvariant=\"normal\">t</mi></mrow></mrow></msub></mrow><annotation encoding=\"application/x-tex\">\\mathrm{CFI}=I_{\\mathrm{in}}-I_{\\mathrm{out}}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">I</mi></mrow><mo>&#x0003D;</mo><msub><mi>I</mi><mrow><mrow><mi mathvariant=\"normal\">o</mi><mi mathvariant=\"normal\">u</mi><mi mathvariant=\"normal\">t</mi></mrow></mrow></msub><mo>&#x02212;</mo><msub><mi>I</mi><mrow><mrow><mi mathvariant=\"normal\">i</mi><mi mathvariant=\"normal\">n</mi></mrow></mrow></msub></mrow><annotation encoding=\"application/x-tex\">\\mathrm{CFI}=I_{\\mathrm{out}}-I_{\\mathrm{in}}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">I</mi></mrow><mo>&#x0003D;</mo><msub><mi>I</mi><mrow><mrow><mi mathvariant=\"normal\">i</mi><mi mathvariant=\"normal\">n</mi></mrow></mrow></msub><mo>&#x0002B;</mo><msub><mi>I</mi><mrow><mrow><mi mathvariant=\"normal\">o</mi><mi mathvariant=\"normal\">u</mi><mi mathvariant=\"normal\">t</mi></mrow></mrow></msub></mrow><annotation encoding=\"application/x-tex\">\\mathrm{CFI}=I_{\\mathrm{in}}+I_{\\mathrm{out}}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">I</mi></mrow><mo>&#x0003D;</mo><mfrac><mrow><msub><mi>I</mi><mrow><mrow><mi mathvariant=\"normal\">i</mi><mi mathvariant=\"normal\">n</mi></mrow></mrow></msub></mrow><mrow><msub><mi>I</mi><mrow><mrow><mi mathvariant=\"normal\">o</mi><mi mathvariant=\"normal\">u</mi><mi mathvariant=\"normal\">t</mi></mrow></mrow></msub></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\mathrm{CFI}=\\frac{I_{\\mathrm{in}}}{I_{\\mathrm{out}}}</annotation></semantics></math>"
    ],
    "reason": "Subtract cash spent on long-term assets from the cash proceeds of asset sales."
  },
  {
    "id": "cash-flow-5",
    "name": "net financing cash flow",
    "sources": {
      "c2c-cash-flow": 8
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">F</mi></mrow><mo>&#x0003D;</mo><msub><mi>F</mi><mrow><mrow><mi mathvariant=\"normal\">i</mi><mi mathvariant=\"normal\">n</mi></mrow></mrow></msub><mo>&#x02212;</mo><msub><mi>F</mi><mrow><mrow><mi mathvariant=\"normal\">o</mi><mi mathvariant=\"normal\">u</mi><mi mathvariant=\"normal\">t</mi></mrow></mrow></msub></mrow><annotation encoding=\"application/x-tex\">\\mathrm{CFF}=F_{\\mathrm{in}}-F_{\\mathrm{out}}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">F</mi></mrow><mo>&#x0003D;</mo><msub><mi>F</mi><mrow><mrow><mi mathvariant=\"normal\">o</mi><mi mathvariant=\"normal\">u</mi><mi mathvariant=\"normal\">t</mi></mrow></mrow></msub><mo>&#x02212;</mo><msub><mi>F</mi><mrow><mrow><mi mathvariant=\"normal\">i</mi><mi mathvariant=\"normal\">n</mi></mrow></mrow></msub></mrow><annotation encoding=\"application/x-tex\">\\mathrm{CFF}=F_{\\mathrm{out}}-F_{\\mathrm{in}}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">F</mi></mrow><mo>&#x0003D;</mo><msub><mi>F</mi><mrow><mrow><mi mathvariant=\"normal\">i</mi><mi mathvariant=\"normal\">n</mi></mrow></mrow></msub><mo>&#x0002B;</mo><msub><mi>F</mi><mrow><mrow><mi mathvariant=\"normal\">o</mi><mi mathvariant=\"normal\">u</mi><mi mathvariant=\"normal\">t</mi></mrow></mrow></msub></mrow><annotation encoding=\"application/x-tex\">\\mathrm{CFF}=F_{\\mathrm{in}}+F_{\\mathrm{out}}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">F</mi></mrow><mo>&#x0003D;</mo><mfrac><mrow><msub><mi>F</mi><mrow><mrow><mi mathvariant=\"normal\">i</mi><mi mathvariant=\"normal\">n</mi></mrow></mrow></msub></mrow><mrow><msub><mi>F</mi><mrow><mrow><mi mathvariant=\"normal\">o</mi><mi mathvariant=\"normal\">u</mi><mi mathvariant=\"normal\">t</mi></mrow></mrow></msub></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\mathrm{CFF}=\\frac{F_{\\mathrm{in}}}{F_{\\mathrm{out}}}</annotation></semantics></math>"
    ],
    "reason": "Subtract net cash returned to lenders and owners from financing inflows, counting all financing payments such as debt repayments and dividends."
  },
  {
    "id": "cash-flow-6",
    "name": "net change in cash across all three activities",
    "sources": {
      "c2c-cash-flow": 8
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">N</mi><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">F</mi></mrow><mo>&#x0003D;</mo><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">O</mi></mrow><mo>&#x0002B;</mo><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">I</mi></mrow><mo>&#x0002B;</mo><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">F</mi></mrow></mrow><annotation encoding=\"application/x-tex\">\\mathrm{NCF}=\\mathrm{CFO}+\\mathrm{CFI}+\\mathrm{CFF}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">N</mi><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">F</mi></mrow><mo>&#x0003D;</mo><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">O</mi></mrow><mo>&#x02212;</mo><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">I</mi></mrow><mo>&#x02212;</mo><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">F</mi></mrow></mrow><annotation encoding=\"application/x-tex\">\\mathrm{NCF}=\\mathrm{CFO}-\\mathrm{CFI}-\\mathrm{CFF}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">N</mi><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">F</mi></mrow><mo>&#x0003D;</mo><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">O</mi></mrow><mo>&#x0002B;</mo><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">I</mi></mrow><mo>&#x02212;</mo><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">F</mi></mrow></mrow><annotation encoding=\"application/x-tex\">\\mathrm{NCF}=\\mathrm{CFO}+\\mathrm{CFI}-\\mathrm{CFF}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">N</mi><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">F</mi></mrow><mo>&#x0003D;</mo><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">O</mi></mrow><mo>&#x0002B;</mo><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">F</mi></mrow></mrow><annotation encoding=\"application/x-tex\">\\mathrm{NCF}=\\mathrm{CFO}+\\mathrm{CFF}</annotation></semantics></math>"
    ],
    "reason": "Sum operating, investing and financing cash flows. The result is the change in cash."
  },
  {
    "id": "cash-flow-7",
    "name": "closing cash",
    "sources": {
      "c2c-cash-flow": 8
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mi>C</mi><mrow><mrow><mi mathvariant=\"normal\">e</mi><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">d</mi></mrow></mrow></msub><mo>&#x0003D;</mo><msub><mi>C</mi><mrow><mrow><mi mathvariant=\"normal\">s</mi><mi mathvariant=\"normal\">t</mi><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">r</mi><mi mathvariant=\"normal\">t</mi></mrow></mrow></msub><mo>&#x0002B;</mo><mrow><mi mathvariant=\"normal\">N</mi><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">F</mi></mrow></mrow><annotation encoding=\"application/x-tex\">C_{\\mathrm{end}}=C_{\\mathrm{start}}+\\mathrm{NCF}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mi>C</mi><mrow><mrow><mi mathvariant=\"normal\">e</mi><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">d</mi></mrow></mrow></msub><mo>&#x0003D;</mo><msub><mi>C</mi><mrow><mrow><mi mathvariant=\"normal\">s</mi><mi mathvariant=\"normal\">t</mi><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">r</mi><mi mathvariant=\"normal\">t</mi></mrow></mrow></msub><mo>&#x02212;</mo><mrow><mi mathvariant=\"normal\">N</mi><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">F</mi></mrow></mrow><annotation encoding=\"application/x-tex\">C_{\\mathrm{end}}=C_{\\mathrm{start}}-\\mathrm{NCF}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mi>C</mi><mrow><mrow><mi mathvariant=\"normal\">e</mi><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">d</mi></mrow></mrow></msub><mo>&#x0003D;</mo><mrow><mi mathvariant=\"normal\">N</mi><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">F</mi></mrow><mo>&#x02212;</mo><msub><mi>C</mi><mrow><mrow><mi mathvariant=\"normal\">s</mi><mi mathvariant=\"normal\">t</mi><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">r</mi><mi mathvariant=\"normal\">t</mi></mrow></mrow></msub></mrow><annotation encoding=\"application/x-tex\">C_{\\mathrm{end}}=\\mathrm{NCF}-C_{\\mathrm{start}}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mi>C</mi><mrow><mrow><mi mathvariant=\"normal\">e</mi><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">d</mi></mrow></mrow></msub><mo>&#x0003D;</mo><msub><mi>C</mi><mrow><mrow><mi mathvariant=\"normal\">s</mi><mi mathvariant=\"normal\">t</mi><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">r</mi><mi mathvariant=\"normal\">t</mi></mrow></mrow></msub><mo>&#x0002B;</mo><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">O</mi></mrow></mrow><annotation encoding=\"application/x-tex\">C_{\\mathrm{end}}=C_{\\mathrm{start}}+\\mathrm{CFO}</annotation></semantics></math>"
    ],
    "reason": "Add net cash flow to the opening cash balance."
  },
  {
    "id": "cash-flow-8",
    "name": "the indirect-method adjustment for depreciation",
    "sources": {
      "c2c-cash-flow": 10
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">A</mi><mi mathvariant=\"normal\">d</mi><mi mathvariant=\"normal\">j</mi><mi mathvariant=\"normal\">u</mi><mi mathvariant=\"normal\">s</mi><mi mathvariant=\"normal\">t</mi><mi mathvariant=\"normal\">m</mi><mi mathvariant=\"normal\">e</mi><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">t</mi></mrow><mo>&#x0003D;</mo><mo>&#x0002B;</mo><mi>D</mi></mrow><annotation encoding=\"application/x-tex\">\\mathrm{Adjustment}=+D</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">A</mi><mi mathvariant=\"normal\">d</mi><mi mathvariant=\"normal\">j</mi><mi mathvariant=\"normal\">u</mi><mi mathvariant=\"normal\">s</mi><mi mathvariant=\"normal\">t</mi><mi mathvariant=\"normal\">m</mi><mi mathvariant=\"normal\">e</mi><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">t</mi></mrow><mo>&#x0003D;</mo><mo>&#x02212;</mo><mi>D</mi></mrow><annotation encoding=\"application/x-tex\">\\mathrm{Adjustment}=-D</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">A</mi><mi mathvariant=\"normal\">d</mi><mi mathvariant=\"normal\">j</mi><mi mathvariant=\"normal\">u</mi><mi mathvariant=\"normal\">s</mi><mi mathvariant=\"normal\">t</mi><mi mathvariant=\"normal\">m</mi><mi mathvariant=\"normal\">e</mi><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">t</mi></mrow><mo>&#x0003D;</mo><mi>&#x00394;</mi><mi>D</mi></mrow><annotation encoding=\"application/x-tex\">\\mathrm{Adjustment}=\\Delta D</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">A</mi><mi mathvariant=\"normal\">d</mi><mi mathvariant=\"normal\">j</mi><mi mathvariant=\"normal\">u</mi><mi mathvariant=\"normal\">s</mi><mi mathvariant=\"normal\">t</mi><mi mathvariant=\"normal\">m</mi><mi mathvariant=\"normal\">e</mi><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">t</mi></mrow><mo>&#x0003D;</mo><mo>&#x02212;</mo><mi>&#x00394;</mi><mi>D</mi></mrow><annotation encoding=\"application/x-tex\">\\mathrm{Adjustment}=-\\Delta D</annotation></semantics></math>"
    ],
    "reason": "Add back depreciation because it reduced reported profit without using cash."
  },
  {
    "id": "cash-flow-9",
    "name": "the indirect-method adjustment for accounts receivable",
    "sources": {
      "c2c-cash-flow": 10
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">A</mi><mi mathvariant=\"normal\">d</mi><mi mathvariant=\"normal\">j</mi><mi mathvariant=\"normal\">u</mi><mi mathvariant=\"normal\">s</mi><mi mathvariant=\"normal\">t</mi><mi mathvariant=\"normal\">m</mi><mi mathvariant=\"normal\">e</mi><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">t</mi></mrow><mo>&#x0003D;</mo><mo>&#x02212;</mo><mi>&#x00394;</mi><mrow><mi mathvariant=\"normal\">A</mi><mi mathvariant=\"normal\">R</mi></mrow></mrow><annotation encoding=\"application/x-tex\">\\mathrm{Adjustment}=-\\Delta\\mathrm{AR}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">A</mi><mi mathvariant=\"normal\">d</mi><mi mathvariant=\"normal\">j</mi><mi mathvariant=\"normal\">u</mi><mi mathvariant=\"normal\">s</mi><mi mathvariant=\"normal\">t</mi><mi mathvariant=\"normal\">m</mi><mi mathvariant=\"normal\">e</mi><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">t</mi></mrow><mo>&#x0003D;</mo><mo>&#x0002B;</mo><mi>&#x00394;</mi><mrow><mi mathvariant=\"normal\">A</mi><mi mathvariant=\"normal\">R</mi></mrow></mrow><annotation encoding=\"application/x-tex\">\\mathrm{Adjustment}=+\\Delta\\mathrm{AR}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">A</mi><mi mathvariant=\"normal\">d</mi><mi mathvariant=\"normal\">j</mi><mi mathvariant=\"normal\">u</mi><mi mathvariant=\"normal\">s</mi><mi mathvariant=\"normal\">t</mi><mi mathvariant=\"normal\">m</mi><mi mathvariant=\"normal\">e</mi><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">t</mi></mrow><mo>&#x0003D;</mo><mo>&#x02212;</mo><msub><mrow><mi mathvariant=\"normal\">A</mi><mi mathvariant=\"normal\">R</mi></mrow><mrow><mrow><mi mathvariant=\"normal\">e</mi><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">d</mi></mrow></mrow></msub></mrow><annotation encoding=\"application/x-tex\">\\mathrm{Adjustment}=-\\mathrm{AR}_{\\mathrm{end}}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">A</mi><mi mathvariant=\"normal\">d</mi><mi mathvariant=\"normal\">j</mi><mi mathvariant=\"normal\">u</mi><mi mathvariant=\"normal\">s</mi><mi mathvariant=\"normal\">t</mi><mi mathvariant=\"normal\">m</mi><mi mathvariant=\"normal\">e</mi><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">t</mi></mrow><mo>&#x0003D;</mo><mo>&#x0002B;</mo><msub><mrow><mi mathvariant=\"normal\">A</mi><mi mathvariant=\"normal\">R</mi></mrow><mrow><mrow><mi mathvariant=\"normal\">e</mi><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">d</mi></mrow></mrow></msub></mrow><annotation encoding=\"application/x-tex\">\\mathrm{Adjustment}=+\\mathrm{AR}_{\\mathrm{end}}</annotation></semantics></math>"
    ],
    "reason": "Subtract an increase in customer receivables or add a decrease."
  },
  {
    "id": "cash-flow-10",
    "name": "the indirect-method adjustment for inventory",
    "sources": {
      "c2c-cash-flow": 10
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">A</mi><mi mathvariant=\"normal\">d</mi><mi mathvariant=\"normal\">j</mi><mi mathvariant=\"normal\">u</mi><mi mathvariant=\"normal\">s</mi><mi mathvariant=\"normal\">t</mi><mi mathvariant=\"normal\">m</mi><mi mathvariant=\"normal\">e</mi><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">t</mi></mrow><mo>&#x0003D;</mo><mo>&#x02212;</mo><mi>&#x00394;</mi><mrow><mi mathvariant=\"normal\">I</mi><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">v</mi></mrow></mrow><annotation encoding=\"application/x-tex\">\\mathrm{Adjustment}=-\\Delta\\mathrm{Inv}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">A</mi><mi mathvariant=\"normal\">d</mi><mi mathvariant=\"normal\">j</mi><mi mathvariant=\"normal\">u</mi><mi mathvariant=\"normal\">s</mi><mi mathvariant=\"normal\">t</mi><mi mathvariant=\"normal\">m</mi><mi mathvariant=\"normal\">e</mi><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">t</mi></mrow><mo>&#x0003D;</mo><mo>&#x0002B;</mo><mi>&#x00394;</mi><mrow><mi mathvariant=\"normal\">I</mi><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">v</mi></mrow></mrow><annotation encoding=\"application/x-tex\">\\mathrm{Adjustment}=+\\Delta\\mathrm{Inv}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">A</mi><mi mathvariant=\"normal\">d</mi><mi mathvariant=\"normal\">j</mi><mi mathvariant=\"normal\">u</mi><mi mathvariant=\"normal\">s</mi><mi mathvariant=\"normal\">t</mi><mi mathvariant=\"normal\">m</mi><mi mathvariant=\"normal\">e</mi><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">t</mi></mrow><mo>&#x0003D;</mo><mo>&#x02212;</mo><msub><mrow><mi mathvariant=\"normal\">I</mi><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">v</mi></mrow><mrow><mrow><mi mathvariant=\"normal\">e</mi><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">d</mi></mrow></mrow></msub></mrow><annotation encoding=\"application/x-tex\">\\mathrm{Adjustment}=-\\mathrm{Inv}_{\\mathrm{end}}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">A</mi><mi mathvariant=\"normal\">d</mi><mi mathvariant=\"normal\">j</mi><mi mathvariant=\"normal\">u</mi><mi mathvariant=\"normal\">s</mi><mi mathvariant=\"normal\">t</mi><mi mathvariant=\"normal\">m</mi><mi mathvariant=\"normal\">e</mi><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">t</mi></mrow><mo>&#x0003D;</mo><mo>&#x0002B;</mo><msub><mrow><mi mathvariant=\"normal\">I</mi><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">v</mi></mrow><mrow><mrow><mi mathvariant=\"normal\">e</mi><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">d</mi></mrow></mrow></msub></mrow><annotation encoding=\"application/x-tex\">\\mathrm{Adjustment}=+\\mathrm{Inv}_{\\mathrm{end}}</annotation></semantics></math>"
    ],
    "reason": "Subtract an increase in inventory or add a decrease."
  },
  {
    "id": "cash-flow-11",
    "name": "the indirect-method adjustment for accounts payable",
    "sources": {
      "c2c-cash-flow": 8
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">A</mi><mi mathvariant=\"normal\">d</mi><mi mathvariant=\"normal\">j</mi><mi mathvariant=\"normal\">u</mi><mi mathvariant=\"normal\">s</mi><mi mathvariant=\"normal\">t</mi><mi mathvariant=\"normal\">m</mi><mi mathvariant=\"normal\">e</mi><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">t</mi></mrow><mo>&#x0003D;</mo><mo>&#x0002B;</mo><mi>&#x00394;</mi><mrow><mi mathvariant=\"normal\">A</mi><mi mathvariant=\"normal\">P</mi></mrow></mrow><annotation encoding=\"application/x-tex\">\\mathrm{Adjustment}=+\\Delta\\mathrm{AP}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">A</mi><mi mathvariant=\"normal\">d</mi><mi mathvariant=\"normal\">j</mi><mi mathvariant=\"normal\">u</mi><mi mathvariant=\"normal\">s</mi><mi mathvariant=\"normal\">t</mi><mi mathvariant=\"normal\">m</mi><mi mathvariant=\"normal\">e</mi><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">t</mi></mrow><mo>&#x0003D;</mo><mo>&#x02212;</mo><mi>&#x00394;</mi><mrow><mi mathvariant=\"normal\">A</mi><mi mathvariant=\"normal\">P</mi></mrow></mrow><annotation encoding=\"application/x-tex\">\\mathrm{Adjustment}=-\\Delta\\mathrm{AP}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">A</mi><mi mathvariant=\"normal\">d</mi><mi mathvariant=\"normal\">j</mi><mi mathvariant=\"normal\">u</mi><mi mathvariant=\"normal\">s</mi><mi mathvariant=\"normal\">t</mi><mi mathvariant=\"normal\">m</mi><mi mathvariant=\"normal\">e</mi><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">t</mi></mrow><mo>&#x0003D;</mo><mo>&#x0002B;</mo><msub><mrow><mi mathvariant=\"normal\">A</mi><mi mathvariant=\"normal\">P</mi></mrow><mrow><mrow><mi mathvariant=\"normal\">e</mi><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">d</mi></mrow></mrow></msub></mrow><annotation encoding=\"application/x-tex\">\\mathrm{Adjustment}=+\\mathrm{AP}_{\\mathrm{end}}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">A</mi><mi mathvariant=\"normal\">d</mi><mi mathvariant=\"normal\">j</mi><mi mathvariant=\"normal\">u</mi><mi mathvariant=\"normal\">s</mi><mi mathvariant=\"normal\">t</mi><mi mathvariant=\"normal\">m</mi><mi mathvariant=\"normal\">e</mi><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">t</mi></mrow><mo>&#x0003D;</mo><mo>&#x02212;</mo><msub><mrow><mi mathvariant=\"normal\">A</mi><mi mathvariant=\"normal\">P</mi></mrow><mrow><mrow><mi mathvariant=\"normal\">e</mi><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">d</mi></mrow></mrow></msub></mrow><annotation encoding=\"application/x-tex\">\\mathrm{Adjustment}=-\\mathrm{AP}_{\\mathrm{end}}</annotation></semantics></math>"
    ],
    "reason": "Supporting rule. Add an increase in supplier payables or subtract a decrease."
  },
  {
    "id": "cash-flow-14",
    "name": "the operating cash flow ratio",
    "sources": {
      "c2c-cash-flow": 15
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">O</mi></mrow></mrow><mrow><mtext>Current&#x000A0;liabilities</mtext></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\frac{\\mathrm{CFO}}{\\text{Current liabilities}}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mtext>Current&#x000A0;liabilities</mtext></mrow><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">O</mi></mrow></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\frac{\\text{Current liabilities}}{\\mathrm{CFO}}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">O</mi></mrow></mrow><mrow><mtext>Total&#x000A0;debt</mtext></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\frac{\\mathrm{CFO}}{\\text{Total debt}}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mtext>Net&#x000A0;income</mtext></mrow><mrow><mtext>Current&#x000A0;liabilities</mtext></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\frac{\\text{Net income}}{\\text{Current liabilities}}</annotation></semantics></math>"
    ],
    "reason": "Also called current liabilities coverage. Measures annual operating cash per unit of short-term obligations."
  },
  {
    "id": "cash-flow-15",
    "name": "the cash flow to debt ratio",
    "sources": {
      "c2c-cash-flow": 22
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">O</mi></mrow></mrow><mrow><mtext>Total&#x000A0;debt</mtext></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\frac{\\mathrm{CFO}}{\\text{Total debt}}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">O</mi></mrow></mrow><mrow><mtext>Current&#x000A0;liabilities</mtext></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\frac{\\mathrm{CFO}}{\\text{Current liabilities}}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mtext>Total&#x000A0;debt</mtext></mrow><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">O</mi></mrow></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\frac{\\text{Total debt}}{\\mathrm{CFO}}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mtext>Net&#x000A0;income</mtext></mrow><mrow><mtext>Total&#x000A0;debt</mtext></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\frac{\\text{Net income}}{\\text{Total debt}}</annotation></semantics></math>"
    ],
    "reason": "Shows the fraction of outstanding debt covered by one year of operating cash."
  },
  {
    "id": "cash-flow-16",
    "name": "interest coverage on an earnings basis",
    "sources": {
      "c2c-cash-flow": 16
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mrow><mi mathvariant=\"normal\">E</mi><mi mathvariant=\"normal\">B</mi><mi mathvariant=\"normal\">I</mi><mi mathvariant=\"normal\">T</mi></mrow></mrow><mrow><mtext>Interest&#x000A0;expense</mtext></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\frac{\\mathrm{EBIT}}{\\text{Interest expense}}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mrow><mi mathvariant=\"normal\">E</mi><mi mathvariant=\"normal\">B</mi><mi mathvariant=\"normal\">I</mi><mi mathvariant=\"normal\">T</mi></mrow></mrow><mrow><mtext>Total&#x000A0;debt</mtext></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\frac{\\mathrm{EBIT}}{\\text{Total debt}}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mtext>Interest&#x000A0;expense</mtext></mrow><mrow><mrow><mi mathvariant=\"normal\">E</mi><mi mathvariant=\"normal\">B</mi><mi mathvariant=\"normal\">I</mi><mi mathvariant=\"normal\">T</mi></mrow></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\frac{\\text{Interest expense}}{\\mathrm{EBIT}}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mtext>Net&#x000A0;income</mtext></mrow><mrow><mtext>Interest&#x000A0;expense</mtext></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\frac{\\text{Net income}}{\\text{Interest expense}}</annotation></semantics></math>"
    ],
    "reason": "EBIT is earnings before interest and tax. The ratio shows how many times those earnings cover interest expense."
  },
  {
    "id": "cash-flow-17",
    "name": "cash interest coverage when both interest and taxes were deducted from CFO",
    "sources": {
      "c2c-cash-flow": 23
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">O</mi></mrow><mo>&#x0002B;</mo><mi>I</mi><mo>&#x0002B;</mo><mi>T</mi></mrow><mrow><mi>I</mi></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\frac{\\mathrm{CFO}+I+T}{I}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">O</mi></mrow><mo>&#x02212;</mo><mi>I</mi><mo>&#x02212;</mo><mi>T</mi></mrow><mrow><mi>I</mi></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\frac{\\mathrm{CFO}-I-T}{I}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">O</mi></mrow><mo>&#x0002B;</mo><mi>I</mi></mrow><mrow><mi>I</mi></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\frac{\\mathrm{CFO}+I}{I}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">O</mi></mrow><mo>&#x0002B;</mo><mi>T</mi></mrow><mrow><mi>I</mi></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\frac{\\mathrm{CFO}+T}{I}</annotation></semantics></math>"
    ],
    "reason": "I is interest paid and T is taxes paid. Add cash interest and taxes back only to the extent they were already deducted in CFO."
  },
  {
    "id": "cash-flow-18",
    "name": "capital expenditure coverage",
    "sources": {
      "c2c-cash-flow": 24
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">O</mi></mrow></mrow><mrow><mtext>Cash&#x000A0;capital&#x000A0;expenditure</mtext></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\frac{\\mathrm{CFO}}{\\text{Cash capital expenditure}}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mtext>Cash&#x000A0;capital&#x000A0;expenditure</mtext></mrow><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">O</mi></mrow></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\frac{\\text{Cash capital expenditure}}{\\mathrm{CFO}}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">O</mi></mrow></mrow><mrow><mtext>Total&#x000A0;assets</mtext></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\frac{\\mathrm{CFO}}{\\text{Total assets}}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mtext>Net&#x000A0;income</mtext></mrow><mrow><mtext>Cash&#x000A0;capital&#x000A0;expenditure</mtext></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\frac{\\text{Net income}}{\\text{Cash capital expenditure}}</annotation></semantics></math>"
    ],
    "reason": "Measures whether operating cash can fund spending on long-term assets."
  },
  {
    "id": "cash-flow-19",
    "name": "cash dividend coverage",
    "sources": {
      "c2c-cash-flow": 25
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">O</mi></mrow></mrow><mrow><mtext>Cash&#x000A0;dividends&#x000A0;paid</mtext></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\frac{\\mathrm{CFO}}{\\text{Cash dividends paid}}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mtext>Cash&#x000A0;dividends&#x000A0;paid</mtext></mrow><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">O</mi></mrow></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\frac{\\text{Cash dividends paid}}{\\mathrm{CFO}}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">O</mi></mrow></mrow><mrow><mtext>Net&#x000A0;income</mtext></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\frac{\\mathrm{CFO}}{\\text{Net income}}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">O</mi></mrow></mrow><mrow><mtext>Net&#x000A0;sales</mtext></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\frac{\\mathrm{CFO}}{\\text{Net sales}}</annotation></semantics></math>"
    ],
    "reason": "Measures how many times operating cash covers cash dividends."
  },
  {
    "id": "cash-flow-20",
    "name": "cash flow per share",
    "sources": {
      "c2c-cash-flow": 18
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">P</mi><mi mathvariant=\"normal\">S</mi></mrow><mo>&#x0003D;</mo><mfrac><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">O</mi></mrow></mrow><mrow><mtext>Shares&#x000A0;outstanding</mtext></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\mathrm{CFPS}=\\frac{\\mathrm{CFO}}{\\text{Shares outstanding}}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">P</mi><mi mathvariant=\"normal\">S</mi></mrow><mo>&#x0003D;</mo><mfrac><mrow><mtext>Net&#x000A0;income</mtext></mrow><mrow><mtext>Shares&#x000A0;outstanding</mtext></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\mathrm{CFPS}=\\frac{\\text{Net income}}{\\text{Shares outstanding}}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">P</mi><mi mathvariant=\"normal\">S</mi></mrow><mo>&#x0003D;</mo><mfrac><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">O</mi></mrow></mrow><mrow><mtext>Share&#x000A0;price</mtext></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\mathrm{CFPS}=\\frac{\\mathrm{CFO}}{\\text{Share price}}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">P</mi><mi mathvariant=\"normal\">S</mi></mrow><mo>&#x0003D;</mo><mfrac><mrow><mtext>Shares&#x000A0;outstanding</mtext></mrow><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">O</mi></mrow></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\mathrm{CFPS}=\\frac{\\text{Shares outstanding}}{\\mathrm{CFO}}</annotation></semantics></math>"
    ],
    "reason": "Operating cash attributable to each share. The example uses millions of dollars and millions of shares."
  },
  {
    "id": "cash-flow-21",
    "name": "price to cash flow",
    "sources": {
      "c2c-cash-flow": 17
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">P</mi><mo>&#x0002F;</mo><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">F</mi></mrow><mo>&#x0003D;</mo><mfrac><mrow><mtext>Market&#x000A0;price&#x000A0;per&#x000A0;share</mtext></mrow><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">P</mi><mi mathvariant=\"normal\">S</mi></mrow></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\mathrm{P/CF}=\\frac{\\text{Market price per share}}{\\mathrm{CFPS}}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">P</mi><mo>&#x0002F;</mo><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">F</mi></mrow><mo>&#x0003D;</mo><mfrac><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">P</mi><mi mathvariant=\"normal\">S</mi></mrow></mrow><mrow><mtext>Market&#x000A0;price&#x000A0;per&#x000A0;share</mtext></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\mathrm{P/CF}=\\frac{\\mathrm{CFPS}}{\\text{Market price per share}}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">P</mi><mo>&#x0002F;</mo><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">F</mi></mrow><mo>&#x0003D;</mo><mfrac><mrow><mtext>Market&#x000A0;price&#x000A0;per&#x000A0;share</mtext></mrow><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">O</mi></mrow></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\mathrm{P/CF}=\\frac{\\text{Market price per share}}{\\mathrm{CFO}}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">P</mi><mo>&#x0002F;</mo><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">F</mi></mrow><mo>&#x0003D;</mo><mfrac><mrow><mtext>Market&#x000A0;price&#x000A0;per&#x000A0;share</mtext></mrow><mrow><mtext>Earnings&#x000A0;per&#x000A0;share</mtext></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\mathrm{P/CF}=\\frac{\\text{Market price per share}}{\\text{Earnings per share}}</annotation></semantics></math>"
    ],
    "reason": "Shows how much an investor pays for each unit of operating cash per share."
  },
  {
    "id": "cash-flow-22",
    "name": "the cash flow to net income ratio",
    "sources": {
      "c2c-cash-flow": 19
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">O</mi></mrow></mrow><mrow><mtext>Net&#x000A0;income</mtext></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\frac{\\mathrm{CFO}}{\\text{Net income}}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mtext>Net&#x000A0;income</mtext></mrow><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">O</mi></mrow></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\frac{\\text{Net income}}{\\mathrm{CFO}}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">O</mi></mrow></mrow><mrow><mtext>Net&#x000A0;sales</mtext></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\frac{\\mathrm{CFO}}{\\text{Net sales}}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">O</mi></mrow></mrow><mrow><mtext>Total&#x000A0;debt</mtext></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\frac{\\mathrm{CFO}}{\\text{Total debt}}</annotation></semantics></math>"
    ],
    "reason": "Tests whether positive accounting profit is backed by cash. A zero or negative profit changes how the ratio can be interpreted."
  },
  {
    "id": "cash-flow-23",
    "name": "cash flow margin",
    "sources": {
      "c2c-cash-flow": 26
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">O</mi></mrow></mrow><mrow><mtext>Net&#x000A0;sales</mtext></mrow></mfrac><mo>&#x000D7;</mo><mn>100</mn><mi>&#x00025;</mi></mrow><annotation encoding=\"application/x-tex\">\\frac{\\mathrm{CFO}}{\\text{Net sales}}\\times100\\%</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">O</mi></mrow></mrow><mrow><mtext>Net&#x000A0;income</mtext></mrow></mfrac><mo>&#x000D7;</mo><mn>100</mn><mi>&#x00025;</mi></mrow><annotation encoding=\"application/x-tex\">\\frac{\\mathrm{CFO}}{\\text{Net income}}\\times100\\%</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mtext>Net&#x000A0;income</mtext></mrow><mrow><mtext>Net&#x000A0;sales</mtext></mrow></mfrac><mo>&#x000D7;</mo><mn>100</mn><mi>&#x00025;</mi></mrow><annotation encoding=\"application/x-tex\">\\frac{\\text{Net income}}{\\text{Net sales}}\\times100\\%</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">O</mi></mrow></mrow><mrow><mtext>Total&#x000A0;debt</mtext></mrow></mfrac><mo>&#x000D7;</mo><mn>100</mn><mi>&#x00025;</mi></mrow><annotation encoding=\"application/x-tex\">\\frac{\\mathrm{CFO}}{\\text{Total debt}}\\times100\\%</annotation></semantics></math>"
    ],
    "reason": "Measures the percentage of net sales converted to operating cash."
  },
  {
    "id": "cash-flow-24",
    "name": "the indicative debt repayment period",
    "sources": {
      "c2c-cash-flow": 22
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mtext>Total&#x000A0;debt</mtext></mrow><mrow><mtext>Annual&#x000A0;CFO</mtext></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\frac{\\text{Total debt}}{\\text{Annual CFO}}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mtext>Annual&#x000A0;CFO</mtext></mrow><mrow><mtext>Total&#x000A0;debt</mtext></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\frac{\\text{Annual CFO}}{\\text{Total debt}}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mtext>Current&#x000A0;liabilities</mtext></mrow><mrow><mtext>Annual&#x000A0;CFO</mtext></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\frac{\\text{Current liabilities}}{\\text{Annual CFO}}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mtext>Total&#x000A0;debt</mtext></mrow><mrow><mtext>Annual&#x000A0;revenue</mtext></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\frac{\\text{Total debt}}{\\text{Annual revenue}}</annotation></semantics></math>"
    ],
    "reason": "Supporting inference. Estimates years to repay debt if annual CFO stays constant and all of it is used for repayment."
  },
  {
    "id": "financial-ratios-1",
    "name": "gross profit",
    "sources": {
      "c2c-financial-ratios": 5
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">G</mi><mi mathvariant=\"normal\">P</mi></mrow><mo>&#x0003D;</mo><mi>S</mi><mo>&#x02212;</mo><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">O</mi><mi mathvariant=\"normal\">G</mi><mi mathvariant=\"normal\">S</mi></mrow></mrow><annotation encoding=\"application/x-tex\">\\mathrm{GP}=S-\\mathrm{COGS}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">G</mi><mi mathvariant=\"normal\">P</mi></mrow><mo>&#x0003D;</mo><mi>S</mi><mo>&#x02212;</mo><mrow><mi mathvariant=\"normal\">O</mi><mi mathvariant=\"normal\">p</mi><mi mathvariant=\"normal\">E</mi><mi mathvariant=\"normal\">x</mi></mrow></mrow><annotation encoding=\"application/x-tex\">\\mathrm{GP}=S-\\mathrm{OpEx}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">G</mi><mi mathvariant=\"normal\">P</mi></mrow><mo>&#x0003D;</mo><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">O</mi><mi mathvariant=\"normal\">G</mi><mi mathvariant=\"normal\">S</mi></mrow><mo>&#x02212;</mo><mi>S</mi></mrow><annotation encoding=\"application/x-tex\">\\mathrm{GP}=\\mathrm{COGS}-S</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">G</mi><mi mathvariant=\"normal\">P</mi></mrow><mo>&#x0003D;</mo><mi>S</mi><mo>&#x0002B;</mo><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">O</mi><mi mathvariant=\"normal\">G</mi><mi mathvariant=\"normal\">S</mi></mrow></mrow><annotation encoding=\"application/x-tex\">\\mathrm{GP}=S+\\mathrm{COGS}</annotation></semantics></math>"
    ],
    "reason": "S is revenue. Subtract cost of goods sold (COGS) to find profit after direct costs."
  },
  {
    "id": "financial-ratios-2",
    "name": "operating profit given gross profit",
    "sources": {
      "c2c-financial-ratios": 7
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">O</mi><mi mathvariant=\"normal\">P</mi></mrow><mo>&#x0003D;</mo><mrow><mi mathvariant=\"normal\">G</mi><mi mathvariant=\"normal\">P</mi></mrow><mo>&#x02212;</mo><mrow><mi mathvariant=\"normal\">O</mi><mi mathvariant=\"normal\">p</mi><mi mathvariant=\"normal\">E</mi><mi mathvariant=\"normal\">x</mi></mrow></mrow><annotation encoding=\"application/x-tex\">\\mathrm{OP}=\\mathrm{GP}-\\mathrm{OpEx}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">O</mi><mi mathvariant=\"normal\">P</mi></mrow><mo>&#x0003D;</mo><mrow><mi mathvariant=\"normal\">G</mi><mi mathvariant=\"normal\">P</mi></mrow><mo>&#x0002B;</mo><mrow><mi mathvariant=\"normal\">O</mi><mi mathvariant=\"normal\">p</mi><mi mathvariant=\"normal\">E</mi><mi mathvariant=\"normal\">x</mi></mrow></mrow><annotation encoding=\"application/x-tex\">\\mathrm{OP}=\\mathrm{GP}+\\mathrm{OpEx}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">O</mi><mi mathvariant=\"normal\">P</mi></mrow><mo>&#x0003D;</mo><mrow><mi mathvariant=\"normal\">G</mi><mi mathvariant=\"normal\">P</mi></mrow><mo>&#x02212;</mo><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">O</mi><mi mathvariant=\"normal\">G</mi><mi mathvariant=\"normal\">S</mi></mrow></mrow><annotation encoding=\"application/x-tex\">\\mathrm{OP}=\\mathrm{GP}-\\mathrm{COGS}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">O</mi><mi mathvariant=\"normal\">P</mi></mrow><mo>&#x0003D;</mo><mrow><mi mathvariant=\"normal\">O</mi><mi mathvariant=\"normal\">p</mi><mi mathvariant=\"normal\">E</mi><mi mathvariant=\"normal\">x</mi></mrow><mo>&#x02212;</mo><mrow><mi mathvariant=\"normal\">G</mi><mi mathvariant=\"normal\">P</mi></mrow></mrow><annotation encoding=\"application/x-tex\">\\mathrm{OP}=\\mathrm{OpEx}-\\mathrm{GP}</annotation></semantics></math>"
    ],
    "reason": "Subtract operating expenses (OpEx) from gross profit. The comparison slides label operating profit as EBIT."
  },
  {
    "id": "financial-ratios-3",
    "name": "EBITDA given EBIT",
    "sources": {
      "c2c-financial-ratios": 17
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">E</mi><mi mathvariant=\"normal\">B</mi><mi mathvariant=\"normal\">I</mi><mi mathvariant=\"normal\">T</mi><mi mathvariant=\"normal\">D</mi><mi mathvariant=\"normal\">A</mi></mrow><mo>&#x0003D;</mo><mrow><mi mathvariant=\"normal\">E</mi><mi mathvariant=\"normal\">B</mi><mi mathvariant=\"normal\">I</mi><mi mathvariant=\"normal\">T</mi></mrow><mo>&#x0002B;</mo><mi>D</mi><mo>&#x0002B;</mo><mi>A</mi></mrow><annotation encoding=\"application/x-tex\">\\mathrm{EBITDA}=\\mathrm{EBIT}+D+A</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">E</mi><mi mathvariant=\"normal\">B</mi><mi mathvariant=\"normal\">I</mi><mi mathvariant=\"normal\">T</mi><mi mathvariant=\"normal\">D</mi><mi mathvariant=\"normal\">A</mi></mrow><mo>&#x0003D;</mo><mrow><mi mathvariant=\"normal\">E</mi><mi mathvariant=\"normal\">B</mi><mi mathvariant=\"normal\">I</mi><mi mathvariant=\"normal\">T</mi></mrow><mo>&#x02212;</mo><mi>D</mi><mo>&#x02212;</mo><mi>A</mi></mrow><annotation encoding=\"application/x-tex\">\\mathrm{EBITDA}=\\mathrm{EBIT}-D-A</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">E</mi><mi mathvariant=\"normal\">B</mi><mi mathvariant=\"normal\">I</mi><mi mathvariant=\"normal\">T</mi><mi mathvariant=\"normal\">D</mi><mi mathvariant=\"normal\">A</mi></mrow><mo>&#x0003D;</mo><mrow><mi mathvariant=\"normal\">E</mi><mi mathvariant=\"normal\">B</mi><mi mathvariant=\"normal\">I</mi><mi mathvariant=\"normal\">T</mi></mrow><mo>&#x0002B;</mo><mi>D</mi><mo>&#x02212;</mo><mi>A</mi></mrow><annotation encoding=\"application/x-tex\">\\mathrm{EBITDA}=\\mathrm{EBIT}+D-A</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">E</mi><mi mathvariant=\"normal\">B</mi><mi mathvariant=\"normal\">I</mi><mi mathvariant=\"normal\">T</mi><mi mathvariant=\"normal\">D</mi><mi mathvariant=\"normal\">A</mi></mrow><mo>&#x0003D;</mo><mrow><mi mathvariant=\"normal\">E</mi><mi mathvariant=\"normal\">B</mi><mi mathvariant=\"normal\">I</mi><mi mathvariant=\"normal\">T</mi></mrow><mo>&#x0002B;</mo><mi>A</mi><mo>&#x02212;</mo><mi>D</mi></mrow><annotation encoding=\"application/x-tex\">\\mathrm{EBITDA}=\\mathrm{EBIT}+A-D</annotation></semantics></math>"
    ],
    "reason": "Supporting definition. Add depreciation (D) and amortisation (A) to earnings before interest and tax."
  },
  {
    "id": "financial-ratios-4",
    "name": "net profit given operating profit",
    "sources": {
      "c2c-financial-ratios": 8
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">N</mi><mi mathvariant=\"normal\">P</mi></mrow><mo>&#x0003D;</mo><mrow><mi mathvariant=\"normal\">O</mi><mi mathvariant=\"normal\">P</mi></mrow><mo>&#x02212;</mo><mi>I</mi><mo>&#x02212;</mo><mi>T</mi><mo>&#x02212;</mo><mi>O</mi></mrow><annotation encoding=\"application/x-tex\">\\mathrm{NP}=\\mathrm{OP}-I-T-O</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">N</mi><mi mathvariant=\"normal\">P</mi></mrow><mo>&#x0003D;</mo><mrow><mi mathvariant=\"normal\">O</mi><mi mathvariant=\"normal\">P</mi></mrow><mo>&#x0002B;</mo><mi>I</mi><mo>&#x0002B;</mo><mi>T</mi><mo>&#x0002B;</mo><mi>O</mi></mrow><annotation encoding=\"application/x-tex\">\\mathrm{NP}=\\mathrm{OP}+I+T+O</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">N</mi><mi mathvariant=\"normal\">P</mi></mrow><mo>&#x0003D;</mo><mrow><mi mathvariant=\"normal\">O</mi><mi mathvariant=\"normal\">P</mi></mrow><mo>&#x02212;</mo><mi>I</mi><mo>&#x0002B;</mo><mi>T</mi><mo>&#x02212;</mo><mi>O</mi></mrow><annotation encoding=\"application/x-tex\">\\mathrm{NP}=\\mathrm{OP}-I+T-O</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">N</mi><mi mathvariant=\"normal\">P</mi></mrow><mo>&#x0003D;</mo><mrow><mi mathvariant=\"normal\">O</mi><mi mathvariant=\"normal\">P</mi></mrow><mo>&#x02212;</mo><mi>T</mi><mo>&#x02212;</mo><mi>O</mi></mrow><annotation encoding=\"application/x-tex\">\\mathrm{NP}=\\mathrm{OP}-T-O</annotation></semantics></math>"
    ],
    "reason": "Subtract interest (I), taxes (T) and other net non-operating expenses (O) in the slide’s example."
  },
  {
    "id": "financial-ratios-5",
    "name": "capital employed using total assets",
    "sources": {
      "c2c-financial-ratios": 10
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">E</mi></mrow><mo>&#x0003D;</mo><mtext>Total&#x000A0;assets</mtext><mo>&#x02212;</mo><mtext>Current&#x000A0;liabilities</mtext></mrow><annotation encoding=\"application/x-tex\">\\mathrm{CE}=\\text{Total assets}-\\text{Current liabilities}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">E</mi></mrow><mo>&#x0003D;</mo><mtext>Total&#x000A0;assets</mtext><mo>&#x0002B;</mo><mtext>Current&#x000A0;liabilities</mtext></mrow><annotation encoding=\"application/x-tex\">\\mathrm{CE}=\\text{Total assets}+\\text{Current liabilities}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">E</mi></mrow><mo>&#x0003D;</mo><mtext>Current&#x000A0;assets</mtext><mo>&#x02212;</mo><mtext>Current&#x000A0;liabilities</mtext></mrow><annotation encoding=\"application/x-tex\">\\mathrm{CE}=\\text{Current assets}-\\text{Current liabilities}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">E</mi></mrow><mo>&#x0003D;</mo><mtext>Total&#x000A0;assets</mtext><mo>&#x02212;</mo><mtext>Current&#x000A0;assets</mtext></mrow><annotation encoding=\"application/x-tex\">\\mathrm{CE}=\\text{Total assets}-\\text{Current assets}</annotation></semantics></math>"
    ],
    "reason": "Supporting definition for the ROCE denominator."
  },
  {
    "id": "financial-ratios-6",
    "name": "gross profit margin",
    "sources": {
      "c2c-financial-ratios": 5
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mrow><mi mathvariant=\"normal\">G</mi><mi mathvariant=\"normal\">P</mi></mrow></mrow><mrow><mi>S</mi></mrow></mfrac><mo>&#x000D7;</mo><mn>100</mn><mi>&#x00025;</mi></mrow><annotation encoding=\"application/x-tex\">\\frac{\\mathrm{GP}}{S}\\times100\\%</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">O</mi><mi mathvariant=\"normal\">G</mi><mi mathvariant=\"normal\">S</mi></mrow></mrow><mrow><mi>S</mi></mrow></mfrac><mo>&#x000D7;</mo><mn>100</mn><mi>&#x00025;</mi></mrow><annotation encoding=\"application/x-tex\">\\frac{\\mathrm{COGS}}{S}\\times100\\%</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mrow><mi mathvariant=\"normal\">G</mi><mi mathvariant=\"normal\">P</mi></mrow></mrow><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">O</mi><mi mathvariant=\"normal\">G</mi><mi mathvariant=\"normal\">S</mi></mrow></mrow></mfrac><mo>&#x000D7;</mo><mn>100</mn><mi>&#x00025;</mi></mrow><annotation encoding=\"application/x-tex\">\\frac{\\mathrm{GP}}{\\mathrm{COGS}}\\times100\\%</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mrow><mi mathvariant=\"normal\">O</mi><mi mathvariant=\"normal\">P</mi></mrow></mrow><mrow><mi>S</mi></mrow></mfrac><mo>&#x000D7;</mo><mn>100</mn><mi>&#x00025;</mi></mrow><annotation encoding=\"application/x-tex\">\\frac{\\mathrm{OP}}{S}\\times100\\%</annotation></semantics></math>"
    ],
    "reason": "Shows the share of revenue remaining after direct costs."
  },
  {
    "id": "financial-ratios-7",
    "name": "operating profit margin",
    "sources": {
      "c2c-financial-ratios": 7
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mrow><mi mathvariant=\"normal\">O</mi><mi mathvariant=\"normal\">P</mi></mrow></mrow><mrow><mi>S</mi></mrow></mfrac><mo>&#x000D7;</mo><mn>100</mn><mi>&#x00025;</mi></mrow><annotation encoding=\"application/x-tex\">\\frac{\\mathrm{OP}}{S}\\times100\\%</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mrow><mi mathvariant=\"normal\">G</mi><mi mathvariant=\"normal\">P</mi></mrow></mrow><mrow><mi>S</mi></mrow></mfrac><mo>&#x000D7;</mo><mn>100</mn><mi>&#x00025;</mi></mrow><annotation encoding=\"application/x-tex\">\\frac{\\mathrm{GP}}{S}\\times100\\%</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mrow><mi mathvariant=\"normal\">N</mi><mi mathvariant=\"normal\">P</mi></mrow></mrow><mrow><mi>S</mi></mrow></mfrac><mo>&#x000D7;</mo><mn>100</mn><mi>&#x00025;</mi></mrow><annotation encoding=\"application/x-tex\">\\frac{\\mathrm{NP}}{S}\\times100\\%</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mrow><mi mathvariant=\"normal\">O</mi><mi mathvariant=\"normal\">P</mi></mrow></mrow><mrow><mrow><mi mathvariant=\"normal\">G</mi><mi mathvariant=\"normal\">P</mi></mrow></mrow></mfrac><mo>&#x000D7;</mo><mn>100</mn><mi>&#x00025;</mi></mrow><annotation encoding=\"application/x-tex\">\\frac{\\mathrm{OP}}{\\mathrm{GP}}\\times100\\%</annotation></semantics></math>"
    ],
    "reason": "Shows the share of revenue remaining after direct and operating costs."
  },
  {
    "id": "financial-ratios-8",
    "name": "net profit margin",
    "sources": {
      "c2c-financial-ratios": 8
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mrow><mi mathvariant=\"normal\">N</mi><mi mathvariant=\"normal\">P</mi></mrow></mrow><mrow><mi>S</mi></mrow></mfrac><mo>&#x000D7;</mo><mn>100</mn><mi>&#x00025;</mi></mrow><annotation encoding=\"application/x-tex\">\\frac{\\mathrm{NP}}{S}\\times100\\%</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mrow><mi mathvariant=\"normal\">O</mi><mi mathvariant=\"normal\">P</mi></mrow></mrow><mrow><mi>S</mi></mrow></mfrac><mo>&#x000D7;</mo><mn>100</mn><mi>&#x00025;</mi></mrow><annotation encoding=\"application/x-tex\">\\frac{\\mathrm{OP}}{S}\\times100\\%</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mrow><mi mathvariant=\"normal\">N</mi><mi mathvariant=\"normal\">P</mi></mrow></mrow><mrow><mrow><mi mathvariant=\"normal\">G</mi><mi mathvariant=\"normal\">P</mi></mrow></mrow></mfrac><mo>&#x000D7;</mo><mn>100</mn><mi>&#x00025;</mi></mrow><annotation encoding=\"application/x-tex\">\\frac{\\mathrm{NP}}{\\mathrm{GP}}\\times100\\%</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mrow><mi mathvariant=\"normal\">G</mi><mi mathvariant=\"normal\">P</mi></mrow></mrow><mrow><mi>S</mi></mrow></mfrac><mo>&#x000D7;</mo><mn>100</mn><mi>&#x00025;</mi></mrow><annotation encoding=\"application/x-tex\">\\frac{\\mathrm{GP}}{S}\\times100\\%</annotation></semantics></math>"
    ],
    "reason": "Shows final profit per unit of revenue after relevant expenses."
  },
  {
    "id": "financial-ratios-9",
    "name": "EBITDA margin",
    "sources": {
      "c2c-financial-ratios": 17
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mrow><mi mathvariant=\"normal\">E</mi><mi mathvariant=\"normal\">B</mi><mi mathvariant=\"normal\">I</mi><mi mathvariant=\"normal\">T</mi><mi mathvariant=\"normal\">D</mi><mi mathvariant=\"normal\">A</mi></mrow></mrow><mrow><mi>S</mi></mrow></mfrac><mo>&#x000D7;</mo><mn>100</mn><mi>&#x00025;</mi></mrow><annotation encoding=\"application/x-tex\">\\frac{\\mathrm{EBITDA}}{S}\\times100\\%</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mrow><mi mathvariant=\"normal\">E</mi><mi mathvariant=\"normal\">B</mi><mi mathvariant=\"normal\">I</mi><mi mathvariant=\"normal\">T</mi></mrow></mrow><mrow><mi>S</mi></mrow></mfrac><mo>&#x000D7;</mo><mn>100</mn><mi>&#x00025;</mi></mrow><annotation encoding=\"application/x-tex\">\\frac{\\mathrm{EBIT}}{S}\\times100\\%</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mrow><mi mathvariant=\"normal\">E</mi><mi mathvariant=\"normal\">B</mi><mi mathvariant=\"normal\">I</mi><mi mathvariant=\"normal\">T</mi><mi mathvariant=\"normal\">D</mi><mi mathvariant=\"normal\">A</mi></mrow></mrow><mrow><mrow><mi mathvariant=\"normal\">O</mi><mi mathvariant=\"normal\">p</mi><mi mathvariant=\"normal\">E</mi><mi mathvariant=\"normal\">x</mi></mrow></mrow></mfrac><mo>&#x000D7;</mo><mn>100</mn><mi>&#x00025;</mi></mrow><annotation encoding=\"application/x-tex\">\\frac{\\mathrm{EBITDA}}{\\mathrm{OpEx}}\\times100\\%</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mi>S</mi></mrow><mrow><mrow><mi mathvariant=\"normal\">E</mi><mi mathvariant=\"normal\">B</mi><mi mathvariant=\"normal\">I</mi><mi mathvariant=\"normal\">T</mi><mi mathvariant=\"normal\">D</mi><mi mathvariant=\"normal\">A</mi></mrow></mrow></mfrac><mo>&#x000D7;</mo><mn>100</mn><mi>&#x00025;</mi></mrow><annotation encoding=\"application/x-tex\">\\frac{S}{\\mathrm{EBITDA}}\\times100\\%</annotation></semantics></math>"
    ],
    "reason": "Compares earnings before financing, tax, depreciation and amortisation with revenue."
  },
  {
    "id": "financial-ratios-10",
    "name": "return on capital employed",
    "sources": {
      "c2c-financial-ratios": 10
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">R</mi><mi mathvariant=\"normal\">O</mi><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">E</mi></mrow><mo>&#x0003D;</mo><mfrac><mrow><mrow><mi mathvariant=\"normal\">E</mi><mi mathvariant=\"normal\">B</mi><mi mathvariant=\"normal\">I</mi><mi mathvariant=\"normal\">T</mi></mrow></mrow><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">E</mi></mrow></mrow></mfrac><mo>&#x000D7;</mo><mn>100</mn><mi>&#x00025;</mi></mrow><annotation encoding=\"application/x-tex\">\\mathrm{ROCE}=\\frac{\\mathrm{EBIT}}{\\mathrm{CE}}\\times100\\%</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">R</mi><mi mathvariant=\"normal\">O</mi><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">E</mi></mrow><mo>&#x0003D;</mo><mfrac><mrow><mrow><mi mathvariant=\"normal\">E</mi><mi mathvariant=\"normal\">B</mi><mi mathvariant=\"normal\">I</mi><mi mathvariant=\"normal\">T</mi></mrow></mrow><mrow><mi>S</mi></mrow></mfrac><mo>&#x000D7;</mo><mn>100</mn><mi>&#x00025;</mi></mrow><annotation encoding=\"application/x-tex\">\\mathrm{ROCE}=\\frac{\\mathrm{EBIT}}{S}\\times100\\%</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">R</mi><mi mathvariant=\"normal\">O</mi><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">E</mi></mrow><mo>&#x0003D;</mo><mfrac><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">E</mi></mrow></mrow><mrow><mrow><mi mathvariant=\"normal\">E</mi><mi mathvariant=\"normal\">B</mi><mi mathvariant=\"normal\">I</mi><mi mathvariant=\"normal\">T</mi></mrow></mrow></mfrac><mo>&#x000D7;</mo><mn>100</mn><mi>&#x00025;</mi></mrow><annotation encoding=\"application/x-tex\">\\mathrm{ROCE}=\\frac{\\mathrm{CE}}{\\mathrm{EBIT}}\\times100\\%</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">R</mi><mi mathvariant=\"normal\">O</mi><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">E</mi></mrow><mo>&#x0003D;</mo><mfrac><mrow><mrow><mi mathvariant=\"normal\">E</mi><mi mathvariant=\"normal\">B</mi><mi mathvariant=\"normal\">I</mi><mi mathvariant=\"normal\">T</mi><mi mathvariant=\"normal\">D</mi><mi mathvariant=\"normal\">A</mi></mrow></mrow><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">E</mi></mrow></mrow></mfrac><mo>&#x000D7;</mo><mn>100</mn><mi>&#x00025;</mi></mrow><annotation encoding=\"application/x-tex\">\\mathrm{ROCE}=\\frac{\\mathrm{EBITDA}}{\\mathrm{CE}}\\times100\\%</annotation></semantics></math>"
    ],
    "reason": "Measures how efficiently the company uses capital to generate operating earnings."
  },
  {
    "id": "financial-ratios-11",
    "name": "percentage growth over the full period",
    "sources": {
      "c2c-financial-ratios": 9,
      "c2c-case-study": 9
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><msub><mi>X</mi><mrow><mrow><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">e</mi><mi mathvariant=\"normal\">w</mi></mrow></mrow></msub><mo>&#x02212;</mo><msub><mi>X</mi><mrow><mrow><mi mathvariant=\"normal\">o</mi><mi mathvariant=\"normal\">l</mi><mi mathvariant=\"normal\">d</mi></mrow></mrow></msub></mrow><mrow><msub><mi>X</mi><mrow><mrow><mi mathvariant=\"normal\">o</mi><mi mathvariant=\"normal\">l</mi><mi mathvariant=\"normal\">d</mi></mrow></mrow></msub></mrow></mfrac><mo>&#x000D7;</mo><mn>100</mn><mi>&#x00025;</mi></mrow><annotation encoding=\"application/x-tex\">\\frac{X_{\\mathrm{new}}-X_{\\mathrm{old}}}{X_{\\mathrm{old}}}\\times100\\%</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><msub><mi>X</mi><mrow><mrow><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">e</mi><mi mathvariant=\"normal\">w</mi></mrow></mrow></msub><mo>&#x02212;</mo><msub><mi>X</mi><mrow><mrow><mi mathvariant=\"normal\">o</mi><mi mathvariant=\"normal\">l</mi><mi mathvariant=\"normal\">d</mi></mrow></mrow></msub></mrow><mrow><msub><mi>X</mi><mrow><mrow><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">e</mi><mi mathvariant=\"normal\">w</mi></mrow></mrow></msub></mrow></mfrac><mo>&#x000D7;</mo><mn>100</mn><mi>&#x00025;</mi></mrow><annotation encoding=\"application/x-tex\">\\frac{X_{\\mathrm{new}}-X_{\\mathrm{old}}}{X_{\\mathrm{new}}}\\times100\\%</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><msub><mi>X</mi><mrow><mrow><mi mathvariant=\"normal\">o</mi><mi mathvariant=\"normal\">l</mi><mi mathvariant=\"normal\">d</mi></mrow></mrow></msub><mo>&#x02212;</mo><msub><mi>X</mi><mrow><mrow><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">e</mi><mi mathvariant=\"normal\">w</mi></mrow></mrow></msub></mrow><mrow><msub><mi>X</mi><mrow><mrow><mi mathvariant=\"normal\">o</mi><mi mathvariant=\"normal\">l</mi><mi mathvariant=\"normal\">d</mi></mrow></mrow></msub></mrow></mfrac><mo>&#x000D7;</mo><mn>100</mn><mi>&#x00025;</mi></mrow><annotation encoding=\"application/x-tex\">\\frac{X_{\\mathrm{old}}-X_{\\mathrm{new}}}{X_{\\mathrm{old}}}\\times100\\%</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><msub><mi>X</mi><mrow><mrow><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">e</mi><mi mathvariant=\"normal\">w</mi></mrow></mrow></msub></mrow><mrow><msub><mi>X</mi><mrow><mrow><mi mathvariant=\"normal\">o</mi><mi mathvariant=\"normal\">l</mi><mi mathvariant=\"normal\">d</mi></mrow></mrow></msub></mrow></mfrac><mo>&#x000D7;</mo><mn>100</mn><mi>&#x00025;</mi></mrow><annotation encoding=\"application/x-tex\">\\frac{X_{\\mathrm{new}}}{X_{\\mathrm{old}}}\\times100\\%</annotation></semantics></math>"
    ],
    "reason": "Subtract the initial value from the final value, then divide by the nonzero initial value."
  },
  {
    "id": "financial-ratios-12",
    "name": "current assets in the simplified lecture model",
    "sources": {
      "c2c-financial-ratios": 12
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">A</mi></mrow><mo>&#x0003D;</mo><mi>C</mi><mo>&#x0002B;</mo><mrow><mi mathvariant=\"normal\">A</mi><mi mathvariant=\"normal\">R</mi></mrow><mo>&#x0002B;</mo><mrow><mi mathvariant=\"normal\">I</mi><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">v</mi></mrow></mrow><annotation encoding=\"application/x-tex\">\\mathrm{CA}=C+\\mathrm{AR}+\\mathrm{Inv}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">A</mi></mrow><mo>&#x0003D;</mo><mi>C</mi><mo>&#x0002B;</mo><mrow><mi mathvariant=\"normal\">A</mi><mi mathvariant=\"normal\">R</mi></mrow><mo>&#x02212;</mo><mrow><mi mathvariant=\"normal\">I</mi><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">v</mi></mrow></mrow><annotation encoding=\"application/x-tex\">\\mathrm{CA}=C+\\mathrm{AR}-\\mathrm{Inv}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">A</mi></mrow><mo>&#x0003D;</mo><mi>C</mi><mo>&#x0002B;</mo><mrow><mi mathvariant=\"normal\">I</mi><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">v</mi></mrow><mo>&#x02212;</mo><mrow><mi mathvariant=\"normal\">A</mi><mi mathvariant=\"normal\">R</mi></mrow></mrow><annotation encoding=\"application/x-tex\">\\mathrm{CA}=C+\\mathrm{Inv}-\\mathrm{AR}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">A</mi></mrow><mo>&#x0003D;</mo><mi>C</mi><mo>&#x0002B;</mo><mrow><mi mathvariant=\"normal\">A</mi><mi mathvariant=\"normal\">R</mi></mrow><mo>&#x0002B;</mo><mrow><mi mathvariant=\"normal\">A</mi><mi mathvariant=\"normal\">P</mi></mrow></mrow><annotation encoding=\"application/x-tex\">\\mathrm{CA}=C+\\mathrm{AR}+\\mathrm{AP}</annotation></semantics></math>"
    ],
    "reason": "Add cash (C), accounts receivable (AR) and inventory (Inv) in the slide example."
  },
  {
    "id": "financial-ratios-13",
    "name": "quick assets in the simplified lecture model",
    "sources": {
      "c2c-financial-ratios": 14
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">Q</mi><mi mathvariant=\"normal\">A</mi></mrow><mo>&#x0003D;</mo><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">A</mi></mrow><mo>&#x02212;</mo><mrow><mi mathvariant=\"normal\">I</mi><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">v</mi></mrow></mrow><annotation encoding=\"application/x-tex\">\\mathrm{QA}=\\mathrm{CA}-\\mathrm{Inv}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">Q</mi><mi mathvariant=\"normal\">A</mi></mrow><mo>&#x0003D;</mo><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">A</mi></mrow><mo>&#x0002B;</mo><mrow><mi mathvariant=\"normal\">I</mi><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">v</mi></mrow></mrow><annotation encoding=\"application/x-tex\">\\mathrm{QA}=\\mathrm{CA}+\\mathrm{Inv}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">Q</mi><mi mathvariant=\"normal\">A</mi></mrow><mo>&#x0003D;</mo><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">A</mi></mrow><mo>&#x02212;</mo><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">L</mi></mrow></mrow><annotation encoding=\"application/x-tex\">\\mathrm{QA}=\\mathrm{CA}-\\mathrm{CL}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">Q</mi><mi mathvariant=\"normal\">A</mi></mrow><mo>&#x0003D;</mo><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">A</mi></mrow><mo>&#x02212;</mo><mrow><mi mathvariant=\"normal\">A</mi><mi mathvariant=\"normal\">R</mi></mrow></mrow><annotation encoding=\"application/x-tex\">\\mathrm{QA}=\\mathrm{CA}-\\mathrm{AR}</annotation></semantics></math>"
    ],
    "reason": "Exclude inventory from current assets. Some definitions also exclude prepayments."
  },
  {
    "id": "financial-ratios-14",
    "name": "the current ratio",
    "sources": {
      "c2c-financial-ratios": 12
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">A</mi></mrow></mrow><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">L</mi></mrow></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\frac{\\mathrm{CA}}{\\mathrm{CL}}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">L</mi></mrow></mrow><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">A</mi></mrow></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\frac{\\mathrm{CL}}{\\mathrm{CA}}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">A</mi></mrow><mo>&#x02212;</mo><mrow><mi mathvariant=\"normal\">I</mi><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">v</mi></mrow></mrow><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">L</mi></mrow></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\frac{\\mathrm{CA}-\\mathrm{Inv}}{\\mathrm{CL}}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">A</mi></mrow></mrow><mrow><mtext>Total&#x000A0;liabilities</mtext></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\frac{\\mathrm{CA}}{\\text{Total liabilities}}</annotation></semantics></math>"
    ],
    "reason": "Measures current assets per unit of current liabilities (CL). Review inventory and receivables before interpreting a high ratio."
  },
  {
    "id": "financial-ratios-15",
    "name": "the quick ratio in the lecture model",
    "sources": {
      "c2c-financial-ratios": 14
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">A</mi></mrow><mo>&#x02212;</mo><mrow><mi mathvariant=\"normal\">I</mi><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">v</mi></mrow></mrow><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">L</mi></mrow></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\frac{\\mathrm{CA}-\\mathrm{Inv}}{\\mathrm{CL}}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">A</mi></mrow></mrow><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">L</mi></mrow></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\frac{\\mathrm{CA}}{\\mathrm{CL}}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">A</mi></mrow><mo>&#x0002B;</mo><mrow><mi mathvariant=\"normal\">I</mi><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">v</mi></mrow></mrow><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">L</mi></mrow></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\frac{\\mathrm{CA}+\\mathrm{Inv}}{\\mathrm{CL}}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">A</mi></mrow><mo>&#x02212;</mo><mrow><mi mathvariant=\"normal\">A</mi><mi mathvariant=\"normal\">R</mi></mrow></mrow><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">L</mi></mrow></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\frac{\\mathrm{CA}-\\mathrm{AR}}{\\mathrm{CL}}</annotation></semantics></math>"
    ],
    "reason": "Measures short-term coverage without relying on inventory sales."
  },
  {
    "id": "financial-ratios-16",
    "name": "the cash ratio",
    "sources": {
      "c2c-financial-ratios": 11
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mi>C</mi><mo>&#x0002B;</mo><mtext>Cash&#x000A0;equivalents</mtext></mrow><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">L</mi></mrow></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\frac{C+\\text{Cash equivalents}}{\\mathrm{CL}}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mi>C</mi><mo>&#x0002B;</mo><mrow><mi mathvariant=\"normal\">A</mi><mi mathvariant=\"normal\">R</mi></mrow></mrow><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">L</mi></mrow></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\frac{C+\\mathrm{AR}}{\\mathrm{CL}}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">A</mi></mrow><mo>&#x02212;</mo><mrow><mi mathvariant=\"normal\">I</mi><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">v</mi></mrow></mrow><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">L</mi></mrow></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\frac{\\mathrm{CA}-\\mathrm{Inv}}{\\mathrm{CL}}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mi>C</mi><mo>&#x0002B;</mo><mtext>Cash&#x000A0;equivalents</mtext></mrow><mrow><mtext>Total&#x000A0;liabilities</mtext></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\frac{C+\\text{Cash equivalents}}{\\text{Total liabilities}}</annotation></semantics></math>"
    ],
    "reason": "Divide immediately available cash and cash equivalents by current liabilities."
  },
  {
    "id": "market-capitalisation-1",
    "name": "market capitalisation",
    "sources": {
      "c2c-market-capitalisation": 2
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mi>M</mi><mo>&#x0003D;</mo><mi>P</mi><mo>&#x000D7;</mo><mi>N</mi></mrow><annotation encoding=\"application/x-tex\">M=P\\times N</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mi>M</mi><mo>&#x0003D;</mo><mfrac><mrow><mi>P</mi></mrow><mrow><mi>N</mi></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">M=\\frac{P}{N}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mi>M</mi><mo>&#x0003D;</mo><mi>P</mi><mo>&#x0002B;</mo><mi>N</mi></mrow><annotation encoding=\"application/x-tex\">M=P+N</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mi>M</mi><mo>&#x0003D;</mo><mfrac><mrow><mi>N</mi></mrow><mrow><mi>P</mi></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">M=\\frac{N}{P}</annotation></semantics></math>"
    ],
    "reason": "Multiply the current share price (P) by the number of outstanding shares (N)."
  },
  {
    "id": "market-capitalisation-2",
    "name": "the share price implied by market capitalisation",
    "sources": {
      "c2c-market-capitalisation": 3
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mi>P</mi><mo>&#x0003D;</mo><mfrac><mrow><mi>M</mi></mrow><mrow><mi>N</mi></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">P=\\frac{M}{N}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mi>P</mi><mo>&#x0003D;</mo><mi>M</mi><mo>&#x000D7;</mo><mi>N</mi></mrow><annotation encoding=\"application/x-tex\">P=M\\times N</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mi>P</mi><mo>&#x0003D;</mo><mfrac><mrow><mi>N</mi></mrow><mrow><mi>M</mi></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">P=\\frac{N}{M}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mi>P</mi><mo>&#x0003D;</mo><mi>M</mi><mo>&#x02212;</mo><mi>N</mi></mrow><annotation encoding=\"application/x-tex\">P=M-N</annotation></semantics></math>"
    ],
    "reason": "Rearrange the market-cap equation to find price per share."
  },
  {
    "id": "market-capitalisation-3",
    "name": "sales revenue at a uniform unit selling price",
    "sources": {
      "c2c-market-capitalisation": 11,
      "c2c-case-study": 4
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mi>R</mi><mo>&#x0003D;</mo><mi>P</mi><mo>&#x000D7;</mo><mi>Q</mi></mrow><annotation encoding=\"application/x-tex\">R=P\\times Q</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mi>R</mi><mo>&#x0003D;</mo><mfrac><mrow><mi>P</mi></mrow><mrow><mi>Q</mi></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">R=\\frac{P}{Q}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mi>R</mi><mo>&#x0003D;</mo><mi>P</mi><mo>&#x0002B;</mo><mi>Q</mi></mrow><annotation encoding=\"application/x-tex\">R=P+Q</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mi>R</mi><mo>&#x0003D;</mo><mfrac><mrow><mi>Q</mi></mrow><mrow><mi>P</mi></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">R=\\frac{Q}{P}</annotation></semantics></math>"
    ],
    "reason": "Multiply the unit selling price by the quantity sold at that price."
  },
  {
    "id": "market-capitalisation-4",
    "name": "total cost using fixed cost, unit variable cost and production volume",
    "sources": {
      "c2c-market-capitalisation": 12
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">T</mi><mi mathvariant=\"normal\">C</mi></mrow><mo>&#x0003D;</mo><mrow><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">C</mi></mrow><mo>&#x0002B;</mo><mi>v</mi><mi>Q</mi></mrow><annotation encoding=\"application/x-tex\">\\mathrm{TC}=\\mathrm{FC}+vQ</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">T</mi><mi mathvariant=\"normal\">C</mi></mrow><mo>&#x0003D;</mo><mo stretchy=\"false\">&#x00028;</mo><mrow><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">C</mi></mrow><mo>&#x0002B;</mo><mi>v</mi><mo stretchy=\"false\">&#x00029;</mo><mi>Q</mi></mrow><annotation encoding=\"application/x-tex\">\\mathrm{TC}=(\\mathrm{FC}+v)Q</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">T</mi><mi mathvariant=\"normal\">C</mi></mrow><mo>&#x0003D;</mo><mrow><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">C</mi></mrow><mo>&#x02212;</mo><mi>v</mi><mi>Q</mi></mrow><annotation encoding=\"application/x-tex\">\\mathrm{TC}=\\mathrm{FC}-vQ</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">T</mi><mi mathvariant=\"normal\">C</mi></mrow><mo>&#x0003D;</mo><mrow><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">C</mi></mrow><mo>&#x0002B;</mo><mfrac><mrow><mi>v</mi></mrow><mrow><mi>Q</mi></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\mathrm{TC}=\\mathrm{FC}+\\frac{v}{Q}</annotation></semantics></math>"
    ],
    "reason": "Add fixed costs (FC) to unit variable cost (v) times production (Q)."
  },
  {
    "id": "gst-1",
    "name": "the GST amount on a taxable base B, where r is a percentage rate",
    "sources": {
      "c2c-gst": 5
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">G</mi><mi mathvariant=\"normal\">S</mi><mi mathvariant=\"normal\">T</mi></mrow><mo>&#x0003D;</mo><mi>B</mi><mo>&#x000D7;</mo><mfrac><mrow><mi>r</mi></mrow><mrow><mn>100</mn></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\mathrm{GST}=B\\times\\frac{r}{100}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">G</mi><mi mathvariant=\"normal\">S</mi><mi mathvariant=\"normal\">T</mi></mrow><mo>&#x0003D;</mo><mi>B</mi><mfrac><mrow><mi>r</mi></mrow><mrow><mn>200</mn></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\mathrm{GST}=B\\frac{r}{200}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">G</mi><mi mathvariant=\"normal\">S</mi><mi mathvariant=\"normal\">T</mi></mrow><mo>&#x0003D;</mo><mi>B</mi><mrow><mo stretchy=\"true\" fence=\"true\" form=\"prefix\">&#x00028;</mo><mn>1</mn><mo>&#x0002B;</mo><mfrac><mrow><mi>r</mi></mrow><mrow><mn>100</mn></mrow></mfrac><mo stretchy=\"true\" fence=\"true\" form=\"postfix\">&#x00029;</mo></mrow></mrow><annotation encoding=\"application/x-tex\">\\mathrm{GST}=B\\left(1+\\frac{r}{100}\\right)</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">G</mi><mi mathvariant=\"normal\">S</mi><mi mathvariant=\"normal\">T</mi></mrow><mo>&#x0003D;</mo><mfrac><mrow><mi>B</mi></mrow><mrow><mn>1</mn><mo>&#x0002B;</mo><mi>r</mi><mo>&#x0002F;</mo><mn>100</mn></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\mathrm{GST}=\\frac{B}{1+r/100}</annotation></semantics></math>"
    ],
    "reason": "B is the price before tax and r is the GST percentage given in the question."
  },
  {
    "id": "gst-2",
    "name": "each component of intra-state GST when r is the combined percentage rate",
    "sources": {
      "c2c-gst": 5
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">G</mi><mi mathvariant=\"normal\">S</mi><mi mathvariant=\"normal\">T</mi></mrow><mo>&#x0003D;</mo><mrow><mi mathvariant=\"normal\">S</mi><mi mathvariant=\"normal\">G</mi><mi mathvariant=\"normal\">S</mi><mi mathvariant=\"normal\">T</mi></mrow><mo>&#x0003D;</mo><mi>B</mi><mo>&#x000D7;</mo><mfrac><mrow><mi>r</mi></mrow><mrow><mn>200</mn></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\mathrm{CGST}=\\mathrm{SGST}=B\\times\\frac{r}{200}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">G</mi><mi mathvariant=\"normal\">S</mi><mi mathvariant=\"normal\">T</mi></mrow><mo>&#x0003D;</mo><mrow><mi mathvariant=\"normal\">S</mi><mi mathvariant=\"normal\">G</mi><mi mathvariant=\"normal\">S</mi><mi mathvariant=\"normal\">T</mi></mrow><mo>&#x0003D;</mo><mi>B</mi><mfrac><mrow><mi>r</mi></mrow><mrow><mn>100</mn></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\mathrm{CGST}=\\mathrm{SGST}=B\\frac{r}{100}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">G</mi><mi mathvariant=\"normal\">S</mi><mi mathvariant=\"normal\">T</mi></mrow><mo>&#x0003D;</mo><mrow><mi mathvariant=\"normal\">S</mi><mi mathvariant=\"normal\">G</mi><mi mathvariant=\"normal\">S</mi><mi mathvariant=\"normal\">T</mi></mrow><mo>&#x0003D;</mo><mi>B</mi><mfrac><mrow><mi>r</mi></mrow><mrow><mn>400</mn></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\mathrm{CGST}=\\mathrm{SGST}=B\\frac{r}{400}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">G</mi><mi mathvariant=\"normal\">S</mi><mi mathvariant=\"normal\">T</mi></mrow><mo>&#x0003D;</mo><mrow><mi mathvariant=\"normal\">S</mi><mi mathvariant=\"normal\">G</mi><mi mathvariant=\"normal\">S</mi><mi mathvariant=\"normal\">T</mi></mrow><mo>&#x0003D;</mo><mi>B</mi><mrow><mo stretchy=\"true\" fence=\"true\" form=\"prefix\">&#x00028;</mo><mn>1</mn><mo>&#x0002B;</mo><mfrac><mrow><mi>r</mi></mrow><mrow><mn>200</mn></mrow></mfrac><mo stretchy=\"true\" fence=\"true\" form=\"postfix\">&#x00029;</mo></mrow></mrow><annotation encoding=\"application/x-tex\">\\mathrm{CGST}=\\mathrm{SGST}=B\\left(1+\\frac{r}{200}\\right)</annotation></semantics></math>"
    ],
    "reason": "Each component is half of the combined rate in the lecture examples. Compare the supplier’s location and the place of supply."
  },
  {
    "id": "gst-3",
    "name": "the IGST amount for an inter-state sale at percentage rate r",
    "sources": {
      "c2c-gst": 6
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">I</mi><mi mathvariant=\"normal\">G</mi><mi mathvariant=\"normal\">S</mi><mi mathvariant=\"normal\">T</mi></mrow><mo>&#x0003D;</mo><mi>B</mi><mo>&#x000D7;</mo><mfrac><mrow><mi>r</mi></mrow><mrow><mn>100</mn></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\mathrm{IGST}=B\\times\\frac{r}{100}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">I</mi><mi mathvariant=\"normal\">G</mi><mi mathvariant=\"normal\">S</mi><mi mathvariant=\"normal\">T</mi></mrow><mo>&#x0003D;</mo><mi>B</mi><mfrac><mrow><mi>r</mi></mrow><mrow><mn>200</mn></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\mathrm{IGST}=B\\frac{r}{200}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">I</mi><mi mathvariant=\"normal\">G</mi><mi mathvariant=\"normal\">S</mi><mi mathvariant=\"normal\">T</mi></mrow><mo>&#x0003D;</mo><mi>B</mi><mrow><mo stretchy=\"true\" fence=\"true\" form=\"prefix\">&#x00028;</mo><mn>1</mn><mo>&#x0002B;</mo><mfrac><mrow><mi>r</mi></mrow><mrow><mn>100</mn></mrow></mfrac><mo stretchy=\"true\" fence=\"true\" form=\"postfix\">&#x00029;</mo></mrow></mrow><annotation encoding=\"application/x-tex\">\\mathrm{IGST}=B\\left(1+\\frac{r}{100}\\right)</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">I</mi><mi mathvariant=\"normal\">G</mi><mi mathvariant=\"normal\">S</mi><mi mathvariant=\"normal\">T</mi></mrow><mo>&#x0003D;</mo><mi>B</mi><mo>&#x02212;</mo><mfrac><mrow><mi>B</mi><mi>r</mi></mrow><mrow><mn>100</mn></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\mathrm{IGST}=B-\\frac{Br}{100}</annotation></semantics></math>"
    ],
    "reason": "Apply the full rate as IGST in the lecture’s inter-state examples."
  },
  {
    "id": "gst-4",
    "name": "the invoice total given the taxable base and GST amount",
    "sources": {
      "c2c-gst": 5
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mtext>Invoice&#x000A0;total</mtext><mo>&#x0003D;</mo><mi>B</mi><mo>&#x0002B;</mo><mrow><mi mathvariant=\"normal\">G</mi><mi mathvariant=\"normal\">S</mi><mi mathvariant=\"normal\">T</mi></mrow></mrow><annotation encoding=\"application/x-tex\">\\text{Invoice total}=B+\\mathrm{GST}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mtext>Invoice&#x000A0;total</mtext><mo>&#x0003D;</mo><mi>B</mi><mo>&#x02212;</mo><mrow><mi mathvariant=\"normal\">G</mi><mi mathvariant=\"normal\">S</mi><mi mathvariant=\"normal\">T</mi></mrow></mrow><annotation encoding=\"application/x-tex\">\\text{Invoice total}=B-\\mathrm{GST}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mtext>Invoice&#x000A0;total</mtext><mo>&#x0003D;</mo><mfrac><mrow><mi>B</mi></mrow><mrow><mrow><mi mathvariant=\"normal\">G</mi><mi mathvariant=\"normal\">S</mi><mi mathvariant=\"normal\">T</mi></mrow></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\text{Invoice total}=\\frac{B}{\\mathrm{GST}}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mtext>Invoice&#x000A0;total</mtext><mo>&#x0003D;</mo><mrow><mi mathvariant=\"normal\">G</mi><mi mathvariant=\"normal\">S</mi><mi mathvariant=\"normal\">T</mi></mrow><mo>&#x02212;</mo><mi>B</mi></mrow><annotation encoding=\"application/x-tex\">\\text{Invoice total}=\\mathrm{GST}-B</annotation></semantics></math>"
    ],
    "reason": "Add the full output tax to the taxable sale value."
  },
  {
    "id": "gst-5",
    "name": "total GST on lines i with taxable amounts and different percentage rates",
    "sources": {
      "c2c-gst": 13
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mrow><mi mathvariant=\"normal\">G</mi><mi mathvariant=\"normal\">S</mi><mi mathvariant=\"normal\">T</mi></mrow><mrow><mrow><mi mathvariant=\"normal\">t</mi><mi mathvariant=\"normal\">o</mi><mi mathvariant=\"normal\">t</mi><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">l</mi></mrow></mrow></msub><mo>&#x0003D;</mo><msub><mo>&#x02211;</mo><mi>i</mi></msub><msub><mi>B</mi><mi>i</mi></msub><mfrac><mrow><msub><mi>r</mi><mi>i</mi></msub></mrow><mrow><mn>100</mn></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\mathrm{GST}_{\\mathrm{total}}=\\sum_i B_i\\frac{r_i}{100}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mrow><mi mathvariant=\"normal\">G</mi><mi mathvariant=\"normal\">S</mi><mi mathvariant=\"normal\">T</mi></mrow><mrow><mrow><mi mathvariant=\"normal\">t</mi><mi mathvariant=\"normal\">o</mi><mi mathvariant=\"normal\">t</mi><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">l</mi></mrow></mrow></msub><mo>&#x0003D;</mo><mfrac><mrow><msub><mo>&#x02211;</mo><mi>i</mi></msub><msub><mi>B</mi><mi>i</mi></msub></mrow><mrow><msub><mo>&#x02211;</mo><mi>i</mi></msub><msub><mi>r</mi><mi>i</mi></msub></mrow></mfrac><mo>&#x000D7;</mo><mn>100</mn></mrow><annotation encoding=\"application/x-tex\">\\mathrm{GST}_{\\mathrm{total}}=\\frac{\\sum_i B_i}{\\sum_i r_i}\\times100</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mrow><mi mathvariant=\"normal\">G</mi><mi mathvariant=\"normal\">S</mi><mi mathvariant=\"normal\">T</mi></mrow><mrow><mrow><mi mathvariant=\"normal\">t</mi><mi mathvariant=\"normal\">o</mi><mi mathvariant=\"normal\">t</mi><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">l</mi></mrow></mrow></msub><mo>&#x0003D;</mo><msub><mo>&#x02211;</mo><mi>i</mi></msub><msub><mi>B</mi><mi>i</mi></msub><mrow><mo stretchy=\"true\" fence=\"true\" form=\"prefix\">&#x00028;</mo><mn>1</mn><mo>&#x0002B;</mo><mfrac><mrow><msub><mi>r</mi><mi>i</mi></msub></mrow><mrow><mn>100</mn></mrow></mfrac><mo stretchy=\"true\" fence=\"true\" form=\"postfix\">&#x00029;</mo></mrow></mrow><annotation encoding=\"application/x-tex\">\\mathrm{GST}_{\\mathrm{total}}=\\sum_i B_i\\left(1+\\frac{r_i}{100}\\right)</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mrow><mi mathvariant=\"normal\">G</mi><mi mathvariant=\"normal\">S</mi><mi mathvariant=\"normal\">T</mi></mrow><mrow><mrow><mi mathvariant=\"normal\">t</mi><mi mathvariant=\"normal\">o</mi><mi mathvariant=\"normal\">t</mi><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">l</mi></mrow></mrow></msub><mo>&#x0003D;</mo><msub><mo>&#x02211;</mo><mi>i</mi></msub><msub><mi>B</mi><mi>i</mi></msub><mfrac><mrow><msub><mi>r</mi><mi>i</mi></msub></mrow><mrow><mn>200</mn></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\mathrm{GST}_{\\mathrm{total}}=\\sum_i B_i\\frac{r_i}{200}</annotation></semantics></math>"
    ],
    "reason": "Calculate GST separately on each taxable line and add the results."
  },
  {
    "id": "gst-6",
    "name": "input GST on purchases at a percentage rate",
    "sources": {
      "c2c-gst": 10
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mtext>Input&#x000A0;GST</mtext><mo>&#x0003D;</mo><msub><mi>B</mi><mrow><mrow><mi mathvariant=\"normal\">p</mi><mi mathvariant=\"normal\">u</mi><mi mathvariant=\"normal\">r</mi><mi mathvariant=\"normal\">c</mi><mi mathvariant=\"normal\">h</mi><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">s</mi><mi mathvariant=\"normal\">e</mi></mrow></mrow></msub><mfrac><mrow><msub><mi>r</mi><mrow><mrow><mi mathvariant=\"normal\">i</mi><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">p</mi><mi mathvariant=\"normal\">u</mi><mi mathvariant=\"normal\">t</mi></mrow></mrow></msub></mrow><mrow><mn>100</mn></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\text{Input GST}=B_{\\mathrm{purchase}}\\frac{r_{\\mathrm{input}}}{100}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mtext>Input&#x000A0;GST</mtext><mo>&#x0003D;</mo><msub><mi>B</mi><mrow><mrow><mi mathvariant=\"normal\">s</mi><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">l</mi><mi mathvariant=\"normal\">e</mi></mrow></mrow></msub><mfrac><mrow><msub><mi>r</mi><mrow><mrow><mi mathvariant=\"normal\">i</mi><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">p</mi><mi mathvariant=\"normal\">u</mi><mi mathvariant=\"normal\">t</mi></mrow></mrow></msub></mrow><mrow><mn>100</mn></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\text{Input GST}=B_{\\mathrm{sale}}\\frac{r_{\\mathrm{input}}}{100}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mtext>Input&#x000A0;GST</mtext><mo>&#x0003D;</mo><msub><mi>B</mi><mrow><mrow><mi mathvariant=\"normal\">p</mi><mi mathvariant=\"normal\">u</mi><mi mathvariant=\"normal\">r</mi><mi mathvariant=\"normal\">c</mi><mi mathvariant=\"normal\">h</mi><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">s</mi><mi mathvariant=\"normal\">e</mi></mrow></mrow></msub><mfrac><mrow><msub><mi>r</mi><mrow><mrow><mi mathvariant=\"normal\">i</mi><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">p</mi><mi mathvariant=\"normal\">u</mi><mi mathvariant=\"normal\">t</mi></mrow></mrow></msub></mrow><mrow><mn>200</mn></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\text{Input GST}=B_{\\mathrm{purchase}}\\frac{r_{\\mathrm{input}}}{200}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mtext>Input&#x000A0;GST</mtext><mo>&#x0003D;</mo><msub><mi>B</mi><mrow><mrow><mi mathvariant=\"normal\">p</mi><mi mathvariant=\"normal\">u</mi><mi mathvariant=\"normal\">r</mi><mi mathvariant=\"normal\">c</mi><mi mathvariant=\"normal\">h</mi><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">s</mi><mi mathvariant=\"normal\">e</mi></mrow></mrow></msub><mrow><mo stretchy=\"true\" fence=\"true\" form=\"prefix\">&#x00028;</mo><mn>1</mn><mo>&#x0002B;</mo><mfrac><mrow><msub><mi>r</mi><mrow><mrow><mi mathvariant=\"normal\">i</mi><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">p</mi><mi mathvariant=\"normal\">u</mi><mi mathvariant=\"normal\">t</mi></mrow></mrow></msub></mrow><mrow><mn>100</mn></mrow></mfrac><mo stretchy=\"true\" fence=\"true\" form=\"postfix\">&#x00029;</mo></mrow></mrow><annotation encoding=\"application/x-tex\">\\text{Input GST}=B_{\\mathrm{purchase}}\\left(1+\\frac{r_{\\mathrm{input}}}{100}\\right)</annotation></semantics></math>"
    ],
    "reason": "Apply the input tax rate to the taxable purchase base. Only eligible input GST can be claimed as credit."
  },
  {
    "id": "gst-7",
    "name": "output GST on sales at a percentage rate",
    "sources": {
      "c2c-gst": 11
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mtext>Output&#x000A0;GST</mtext><mo>&#x0003D;</mo><msub><mi>B</mi><mrow><mrow><mi mathvariant=\"normal\">s</mi><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">l</mi><mi mathvariant=\"normal\">e</mi></mrow></mrow></msub><mfrac><mrow><msub><mi>r</mi><mrow><mrow><mi mathvariant=\"normal\">o</mi><mi mathvariant=\"normal\">u</mi><mi mathvariant=\"normal\">t</mi><mi mathvariant=\"normal\">p</mi><mi mathvariant=\"normal\">u</mi><mi mathvariant=\"normal\">t</mi></mrow></mrow></msub></mrow><mrow><mn>100</mn></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\text{Output GST}=B_{\\mathrm{sale}}\\frac{r_{\\mathrm{output}}}{100}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mtext>Output&#x000A0;GST</mtext><mo>&#x0003D;</mo><msub><mi>B</mi><mrow><mrow><mi mathvariant=\"normal\">p</mi><mi mathvariant=\"normal\">u</mi><mi mathvariant=\"normal\">r</mi><mi mathvariant=\"normal\">c</mi><mi mathvariant=\"normal\">h</mi><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">s</mi><mi mathvariant=\"normal\">e</mi></mrow></mrow></msub><mfrac><mrow><msub><mi>r</mi><mrow><mrow><mi mathvariant=\"normal\">o</mi><mi mathvariant=\"normal\">u</mi><mi mathvariant=\"normal\">t</mi><mi mathvariant=\"normal\">p</mi><mi mathvariant=\"normal\">u</mi><mi mathvariant=\"normal\">t</mi></mrow></mrow></msub></mrow><mrow><mn>100</mn></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\text{Output GST}=B_{\\mathrm{purchase}}\\frac{r_{\\mathrm{output}}}{100}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mtext>Output&#x000A0;GST</mtext><mo>&#x0003D;</mo><msub><mi>B</mi><mrow><mrow><mi mathvariant=\"normal\">s</mi><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">l</mi><mi mathvariant=\"normal\">e</mi></mrow></mrow></msub><mfrac><mrow><msub><mi>r</mi><mrow><mrow><mi mathvariant=\"normal\">o</mi><mi mathvariant=\"normal\">u</mi><mi mathvariant=\"normal\">t</mi><mi mathvariant=\"normal\">p</mi><mi mathvariant=\"normal\">u</mi><mi mathvariant=\"normal\">t</mi></mrow></mrow></msub></mrow><mrow><mn>200</mn></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\text{Output GST}=B_{\\mathrm{sale}}\\frac{r_{\\mathrm{output}}}{200}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mtext>Output&#x000A0;GST</mtext><mo>&#x0003D;</mo><msub><mi>B</mi><mrow><mrow><mi mathvariant=\"normal\">s</mi><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">l</mi><mi mathvariant=\"normal\">e</mi></mrow></mrow></msub><mrow><mo stretchy=\"true\" fence=\"true\" form=\"prefix\">&#x00028;</mo><mn>1</mn><mo>&#x0002B;</mo><mfrac><mrow><msub><mi>r</mi><mrow><mrow><mi mathvariant=\"normal\">o</mi><mi mathvariant=\"normal\">u</mi><mi mathvariant=\"normal\">t</mi><mi mathvariant=\"normal\">p</mi><mi mathvariant=\"normal\">u</mi><mi mathvariant=\"normal\">t</mi></mrow></mrow></msub></mrow><mrow><mn>100</mn></mrow></mfrac><mo stretchy=\"true\" fence=\"true\" form=\"postfix\">&#x00029;</mo></mrow></mrow><annotation encoding=\"application/x-tex\">\\text{Output GST}=B_{\\mathrm{sale}}\\left(1+\\frac{r_{\\mathrm{output}}}{100}\\right)</annotation></semantics></math>"
    ],
    "reason": "Apply the output rate to the taxable sale value."
  },
  {
    "id": "gst-8",
    "name": "net GST payable given output GST and eligible ITC applied",
    "sources": {
      "c2c-gst": 12
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mtext>Net&#x000A0;GST&#x000A0;payable</mtext><mo>&#x0003D;</mo><mtext>Output&#x000A0;GST</mtext><mo>&#x02212;</mo><mtext>Eligible&#x000A0;ITC&#x000A0;applied</mtext></mrow><annotation encoding=\"application/x-tex\">\\text{Net GST payable}=\\text{Output GST}-\\text{Eligible ITC applied}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mtext>Net&#x000A0;GST&#x000A0;payable</mtext><mo>&#x0003D;</mo><mtext>Output&#x000A0;GST</mtext><mo>&#x0002B;</mo><mtext>Eligible&#x000A0;ITC&#x000A0;applied</mtext></mrow><annotation encoding=\"application/x-tex\">\\text{Net GST payable}=\\text{Output GST}+\\text{Eligible ITC applied}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mtext>Net&#x000A0;GST&#x000A0;payable</mtext><mo>&#x0003D;</mo><mtext>Eligible&#x000A0;ITC&#x000A0;applied</mtext><mo>&#x02212;</mo><mtext>Output&#x000A0;GST</mtext></mrow><annotation encoding=\"application/x-tex\">\\text{Net GST payable}=\\text{Eligible ITC applied}-\\text{Output GST}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mtext>Net&#x000A0;GST&#x000A0;payable</mtext><mo>&#x0003D;</mo><mtext>Taxable&#x000A0;sales</mtext><mo>&#x02212;</mo><mtext>Eligible&#x000A0;ITC&#x000A0;applied</mtext></mrow><annotation encoding=\"application/x-tex\">\\text{Net GST payable}=\\text{Taxable sales}-\\text{Eligible ITC applied}</annotation></semantics></math>"
    ],
    "reason": "Subtract eligible credit used against output tax in the examples."
  },
  {
    "id": "case-study-1",
    "name": "percentage capacity utilisation given production and installed capacity",
    "sources": {
      "c2c-case-study": 4
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">U</mi></mrow><mo>&#x0003D;</mo><mfrac><mrow><msub><mi>Q</mi><mi>p</mi></msub></mrow><mrow><mi>C</mi></mrow></mfrac><mo>&#x000D7;</mo><mn>100</mn><mi>&#x00025;</mi></mrow><annotation encoding=\"application/x-tex\">\\mathrm{CU}=\\frac{Q_p}{C}\\times100\\%</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">U</mi></mrow><mo>&#x0003D;</mo><mfrac><mrow><mi>C</mi></mrow><mrow><msub><mi>Q</mi><mi>p</mi></msub></mrow></mfrac><mo>&#x000D7;</mo><mn>100</mn><mi>&#x00025;</mi></mrow><annotation encoding=\"application/x-tex\">\\mathrm{CU}=\\frac{C}{Q_p}\\times100\\%</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">U</mi></mrow><mo>&#x0003D;</mo><mfrac><mrow><mi>C</mi><mo>&#x02212;</mo><msub><mi>Q</mi><mi>p</mi></msub></mrow><mrow><mi>C</mi></mrow></mfrac><mo>&#x000D7;</mo><mn>100</mn><mi>&#x00025;</mi></mrow><annotation encoding=\"application/x-tex\">\\mathrm{CU}=\\frac{C-Q_p}{C}\\times100\\%</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">U</mi></mrow><mo>&#x0003D;</mo><mfrac><mrow><msub><mi>Q</mi><mi>p</mi></msub></mrow><mrow><mi>C</mi><mo>&#x02212;</mo><msub><mi>Q</mi><mi>p</mi></msub></mrow></mfrac><mo>&#x000D7;</mo><mn>100</mn><mi>&#x00025;</mi></mrow><annotation encoding=\"application/x-tex\">\\mathrm{CU}=\\frac{Q_p}{C-Q_p}\\times100\\%</annotation></semantics></math>"
    ],
    "reason": "Divide actual output by installed capacity (C)."
  },
  {
    "id": "case-study-2",
    "name": "actual production when capacity utilisation is a decimal multiplier",
    "sources": {
      "c2c-case-study": 4
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mi>Q</mi><mi>p</mi></msub><mo>&#x0003D;</mo><mi>C</mi><mo>&#x000D7;</mo><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">U</mi></mrow></mrow><annotation encoding=\"application/x-tex\">Q_p=C\\times\\mathrm{CU}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mi>Q</mi><mi>p</mi></msub><mo>&#x0003D;</mo><mfrac><mrow><mi>C</mi></mrow><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">U</mi></mrow></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">Q_p=\\frac{C}{\\mathrm{CU}}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mi>Q</mi><mi>p</mi></msub><mo>&#x0003D;</mo><mi>C</mi><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo>&#x02212;</mo><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">U</mi></mrow><mo stretchy=\"false\">&#x00029;</mo></mrow><annotation encoding=\"application/x-tex\">Q_p=C(1-\\mathrm{CU})</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mi>Q</mi><mi>p</mi></msub><mo>&#x0003D;</mo><mfrac><mrow><mi>C</mi><mspace width=\"0.167em\" /><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">U</mi></mrow></mrow><mrow><mn>100</mn></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">Q_p=\\frac{C\\,\\mathrm{CU}}{100}</annotation></semantics></math>"
    ],
    "reason": "Use utilisation as a decimal multiplier."
  },
  {
    "id": "case-study-3",
    "name": "the percentage of capacity that is idle",
    "sources": {
      "c2c-case-study": 4
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">I</mi><mi mathvariant=\"normal\">C</mi></mrow><mo>&#x0003D;</mo><mn>100</mn><mi>&#x00025;</mi><mo>&#x02212;</mo><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">U</mi></mrow></mrow><annotation encoding=\"application/x-tex\">\\mathrm{IC}=100\\%-\\mathrm{CU}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">I</mi><mi mathvariant=\"normal\">C</mi></mrow><mo>&#x0003D;</mo><mn>100</mn><mi>&#x00025;</mi><mo>&#x0002B;</mo><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">U</mi></mrow></mrow><annotation encoding=\"application/x-tex\">\\mathrm{IC}=100\\%+\\mathrm{CU}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">I</mi><mi mathvariant=\"normal\">C</mi></mrow><mo>&#x0003D;</mo><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">U</mi></mrow><mo>&#x02212;</mo><mn>100</mn><mi>&#x00025;</mi></mrow><annotation encoding=\"application/x-tex\">\\mathrm{IC}=\\mathrm{CU}-100\\%</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">I</mi><mi mathvariant=\"normal\">C</mi></mrow><mo>&#x0003D;</mo><mfrac><mrow><mn>100</mn><mi>&#x00025;</mi></mrow><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">U</mi></mrow></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\mathrm{IC}=\\frac{100\\%}{\\mathrm{CU}}</annotation></semantics></math>"
    ],
    "reason": "The unused share of installed capacity."
  },
  {
    "id": "case-study-4",
    "name": "annual output given the hourly rate, hours per day and days worked",
    "sources": {
      "c2c-case-study": 4
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mi>Q</mi><mrow><mrow><mi mathvariant=\"normal\">m</mi><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">x</mi></mrow></mrow></msub><mo>&#x0003D;</mo><mi>r</mi><mi>h</mi><mi>d</mi></mrow><annotation encoding=\"application/x-tex\">Q_{\\mathrm{max}}=rhd</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mi>Q</mi><mrow><mrow><mi mathvariant=\"normal\">m</mi><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">x</mi></mrow></mrow></msub><mo>&#x0003D;</mo><mfrac><mrow><mi>r</mi><mi>d</mi></mrow><mrow><mi>h</mi></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">Q_{\\mathrm{max}}=\\frac{rd}{h}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mi>Q</mi><mrow><mrow><mi mathvariant=\"normal\">m</mi><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">x</mi></mrow></mrow></msub><mo>&#x0003D;</mo><mfrac><mrow><mi>r</mi><mi>h</mi></mrow><mrow><mi>d</mi></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">Q_{\\mathrm{max}}=\\frac{rh}{d}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mi>Q</mi><mrow><mrow><mi mathvariant=\"normal\">m</mi><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">x</mi></mrow></mrow></msub><mo>&#x0003D;</mo><mfrac><mrow><mi>h</mi><mi>d</mi></mrow><mrow><mi>r</mi></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">Q_{\\mathrm{max}}=\\frac{hd}{r}</annotation></semantics></math>"
    ],
    "reason": "Multiply the hourly production rate by hours worked per day and working days per year."
  },
  {
    "id": "case-study-5",
    "name": "operating days needed for a target output",
    "sources": {
      "c2c-case-study": 4
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mi>d</mi><mo>&#x0003D;</mo><mfrac><mrow><msub><mi>Q</mi><mrow><mrow><mi mathvariant=\"normal\">t</mi><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">r</mi><mi mathvariant=\"normal\">g</mi><mi mathvariant=\"normal\">e</mi><mi mathvariant=\"normal\">t</mi></mrow></mrow></msub></mrow><mrow><mi>r</mi><mi>h</mi></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">d=\\frac{Q_{\\mathrm{target}}}{rh}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mi>d</mi><mo>&#x0003D;</mo><mfrac><mrow><mi>r</mi><mi>h</mi></mrow><mrow><msub><mi>Q</mi><mrow><mrow><mi mathvariant=\"normal\">t</mi><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">r</mi><mi mathvariant=\"normal\">g</mi><mi mathvariant=\"normal\">e</mi><mi mathvariant=\"normal\">t</mi></mrow></mrow></msub></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">d=\\frac{rh}{Q_{\\mathrm{target}}}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mi>d</mi><mo>&#x0003D;</mo><mfrac><mrow><msub><mi>Q</mi><mrow><mrow><mi mathvariant=\"normal\">t</mi><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">r</mi><mi mathvariant=\"normal\">g</mi><mi mathvariant=\"normal\">e</mi><mi mathvariant=\"normal\">t</mi></mrow></mrow></msub><mi>h</mi></mrow><mrow><mi>r</mi></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">d=\\frac{Q_{\\mathrm{target}}h}{r}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mi>d</mi><mo>&#x0003D;</mo><mfrac><mrow><msub><mi>Q</mi><mrow><mrow><mi mathvariant=\"normal\">t</mi><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">r</mi><mi mathvariant=\"normal\">g</mi><mi mathvariant=\"normal\">e</mi><mi mathvariant=\"normal\">t</mi></mrow></mrow></msub><mi>r</mi></mrow><mrow><mi>h</mi></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">d=\\frac{Q_{\\mathrm{target}}r}{h}</annotation></semantics></math>"
    ],
    "reason": "Divide target output by daily production. Round up when scheduling whole days."
  },
  {
    "id": "case-study-6",
    "name": "the captive consumption percentage",
    "sources": {
      "c2c-case-study": 4
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">R</mi></mrow><mo>&#x0003D;</mo><mfrac><mrow><msub><mi>Q</mi><mi>c</mi></msub></mrow><mrow><msub><mi>Q</mi><mi>p</mi></msub></mrow></mfrac><mo>&#x000D7;</mo><mn>100</mn><mi>&#x00025;</mi></mrow><annotation encoding=\"application/x-tex\">\\mathrm{CCR}=\\frac{Q_c}{Q_p}\\times100\\%</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">R</mi></mrow><mo>&#x0003D;</mo><mfrac><mrow><msub><mi>Q</mi><mi>p</mi></msub></mrow><mrow><msub><mi>Q</mi><mi>c</mi></msub></mrow></mfrac><mo>&#x000D7;</mo><mn>100</mn><mi>&#x00025;</mi></mrow><annotation encoding=\"application/x-tex\">\\mathrm{CCR}=\\frac{Q_p}{Q_c}\\times100\\%</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">R</mi></mrow><mo>&#x0003D;</mo><mfrac><mrow><msub><mi>Q</mi><mi>p</mi></msub><mo>&#x02212;</mo><msub><mi>Q</mi><mi>c</mi></msub></mrow><mrow><msub><mi>Q</mi><mi>p</mi></msub></mrow></mfrac><mo>&#x000D7;</mo><mn>100</mn><mi>&#x00025;</mi></mrow><annotation encoding=\"application/x-tex\">\\mathrm{CCR}=\\frac{Q_p-Q_c}{Q_p}\\times100\\%</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">R</mi></mrow><mo>&#x0003D;</mo><mfrac><mrow><msub><mi>Q</mi><mi>c</mi></msub></mrow><mrow><msub><mi>Q</mi><mi>p</mi></msub><mo>&#x02212;</mo><msub><mi>Q</mi><mi>c</mi></msub></mrow></mfrac><mo>&#x000D7;</mo><mn>100</mn><mi>&#x00025;</mi></mrow><annotation encoding=\"application/x-tex\">\\mathrm{CCR}=\\frac{Q_c}{Q_p-Q_c}\\times100\\%</annotation></semantics></math>"
    ],
    "reason": "Divide internally consumed output (Q_c) by total production (Q_p)."
  },
  {
    "id": "case-study-7",
    "name": "saleable production given total and captive output",
    "sources": {
      "c2c-case-study": 4
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mi>Q</mi><mi>s</mi></msub><mo>&#x0003D;</mo><msub><mi>Q</mi><mi>p</mi></msub><mo>&#x02212;</mo><msub><mi>Q</mi><mi>c</mi></msub></mrow><annotation encoding=\"application/x-tex\">Q_s=Q_p-Q_c</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mi>Q</mi><mi>s</mi></msub><mo>&#x0003D;</mo><msub><mi>Q</mi><mi>c</mi></msub><mo>&#x02212;</mo><msub><mi>Q</mi><mi>p</mi></msub></mrow><annotation encoding=\"application/x-tex\">Q_s=Q_c-Q_p</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mi>Q</mi><mi>s</mi></msub><mo>&#x0003D;</mo><msub><mi>Q</mi><mi>p</mi></msub><mo>&#x0002B;</mo><msub><mi>Q</mi><mi>c</mi></msub></mrow><annotation encoding=\"application/x-tex\">Q_s=Q_p+Q_c</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mi>Q</mi><mi>s</mi></msub><mo>&#x0003D;</mo><mfrac><mrow><msub><mi>Q</mi><mi>p</mi></msub></mrow><mrow><msub><mi>Q</mi><mi>c</mi></msub></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">Q_s=\\frac{Q_p}{Q_c}</annotation></semantics></math>"
    ],
    "reason": "Subtract internally consumed output."
  },
  {
    "id": "case-study-8",
    "name": "internal consumption when the captive ratio is a decimal multiplier",
    "sources": {
      "c2c-case-study": 4
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mi>Q</mi><mi>c</mi></msub><mo>&#x0003D;</mo><msub><mi>Q</mi><mi>p</mi></msub><mo>&#x000D7;</mo><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">R</mi></mrow></mrow><annotation encoding=\"application/x-tex\">Q_c=Q_p\\times\\mathrm{CCR}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mi>Q</mi><mi>c</mi></msub><mo>&#x0003D;</mo><mfrac><mrow><msub><mi>Q</mi><mi>p</mi></msub></mrow><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">R</mi></mrow></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">Q_c=\\frac{Q_p}{\\mathrm{CCR}}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mi>Q</mi><mi>c</mi></msub><mo>&#x0003D;</mo><msub><mi>Q</mi><mi>p</mi></msub><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo>&#x02212;</mo><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">R</mi></mrow><mo stretchy=\"false\">&#x00029;</mo></mrow><annotation encoding=\"application/x-tex\">Q_c=Q_p(1-\\mathrm{CCR})</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mi>Q</mi><mi>c</mi></msub><mo>&#x0003D;</mo><mfrac><mrow><msub><mi>Q</mi><mi>p</mi></msub><mspace width=\"0.167em\" /><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">R</mi></mrow></mrow><mrow><mn>100</mn></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">Q_c=\\frac{Q_p\\,\\mathrm{CCR}}{100}</annotation></semantics></math>"
    ],
    "reason": "Multiply production by the captive share as a decimal."
  },
  {
    "id": "case-study-9",
    "name": "saleable output from production and a decimal captive consumption ratio",
    "sources": {
      "c2c-case-study": 4
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mi>Q</mi><mi>s</mi></msub><mo>&#x0003D;</mo><msub><mi>Q</mi><mi>p</mi></msub><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo>&#x02212;</mo><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">R</mi></mrow><mo stretchy=\"false\">&#x00029;</mo></mrow><annotation encoding=\"application/x-tex\">Q_s=Q_p(1-\\mathrm{CCR})</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mi>Q</mi><mi>s</mi></msub><mo>&#x0003D;</mo><msub><mi>Q</mi><mi>p</mi></msub><mspace width=\"0.167em\" /><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">R</mi></mrow></mrow><annotation encoding=\"application/x-tex\">Q_s=Q_p\\,\\mathrm{CCR}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mi>Q</mi><mi>s</mi></msub><mo>&#x0003D;</mo><msub><mi>Q</mi><mi>p</mi></msub><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo>&#x0002B;</mo><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">R</mi></mrow><mo stretchy=\"false\">&#x00029;</mo></mrow><annotation encoding=\"application/x-tex\">Q_s=Q_p(1+\\mathrm{CCR})</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mi>Q</mi><mi>s</mi></msub><mo>&#x0003D;</mo><mfrac><mrow><msub><mi>Q</mi><mi>p</mi></msub></mrow><mrow><mn>1</mn><mo>&#x02212;</mo><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">R</mi></mrow></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">Q_s=\\frac{Q_p}{1-\\mathrm{CCR}}</annotation></semantics></math>"
    ],
    "reason": "Use the complement of the captive share as a decimal."
  },
  {
    "id": "case-study-11",
    "name": "the average selling price per unit",
    "sources": {
      "c2c-case-study": 4
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">A</mi><mi mathvariant=\"normal\">S</mi><mi mathvariant=\"normal\">P</mi></mrow><mo>&#x0003D;</mo><mfrac><mrow><mi>R</mi></mrow><mrow><mi>Q</mi></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\mathrm{ASP}=\\frac{R}{Q}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">A</mi><mi mathvariant=\"normal\">S</mi><mi mathvariant=\"normal\">P</mi></mrow><mo>&#x0003D;</mo><mfrac><mrow><mi>Q</mi></mrow><mrow><mi>R</mi></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\mathrm{ASP}=\\frac{Q}{R}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">A</mi><mi mathvariant=\"normal\">S</mi><mi mathvariant=\"normal\">P</mi></mrow><mo>&#x0003D;</mo><mi>R</mi><mi>Q</mi></mrow><annotation encoding=\"application/x-tex\">\\mathrm{ASP}=RQ</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">A</mi><mi mathvariant=\"normal\">S</mi><mi mathvariant=\"normal\">P</mi></mrow><mo>&#x0003D;</mo><mi>R</mi><mo>&#x0002B;</mo><mi>Q</mi></mrow><annotation encoding=\"application/x-tex\">\\mathrm{ASP}=R+Q</annotation></semantics></math>"
    ],
    "reason": "Divide external revenue by external tonnes sold."
  },
  {
    "id": "case-study-12",
    "name": "target-year revenue from a production ratio, assuming a constant price and captive share",
    "sources": {
      "c2c-case-study": 9
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mi>R</mi><mi>t</mi></msub><mo>&#x0003D;</mo><msub><mi>R</mi><mi>b</mi></msub><mfrac><mrow><msub><mi>Q</mi><mi>t</mi></msub></mrow><mrow><msub><mi>Q</mi><mi>b</mi></msub></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">R_t=R_b\\frac{Q_t}{Q_b}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mi>R</mi><mi>t</mi></msub><mo>&#x0003D;</mo><msub><mi>R</mi><mi>b</mi></msub><mfrac><mrow><msub><mi>Q</mi><mi>b</mi></msub></mrow><mrow><msub><mi>Q</mi><mi>t</mi></msub></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">R_t=R_b\\frac{Q_b}{Q_t}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mi>R</mi><mi>t</mi></msub><mo>&#x0003D;</mo><msub><mi>R</mi><mi>b</mi></msub><mrow><mo stretchy=\"true\" fence=\"true\" form=\"prefix\">&#x00028;</mo><mfrac><mrow><msub><mi>Q</mi><mi>t</mi></msub><mo>&#x02212;</mo><msub><mi>Q</mi><mi>b</mi></msub></mrow><mrow><msub><mi>Q</mi><mi>b</mi></msub></mrow></mfrac><mo stretchy=\"true\" fence=\"true\" form=\"postfix\">&#x00029;</mo></mrow></mrow><annotation encoding=\"application/x-tex\">R_t=R_b\\left(\\frac{Q_t-Q_b}{Q_b}\\right)</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mi>R</mi><mi>t</mi></msub><mo>&#x0003D;</mo><msub><mi>R</mi><mi>b</mi></msub><mfrac><mrow><msub><mi>Q</mi><mi>t</mi></msub><mo>&#x02212;</mo><msub><mi>Q</mi><mi>b</mi></msub></mrow><mrow><msub><mi>Q</mi><mi>t</mi></msub></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">R_t=R_b\\frac{Q_t-Q_b}{Q_t}</annotation></semantics></math>"
    ],
    "reason": "Scale base-year revenue by the production ratio, assuming the same price and captive share and that all saleable output sells."
  },
  {
    "id": "case-study-13",
    "name": "overall revenue when a segment generates revenue R_s and has share s",
    "sources": {
      "c2c-case-study": 3
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mi>R</mi><mi>T</mi></msub><mo>&#x0003D;</mo><mfrac><mrow><msub><mi>R</mi><mi>s</mi></msub></mrow><mrow><mi>s</mi></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">R_T=\\frac{R_s}{s}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mi>R</mi><mi>T</mi></msub><mo>&#x0003D;</mo><msub><mi>R</mi><mi>s</mi></msub><mspace width=\"0.167em\" /><mi>s</mi></mrow><annotation encoding=\"application/x-tex\">R_T=R_s\\,s</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mi>R</mi><mi>T</mi></msub><mo>&#x0003D;</mo><mfrac><mrow><mi>s</mi></mrow><mrow><msub><mi>R</mi><mi>s</mi></msub></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">R_T=\\frac{s}{R_s}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mi>R</mi><mi>T</mi></msub><mo>&#x0003D;</mo><mfrac><mrow><msub><mi>R</mi><mi>s</mi></msub></mrow><mrow><mn>1</mn><mo>&#x02212;</mo><mi>s</mi></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">R_T=\\frac{R_s}{1-s}</annotation></semantics></math>"
    ],
    "reason": "Divide segment revenue by its share of company revenue."
  },
  {
    "id": "case-study-14",
    "name": "regional revenue using total revenue R_T and regional share s_r",
    "sources": {
      "c2c-case-study": 4
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mi>R</mi><mi>r</mi></msub><mo>&#x0003D;</mo><msub><mi>R</mi><mi>T</mi></msub><msub><mi>s</mi><mi>r</mi></msub></mrow><annotation encoding=\"application/x-tex\">R_r=R_Ts_r</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mi>R</mi><mi>r</mi></msub><mo>&#x0003D;</mo><mfrac><mrow><msub><mi>R</mi><mi>T</mi></msub></mrow><mrow><msub><mi>s</mi><mi>r</mi></msub></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">R_r=\\frac{R_T}{s_r}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mi>R</mi><mi>r</mi></msub><mo>&#x0003D;</mo><msub><mi>R</mi><mi>T</mi></msub><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo>&#x02212;</mo><msub><mi>s</mi><mi>r</mi></msub><mo stretchy=\"false\">&#x00029;</mo></mrow><annotation encoding=\"application/x-tex\">R_r=R_T(1-s_r)</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mi>R</mi><mi>r</mi></msub><mo>&#x0003D;</mo><mfrac><mrow><msub><mi>s</mi><mi>r</mi></msub></mrow><mrow><msub><mi>R</mi><mi>T</mi></msub></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">R_r=\\frac{s_r}{R_T}</annotation></semantics></math>"
    ],
    "reason": "Multiply the relevant total revenue by the region’s decimal share."
  },
  {
    "id": "case-study-15",
    "name": "normalised selling price using revenue R and relative sales volume m",
    "sources": {
      "c2c-case-study": 4
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mi>P</mi><mi>N</mi></msub><mo>&#x0003D;</mo><mfrac><mrow><mi>R</mi></mrow><mrow><mi>m</mi></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">P_N=\\frac{R}{m}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mi>P</mi><mi>N</mi></msub><mo>&#x0003D;</mo><mi>R</mi><mi>m</mi></mrow><annotation encoding=\"application/x-tex\">P_N=Rm</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mi>P</mi><mi>N</mi></msub><mo>&#x0003D;</mo><mfrac><mrow><mi>m</mi></mrow><mrow><mi>R</mi></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">P_N=\\frac{m}{R}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mi>P</mi><mi>N</mi></msub><mo>&#x0003D;</mo><mi>R</mi><mo>&#x02212;</mo><mi>m</mi></mrow><annotation encoding=\"application/x-tex\">P_N=R-m</annotation></semantics></math>"
    ],
    "reason": "Divide revenue by the relative volume multiple. The result is expressed per benchmark volume, so it is useful for comparisons."
  },
  {
    "id": "case-study-17",
    "name": "compound annual growth rate over n annual intervals",
    "sources": {
      "c2c-case-study": 9
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">A</mi><mi mathvariant=\"normal\">G</mi><mi mathvariant=\"normal\">R</mi></mrow><mo>&#x0003D;</mo><mrow><mo stretchy=\"true\" fence=\"true\" form=\"prefix\">[</mo><msup><mrow><mo stretchy=\"true\" fence=\"true\" form=\"prefix\">&#x00028;</mo><mfrac><mrow><msub><mi>V</mi><mi>f</mi></msub></mrow><mrow><msub><mi>V</mi><mi>i</mi></msub></mrow></mfrac><mo stretchy=\"true\" fence=\"true\" form=\"postfix\">&#x00029;</mo></mrow><mrow><mn>1</mn><mo>&#x0002F;</mo><mi>n</mi></mrow></msup><mo>&#x02212;</mo><mn>1</mn><mo stretchy=\"true\" fence=\"true\" form=\"postfix\">]</mo></mrow><mo>&#x000D7;</mo><mn>100</mn><mi>&#x00025;</mi></mrow><annotation encoding=\"application/x-tex\">\\mathrm{CAGR}=\\left[\\left(\\frac{V_f}{V_i}\\right)^{1/n}-1\\right]\\times100\\%</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">A</mi><mi mathvariant=\"normal\">G</mi><mi mathvariant=\"normal\">R</mi></mrow><mo>&#x0003D;</mo><mrow><mo stretchy=\"true\" fence=\"true\" form=\"prefix\">[</mo><mfrac><mrow><msub><mi>V</mi><mi>f</mi></msub><mo>&#x0002F;</mo><msub><mi>V</mi><mi>i</mi></msub><mo>&#x02212;</mo><mn>1</mn></mrow><mrow><mi>n</mi></mrow></mfrac><mo stretchy=\"true\" fence=\"true\" form=\"postfix\">]</mo></mrow><mo>&#x000D7;</mo><mn>100</mn><mi>&#x00025;</mi></mrow><annotation encoding=\"application/x-tex\">\\mathrm{CAGR}=\\left[\\frac{V_f/V_i-1}{n}\\right]\\times100\\%</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">A</mi><mi mathvariant=\"normal\">G</mi><mi mathvariant=\"normal\">R</mi></mrow><mo>&#x0003D;</mo><mrow><mo stretchy=\"true\" fence=\"true\" form=\"prefix\">[</mo><msup><mrow><mo stretchy=\"true\" fence=\"true\" form=\"prefix\">&#x00028;</mo><mfrac><mrow><msub><mi>V</mi><mi>f</mi></msub></mrow><mrow><msub><mi>V</mi><mi>i</mi></msub></mrow></mfrac><mo stretchy=\"true\" fence=\"true\" form=\"postfix\">&#x00029;</mo></mrow><mi>n</mi></msup><mo>&#x02212;</mo><mn>1</mn><mo stretchy=\"true\" fence=\"true\" form=\"postfix\">]</mo></mrow><mo>&#x000D7;</mo><mn>100</mn><mi>&#x00025;</mi></mrow><annotation encoding=\"application/x-tex\">\\mathrm{CAGR}=\\left[\\left(\\frac{V_f}{V_i}\\right)^n-1\\right]\\times100\\%</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">A</mi><mi mathvariant=\"normal\">G</mi><mi mathvariant=\"normal\">R</mi></mrow><mo>&#x0003D;</mo><mrow><mo stretchy=\"true\" fence=\"true\" form=\"prefix\">[</mo><msup><mrow><mo stretchy=\"true\" fence=\"true\" form=\"prefix\">&#x00028;</mo><mfrac><mrow><msub><mi>V</mi><mi>i</mi></msub></mrow><mrow><msub><mi>V</mi><mi>f</mi></msub></mrow></mfrac><mo stretchy=\"true\" fence=\"true\" form=\"postfix\">&#x00029;</mo></mrow><mrow><mn>1</mn><mo>&#x0002F;</mo><mi>n</mi></mrow></msup><mo>&#x02212;</mo><mn>1</mn><mo stretchy=\"true\" fence=\"true\" form=\"postfix\">]</mo></mrow><mo>&#x000D7;</mo><mn>100</mn><mi>&#x00025;</mi></mrow><annotation encoding=\"application/x-tex\">\\mathrm{CAGR}=\\left[\\left(\\frac{V_i}{V_f}\\right)^{1/n}-1\\right]\\times100\\%</annotation></semantics></math>"
    ],
    "reason": "Use the number of elapsed annual intervals for n, then subtract one and express the result as a percentage."
  },
  {
    "id": "case-study-18",
    "name": "future value after n years at a constant growth rate",
    "sources": {
      "c2c-case-study": 9
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mi>V</mi><mi>f</mi></msub><mo>&#x0003D;</mo><msub><mi>V</mi><mi>i</mi></msub><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo>&#x0002B;</mo><mi>r</mi><msup><mo stretchy=\"false\">&#x00029;</mo><mi>n</mi></msup></mrow><annotation encoding=\"application/x-tex\">V_f=V_i(1+r)^n</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mi>V</mi><mi>f</mi></msub><mo>&#x0003D;</mo><mfrac><mrow><msub><mi>V</mi><mi>i</mi></msub></mrow><mrow><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo>&#x0002B;</mo><mi>r</mi><msup><mo stretchy=\"false\">&#x00029;</mo><mi>n</mi></msup></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">V_f=\\frac{V_i}{(1+r)^n}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mi>V</mi><mi>f</mi></msub><mo>&#x0003D;</mo><msub><mi>V</mi><mi>i</mi></msub><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo>&#x0002B;</mo><mi>r</mi><mo stretchy=\"false\">&#x00029;</mo><mi>n</mi></mrow><annotation encoding=\"application/x-tex\">V_f=V_i(1+r)n</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mi>V</mi><mi>f</mi></msub><mo>&#x0003D;</mo><msub><mi>V</mi><mi>i</mi></msub><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo>&#x0002B;</mo><msup><mi>r</mi><mi>n</mi></msup><mo stretchy=\"false\">&#x00029;</mo></mrow><annotation encoding=\"application/x-tex\">V_f=V_i(1+r^n)</annotation></semantics></math>"
    ],
    "reason": "Compound the starting amount at annual growth rate r in decimal form."
  },
  {
    "id": "case-study-19",
    "name": "initial value given future value and the compound annual growth rate",
    "sources": {
      "c2c-case-study": 9
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mi>V</mi><mi>i</mi></msub><mo>&#x0003D;</mo><mfrac><mrow><msub><mi>V</mi><mi>f</mi></msub></mrow><mrow><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo>&#x0002B;</mo><mi>r</mi><msup><mo stretchy=\"false\">&#x00029;</mo><mi>n</mi></msup></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">V_i=\\frac{V_f}{(1+r)^n}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mi>V</mi><mi>i</mi></msub><mo>&#x0003D;</mo><msub><mi>V</mi><mi>f</mi></msub><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo>&#x0002B;</mo><mi>r</mi><msup><mo stretchy=\"false\">&#x00029;</mo><mi>n</mi></msup></mrow><annotation encoding=\"application/x-tex\">V_i=V_f(1+r)^n</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mi>V</mi><mi>i</mi></msub><mo>&#x0003D;</mo><mfrac><mrow><msub><mi>V</mi><mi>f</mi></msub></mrow><mrow><mi>n</mi><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo>&#x0002B;</mo><mi>r</mi><mo stretchy=\"false\">&#x00029;</mo></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">V_i=\\frac{V_f}{n(1+r)}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mi>V</mi><mi>i</mi></msub><mo>&#x0003D;</mo><mfrac><mrow><msub><mi>V</mi><mi>f</mi></msub></mrow><mrow><mn>1</mn><mo>&#x0002B;</mo><msup><mi>r</mi><mi>n</mi></msup></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">V_i=\\frac{V_f}{1+r^n}</annotation></semantics></math>"
    ],
    "reason": "Reverse the compounding process."
  },
  {
    "id": "case-study-20",
    "name": "the number of compounding intervals given the initial and final values",
    "sources": {
      "c2c-case-study": 9
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mi>n</mi><mo>&#x0003D;</mo><mfrac><mrow><mi>ln</mi><mo stretchy=\"false\">&#x00028;</mo><msub><mi>V</mi><mi>f</mi></msub><mo>&#x0002F;</mo><msub><mi>V</mi><mi>i</mi></msub><mo stretchy=\"false\">&#x00029;</mo></mrow><mrow><mi>ln</mi><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo>&#x0002B;</mo><mi>r</mi><mo stretchy=\"false\">&#x00029;</mo></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">n=\\frac{\\ln(V_f/V_i)}{\\ln(1+r)}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mi>n</mi><mo>&#x0003D;</mo><mfrac><mrow><mi>ln</mi><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo>&#x0002B;</mo><mi>r</mi><mo stretchy=\"false\">&#x00029;</mo></mrow><mrow><mi>ln</mi><mo stretchy=\"false\">&#x00028;</mo><msub><mi>V</mi><mi>f</mi></msub><mo>&#x0002F;</mo><msub><mi>V</mi><mi>i</mi></msub><mo stretchy=\"false\">&#x00029;</mo></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">n=\\frac{\\ln(1+r)}{\\ln(V_f/V_i)}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mi>n</mi><mo>&#x0003D;</mo><mfrac><mrow><mi>ln</mi><mo stretchy=\"false\">&#x00028;</mo><msub><mi>V</mi><mi>i</mi></msub><mo>&#x0002F;</mo><msub><mi>V</mi><mi>f</mi></msub><mo stretchy=\"false\">&#x00029;</mo></mrow><mrow><mi>ln</mi><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo>&#x0002B;</mo><mi>r</mi><mo stretchy=\"false\">&#x00029;</mo></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">n=\\frac{\\ln(V_i/V_f)}{\\ln(1+r)}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mi>n</mi><mo>&#x0003D;</mo><mfrac><mrow><msub><mi>V</mi><mi>f</mi></msub><mo>&#x0002F;</mo><msub><mi>V</mi><mi>i</mi></msub><mo>&#x02212;</mo><mn>1</mn></mrow><mrow><mi>r</mi></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">n=\\frac{V_f/V_i-1}{r}</annotation></semantics></math>"
    ],
    "reason": "Find the number of compounding intervals at a constant nonzero rate."
  },
  {
    "id": "case-study-21",
    "name": "a company’s volume share within a comparison group",
    "sources": {
      "c2c-case-study": 4
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mrow><mi mathvariant=\"normal\">M</mi><mi mathvariant=\"normal\">S</mi></mrow><mi>Q</mi></msub><mo>&#x0003D;</mo><mfrac><mrow><msub><mi>Q</mi><mi>c</mi></msub></mrow><mrow><msub><mi>Q</mi><mi>T</mi></msub></mrow></mfrac><mo>&#x000D7;</mo><mn>100</mn><mi>&#x00025;</mi></mrow><annotation encoding=\"application/x-tex\">\\mathrm{MS}_Q=\\frac{Q_c}{Q_T}\\times100\\%</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mrow><mi mathvariant=\"normal\">M</mi><mi mathvariant=\"normal\">S</mi></mrow><mi>Q</mi></msub><mo>&#x0003D;</mo><mfrac><mrow><msub><mi>Q</mi><mi>T</mi></msub></mrow><mrow><msub><mi>Q</mi><mi>c</mi></msub></mrow></mfrac><mo>&#x000D7;</mo><mn>100</mn><mi>&#x00025;</mi></mrow><annotation encoding=\"application/x-tex\">\\mathrm{MS}_Q=\\frac{Q_T}{Q_c}\\times100\\%</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mrow><mi mathvariant=\"normal\">M</mi><mi mathvariant=\"normal\">S</mi></mrow><mi>Q</mi></msub><mo>&#x0003D;</mo><mfrac><mrow><msub><mi>Q</mi><mi>c</mi></msub></mrow><mrow><msub><mi>Q</mi><mi>T</mi></msub><mo>&#x02212;</mo><msub><mi>Q</mi><mi>c</mi></msub></mrow></mfrac><mo>&#x000D7;</mo><mn>100</mn><mi>&#x00025;</mi></mrow><annotation encoding=\"application/x-tex\">\\mathrm{MS}_Q=\\frac{Q_c}{Q_T-Q_c}\\times100\\%</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mrow><mi mathvariant=\"normal\">M</mi><mi mathvariant=\"normal\">S</mi></mrow><mi>Q</mi></msub><mo>&#x0003D;</mo><mfrac><mrow><msub><mi>Q</mi><mi>T</mi></msub><mo>&#x02212;</mo><msub><mi>Q</mi><mi>c</mi></msub></mrow><mrow><msub><mi>Q</mi><mi>T</mi></msub></mrow></mfrac><mo>&#x000D7;</mo><mn>100</mn><mi>&#x00025;</mi></mrow><annotation encoding=\"application/x-tex\">\\mathrm{MS}_Q=\\frac{Q_T-Q_c}{Q_T}\\times100\\%</annotation></semantics></math>"
    ],
    "reason": "Compare company sales volume against the combined volume under analysis."
  },
  {
    "id": "case-study-22",
    "name": "a company’s revenue share within a comparison group",
    "sources": {
      "c2c-case-study": 4
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mrow><mi mathvariant=\"normal\">M</mi><mi mathvariant=\"normal\">S</mi></mrow><mi>R</mi></msub><mo>&#x0003D;</mo><mfrac><mrow><msub><mi>R</mi><mi>c</mi></msub></mrow><mrow><msub><mi>R</mi><mi>T</mi></msub></mrow></mfrac><mo>&#x000D7;</mo><mn>100</mn><mi>&#x00025;</mi></mrow><annotation encoding=\"application/x-tex\">\\mathrm{MS}_R=\\frac{R_c}{R_T}\\times100\\%</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mrow><mi mathvariant=\"normal\">M</mi><mi mathvariant=\"normal\">S</mi></mrow><mi>R</mi></msub><mo>&#x0003D;</mo><mfrac><mrow><msub><mi>R</mi><mi>T</mi></msub></mrow><mrow><msub><mi>R</mi><mi>c</mi></msub></mrow></mfrac><mo>&#x000D7;</mo><mn>100</mn><mi>&#x00025;</mi></mrow><annotation encoding=\"application/x-tex\">\\mathrm{MS}_R=\\frac{R_T}{R_c}\\times100\\%</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mrow><mi mathvariant=\"normal\">M</mi><mi mathvariant=\"normal\">S</mi></mrow><mi>R</mi></msub><mo>&#x0003D;</mo><mfrac><mrow><msub><mi>R</mi><mi>c</mi></msub></mrow><mrow><msub><mi>R</mi><mi>T</mi></msub><mo>&#x02212;</mo><msub><mi>R</mi><mi>c</mi></msub></mrow></mfrac><mo>&#x000D7;</mo><mn>100</mn><mi>&#x00025;</mi></mrow><annotation encoding=\"application/x-tex\">\\mathrm{MS}_R=\\frac{R_c}{R_T-R_c}\\times100\\%</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mrow><mi mathvariant=\"normal\">M</mi><mi mathvariant=\"normal\">S</mi></mrow><mi>R</mi></msub><mo>&#x0003D;</mo><mfrac><mrow><msub><mi>R</mi><mi>T</mi></msub><mo>&#x02212;</mo><msub><mi>R</mi><mi>c</mi></msub></mrow><mrow><msub><mi>R</mi><mi>T</mi></msub></mrow></mfrac><mo>&#x000D7;</mo><mn>100</mn><mi>&#x00025;</mi></mrow><annotation encoding=\"application/x-tex\">\\mathrm{MS}_R=\\frac{R_T-R_c}{R_T}\\times100\\%</annotation></semantics></math>"
    ],
    "reason": "Compare company revenue against the combined revenue under analysis."
  },
  {
    "id": "case-study-23",
    "name": "competitor volume given the benchmark volume and its relative multiple",
    "sources": {
      "c2c-case-study": 4
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mi>Q</mi><mi>c</mi></msub><mo>&#x0003D;</mo><msub><mi>Q</mi><mi>b</mi></msub><mi>m</mi></mrow><annotation encoding=\"application/x-tex\">Q_c=Q_bm</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mi>Q</mi><mi>c</mi></msub><mo>&#x0003D;</mo><mfrac><mrow><msub><mi>Q</mi><mi>b</mi></msub></mrow><mrow><mi>m</mi></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">Q_c=\\frac{Q_b}{m}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mi>Q</mi><mi>c</mi></msub><mo>&#x0003D;</mo><msub><mi>Q</mi><mi>b</mi></msub><mo>&#x0002B;</mo><mi>m</mi></mrow><annotation encoding=\"application/x-tex\">Q_c=Q_b+m</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mi>Q</mi><mi>c</mi></msub><mo>&#x0003D;</mo><mfrac><mrow><mi>m</mi></mrow><mrow><msub><mi>Q</mi><mi>b</mi></msub></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">Q_c=\\frac{m}{Q_b}</annotation></semantics></math>"
    ],
    "reason": "Apply the competitor’s volume multiple m to FluorCo’s benchmark volume."
  },
  {
    "id": "case-study-24",
    "name": "the regional market size given global market size and the region’s share",
    "sources": {
      "c2c-case-study": 3
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mi>M</mi><mi>r</mi></msub><mo>&#x0003D;</mo><msub><mi>M</mi><mi>g</mi></msub><msub><mi>s</mi><mi>r</mi></msub></mrow><annotation encoding=\"application/x-tex\">M_r=M_gs_r</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mi>M</mi><mi>r</mi></msub><mo>&#x0003D;</mo><mfrac><mrow><msub><mi>M</mi><mi>g</mi></msub></mrow><mrow><msub><mi>s</mi><mi>r</mi></msub></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">M_r=\\frac{M_g}{s_r}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mi>M</mi><mi>r</mi></msub><mo>&#x0003D;</mo><msub><mi>M</mi><mi>g</mi></msub><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo>&#x02212;</mo><msub><mi>s</mi><mi>r</mi></msub><mo stretchy=\"false\">&#x00029;</mo></mrow><annotation encoding=\"application/x-tex\">M_r=M_g(1-s_r)</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mi>M</mi><mi>r</mi></msub><mo>&#x0003D;</mo><mfrac><mrow><msub><mi>s</mi><mi>r</mi></msub></mrow><mrow><msub><mi>M</mi><mi>g</mi></msub></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">M_r=\\frac{s_r}{M_g}</annotation></semantics></math>"
    ],
    "reason": "Apply the regional share to the global market size."
  },
  {
    "id": "case-study-25",
    "name": "the percentage price premium over a benchmark price",
    "sources": {
      "c2c-case-study": 4
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">P</mi><mi mathvariant=\"normal\">P</mi></mrow><mo>&#x0003D;</mo><mfrac><mrow><msub><mi>P</mi><mi>c</mi></msub><mo>&#x02212;</mo><msub><mi>P</mi><mi>b</mi></msub></mrow><mrow><msub><mi>P</mi><mi>b</mi></msub></mrow></mfrac><mo>&#x000D7;</mo><mn>100</mn><mi>&#x00025;</mi></mrow><annotation encoding=\"application/x-tex\">\\mathrm{PP}=\\frac{P_c-P_b}{P_b}\\times100\\%</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">P</mi><mi mathvariant=\"normal\">P</mi></mrow><mo>&#x0003D;</mo><mfrac><mrow><msub><mi>P</mi><mi>c</mi></msub><mo>&#x02212;</mo><msub><mi>P</mi><mi>b</mi></msub></mrow><mrow><msub><mi>P</mi><mi>c</mi></msub></mrow></mfrac><mo>&#x000D7;</mo><mn>100</mn><mi>&#x00025;</mi></mrow><annotation encoding=\"application/x-tex\">\\mathrm{PP}=\\frac{P_c-P_b}{P_c}\\times100\\%</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">P</mi><mi mathvariant=\"normal\">P</mi></mrow><mo>&#x0003D;</mo><mfrac><mrow><msub><mi>P</mi><mi>b</mi></msub><mo>&#x02212;</mo><msub><mi>P</mi><mi>c</mi></msub></mrow><mrow><msub><mi>P</mi><mi>b</mi></msub></mrow></mfrac><mo>&#x000D7;</mo><mn>100</mn><mi>&#x00025;</mi></mrow><annotation encoding=\"application/x-tex\">\\mathrm{PP}=\\frac{P_b-P_c}{P_b}\\times100\\%</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">P</mi><mi mathvariant=\"normal\">P</mi></mrow><mo>&#x0003D;</mo><mfrac><mrow><msub><mi>P</mi><mi>c</mi></msub></mrow><mrow><msub><mi>P</mi><mi>b</mi></msub></mrow></mfrac><mo>&#x000D7;</mo><mn>100</mn><mi>&#x00025;</mi></mrow><annotation encoding=\"application/x-tex\">\\mathrm{PP}=\\frac{P_c}{P_b}\\times100\\%</annotation></semantics></math>"
    ],
    "reason": "Divide the company’s price difference by the benchmark price, using the same units for both."
  },
  {
    "id": "case-study-26",
    "name": "the new customer share",
    "sources": {
      "c2c-case-study": 4
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">N</mi><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">P</mi></mrow><mo>&#x0003D;</mo><mfrac><mrow><msub><mi>N</mi><mrow><mrow><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">e</mi><mi mathvariant=\"normal\">w</mi></mrow></mrow></msub></mrow><mrow><msub><mi>N</mi><mrow><mrow><mi mathvariant=\"normal\">t</mi><mi mathvariant=\"normal\">o</mi><mi mathvariant=\"normal\">t</mi><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">l</mi></mrow></mrow></msub></mrow></mfrac><mo>&#x000D7;</mo><mn>100</mn><mi>&#x00025;</mi></mrow><annotation encoding=\"application/x-tex\">\\mathrm{NCP}=\\frac{N_{\\mathrm{new}}}{N_{\\mathrm{total}}}\\times100\\%</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">N</mi><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">P</mi></mrow><mo>&#x0003D;</mo><mfrac><mrow><msub><mi>N</mi><mrow><mrow><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">e</mi><mi mathvariant=\"normal\">w</mi></mrow></mrow></msub></mrow><mrow><msub><mi>N</mi><mrow><mrow><mi mathvariant=\"normal\">t</mi><mi mathvariant=\"normal\">o</mi><mi mathvariant=\"normal\">t</mi><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">l</mi></mrow></mrow></msub><mo>&#x02212;</mo><msub><mi>N</mi><mrow><mrow><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">e</mi><mi mathvariant=\"normal\">w</mi></mrow></mrow></msub></mrow></mfrac><mo>&#x000D7;</mo><mn>100</mn><mi>&#x00025;</mi></mrow><annotation encoding=\"application/x-tex\">\\mathrm{NCP}=\\frac{N_{\\mathrm{new}}}{N_{\\mathrm{total}}-N_{\\mathrm{new}}}\\times100\\%</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">N</mi><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">P</mi></mrow><mo>&#x0003D;</mo><mfrac><mrow><msub><mi>N</mi><mrow><mrow><mi mathvariant=\"normal\">t</mi><mi mathvariant=\"normal\">o</mi><mi mathvariant=\"normal\">t</mi><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">l</mi></mrow></mrow></msub></mrow><mrow><msub><mi>N</mi><mrow><mrow><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">e</mi><mi mathvariant=\"normal\">w</mi></mrow></mrow></msub></mrow></mfrac><mo>&#x000D7;</mo><mn>100</mn><mi>&#x00025;</mi></mrow><annotation encoding=\"application/x-tex\">\\mathrm{NCP}=\\frac{N_{\\mathrm{total}}}{N_{\\mathrm{new}}}\\times100\\%</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">N</mi><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">P</mi></mrow><mo>&#x0003D;</mo><mfrac><mrow><msub><mi>N</mi><mrow><mrow><mi mathvariant=\"normal\">t</mi><mi mathvariant=\"normal\">o</mi><mi mathvariant=\"normal\">t</mi><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">l</mi></mrow></mrow></msub><mo>&#x02212;</mo><msub><mi>N</mi><mrow><mrow><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">e</mi><mi mathvariant=\"normal\">w</mi></mrow></mrow></msub></mrow><mrow><msub><mi>N</mi><mrow><mrow><mi mathvariant=\"normal\">t</mi><mi mathvariant=\"normal\">o</mi><mi mathvariant=\"normal\">t</mi><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">l</mi></mrow></mrow></msub></mrow></mfrac><mo>&#x000D7;</mo><mn>100</mn><mi>&#x00025;</mi></mrow><annotation encoding=\"application/x-tex\">\\mathrm{NCP}=\\frac{N_{\\mathrm{total}}-N_{\\mathrm{new}}}{N_{\\mathrm{total}}}\\times100\\%</annotation></semantics></math>"
    ],
    "reason": "Measure the share of the customer base that is new."
  },
  {
    "id": "case-study-27",
    "name": "the number of equivalent cases given relevant output Q and output per case q",
    "sources": {
      "c2c-case-study": 3
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mi>N</mi><mo>&#x0003D;</mo><mfrac><mrow><mi>Q</mi></mrow><mrow><mi>q</mi></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">N=\\frac{Q}{q}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mi>N</mi><mo>&#x0003D;</mo><mfrac><mrow><mi>q</mi></mrow><mrow><mi>Q</mi></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">N=\\frac{q}{Q}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mi>N</mi><mo>&#x0003D;</mo><mi>Q</mi><mi>q</mi></mrow><annotation encoding=\"application/x-tex\">N=Qq</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mi>N</mi><mo>&#x0003D;</mo><mi>Q</mi><mo>&#x02212;</mo><mi>q</mi></mrow><annotation encoding=\"application/x-tex\">N=Q-q</annotation></semantics></math>"
    ],
    "reason": "Divide the relevant production volume by output per equivalent case."
  },
  {
    "id": "case-study-28",
    "name": "raw-material cost per equivalent case",
    "sources": {
      "c2c-case-study": 4
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mi>C</mi><mrow><mrow><mi mathvariant=\"normal\">c</mi><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">s</mi><mi mathvariant=\"normal\">e</mi></mrow></mrow></msub><mo>&#x0003D;</mo><mfrac><mrow><msub><mi>C</mi><mrow><mrow><mi mathvariant=\"normal\">R</mi><mi mathvariant=\"normal\">M</mi></mrow></mrow></msub></mrow><mrow><mi>N</mi></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">C_{\\mathrm{case}}=\\frac{C_{\\mathrm{RM}}}{N}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mi>C</mi><mrow><mrow><mi mathvariant=\"normal\">c</mi><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">s</mi><mi mathvariant=\"normal\">e</mi></mrow></mrow></msub><mo>&#x0003D;</mo><mfrac><mrow><mi>N</mi></mrow><mrow><msub><mi>C</mi><mrow><mrow><mi mathvariant=\"normal\">R</mi><mi mathvariant=\"normal\">M</mi></mrow></mrow></msub></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">C_{\\mathrm{case}}=\\frac{N}{C_{\\mathrm{RM}}}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mi>C</mi><mrow><mrow><mi mathvariant=\"normal\">c</mi><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">s</mi><mi mathvariant=\"normal\">e</mi></mrow></mrow></msub><mo>&#x0003D;</mo><mfrac><mrow><msub><mi>C</mi><mrow><mrow><mi mathvariant=\"normal\">R</mi><mi mathvariant=\"normal\">M</mi></mrow></mrow></msub></mrow><mrow><mi>Q</mi></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">C_{\\mathrm{case}}=\\frac{C_{\\mathrm{RM}}}{Q}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mi>C</mi><mrow><mrow><mi mathvariant=\"normal\">c</mi><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">s</mi><mi mathvariant=\"normal\">e</mi></mrow></mrow></msub><mo>&#x0003D;</mo><msub><mi>C</mi><mrow><mrow><mi mathvariant=\"normal\">R</mi><mi mathvariant=\"normal\">M</mi></mrow></mrow></msub><mi>N</mi></mrow><annotation encoding=\"application/x-tex\">C_{\\mathrm{case}}=C_{\\mathrm{RM}}N</annotation></semantics></math>"
    ],
    "reason": "Use the raw-material cost attributable to the same production included in the denominator."
  },
  {
    "id": "case-study-29",
    "name": "fixed cost per unit of output",
    "sources": {
      "c2c-case-study": 5
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mrow><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">C</mi></mrow><mi>u</mi></msub><mo>&#x0003D;</mo><mfrac><mrow><mrow><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">C</mi></mrow></mrow><mrow><mi>Q</mi></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\mathrm{FC}_u=\\frac{\\mathrm{FC}}{Q}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mrow><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">C</mi></mrow><mi>u</mi></msub><mo>&#x0003D;</mo><mfrac><mrow><mrow><mi mathvariant=\"normal\">V</mi><mi mathvariant=\"normal\">C</mi></mrow></mrow><mrow><mi>Q</mi></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\mathrm{FC}_u=\\frac{\\mathrm{VC}}{Q}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mrow><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">C</mi></mrow><mi>u</mi></msub><mo>&#x0003D;</mo><mfrac><mrow><mrow><mi mathvariant=\"normal\">T</mi><mi mathvariant=\"normal\">C</mi></mrow></mrow><mrow><mi>Q</mi></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\mathrm{FC}_u=\\frac{\\mathrm{TC}}{Q}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mrow><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">C</mi></mrow><mi>u</mi></msub><mo>&#x0003D;</mo><mfrac><mrow><mi>Q</mi></mrow><mrow><mrow><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">C</mi></mrow></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\mathrm{FC}_u=\\frac{Q}{\\mathrm{FC}}</annotation></semantics></math>"
    ],
    "reason": "Divide total fixed cost by output volume."
  },
  {
    "id": "case-study-30",
    "name": "total variable cost given variable cost per unit and volume",
    "sources": {
      "c2c-case-study": 5
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">V</mi><mi mathvariant=\"normal\">C</mi></mrow><mo>&#x0003D;</mo><mi>v</mi><mi>Q</mi></mrow><annotation encoding=\"application/x-tex\">\\mathrm{VC}=vQ</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">V</mi><mi mathvariant=\"normal\">C</mi></mrow><mo>&#x0003D;</mo><mfrac><mrow><mi>v</mi></mrow><mrow><mi>Q</mi></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\mathrm{VC}=\\frac{v}{Q}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">V</mi><mi mathvariant=\"normal\">C</mi></mrow><mo>&#x0003D;</mo><mfrac><mrow><mi>Q</mi></mrow><mrow><mi>v</mi></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\mathrm{VC}=\\frac{Q}{v}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">V</mi><mi mathvariant=\"normal\">C</mi></mrow><mo>&#x0003D;</mo><mi>v</mi><mo>&#x0002B;</mo><mi>Q</mi></mrow><annotation encoding=\"application/x-tex\">\\mathrm{VC}=v+Q</annotation></semantics></math>"
    ],
    "reason": "Multiply variable cost per unit by production volume."
  },
  {
    "id": "case-study-31",
    "name": "total cost given total fixed and total variable costs",
    "sources": {
      "c2c-case-study": 5
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">T</mi><mi mathvariant=\"normal\">C</mi></mrow><mo>&#x0003D;</mo><mrow><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">C</mi></mrow><mo>&#x0002B;</mo><mrow><mi mathvariant=\"normal\">V</mi><mi mathvariant=\"normal\">C</mi></mrow></mrow><annotation encoding=\"application/x-tex\">\\mathrm{TC}=\\mathrm{FC}+\\mathrm{VC}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">T</mi><mi mathvariant=\"normal\">C</mi></mrow><mo>&#x0003D;</mo><mrow><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">C</mi></mrow><mo>&#x02212;</mo><mrow><mi mathvariant=\"normal\">V</mi><mi mathvariant=\"normal\">C</mi></mrow></mrow><annotation encoding=\"application/x-tex\">\\mathrm{TC}=\\mathrm{FC}-\\mathrm{VC}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">T</mi><mi mathvariant=\"normal\">C</mi></mrow><mo>&#x0003D;</mo><mfrac><mrow><mrow><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">C</mi></mrow></mrow><mrow><mrow><mi mathvariant=\"normal\">V</mi><mi mathvariant=\"normal\">C</mi></mrow></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\mathrm{TC}=\\frac{\\mathrm{FC}}{\\mathrm{VC}}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">T</mi><mi mathvariant=\"normal\">C</mi></mrow><mo>&#x0003D;</mo><mrow><mi mathvariant=\"normal\">V</mi><mi mathvariant=\"normal\">C</mi></mrow><mo>&#x02212;</mo><mrow><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">C</mi></mrow></mrow><annotation encoding=\"application/x-tex\">\\mathrm{TC}=\\mathrm{VC}-\\mathrm{FC}</annotation></semantics></math>"
    ],
    "reason": "Combine fixed and variable costs."
  },
  {
    "id": "case-study-32",
    "name": "average total cost per unit",
    "sources": {
      "c2c-case-study": 5
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">A</mi><mi mathvariant=\"normal\">C</mi></mrow><mo>&#x0003D;</mo><mfrac><mrow><mrow><mi mathvariant=\"normal\">T</mi><mi mathvariant=\"normal\">C</mi></mrow></mrow><mrow><mi>Q</mi></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\mathrm{AC}=\\frac{\\mathrm{TC}}{Q}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">A</mi><mi mathvariant=\"normal\">C</mi></mrow><mo>&#x0003D;</mo><mfrac><mrow><mrow><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">C</mi></mrow></mrow><mrow><mi>Q</mi></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\mathrm{AC}=\\frac{\\mathrm{FC}}{Q}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">A</mi><mi mathvariant=\"normal\">C</mi></mrow><mo>&#x0003D;</mo><mfrac><mrow><mrow><mi mathvariant=\"normal\">V</mi><mi mathvariant=\"normal\">C</mi></mrow></mrow><mrow><mi>Q</mi></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\mathrm{AC}=\\frac{\\mathrm{VC}}{Q}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">A</mi><mi mathvariant=\"normal\">C</mi></mrow><mo>&#x0003D;</mo><mfrac><mrow><mi>Q</mi></mrow><mrow><mrow><mi mathvariant=\"normal\">T</mi><mi mathvariant=\"normal\">C</mi></mrow></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\mathrm{AC}=\\frac{Q}{\\mathrm{TC}}</annotation></semantics></math>"
    ],
    "reason": "Divide total cost by the corresponding production volume."
  },
  {
    "id": "case-study-33",
    "name": "the new cost after a proportional cost increase g",
    "sources": {
      "c2c-case-study": 7
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mi>C</mi><mi>f</mi></msub><mo>&#x0003D;</mo><msub><mi>C</mi><mi>i</mi></msub><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo>&#x0002B;</mo><mi>g</mi><mo stretchy=\"false\">&#x00029;</mo></mrow><annotation encoding=\"application/x-tex\">C_f=C_i(1+g)</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mi>C</mi><mi>f</mi></msub><mo>&#x0003D;</mo><msub><mi>C</mi><mi>i</mi></msub><mo stretchy=\"false\">&#x00028;</mo><mn>1</mn><mo>&#x02212;</mo><mi>g</mi><mo stretchy=\"false\">&#x00029;</mo></mrow><annotation encoding=\"application/x-tex\">C_f=C_i(1-g)</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mi>C</mi><mi>f</mi></msub><mo>&#x0003D;</mo><msub><mi>C</mi><mi>i</mi></msub><mi>g</mi></mrow><annotation encoding=\"application/x-tex\">C_f=C_i g</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mi>C</mi><mi>f</mi></msub><mo>&#x0003D;</mo><mfrac><mrow><msub><mi>C</mi><mi>i</mi></msub></mrow><mrow><mn>1</mn><mo>&#x0002B;</mo><mi>g</mi></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">C_f=\\frac{C_i}{1+g}</annotation></semantics></math>"
    ],
    "reason": "Apply the cost increase g as a decimal."
  },
  {
    "id": "case-study-34",
    "name": "profit given total revenue and total cost",
    "sources": {
      "c2c-case-study": 5
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mi>&#x003C0;</mi><mo>&#x0003D;</mo><mrow><mi mathvariant=\"normal\">T</mi><mi mathvariant=\"normal\">R</mi></mrow><mo>&#x02212;</mo><mrow><mi mathvariant=\"normal\">T</mi><mi mathvariant=\"normal\">C</mi></mrow></mrow><annotation encoding=\"application/x-tex\">\\pi=\\mathrm{TR}-\\mathrm{TC}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mi>&#x003C0;</mi><mo>&#x0003D;</mo><mrow><mi mathvariant=\"normal\">T</mi><mi mathvariant=\"normal\">C</mi></mrow><mo>&#x02212;</mo><mrow><mi mathvariant=\"normal\">T</mi><mi mathvariant=\"normal\">R</mi></mrow></mrow><annotation encoding=\"application/x-tex\">\\pi=\\mathrm{TC}-\\mathrm{TR}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mi>&#x003C0;</mi><mo>&#x0003D;</mo><mrow><mi mathvariant=\"normal\">T</mi><mi mathvariant=\"normal\">R</mi></mrow><mo>&#x0002B;</mo><mrow><mi mathvariant=\"normal\">T</mi><mi mathvariant=\"normal\">C</mi></mrow></mrow><annotation encoding=\"application/x-tex\">\\pi=\\mathrm{TR}+\\mathrm{TC}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mi>&#x003C0;</mi><mo>&#x0003D;</mo><mfrac><mrow><mrow><mi mathvariant=\"normal\">T</mi><mi mathvariant=\"normal\">R</mi></mrow></mrow><mrow><mrow><mi mathvariant=\"normal\">T</mi><mi mathvariant=\"normal\">C</mi></mrow></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\pi=\\frac{\\mathrm{TR}}{\\mathrm{TC}}</annotation></semantics></math>"
    ],
    "reason": "Subtract total cost from total revenue."
  },
  {
    "id": "case-study-35",
    "name": "profit when production equals sales and variable cost per unit is constant",
    "sources": {
      "c2c-case-study": 5
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mi>&#x003C0;</mi><mo>&#x0003D;</mo><mi>P</mi><mi>Q</mi><mo>&#x02212;</mo><mo stretchy=\"false\">&#x00028;</mo><mrow><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">C</mi></mrow><mo>&#x0002B;</mo><mi>v</mi><mi>Q</mi><mo stretchy=\"false\">&#x00029;</mo></mrow><annotation encoding=\"application/x-tex\">\\pi=PQ-(\\mathrm{FC}+vQ)</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mi>&#x003C0;</mi><mo>&#x0003D;</mo><mo stretchy=\"false\">&#x00028;</mo><mi>P</mi><mo>&#x02212;</mo><mi>v</mi><mo stretchy=\"false\">&#x00029;</mo><mi>Q</mi><mo>&#x0002B;</mo><mrow><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">C</mi></mrow></mrow><annotation encoding=\"application/x-tex\">\\pi=(P-v)Q+\\mathrm{FC}</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mi>&#x003C0;</mi><mo>&#x0003D;</mo><mi>P</mi><mi>Q</mi><mo>&#x02212;</mo><mo stretchy=\"false\">&#x00028;</mo><mrow><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">C</mi></mrow><mo>&#x0002B;</mo><mi>v</mi><mo stretchy=\"false\">&#x00029;</mo><mi>Q</mi></mrow><annotation encoding=\"application/x-tex\">\\pi=PQ-(\\mathrm{FC}+v)Q</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mi>&#x003C0;</mi><mo>&#x0003D;</mo><mi>P</mi><mi>Q</mi><mo>&#x02212;</mo><mrow><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">C</mi></mrow><mo>&#x0002B;</mo><mi>v</mi><mi>Q</mi></mrow><annotation encoding=\"application/x-tex\">\\pi=PQ-\\mathrm{FC}+vQ</annotation></semantics></math>"
    ],
    "reason": "Use when production equals sales and variable cost per unit stays constant."
  },
  {
    "id": "case-study-36",
    "name": "profit margin given profit and total revenue",
    "sources": {
      "c2c-case-study": 5
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">P</mi><mi mathvariant=\"normal\">M</mi></mrow><mo>&#x0003D;</mo><mfrac><mrow><mi>&#x003C0;</mi></mrow><mrow><mrow><mi mathvariant=\"normal\">T</mi><mi mathvariant=\"normal\">R</mi></mrow></mrow></mfrac><mo>&#x000D7;</mo><mn>100</mn><mi>&#x00025;</mi></mrow><annotation encoding=\"application/x-tex\">\\mathrm{PM}=\\frac{\\pi}{\\mathrm{TR}}\\times100\\%</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">P</mi><mi mathvariant=\"normal\">M</mi></mrow><mo>&#x0003D;</mo><mfrac><mrow><mi>&#x003C0;</mi></mrow><mrow><mrow><mi mathvariant=\"normal\">T</mi><mi mathvariant=\"normal\">C</mi></mrow></mrow></mfrac><mo>&#x000D7;</mo><mn>100</mn><mi>&#x00025;</mi></mrow><annotation encoding=\"application/x-tex\">\\mathrm{PM}=\\frac{\\pi}{\\mathrm{TC}}\\times100\\%</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">P</mi><mi mathvariant=\"normal\">M</mi></mrow><mo>&#x0003D;</mo><mfrac><mrow><mrow><mi mathvariant=\"normal\">T</mi><mi mathvariant=\"normal\">R</mi></mrow></mrow><mrow><mi>&#x003C0;</mi></mrow></mfrac><mo>&#x000D7;</mo><mn>100</mn><mi>&#x00025;</mi></mrow><annotation encoding=\"application/x-tex\">\\mathrm{PM}=\\frac{\\mathrm{TR}}{\\pi}\\times100\\%</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">P</mi><mi mathvariant=\"normal\">M</mi></mrow><mo>&#x0003D;</mo><mfrac><mrow><mrow><mi mathvariant=\"normal\">T</mi><mi mathvariant=\"normal\">C</mi></mrow></mrow><mrow><mrow><mi mathvariant=\"normal\">T</mi><mi mathvariant=\"normal\">R</mi></mrow></mrow></mfrac><mo>&#x000D7;</mo><mn>100</mn><mi>&#x00025;</mi></mrow><annotation encoding=\"application/x-tex\">\\mathrm{PM}=\\frac{\\mathrm{TC}}{\\mathrm{TR}}\\times100\\%</annotation></semantics></math>"
    ],
    "reason": "Express profit as a percentage of total revenue."
  },
  {
    "id": "case-study-37",
    "name": "the percentage decline from positive initial profit",
    "sources": {
      "c2c-case-study": 5
    },
    "options": [
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mi>D</mi><mo>&#x0003D;</mo><mfrac><mrow><msub><mi>&#x003C0;</mi><mi>i</mi></msub><mo>&#x02212;</mo><msub><mi>&#x003C0;</mi><mi>f</mi></msub></mrow><mrow><msub><mi>&#x003C0;</mi><mi>i</mi></msub></mrow></mfrac><mo>&#x000D7;</mo><mn>100</mn><mi>&#x00025;</mi></mrow><annotation encoding=\"application/x-tex\">D=\\frac{\\pi_i-\\pi_f}{\\pi_i}\\times100\\%</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mi>D</mi><mo>&#x0003D;</mo><mfrac><mrow><msub><mi>&#x003C0;</mi><mi>f</mi></msub><mo>&#x02212;</mo><msub><mi>&#x003C0;</mi><mi>i</mi></msub></mrow><mrow><msub><mi>&#x003C0;</mi><mi>i</mi></msub></mrow></mfrac><mo>&#x000D7;</mo><mn>100</mn><mi>&#x00025;</mi></mrow><annotation encoding=\"application/x-tex\">D=\\frac{\\pi_f-\\pi_i}{\\pi_i}\\times100\\%</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mi>D</mi><mo>&#x0003D;</mo><mfrac><mrow><msub><mi>&#x003C0;</mi><mi>i</mi></msub><mo>&#x02212;</mo><msub><mi>&#x003C0;</mi><mi>f</mi></msub></mrow><mrow><msub><mi>&#x003C0;</mi><mi>f</mi></msub></mrow></mfrac><mo>&#x000D7;</mo><mn>100</mn><mi>&#x00025;</mi></mrow><annotation encoding=\"application/x-tex\">D=\\frac{\\pi_i-\\pi_f}{\\pi_f}\\times100\\%</annotation></semantics></math>",
      "<math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mi>D</mi><mo>&#x0003D;</mo><mfrac><mrow><msub><mi>&#x003C0;</mi><mi>f</mi></msub></mrow><mrow><msub><mi>&#x003C0;</mi><mi>i</mi></msub></mrow></mfrac><mo>&#x000D7;</mo><mn>100</mn><mi>&#x00025;</mi></mrow><annotation encoding=\"application/x-tex\">D=\\frac{\\pi_f}{\\pi_i}\\times100\\%</annotation></semantics></math>"
    ],
    "reason": "Subtract the final profit from initial profit and divide by positive initial profit."
  }
];
