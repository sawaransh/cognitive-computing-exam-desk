const c2cQuizBank = [
  {
    "id": "direct-cfo",
    "topic": "c2c-cash-flow",
    "slide": 6,
    "prompt": "How do you calculate operating cash flow using the direct method?",
    "reason": "Use actual cash receipts and payments from operations.",
    "worked": "<span class=\"formula-math-line\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">O</mi></mrow><mo>&#x0003D;</mo><msub><mi>R</mi><mrow><mrow><mi mathvariant=\"normal\">o</mi><mi mathvariant=\"normal\">p</mi><mi mathvariant=\"normal\">e</mi><mi mathvariant=\"normal\">r</mi><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">t</mi><mi mathvariant=\"normal\">i</mi><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">g</mi></mrow></mrow></msub><mo>&#x02212;</mo><msub><mi>P</mi><mrow><mrow><mi mathvariant=\"normal\">o</mi><mi mathvariant=\"normal\">p</mi><mi mathvariant=\"normal\">e</mi><mi mathvariant=\"normal\">r</mi><mi mathvariant=\"normal\">a</mi><mi mathvariant=\"normal\">t</mi><mi mathvariant=\"normal\">i</mi><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">g</mi></mrow></mrow></msub></mrow><annotation encoding=\"application/x-tex\">\\mathrm{CFO}=R_{\\mathrm{operating}}-P_{\\mathrm{operating}}</annotation></semantics></math></span>",
    "mode": "recall",
    "answer": "Operating cash receipts minus operating cash payments",
    "options": [
      "Operating cash receipts minus operating cash payments",
      "Net income plus cash receipts",
      "All cash inflows minus all cash outflows",
      "Revenue minus depreciation"
    ]
  },
  {
    "id": "inventory-adjustment",
    "topic": "c2c-cash-flow",
    "slide": 10,
    "prompt": "In the indirect method, what do you do when inventory increases?",
    "reason": "An inventory increase ties up cash in operating assets.",
    "worked": "<span class=\"formula-math-line\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">A</mi><mi mathvariant=\"normal\">d</mi><mi mathvariant=\"normal\">j</mi><mi mathvariant=\"normal\">u</mi><mi mathvariant=\"normal\">s</mi><mi mathvariant=\"normal\">t</mi><mi mathvariant=\"normal\">m</mi><mi mathvariant=\"normal\">e</mi><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">t</mi></mrow><mo>&#x0003D;</mo><mo>&#x02212;</mo><mi>&#x00394;</mi><mrow><mi mathvariant=\"normal\">I</mi><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">v</mi><mi mathvariant=\"normal\">e</mi><mi mathvariant=\"normal\">n</mi><mi mathvariant=\"normal\">t</mi><mi mathvariant=\"normal\">o</mi><mi mathvariant=\"normal\">r</mi><mi mathvariant=\"normal\">y</mi></mrow></mrow><annotation encoding=\"application/x-tex\">\\mathrm{Adjustment}=-\\Delta\\mathrm{Inventory}</annotation></semantics></math></span>",
    "mode": "recall",
    "answer": "Subtract the increase from net income",
    "options": [
      "Subtract the increase from net income",
      "Add the increase to net income",
      "Add only half the increase",
      "Record the increase as a financing outflow"
    ]
  },
  {
    "id": "indirect-cfo",
    "topic": "c2c-cash-flow",
    "slide": 10,
    "prompt": "Net income is 45,000, depreciation is 8,000, receivables fall by 4,000 and inventory rises by 6,000. What is operating cash flow?",
    "reason": "Add depreciation and the receivables decrease. Subtract the inventory increase.",
    "worked": "<span class=\"formula-math-line\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mn>45</mn><mrow><mo>&#x0002C;</mo></mrow><mn>000</mn><mo>&#x0002B;</mo><mn>8</mn><mrow><mo>&#x0002C;</mo></mrow><mn>000</mn><mo>&#x0002B;</mo><mn>4</mn><mrow><mo>&#x0002C;</mo></mrow><mn>000</mn><mo>&#x02212;</mo><mn>6</mn><mrow><mo>&#x0002C;</mo></mrow><mn>000</mn><mo>&#x0003D;</mo><mn>51</mn><mrow><mo>&#x0002C;</mo></mrow><mn>000</mn></mrow><annotation encoding=\"application/x-tex\">45{,}000+8{,}000+4{,}000-6{,}000=51{,}000</annotation></semantics></math></span>",
    "mode": "calculation",
    "answer": 51000,
    "unit": "dollars",
    "digits": null
  },
  {
    "id": "investing-flow",
    "topic": "c2c-cash-flow",
    "slide": 10,
    "prompt": "A business receives 12,000 from a machinery sale and pays 25,000 for a van. What is its net investing cash flow?",
    "reason": "Asset proceeds are an inflow and the purchase is an outflow.",
    "worked": "<span class=\"formula-math-line\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mn>12</mn><mrow><mo>&#x0002C;</mo></mrow><mn>000</mn><mo>&#x02212;</mo><mn>25</mn><mrow><mo>&#x0002C;</mo></mrow><mn>000</mn><mo>&#x0003D;</mo><mo>&#x02212;</mo><mn>13</mn><mrow><mo>&#x0002C;</mo></mrow><mn>000</mn></mrow><annotation encoding=\"application/x-tex\">12{,}000-25{,}000=-13{,}000</annotation></semantics></math></span>",
    "mode": "calculation",
    "answer": -13000,
    "unit": "dollars",
    "digits": null
  },
  {
    "id": "closing-cash",
    "topic": "c2c-cash-flow",
    "slide": 10,
    "prompt": "Opening cash is 15,000. Operating, investing and financing cash flows are 51,000, −13,000 and 5,000. Find closing cash.",
    "reason": "Add the three cash flows to the opening balance.",
    "worked": "<span class=\"formula-math-line\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mn>15</mn><mrow><mo>&#x0002C;</mo></mrow><mn>000</mn><mo>&#x0002B;</mo><mn>51</mn><mrow><mo>&#x0002C;</mo></mrow><mn>000</mn><mo>&#x02212;</mo><mn>13</mn><mrow><mo>&#x0002C;</mo></mrow><mn>000</mn><mo>&#x0002B;</mo><mn>5</mn><mrow><mo>&#x0002C;</mo></mrow><mn>000</mn><mo>&#x0003D;</mo><mn>58</mn><mrow><mo>&#x0002C;</mo></mrow><mn>000</mn></mrow><annotation encoding=\"application/x-tex\">15{,}000+51{,}000-13{,}000+5{,}000=58{,}000</annotation></semantics></math></span>",
    "mode": "calculation",
    "answer": 58000,
    "unit": "dollars",
    "digits": null
  },
  {
    "id": "operating-coverage",
    "topic": "c2c-cash-flow",
    "slide": 21,
    "prompt": "Operating cash flow is 120,000 and current liabilities are 80,000. What is the operating cash flow ratio?",
    "reason": "Use current liabilities as the denominator.",
    "worked": "<span class=\"formula-math-line\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mn>120</mn><mrow><mo>&#x0002C;</mo></mrow><mn>000</mn></mrow><mrow><mn>80</mn><mrow><mo>&#x0002C;</mo></mrow><mn>000</mn></mrow></mfrac><mo>&#x0003D;</mo><mn>1.5</mn></mrow><annotation encoding=\"application/x-tex\">\\frac{120{,}000}{80{,}000}=1.5</annotation></semantics></math></span>",
    "mode": "calculation",
    "answer": 1.5,
    "unit": "times",
    "digits": null
  },
  {
    "id": "cash-interest",
    "topic": "c2c-cash-flow",
    "slide": 23,
    "prompt": "CFO is 120,000 after deducting cash interest of 10,000 and taxes of 30,000. Find cash interest coverage.",
    "reason": "Add back the interest and taxes already deducted in CFO, then divide by cash interest.",
    "worked": "<span class=\"formula-math-line\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mn>120</mn><mrow><mo>&#x0002C;</mo></mrow><mn>000</mn><mo>&#x0002B;</mo><mn>10</mn><mrow><mo>&#x0002C;</mo></mrow><mn>000</mn><mo>&#x0002B;</mo><mn>30</mn><mrow><mo>&#x0002C;</mo></mrow><mn>000</mn></mrow><mrow><mn>10</mn><mrow><mo>&#x0002C;</mo></mrow><mn>000</mn></mrow></mfrac><mo>&#x0003D;</mo><mn>16</mn></mrow><annotation encoding=\"application/x-tex\">\\frac{120{,}000+10{,}000+30{,}000}{10{,}000}=16</annotation></semantics></math></span>",
    "mode": "calculation",
    "answer": 16,
    "unit": "times",
    "digits": null
  },
  {
    "id": "cash-margin",
    "topic": "c2c-cash-flow",
    "slide": 26,
    "prompt": "Which fraction gives cash flow margin before multiplying by 100?",
    "reason": "The margin measures how much sales revenue converts into operating cash.",
    "worked": "<span class=\"formula-math-line\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mrow><mi mathvariant=\"normal\">C</mi><mi mathvariant=\"normal\">F</mi><mi mathvariant=\"normal\">O</mi></mrow></mrow><mrow><mtext>Net&#x000A0;sales</mtext></mrow></mfrac><mo>&#x000D7;</mo><mn>100</mn><mi>&#x00025;</mi></mrow><annotation encoding=\"application/x-tex\">\\frac{\\mathrm{CFO}}{\\text{Net sales}}\\times100\\%</annotation></semantics></math></span>",
    "mode": "recall",
    "answer": "Operating cash flow divided by net sales",
    "options": [
      "Operating cash flow divided by net sales",
      "Net income divided by operating cash flow",
      "Operating cash flow divided by total debt",
      "Net sales divided by operating cash flow"
    ]
  },
  {
    "id": "price-cash-flow",
    "topic": "c2c-cash-flow",
    "slide": 18,
    "prompt": "Shares trade at $20 and operating cash flow per share is $2. What is the price-to-cash-flow ratio?",
    "reason": "Divide share price by operating cash flow per share.",
    "worked": "<span class=\"formula-math-line\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mn>20</mn></mrow><mrow><mn>2</mn></mrow></mfrac><mo>&#x0003D;</mo><mn>10</mn></mrow><annotation encoding=\"application/x-tex\">\\frac{20}{2}=10</annotation></semantics></math></span>",
    "mode": "calculation",
    "answer": 10,
    "unit": "times",
    "digits": null
  },
  {
    "id": "gross-margin",
    "topic": "c2c-financial-ratios",
    "slide": 5,
    "prompt": "Revenue is 100 crore and cost of goods sold is 60 crore. Find gross profit margin.",
    "reason": "Calculate gross profit first, then divide by revenue.",
    "worked": "<span class=\"formula-math-line\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mn>100</mn><mo>&#x02212;</mo><mn>60</mn></mrow><mrow><mn>100</mn></mrow></mfrac><mo>&#x000D7;</mo><mn>100</mn><mi>&#x00025;</mi><mo>&#x0003D;</mo><mn>40</mn><mi>&#x00025;</mi></mrow><annotation encoding=\"application/x-tex\">\\frac{100-60}{100}\\times100\\%=40\\%</annotation></semantics></math></span>",
    "mode": "calculation",
    "answer": 40,
    "unit": "%",
    "digits": null
  },
  {
    "id": "operating-profit",
    "topic": "c2c-financial-ratios",
    "slide": 7,
    "prompt": "How do you calculate operating profit from gross profit?",
    "reason": "Gross profit already reflects cost of goods sold.",
    "worked": "<span class=\"formula-math-line\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">O</mi><mi mathvariant=\"normal\">P</mi></mrow><mo>&#x0003D;</mo><mrow><mi mathvariant=\"normal\">G</mi><mi mathvariant=\"normal\">P</mi></mrow><mo>&#x02212;</mo><mrow><mi mathvariant=\"normal\">O</mi><mi mathvariant=\"normal\">p</mi><mi mathvariant=\"normal\">E</mi><mi mathvariant=\"normal\">x</mi></mrow></mrow><annotation encoding=\"application/x-tex\">\\mathrm{OP}=\\mathrm{GP}-\\mathrm{OpEx}</annotation></semantics></math></span>",
    "mode": "recall",
    "answer": "Deduct operating expenses",
    "options": [
      "Deduct operating expenses",
      "Deduct interest and taxes only",
      "Add operating expenses",
      "Deduct cost of goods sold again"
    ]
  },
  {
    "id": "net-margin",
    "topic": "c2c-financial-ratios",
    "slide": 8,
    "prompt": "Revenue is 100 crore, operating profit is 20 crore and interest, tax and other expenses total 8 crore. Find net profit margin.",
    "reason": "Deduct the remaining expenses before dividing by revenue.",
    "worked": "<span class=\"formula-math-line\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mn>20</mn><mo>&#x02212;</mo><mn>8</mn></mrow><mrow><mn>100</mn></mrow></mfrac><mo>&#x000D7;</mo><mn>100</mn><mi>&#x00025;</mi><mo>&#x0003D;</mo><mn>12</mn><mi>&#x00025;</mi></mrow><annotation encoding=\"application/x-tex\">\\frac{20-8}{100}\\times100\\%=12\\%</annotation></semantics></math></span>",
    "mode": "calculation",
    "answer": 12,
    "unit": "%",
    "digits": null
  },
  {
    "id": "roce",
    "topic": "c2c-financial-ratios",
    "slide": 10,
    "prompt": "Which fraction is used in ROCE?",
    "reason": "ROCE compares operating earnings with the capital used to generate them.",
    "worked": "<span class=\"formula-math-line\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mrow><mi mathvariant=\"normal\">E</mi><mi mathvariant=\"normal\">B</mi><mi mathvariant=\"normal\">I</mi><mi mathvariant=\"normal\">T</mi></mrow></mrow><mrow><mtext>Capital&#x000A0;employed</mtext></mrow></mfrac><mo>&#x000D7;</mo><mn>100</mn><mi>&#x00025;</mi></mrow><annotation encoding=\"application/x-tex\">\\frac{\\mathrm{EBIT}}{\\text{Capital employed}}\\times100\\%</annotation></semantics></math></span>",
    "mode": "recall",
    "answer": "EBIT divided by capital employed",
    "options": [
      "EBIT divided by capital employed",
      "Net profit divided by revenue",
      "EBITDA divided by current assets",
      "Capital employed divided by EBIT"
    ]
  },
  {
    "id": "current-ratio",
    "topic": "c2c-financial-ratios",
    "slide": 12,
    "prompt": "Current assets are 50 lakh and current liabilities are 25 lakh. What is the current ratio? Enter the first number in the ratio to 1.",
    "reason": "Divide current assets by current liabilities.",
    "worked": "<span class=\"formula-math-line\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mn>50</mn></mrow><mrow><mn>25</mn></mrow></mfrac><mo>&#x0003D;</mo><mn>2</mn></mrow><annotation encoding=\"application/x-tex\">\\frac{50}{25}=2</annotation></semantics></math></span>",
    "mode": "calculation",
    "answer": 2,
    "unit": "to 1",
    "digits": null
  },
  {
    "id": "quick-ratio",
    "topic": "c2c-financial-ratios",
    "slide": 14,
    "prompt": "Current assets are 50 lakh, including inventory of 20 lakh, and current liabilities are 25 lakh. Find the quick ratio to 1.",
    "reason": "Exclude inventory before dividing by current liabilities.",
    "worked": "<span class=\"formula-math-line\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mn>50</mn><mo>&#x02212;</mo><mn>20</mn></mrow><mrow><mn>25</mn></mrow></mfrac><mo>&#x0003D;</mo><mn>1.2</mn></mrow><annotation encoding=\"application/x-tex\">\\frac{50-20}{25}=1.2</annotation></semantics></math></span>",
    "mode": "calculation",
    "answer": 1.2,
    "unit": "to 1",
    "digits": null
  },
  {
    "id": "cash-ratio",
    "topic": "c2c-financial-ratios",
    "slide": 11,
    "prompt": "Which assets go in the numerator of the cash ratio?",
    "reason": "The reference PDF supplies the formula for the ratio named on the slide.",
    "worked": "<span class=\"formula-math-line\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mtext>Cash</mtext><mo>&#x0002B;</mo><mtext>Cash&#x000A0;equivalents</mtext></mrow><mrow><mtext>Current&#x000A0;liabilities</mtext></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\frac{\\text{Cash}+\\text{Cash equivalents}}{\\text{Current liabilities}}</annotation></semantics></math></span>",
    "mode": "recall",
    "answer": "Cash and cash equivalents",
    "options": [
      "Cash and cash equivalents",
      "Cash plus accounts receivable",
      "All current assets except inventory",
      "Inventory and accounts receivable"
    ]
  },
  {
    "id": "ebitda-margin",
    "topic": "c2c-financial-ratios",
    "slide": 19,
    "prompt": "Beta has EBITDA of 42 crore and revenue of 200 crore. What is its EBITDA margin?",
    "reason": "Divide EBITDA by revenue and express it as a percentage.",
    "worked": "<span class=\"formula-math-line\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mn>42</mn></mrow><mrow><mn>200</mn></mrow></mfrac><mo>&#x000D7;</mo><mn>100</mn><mi>&#x00025;</mi><mo>&#x0003D;</mo><mn>21</mn><mi>&#x00025;</mi></mrow><annotation encoding=\"application/x-tex\">\\frac{42}{200}\\times100\\%=21\\%</annotation></semantics></math></span>",
    "mode": "calculation",
    "answer": 21,
    "unit": "%",
    "digits": null
  },
  {
    "id": "market-cap-recall",
    "topic": "c2c-market-capitalisation",
    "slide": 3,
    "prompt": "Which inputs determine market capitalisation?",
    "reason": "Market cap values all outstanding shares at the current market price.",
    "worked": "<span class=\"formula-math-line\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mi>M</mi><mo>&#x0003D;</mo><mi>P</mi><mo>&#x000D7;</mo><mi>N</mi></mrow><annotation encoding=\"application/x-tex\">M=P\\times N</annotation></semantics></math></span>",
    "mode": "recall",
    "answer": "Current share price and outstanding shares",
    "options": [
      "Current share price and outstanding shares",
      "Current share price and total debt",
      "Share price at IPO and shares traded today",
      "Net income and current assets"
    ]
  },
  {
    "id": "market-cap-total",
    "topic": "c2c-market-capitalisation",
    "slide": 3,
    "prompt": "A company trades at ₹200 per share and has 5 million shares outstanding. What is its market cap in millions of rupees?",
    "reason": "Using millions of shares gives the result in millions of rupees.",
    "worked": "<span class=\"formula-math-line\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mn>200</mn><mo>&#x000D7;</mo><mn>5</mn><mo>&#x0003D;</mo><mn>1</mn><mrow><mo>&#x0002C;</mo></mrow><mn>000</mn></mrow><annotation encoding=\"application/x-tex\">200\\times5=1{,}000</annotation></semantics></math></span>",
    "mode": "calculation",
    "answer": 1000,
    "unit": "million rupees",
    "digits": null
  },
  {
    "id": "market-cap-price",
    "topic": "c2c-market-capitalisation",
    "slide": 3,
    "prompt": "Market capitalisation is ₹900 million and 6 million shares are outstanding. Find the implied share price.",
    "reason": "Divide market capitalisation by shares outstanding.",
    "worked": "<span class=\"formula-math-line\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mn>900</mn></mrow><mrow><mn>6</mn></mrow></mfrac><mo>&#x0003D;</mo><mn>150</mn></mrow><annotation encoding=\"application/x-tex\">\\frac{900}{6}=150</annotation></semantics></math></span>",
    "mode": "calculation",
    "answer": 150,
    "unit": "rupees per share",
    "digits": null
  },
  {
    "id": "cost-model-total",
    "topic": "c2c-market-capitalisation",
    "slide": 12,
    "prompt": "Fixed costs are ₹20,000 and variable cost is ₹80 per unit for 400 units. Find the total cost.",
    "reason": "Add fixed costs to the variable cost of producing the whole batch.",
    "worked": "<span class=\"formula-math-line\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mn>20</mn><mrow><mo>&#x0002C;</mo></mrow><mn>000</mn><mo>&#x0002B;</mo><mn>80</mn><mo stretchy=\"false\">&#x00028;</mo><mn>400</mn><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><mn>52</mn><mrow><mo>&#x0002C;</mo></mrow><mn>000</mn></mrow><annotation encoding=\"application/x-tex\">20{,}000+80(400)=52{,}000</annotation></semantics></math></span>",
    "mode": "calculation",
    "answer": 52000,
    "unit": "rupees",
    "digits": null
  },
  {
    "id": "gst-split",
    "topic": "c2c-gst",
    "slide": 5,
    "prompt": "How is 18% GST split in the lecture’s intra-state laptop example?",
    "reason": "CGST and SGST are the two equal components in this example.",
    "worked": "<span class=\"formula-math-line\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mn>18</mn><mi>&#x00025;</mi><mo>&#x000F7;</mo><mn>2</mn><mo>&#x0003D;</mo><mn>9</mn><mi>&#x00025;</mi></mrow><annotation encoding=\"application/x-tex\">18\\%\\div2=9\\%</annotation></semantics></math></span>",
    "mode": "recall",
    "answer": "9% CGST and 9% SGST",
    "options": [
      "9% CGST and 9% SGST",
      "18% CGST and 18% SGST",
      "18% IGST only",
      "9% IGST and 9% SGST"
    ]
  },
  {
    "id": "gst-itc-recall",
    "topic": "c2c-gst",
    "slide": 12,
    "prompt": "Which operation gives net GST payable in the lecture’s input tax credit example?",
    "reason": "The eligible credit reduces the tax due on the sale.",
    "worked": "<span class=\"formula-math-line\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mtext>Net&#x000A0;GST</mtext><mo>&#x0003D;</mo><mtext>Output&#x000A0;GST</mtext><mo>&#x02212;</mo><mtext>ITC&#x000A0;applied</mtext></mrow><annotation encoding=\"application/x-tex\">\\text{Net GST}=\\text{Output GST}-\\text{ITC applied}</annotation></semantics></math></span>",
    "mode": "recall",
    "answer": "Output GST minus eligible input tax credit applied",
    "options": [
      "Output GST minus eligible input tax credit applied",
      "Input GST minus output GST",
      "Output GST plus input GST",
      "Taxable sales minus eligible input tax credit"
    ]
  },
  {
    "id": "cgst-amount",
    "topic": "c2c-gst",
    "slide": 5,
    "prompt": "A ₹50,000 sale takes place within Punjab and the combined GST rate is 18%. How much CGST applies?",
    "reason": "The central component is 9% of the taxable value.",
    "worked": "<span class=\"formula-math-line\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mn>50</mn><mrow><mo>&#x0002C;</mo></mrow><mn>000</mn><mo>&#x000D7;</mo><mn>0.09</mn><mo>&#x0003D;</mo><mn>4</mn><mrow><mo>&#x0002C;</mo></mrow><mn>500</mn></mrow><annotation encoding=\"application/x-tex\">50{,}000\\times0.09=4{,}500</annotation></semantics></math></span>",
    "mode": "calculation",
    "answer": 4500,
    "unit": "rupees",
    "digits": null
  },
  {
    "id": "igst-amount",
    "topic": "c2c-gst",
    "slide": 6,
    "prompt": "The taxable value of an inter-state sale is ₹20,000 and GST is 18%. Find IGST.",
    "reason": "Use the full rate as IGST.",
    "worked": "<span class=\"formula-math-line\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mn>20</mn><mrow><mo>&#x0002C;</mo></mrow><mn>000</mn><mo>&#x000D7;</mo><mn>0.18</mn><mo>&#x0003D;</mo><mn>3</mn><mrow><mo>&#x0002C;</mo></mrow><mn>600</mn></mrow><annotation encoding=\"application/x-tex\">20{,}000\\times0.18=3{,}600</annotation></semantics></math></span>",
    "mode": "calculation",
    "answer": 3600,
    "unit": "rupees",
    "digits": null
  },
  {
    "id": "gst-net",
    "topic": "c2c-gst",
    "slide": 17,
    "prompt": "TechNova buys components for ₹100,000 and sells products for ₹150,000. The rate is 18% on both and all input GST is eligible. Find net GST payable.",
    "reason": "Subtract eligible input GST of ₹18,000 from output GST of ₹27,000.",
    "worked": "<span class=\"formula-math-line\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mn>150</mn><mrow><mo>&#x0002C;</mo></mrow><mn>000</mn><mo stretchy=\"false\">&#x00028;</mo><mn>0.18</mn><mo stretchy=\"false\">&#x00029;</mo><mo>&#x02212;</mo><mn>100</mn><mrow><mo>&#x0002C;</mo></mrow><mn>000</mn><mo stretchy=\"false\">&#x00028;</mo><mn>0.18</mn><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><mn>9</mn><mrow><mo>&#x0002C;</mo></mrow><mn>000</mn></mrow><annotation encoding=\"application/x-tex\">150{,}000(0.18)-100{,}000(0.18)=9{,}000</annotation></semantics></math></span>",
    "mode": "calculation",
    "answer": 9000,
    "unit": "rupees",
    "digits": null
  },
  {
    "id": "gst-invoice",
    "topic": "c2c-gst",
    "slide": 17,
    "prompt": "TechNova sells goods with a taxable value of ₹150,000 at 18% GST. What is the customer’s invoice total?",
    "reason": "The invoice includes the full output GST.",
    "worked": "<span class=\"formula-math-line\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mn>150</mn><mrow><mo>&#x0002C;</mo></mrow><mn>000</mn><mo>&#x0002B;</mo><mn>150</mn><mrow><mo>&#x0002C;</mo></mrow><mn>000</mn><mo stretchy=\"false\">&#x00028;</mo><mn>0.18</mn><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><mn>177</mn><mrow><mo>&#x0002C;</mo></mrow><mn>000</mn></mrow><annotation encoding=\"application/x-tex\">150{,}000+150{,}000(0.18)=177{,}000</annotation></semantics></math></span>",
    "mode": "calculation",
    "answer": 177000,
    "unit": "rupees",
    "digits": null
  },
  {
    "id": "gst-multirate",
    "topic": "c2c-gst",
    "slide": 13,
    "prompt": "An invoice has two taxable lines of ₹9,800. One is taxed at 28% and the other at 5%. Find total GST.",
    "reason": "Calculate the GST on both lines separately and sum it.",
    "worked": "<span class=\"formula-math-line\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mn>9</mn><mrow><mo>&#x0002C;</mo></mrow><mn>800</mn><mo stretchy=\"false\">&#x00028;</mo><mn>0.28</mn><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0002B;</mo><mn>9</mn><mrow><mo>&#x0002C;</mo></mrow><mn>800</mn><mo stretchy=\"false\">&#x00028;</mo><mn>0.05</mn><mo stretchy=\"false\">&#x00029;</mo><mo>&#x0003D;</mo><mn>3</mn><mrow><mo>&#x0002C;</mo></mrow><mn>234</mn></mrow><annotation encoding=\"application/x-tex\">9{,}800(0.28)+9{,}800(0.05)=3{,}234</annotation></semantics></math></span>",
    "mode": "calculation",
    "answer": 3234,
    "unit": "rupees",
    "digits": null
  },
  {
    "id": "fluor-utilisation",
    "topic": "c2c-case-study",
    "slide": 4,
    "prompt": "FluorCo makes 12,800 tonnes with installed capacity of 20,000 tonnes. What is its capacity utilisation?",
    "reason": "Use installed capacity as the denominator.",
    "worked": "<span class=\"formula-math-line\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mn>12</mn><mrow><mo>&#x0002C;</mo></mrow><mn>800</mn></mrow><mrow><mn>20</mn><mrow><mo>&#x0002C;</mo></mrow><mn>000</mn></mrow></mfrac><mo>&#x000D7;</mo><mn>100</mn><mi>&#x00025;</mi><mo>&#x0003D;</mo><mn>64</mn><mi>&#x00025;</mi></mrow><annotation encoding=\"application/x-tex\">\\frac{12{,}800}{20{,}000}\\times100\\%=64\\%</annotation></semantics></math></span>",
    "mode": "calculation",
    "answer": 64,
    "unit": "%",
    "digits": null
  },
  {
    "id": "fluor-schedule",
    "topic": "c2c-case-study",
    "slide": 4,
    "prompt": "The plant makes 11.25 tonnes an hour, operates 8 hours a day and works 200 days a year. Find annual output at this schedule.",
    "reason": "Multiply output per hour by total scheduled hours.",
    "worked": "<span class=\"formula-math-line\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mn>11.25</mn><mo>&#x000D7;</mo><mn>8</mn><mo>&#x000D7;</mo><mn>200</mn><mo>&#x0003D;</mo><mn>18</mn><mrow><mo>&#x0002C;</mo></mrow><mn>000</mn></mrow><annotation encoding=\"application/x-tex\">11.25\\times8\\times200=18{,}000</annotation></semantics></math></span>",
    "mode": "calculation",
    "answer": 18000,
    "unit": "tonnes",
    "digits": null
  },
  {
    "id": "fluor-captive",
    "topic": "c2c-case-study",
    "slide": 4,
    "prompt": "FluorCo uses 4,480 of its 12,800 tonnes internally. What is the captive consumption ratio?",
    "reason": "Divide internally consumed tonnes by total output.",
    "worked": "<span class=\"formula-math-line\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mn>4</mn><mrow><mo>&#x0002C;</mo></mrow><mn>480</mn></mrow><mrow><mn>12</mn><mrow><mo>&#x0002C;</mo></mrow><mn>800</mn></mrow></mfrac><mo>&#x000D7;</mo><mn>100</mn><mi>&#x00025;</mi><mo>&#x0003D;</mo><mn>35</mn><mi>&#x00025;</mi></mrow><annotation encoding=\"application/x-tex\">\\frac{4{,}480}{12{,}800}\\times100\\%=35\\%</annotation></semantics></math></span>",
    "mode": "calculation",
    "answer": 35,
    "unit": "%",
    "digits": null
  },
  {
    "id": "fluor-saleable",
    "topic": "c2c-case-study",
    "slide": 8,
    "prompt": "What is the formula for saleable output given total production and internal consumption?",
    "reason": "Captive consumption is the output used by the company itself.",
    "worked": "<span class=\"formula-math-line\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><msub><mi>Q</mi><mi>s</mi></msub><mo>&#x0003D;</mo><msub><mi>Q</mi><mi>p</mi></msub><mo>&#x02212;</mo><msub><mi>Q</mi><mi>c</mi></msub></mrow><annotation encoding=\"application/x-tex\">Q_s=Q_p-Q_c</annotation></semantics></math></span>",
    "mode": "recall",
    "answer": "Production minus internal consumption",
    "options": [
      "Production minus internal consumption",
      "Production plus internal consumption",
      "Internal consumption minus production",
      "Internal consumption divided by production"
    ]
  },
  {
    "id": "fluor-projection",
    "topic": "c2c-case-study",
    "slide": 9,
    "prompt": "Base output was 12,800 tonnes at $3.8 million external revenue. Forecast output is 9,000 tonnes. With stable price and captive share, estimate revenue in millions of dollars, rounded to two decimals.",
    "reason": "Scale base revenue by forecast output divided by base output, assuming all saleable output is sold.",
    "worked": "<span class=\"formula-math-line\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mn>3.8</mn><mrow><mo stretchy=\"true\" fence=\"true\" form=\"prefix\">&#x00028;</mo><mfrac><mrow><mn>9</mn><mrow><mo>&#x0002C;</mo></mrow><mn>000</mn></mrow><mrow><mn>12</mn><mrow><mo>&#x0002C;</mo></mrow><mn>800</mn></mrow></mfrac><mo stretchy=\"true\" fence=\"true\" form=\"postfix\">&#x00029;</mo></mrow><mo>&#x02248;</mo><mn>2.67</mn></mrow><annotation encoding=\"application/x-tex\">3.8\\left(\\frac{9{,}000}{12{,}800}\\right)\\approx2.67</annotation></semantics></math></span>",
    "mode": "calculation",
    "answer": 2.67,
    "unit": "million dollars",
    "digits": 2
  },
  {
    "id": "fluor-cagr-periods",
    "topic": "c2c-case-study",
    "slide": 9,
    "prompt": "How many annual growth intervals does CAGR use from FY20 to FY23?",
    "reason": "Count the gaps between consecutive years.",
    "worked": "<span class=\"formula-math-line\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mn>2023</mn><mo>&#x02212;</mo><mn>2020</mn><mo>&#x0003D;</mo><mn>3</mn></mrow><annotation encoding=\"application/x-tex\">2023-2020=3</annotation></semantics></math></span>",
    "mode": "calculation",
    "answer": 3,
    "unit": "years",
    "digits": null
  },
  {
    "id": "fluor-cagr",
    "topic": "c2c-case-study",
    "slide": 9,
    "prompt": "Production rises from 7,400 tonnes to 9,000 tonnes over three annual intervals. Find CAGR as a percentage rounded to two decimals.",
    "reason": "Take the cube root of the output ratio and subtract one before converting to percent.",
    "worked": "<span class=\"formula-math-line\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mo stretchy=\"true\" fence=\"true\" form=\"prefix\">[</mo><msup><mrow><mo stretchy=\"true\" fence=\"true\" form=\"prefix\">&#x00028;</mo><mfrac><mrow><mn>9</mn><mrow><mo>&#x0002C;</mo></mrow><mn>000</mn></mrow><mrow><mn>7</mn><mrow><mo>&#x0002C;</mo></mrow><mn>400</mn></mrow></mfrac><mo stretchy=\"true\" fence=\"true\" form=\"postfix\">&#x00029;</mo></mrow><mrow><mn>1</mn><mo>&#x0002F;</mo><mn>3</mn></mrow></msup><mo>&#x02212;</mo><mn>1</mn><mo stretchy=\"true\" fence=\"true\" form=\"postfix\">]</mo></mrow><mo>&#x000D7;</mo><mn>100</mn><mi>&#x00025;</mi><mo>&#x02248;</mo><mn>6.74</mn><mi>&#x00025;</mi></mrow><annotation encoding=\"application/x-tex\">\\left[\\left(\\frac{9{,}000}{7{,}400}\\right)^{1/3}-1\\right]\\times100\\%\\approx6.74\\%</annotation></semantics></math></span>",
    "mode": "calculation",
    "answer": 6.74,
    "unit": "%",
    "digits": 2
  },
  {
    "id": "fluor-volume-share",
    "topic": "c2c-case-study",
    "slide": 4,
    "prompt": "The four companies have relative volumes of 1, 10, 6 and 3. Find FluorCo’s share of this group if it has volume 1.",
    "reason": "Sum the four volumes to get the comparison group’s total.",
    "worked": "<span class=\"formula-math-line\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mn>1</mn></mrow><mrow><mn>1</mn><mo>&#x0002B;</mo><mn>10</mn><mo>&#x0002B;</mo><mn>6</mn><mo>&#x0002B;</mo><mn>3</mn></mrow></mfrac><mo>&#x000D7;</mo><mn>100</mn><mi>&#x00025;</mi><mo>&#x0003D;</mo><mn>5</mn><mi>&#x00025;</mi></mrow><annotation encoding=\"application/x-tex\">\\frac{1}{1+10+6+3}\\times100\\%=5\\%</annotation></semantics></math></span>",
    "mode": "calculation",
    "answer": 5,
    "unit": "%",
    "digits": null
  },
  {
    "id": "fluor-price-benchmark",
    "topic": "c2c-case-study",
    "slide": 8,
    "prompt": "Which denominator gives the actual dollar selling price per tonne?",
    "reason": "Normalising by the volume multiple is useful for comparisons. Dollar price per tonne uses the actual external sales volume.",
    "worked": "<span class=\"formula-math-line\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mrow><mi mathvariant=\"normal\">A</mi><mi mathvariant=\"normal\">S</mi><mi mathvariant=\"normal\">P</mi></mrow><mo>&#x0003D;</mo><mfrac><mrow><mtext>Revenue</mtext></mrow><mrow><mtext>External&#x000A0;tonnes&#x000A0;sold</mtext></mrow></mfrac></mrow><annotation encoding=\"application/x-tex\">\\mathrm{ASP}=\\frac{\\text{Revenue}}{\\text{External tonnes sold}}</annotation></semantics></math></span>",
    "mode": "recall",
    "answer": "Actual external tonnes sold",
    "options": [
      "Actual external tonnes sold",
      "Relative competitor volume multiple",
      "Total installed capacity",
      "Tonnes consumed internally"
    ]
  },
  {
    "id": "fluor-equivalent-cases",
    "topic": "c2c-case-study",
    "slide": 8,
    "prompt": "How many equivalent cases does 8,320 tonnes represent at 120 tonnes per case? Round to two decimals.",
    "reason": "Equivalent cases can be fractional for allocating cost.",
    "worked": "<span class=\"formula-math-line\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mn>8</mn><mrow><mo>&#x0002C;</mo></mrow><mn>320</mn></mrow><mrow><mn>120</mn></mrow></mfrac><mo>&#x02248;</mo><mn>69.33</mn></mrow><annotation encoding=\"application/x-tex\">\\frac{8{,}320}{120}\\approx69.33</annotation></semantics></math></span>",
    "mode": "calculation",
    "answer": 69.33,
    "unit": "cases",
    "digits": 2
  },
  {
    "id": "fluor-cost-allocation",
    "topic": "c2c-case-study",
    "slide": 8,
    "prompt": "The $2.7 million material cost covers all 12,800 tonnes, with 120 tonnes per case. Find the average cost per case to two decimals.",
    "reason": "Use the whole production volume because the question assigns the cost to all output.",
    "worked": "<span class=\"formula-math-line\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mfrac><mrow><mn>2</mn><mrow><mo>&#x0002C;</mo></mrow><mn>700</mn><mrow><mo>&#x0002C;</mo></mrow><mn>000</mn></mrow><mrow><mn>12</mn><mrow><mo>&#x0002C;</mo></mrow><mn>800</mn><mo>&#x0002F;</mo><mn>120</mn></mrow></mfrac><mo>&#x0003D;</mo><mn>25</mn><mrow><mo>&#x0002C;</mo></mrow><mn>312.50</mn></mrow><annotation encoding=\"application/x-tex\">\\frac{2{,}700{,}000}{12{,}800/120}=25{,}312.50</annotation></semantics></math></span>",
    "mode": "calculation",
    "answer": 25312.5,
    "unit": "dollars per case",
    "digits": 2
  },
  {
    "id": "fluor-profit-model",
    "topic": "c2c-case-study",
    "slide": 5,
    "prompt": "If 100 units are produced and sold at $500 each, variable cost is $200 per unit and fixed costs are $10,000, find profit.",
    "reason": "Subtract fixed costs and total variable costs from sales revenue.",
    "worked": "<span class=\"formula-math-line\"><math xmlns=\"http://www.w3.org/1998/Math/MathML\" display=\"inline\"><semantics><mrow><mn>500</mn><mo stretchy=\"false\">&#x00028;</mo><mn>100</mn><mo stretchy=\"false\">&#x00029;</mo><mo>&#x02212;</mo><mo stretchy=\"false\">[</mo><mn>10</mn><mrow><mo>&#x0002C;</mo></mrow><mn>000</mn><mo>&#x0002B;</mo><mn>200</mn><mo stretchy=\"false\">&#x00028;</mo><mn>100</mn><mo stretchy=\"false\">&#x00029;</mo><mo stretchy=\"false\">]</mo><mo>&#x0003D;</mo><mn>20</mn><mrow><mo>&#x0002C;</mo></mrow><mn>000</mn></mrow><annotation encoding=\"application/x-tex\">500(100)-[10{,}000+200(100)]=20{,}000</annotation></semantics></math></span>",
    "mode": "calculation",
    "answer": 20000,
    "unit": "dollars",
    "digits": null
  }
];
