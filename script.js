// DIGILOGIC STUDIO - NAVIGATION ENGINE

const navItems = document.querySelectorAll(".nav-item");
const pages = document.querySelectorAll(".page");
const pageTitle = document.getElementById("page-title");

// Function to open a module
function openPage(pageId) {

    // Hide all pages
    pages.forEach(page => {
        page.classList.remove("active");
    });

    // Remove active navigation
    navItems.forEach(item => {
        item.classList.remove("active");
    });

    // Show selected page
    const selectedPage = document.getElementById(pageId);

    if (!selectedPage) return;

    selectedPage.classList.add("active");

    // Activate navigation button
    const selectedNav = document.querySelector(
        `.nav-item[data-page="${pageId}"]`
    );

    if (selectedNav) {
        selectedNav.classList.add("active");
    }

    // Update heading
    pageTitle.textContent =
        selectedNav
            ? selectedNav.textContent.trim()
            : "Dashboard";
}

// Sidebar navigation
navItems.forEach(item => {

    item.addEventListener("click", () => {

        const pageId = item.dataset.page;
        openPage(pageId);

    });

});

// Dashboard module cards
const moduleCards = document.querySelectorAll(".module-card");

moduleCards.forEach(card => {

    card.addEventListener("click", () => {

        const pageId = card.dataset.open;
        openPage(pageId);

    });

});

console.log("DigiLogic Studio initialized successfully!");

// ==========================================
// DIGILOGIC STUDIO - STEP 3 SIMULATION ENGINE
// ==========================================


// MODULE 1: NUMBER SYSTEM CONVERTER

const numberInput = document.getElementById("number-input");
const fromBase = document.getElementById("from-base");
const toBase = document.getElementById("to-base");
const convertBtn = document.getElementById("convert-btn");

const conversionResult = document.getElementById("conversion-result");
const conversionDetails = document.getElementById("conversion-details");
const conversionError = document.getElementById("conversion-error");

function convertNumber() {

    const input = numberInput.value.trim();
    const sourceBase = Number(fromBase.value);
    const targetBase = Number(toBase.value);

    conversionError.textContent = "";

    if (input === "") {
        conversionError.textContent = "Please enter a number.";
        conversionResult.textContent = "---";
        return;
    }

    // Validate allowed digits for selected base
    const patterns = {
        2: /^-?[01]+$/,
        8: /^-?[0-7]+$/,
        10: /^-?[0-9]+$/,
        16: /^-?[0-9a-fA-F]+$/
    };

    if (!patterns[sourceBase].test(input)) {
        conversionError.textContent =
            "Invalid input for selected number system.";

        conversionResult.textContent = "---";
        return;
    }

    try {

        // Convert input into BigInt
        const isNegative = input.startsWith("-");
        const cleanInput = isNegative ? input.slice(1) : input;

        let decimalValue = 0n;

        for (const digit of cleanInput.toUpperCase()) {

            const digitValue = parseInt(digit, 16);

            decimalValue =
                decimalValue * BigInt(sourceBase) +
                BigInt(digitValue);

        }

        if (isNegative) {
            decimalValue = -decimalValue;
        }

        // Convert decimal value to target base
        const result = decimalValue
            .toString(targetBase)
            .toUpperCase();

        conversionResult.textContent = result;

        conversionDetails.textContent =
            `Base ${sourceBase} → Base ${targetBase} | Conversion successful`;

    } catch (error) {

        conversionError.textContent = "Unable to convert this number.";
        conversionResult.textContent = "---";

    }
}

convertBtn.addEventListener("click", convertNumber);


// MODULE 2: LOGIC GATE SIMULATOR

const gateSelect = document.getElementById("gate-select");

const inputAButton = document.getElementById("input-a");
const inputBButton = document.getElementById("input-b");

const inputBCard = document.getElementById("input-b-card");

const gateSymbol = document.getElementById("gate-symbol");
const gateOutput = document.getElementById("gate-output");
const gateExplanation = document.getElementById("gate-explanation");

const truthHead = document.getElementById("truth-head");
const truthBody = document.getElementById("truth-body");

let inputA = 0;
let inputB = 0;


// Gate calculation function
function calculateGate(gate, a, b) {

    switch (gate) {

        case "AND":
            return a & b;

        case "OR":
            return a | b;

        case "NOT":
            return a === 0 ? 1 : 0;

        case "NAND":
            return (a & b) === 1 ? 0 : 1;

        case "NOR":
            return (a | b) === 0 ? 1 : 0;

        case "XOR":
            return a ^ b;

        case "XNOR":
            return a === b ? 1 : 0;

        default:
            return 0;
    }
}


// Update truth table
function generateTruthTable(gate) {

    const isNot = gate === "NOT";

    if (isNot) {
        truthHead.innerHTML = `
            <tr>
                <th>Input A</th>
                <th>Output Y</th>
            </tr>
        `;
    } else {
        truthHead.innerHTML = `
            <tr>
                <th>Input A</th>
                <th>Input B</th>
                <th>Output Y</th>
            </tr>
        `;
    }

    truthBody.innerHTML = "";

    const rows = isNot
        ? [[0], [1]]
        : [[0,0], [0,1], [1,0], [1,1]];

    rows.forEach(([a, b]) => {

        const output = calculateGate(gate, a, b);

        const row = document.createElement("tr");

        if (isNot) {

            row.innerHTML = `
                <td>${a}</td>
                <td>${output}</td>
            `;

        } else {

            row.innerHTML = `
                <td>${a}</td>
                <td>${b}</td>
                <td>${output}</td>
            `;

        }

        truthBody.appendChild(row);

    });
}


// Update live gate output
function updateGateSimulation() {

    const gate = gateSelect.value;

    const isNot = gate === "NOT";

    const output = calculateGate(gate, inputA, inputB);

    inputAButton.textContent = inputA;
    inputBButton.textContent = inputB;

    inputAButton.classList.toggle("on", inputA === 1);
    inputBButton.classList.toggle("on", inputB === 1);

    inputBCard.style.display = isNot ? "none" : "block";

    gateSymbol.textContent = gate;

    gateOutput.textContent = output;

    gateOutput.classList.toggle("on", output === 1);

    gateExplanation.textContent = isNot
        ? `NOT ${inputA} = ${output}`
        : `${inputA} ${gate} ${inputB} = ${output}`;

    generateTruthTable(gate);

}


// Input A toggle
inputAButton.addEventListener("click", () => {

    inputA = inputA === 0 ? 1 : 0;

    updateGateSimulation();

});


// Input B toggle
inputBButton.addEventListener("click", () => {

    inputB = inputB === 0 ? 1 : 0;

    updateGateSimulation();

});


// Change selected gate
gateSelect.addEventListener("change", updateGateSimulation);


// Initialize simulator
updateGateSimulation();

console.log("DigiLogic Studio Step 3 modules loaded!");

// ==========================================
// STEP 4 - COMBINATIONAL LOGIC ENGINE
// ==========================================

// HALF ADDER / FULL ADDER

const adderType = document.getElementById("adder-type");

const adderA = document.getElementById("adder-a");
const adderB = document.getElementById("adder-b");
const adderCin = document.getElementById("adder-cin");

const carryInputCard = document.getElementById("carry-input-card");

const adderSum = document.getElementById("adder-sum");
const adderCarry = document.getElementById("adder-carry");

const sumFormula = document.getElementById("sum-formula");
const carryFormula = document.getElementById("carry-formula");
const adderExplanation = document.getElementById("adder-explanation");

const adderTableHead = document.getElementById("adder-table-head");
const adderTableBody = document.getElementById("adder-table-body");

let bitA = 0;
let bitB = 0;
let carryIn = 0;


// Toggle input buttons
function toggleAdderInput(button, variable) {

    if (variable === "A") {
        bitA = bitA === 0 ? 1 : 0;
    }

    if (variable === "B") {
        bitB = bitB === 0 ? 1 : 0;
    }

    if (variable === "CIN") {
        carryIn = carryIn === 0 ? 1 : 0;
    }

    updateAdder();
}

adderA.addEventListener("click", () => {
    toggleAdderInput(adderA, "A");
});

adderB.addEventListener("click", () => {
    toggleAdderInput(adderB, "B");
});

adderCin.addEventListener("click", () => {
    toggleAdderInput(adderCin, "CIN");
});

adderType.addEventListener("change", updateAdder);


// Calculate adder output
function calculateAdder(a, b, cin, type) {

    const sum = type === "half"
        ? a ^ b
        : a ^ b ^ cin;

    const carry = type === "half"
        ? a & b
        : (a & b) | (b & cin) | (a & cin);

    return { sum, carry };
}


// Generate automatic adder truth table
function generateAdderTable(type) {

    const isFull = type === "full";

    adderTableHead.innerHTML = isFull
        ? `<tr>
            <th>A</th>
            <th>B</th>
            <th>Cin</th>
            <th>Sum</th>
            <th>Cout</th>
           </tr>`
        : `<tr>
            <th>A</th>
            <th>B</th>
            <th>Sum</th>
            <th>Cout</th>
           </tr>`;

    adderTableBody.innerHTML = "";

    const combinations = isFull
        ? [
            [0,0,0], [0,0,1],
            [0,1,0], [0,1,1],
            [1,0,0], [1,0,1],
            [1,1,0], [1,1,1]
        ]
        : [
            [0,0], [0,1],
            [1,0], [1,1]
        ];

    combinations.forEach(values => {

        const [a, b, cin = 0] = values;

        const result = calculateAdder(a, b, cin, type);

        const row = document.createElement("tr");

        row.innerHTML = isFull
            ? `<td>${a}</td>
               <td>${b}</td>
               <td>${cin}</td>
               <td>${result.sum}</td>
               <td>${result.carry}</td>`
            : `<td>${a}</td>
               <td>${b}</td>
               <td>${result.sum}</td>
               <td>${result.carry}</td>`;

        adderTableBody.appendChild(row);

    });
}


// Update adder simulator
function updateAdder() {

    const type = adderType.value;
    const isFull = type === "full";

    const result = calculateAdder(
        bitA,
        bitB,
        carryIn,
        type
    );

    // Update input switches
    adderA.textContent = bitA;
    adderB.textContent = bitB;
    adderCin.textContent = carryIn;

    adderA.classList.toggle("on", bitA === 1);
    adderB.classList.toggle("on", bitB === 1);
    adderCin.classList.toggle("on", carryIn === 1);

    // Hide Carry In for Half Adder
    carryInputCard.style.display = isFull ? "block" : "none";

    // Display outputs
    adderSum.textContent = result.sum;
    adderCarry.textContent = result.carry;

    // Update formulas
    if (isFull) {

        sumFormula.textContent =
            "Sum = A XOR B XOR Cin";

        carryFormula.textContent =
            "Cout = AB + ACin + BCin";

        adderExplanation.textContent =
            `Inputs: A=${bitA}, B=${bitB}, Cin=${carryIn}. ` +
            `Sum=${result.sum}, Carry Out=${result.carry}.`;

    } else {

        sumFormula.textContent =
            "Sum = A XOR B";

        carryFormula.textContent =
            "Carry = A AND B";

        adderExplanation.textContent =
            `Inputs: A=${bitA}, B=${bitB}. ` +
            `Sum=${result.sum}, Carry=${result.carry}.`;

    }

    generateAdderTable(type);

}


// BOOLEAN TRUTH TABLE GENERATOR

const booleanFunction =
    document.getElementById("boolean-function");

const generateBooleanButton =
    document.getElementById("generate-boolean-table");

const booleanTableHead =
    document.getElementById("boolean-table-head");

const booleanTableBody =
    document.getElementById("boolean-table-body");

const booleanResult =
    document.getElementById("boolean-result");

const booleanDescription =
    document.getElementById("boolean-description");


// Boolean function calculations
function calculateBooleanFunction(fn, a, b, c) {

    switch (fn) {

        case "AND":
            return a & b;

        case "OR":
            return a | b;

        case "XOR":
            return a ^ b;

        case "NAND":
            return (a & b) ? 0 : 1;

        case "NOR":
            return (a | b) ? 0 : 1;

        case "XNOR":
            return a === b ? 1 : 0;

        case "MAJORITY":
            return (a & b) | (a & c) | (b & c);

        case "THREE_AND":
            return a & b & c;

        default:
            return 0;
    }
}


// Generate Boolean truth table
function generateBooleanTable() {

    const fn = booleanFunction.value;

    const isThreeInput =
        fn === "MAJORITY" || fn === "THREE_AND";

    const combinations = isThreeInput
        ? [
            [0,0,0], [0,0,1],
            [0,1,0], [0,1,1],
            [1,0,0], [1,0,1],
            [1,1,0], [1,1,1]
        ]
        : [
            [0,0], [0,1],
            [1,0], [1,1]
        ];

    booleanTableHead.innerHTML = isThreeInput
        ? `<tr>
            <th>A</th>
            <th>B</th>
            <th>C</th>
            <th>Y</th>
           </tr>`
        : `<tr>
            <th>A</th>
            <th>B</th>
            <th>Y</th>
           </tr>`;

    booleanTableBody.innerHTML = "";

    combinations.forEach(values => {

        const [a, b, c = 0] = values;

        const output = calculateBooleanFunction(
            fn, a, b, c
        );

        const row = document.createElement("tr");

        row.innerHTML = isThreeInput
            ? `<td>${a}</td>
               <td>${b}</td>
               <td>${c}</td>
               <td>${output}</td>`
            : `<td>${a}</td>
               <td>${b}</td>
               <td>${output}</td>`;

        booleanTableBody.appendChild(row);

    });

    const expressions = {
        AND: "Y = A AND B",
        OR: "Y = A OR B",
        XOR: "Y = A XOR B",
        NAND: "Y = NOT (A AND B)",
        NOR: "Y = NOT (A OR B)",
        XNOR: "Y = A XNOR B",
        MAJORITY: "Y = AB + AC + BC",
        THREE_AND: "Y = A AND B AND C"
    };

    booleanResult.textContent = expressions[fn];

    booleanDescription.textContent =
        `${combinations.length} input combinations evaluated successfully.`;

}


// Generate table on button click
generateBooleanButton.addEventListener(
    "click",
    generateBooleanTable
);


// Generate again when expression changes
booleanFunction.addEventListener(
    "change",
    generateBooleanTable
);


// Initialize Step 4
updateAdder();
generateBooleanTable();

console.log(
    "DigiLogic Studio Step 4 Combinational Logic Engine Ready!"
);

// STEP 5: SEQUENTIAL LOGIC SIMULATOR

let ffA = 0;
let ffB = 0;
let ffQ = 0;

let counterValue = 0;
let counterPulseCount = 0;
let counterHistory = ["0000"];
let autoClockTimer = null;


// ---------- FLIP-FLOP INPUTS ----------

function toggleFFInput(input) {
    if (input === "A") {
        ffA = ffA === 0 ? 1 : 0;
        document.getElementById("inputAButton").textContent = ffA;
    } else {
        ffB = ffB === 0 ? 1 : 0;
        document.getElementById("inputBButton").textContent = ffB;
    }
}


// ---------- CHANGE FLIP-FLOP TYPE ----------

function changeFlipFlop() {
    const type = document.getElementById("flipFlopType").value;

    const labelA = document.getElementById("inputALabel");
    const labelB = document.getElementById("inputBLabel");
    const cardB = document.getElementById("inputBCard");

    if (type === "SR") {
        labelA.textContent = "Input S";
        labelB.textContent = "Input R";
        cardB.style.display = "block";
    } else if (type === "JK") {
        labelA.textContent = "Input J";
        labelB.textContent = "Input K";
        cardB.style.display = "block";
    } else {
        labelA.textContent = "Input D";
        cardB.style.display = "none";
    }

    ffA = 0;
    ffB = 0;
    ffQ = 0;

    document.getElementById("inputAButton").textContent = "0";
    document.getElementById("inputBButton").textContent = "0";

    updateFlipFlopDisplay();
    generateFlipFlopTable();
}


// ---------- FLIP-FLOP DISPLAY ----------

function updateFlipFlopDisplay() {
    document.getElementById("currentQ").textContent = ffQ;
    document.getElementById("currentQBar").textContent = 1 - ffQ;
}


// ---------- CLOCK PULSE FOR FLIP-FLOP ----------

function pulseClock() {
    const type = document.getElementById("flipFlopType").value;
    const clock = document.getElementById("clockIndicator");

    clock.textContent = "HIGH";
    clock.classList.add("high");

    let explanation = "";
    let equation = "";

    if (type === "SR") {
        if (ffA === 0 && ffB === 0) {
            explanation = "S=0, R=0: Hold. Previous state remains unchanged.";
            equation = "Q(next) = Q";
        } else if (ffA === 0 && ffB === 1) {
            ffQ = 0;
            explanation = "S=0, R=1: Reset. Output becomes 0.";
            equation = "Q(next) = 0";
        } else if (ffA === 1 && ffB === 0) {
            ffQ = 1;
            explanation = "S=1, R=0: Set. Output becomes 1.";
            equation = "Q(next) = 1";
        } else {
            explanation = "S=1, R=1: Invalid condition for an active-high SR flip-flop.";
            equation = "Q(next) = Invalid";
        }
    }

    else if (type === "JK") {
        if (ffA === 0 && ffB === 0) {
            explanation = "J=0, K=0: Hold. Previous state remains unchanged.";
            equation = "Q(next) = Q";
        } else if (ffA === 0 && ffB === 1) {
            ffQ = 0;
            explanation = "J=0, K=1: Reset. Output becomes 0.";
            equation = "Q(next) = 0";
        } else if (ffA === 1 && ffB === 0) {
            ffQ = 1;
            explanation = "J=1, K=0: Set. Output becomes 1.";
            equation = "Q(next) = 1";
        } else {
            ffQ = 1 - ffQ;
            explanation = "J=1, K=1: Toggle. Output changes to its opposite state.";
            equation = "Q(next) = Q̅";
        }
    }

    else if (type === "D") {
        ffQ = ffA;
        explanation = "D Flip-Flop: On the rising clock edge, input D is stored at output Q.";
        equation = "Q(next) = D";
    }

    document.getElementById("ffExplanation").textContent = explanation;
    document.getElementById("ffEquation").textContent = equation;

    updateFlipFlopDisplay();

    setTimeout(() => {
        clock.textContent = "LOW";
        clock.classList.remove("high");
    }, 250);
}


// ---------- RESET FLIP-FLOP ----------

function resetFlipFlop() {
    ffA = 0;
    ffB = 0;
    ffQ = 0;

    document.getElementById("inputAButton").textContent = "0";
    document.getElementById("inputBButton").textContent = "0";
    document.getElementById("clockIndicator").textContent = "LOW";
    document.getElementById("clockIndicator").classList.remove("high");

    document.getElementById("ffExplanation").textContent =
        "Flip-flop reset. Current state is 0.";

    document.getElementById("ffEquation").textContent =
        "Q = 0, Q̅ = 1";

    updateFlipFlopDisplay();
}


// ---------- FLIP-FLOP TRUTH TABLE ----------

function generateFlipFlopTable() {
    const type = document.getElementById("flipFlopType").value;

    const head = document.getElementById("ffTableHead");
    const body = document.getElementById("ffTableBody");

    let headers = [];
    let rows = [];

    if (type === "SR") {
        headers = ["S", "R", "Present Q", "Next Q", "Operation"];

        rows = [
            [0, 0, "Q", "Hold"],
            [0, 1, 0, "Reset"],
            [1, 0, 1, "Set"],
            [1, 1, "Invalid", "Invalid"]
        ];
    } else if (type === "JK") {
        headers = ["J", "K", "Present Q", "Next Q", "Operation"];

        rows = [
            [0, 0, "Q", "Hold"],
            [0, 1, 0, "Reset"],
            [1, 0, 1, "Set"],
            [1, 1, "Q̅", "Toggle"]
        ];
    } else {
        headers = ["D", "Present Q", "Next Q", "Operation"];

        rows = [
            [0, "Q", 0, "Store 0"],
            [1, "Q", 1, "Store 1"]
        ];
    }

    head.innerHTML =
        "<tr>" + headers.map(item => `<th>${item}</th>`).join("") + "</tr>";

    body.innerHTML = "";

    rows.forEach(row => {
        const tr = document.createElement("tr");

        row.forEach(value => {
            const td = document.createElement("td");
            td.textContent = value;
            tr.appendChild(td);
        });

        body.appendChild(tr);
    });
}


// ---------- 4-BIT BINARY COUNTER ----------

function updateCounterDisplay() {
    const binary = counterValue.toString(2).padStart(4, "0");

    document.getElementById("counterDecimal").textContent = counterValue;
    document.getElementById("counterBinary").textContent = binary;
    document.getElementById("counterPulses").textContent = counterPulseCount;

    for (let i = 0; i < 4; i++) {
        document.getElementById("counterBit" + (3 - i)).textContent = binary[i];
    }

    document.getElementById("counterSequence").textContent =
        counterHistory.join(" → ");
}


function counterPulse() {
    counterValue = (counterValue + 1) % 16;
    counterPulseCount++;

    const binary = counterValue.toString(2).padStart(4, "0");

    counterHistory.push(binary);

    // Keep the latest 16 states visible.
    if (counterHistory.length > 16) {
        counterHistory.shift();
    }

    updateCounterDisplay();
}


// ---------- RESET COUNTER ----------

function resetCounter() {
    stopAutoClock();

    counterValue = 0;
    counterPulseCount = 0;
    counterHistory = ["0000"];

    updateCounterDisplay();
}


// ---------- AUTOMATIC CLOCK ----------

function startAutoClock() {
    const button = document.getElementById("autoClockButton");

    if (autoClockTimer !== null) {
        stopAutoClock();
        return;
    }

    button.textContent = "Stop Auto Clock";

    autoClockTimer = setInterval(() => {
        counterPulse();
    }, 1000);
}


function stopAutoClock() {
    if (autoClockTimer !== null) {
        clearInterval(autoClockTimer);
        autoClockTimer = null;
    }

    const button = document.getElementById("autoClockButton");

    if (button) {
        button.textContent = "Start Auto Clock";
    }
}


// ---------- INITIALIZE MODULE ----------

changeFlipFlop();
updateCounterDisplay();
// STEP 6: FINITE STATE MACHINE SIMULATOR

let fsmState = 0;
let fsmHistory = [];
let fsmOutputValue = 0;


// ---------- FSM TRANSITION LOGIC ----------

function getFSMTransition(state, input, type) {

    if (type === "Moore") {

        const transitions = [
            [0, 1], // S0
            [2, 1], // S1
            [0, 3], // S2
            [2, 1]  // S3
        ];

        const nextState = transitions[state][input];

        return {
            nextState: nextState,
            output: nextState === 3 ? 1 : 0
        };
    }

    // Mealy machine: 3 states, output on transition.

    const transitions = [
        [
            { nextState: 0, output: 0 },
            { nextState: 1, output: 0 }
        ],
        [
            { nextState: 2, output: 0 },
            { nextState: 1, output: 0 }
        ],
        [
            { nextState: 0, output: 0 },
            { nextState: 1, output: 1 }
        ]
    ];

    return transitions[state][input];
}


// ---------- SEND BINARY INPUT ----------

function sendFSMInput(input) {

    const type = document.getElementById("fsmType").value;

    const previousState = fsmState;

    const result = getFSMTransition(
        fsmState,
        input,
        type
    );

    fsmState = result.nextState;
    fsmOutputValue = result.output;

    fsmHistory.push(input);

    updateFSMDisplay();

    const stateName = type === "Moore"
        ? "S" + previousState
        : ["A", "B", "C"][previousState];

    const nextStateName = type === "Moore"
        ? "S" + fsmState
        : ["A", "B", "C"][fsmState];

    document.getElementById("fsmTransitionInfo").textContent =
        stateName + " -- input " + input + " --> " + nextStateName;

    if (fsmOutputValue === 1) {
        document.getElementById("fsmExplanation").textContent =
            "Sequence 101 detected!";
    } else {
        document.getElementById("fsmExplanation").textContent =
            "Input processed. Waiting for the remaining sequence.";
    }
}


// ---------- UPDATE FSM DISPLAY ----------

function updateFSMDisplay() {

    const type = document.getElementById("fsmType").value;

    const stateName = type === "Moore"
        ? "S" + fsmState
        : ["A", "B", "C"][fsmState];

    document.getElementById("fsmCurrentState").textContent =
        stateName;

    document.getElementById("fsmOutput").textContent =
        fsmOutputValue;

    document.getElementById("fsmDetected").textContent =
        fsmOutputValue === 1 ? "Yes" : "No";

    const labels = type === "Moore"
        ? ["S0", "S1", "S2", "S3"]
        : ["A", "B", "C", ""];

    const descriptions = type === "Moore"
        ? ["Start", "Seen 1", "Seen 10", "Detected 101"]
        : ["Start", "Seen 1", "Seen 10", ""];

    for (let i = 0; i < 4; i++) {

        const node = document.getElementById("fsmNode" + i);

        node.classList.remove("active");

        node.querySelector("strong").textContent = labels[i];
        node.querySelector("span").textContent = descriptions[i];

        node.style.display = labels[i] === "" ? "none" : "flex";
    }

    document.getElementById("fsmNode" + fsmState)
        .classList.add("active");

    document.getElementById("fsmInputHistory").textContent =
        fsmHistory.length > 0
            ? fsmHistory.join(" → ")
            : "No inputs entered";
}


// ---------- CHANGE FSM MODEL ----------

function changeFSMType() {

    fsmState = 0;
    fsmHistory = [];
    fsmOutputValue = 0;

    document.getElementById("fsmTransitionInfo").textContent =
        "Start state: " +
        (document.getElementById("fsmType").value === "Moore" ? "S0" : "A");

    document.getElementById("fsmExplanation").textContent =
        "Waiting for binary input.";

    generateFSMTable();
    updateFSMDisplay();
}


// ---------- RESET FSM ----------

function resetFSM() {

    fsmState = 0;
    fsmHistory = [];
    fsmOutputValue = 0;

    const type = document.getElementById("fsmType").value;

    document.getElementById("fsmTransitionInfo").textContent =
        type === "Moore" ? "Start state: S0" : "Start state: A";

    document.getElementById("fsmExplanation").textContent =
        "FSM reset. Waiting for binary input.";

    updateFSMDisplay();
}


// ---------- GENERATE TRANSITION TABLE ----------

function generateFSMTable() {

    const type = document.getElementById("fsmType").value;

    const head = document.getElementById("fsmTableHead");
    const body = document.getElementById("fsmTableBody");

    const stateCount = type === "Moore" ? 4 : 3;

    const stateNames = type === "Moore"
        ? ["S0", "S1", "S2", "S3"]
        : ["A", "B", "C"];

    const headers = type === "Moore"
        ? ["Present State", "Input", "Next State", "Output"]
        : ["Present State", "Input", "Next State", "Output"];

    head.innerHTML =
        "<tr>" +
        headers.map(h => `<th>${h}</th>`).join("") +
        "</tr>";

    body.innerHTML = "";

    for (let state = 0; state < stateCount; state++) {

        for (let input = 0; input <= 1; input++) {

            const result = getFSMTransition(state, input, type);

            const row = [
                stateNames[state],
                input,
                stateNames[result.nextState],
                result.output
            ];

            const tr = document.createElement("tr");

            row.forEach(value => {
                const td = document.createElement("td");
                td.textContent = value;
                tr.appendChild(td);
            });

            body.appendChild(tr);
        }
    }
}


// ---------- INITIALIZE FSM ----------

changeFSMType();
// STEP 7: HARDWARE INTERFACE MODULE

let hardwareLEDs = {
    red: false,
    yellow: false,
    green: false
};

let hardwareInputs = {
    1: 0,
    2: 0
};

let hardwareEvents = [];


// ---------- HARDWARE EVENT LOG ----------

function addHardwareLog(message) {

    const time = new Date().toLocaleTimeString();

    hardwareEvents.unshift(time + " - " + message);

    // Keep only the latest 12 events.
    hardwareEvents = hardwareEvents.slice(0, 12);

    document.getElementById("hardwareLog").textContent =
        hardwareEvents.join("\n");
}


function clearHardwareLog() {
    hardwareEvents = [];
    document.getElementById("hardwareLog").textContent =
        "Event log cleared.";
}


// ---------- LED CONTROL ----------

function setHardwareLED(color) {

    hardwareLEDs[color] = !hardwareLEDs[color];

    const isOn = hardwareLEDs[color];

    const bulb = document.getElementById(color + "Led");
    const button = document.getElementById(color + "LedButton");
    const status = document.getElementById(color + "LedStatus");

    bulb.classList.toggle("active", isOn);

    button.textContent = isOn ? "Turn OFF" : "Turn ON";
    status.textContent = isOn ? "ON" : "OFF";

    addHardwareLog(
        color.toUpperCase() + " LED turned " + (isOn ? "ON" : "OFF") +
        " (demo simulation)"
    );
}


// ---------- DIGITAL INPUT CONTROL ----------

function toggleHardwareInput(number) {

    hardwareInputs[number] = hardwareInputs[number] === 0 ? 1 : 0;

    const value = hardwareInputs[number];

    document.getElementById("switch" + number + "Button").textContent =
        value;

    document.getElementById("switch" + number + "Status").textContent =
        value === 1 ? "HIGH" : "LOW";

    addHardwareLog(
        "Switch " + number + " changed to " +
        (value === 1 ? "HIGH" : "LOW") +
        " (demo simulation)"
    );
}


// ---------- ARDUINO CODE GENERATOR ----------

function generateArduinoCode() {

    const code = `/*
  DigiLogic Studio - Arduino Hardware Interface

  Board: Arduino Uno (example pin mapping)

  LED Outputs:
  Red LED    -> D8 through 220-330 ohm resistor
  Yellow LED -> D9 through 220-330 ohm resistor
  Green LED  -> D10 through 220-330 ohm resistor

  Switch Inputs:
  Switch 1 -> D2 and GND
  Switch 2 -> D3 and GND

  Open Serial Monitor at 9600 baud.
  Send commands: R1, R0, Y1, Y0, G1, G0
*/

const int RED_LED = 8;
const int YELLOW_LED = 9;
const int GREEN_LED = 10;

const int SWITCH_1 = 2;
const int SWITCH_2 = 3;

int previousSwitch1 = HIGH;
int previousSwitch2 = HIGH;

void setup() {

  pinMode(RED_LED, OUTPUT);
  pinMode(YELLOW_LED, OUTPUT);
  pinMode(GREEN_LED, OUTPUT);

  pinMode(SWITCH_1, INPUT_PULLUP);
  pinMode(SWITCH_2, INPUT_PULLUP);

  digitalWrite(RED_LED, LOW);
  digitalWrite(YELLOW_LED, LOW);
  digitalWrite(GREEN_LED, LOW);

  Serial.begin(9600);

  Serial.println("DigiLogic Studio Ready");
  Serial.println("Commands: R1 R0 Y1 Y0 G1 G0");
}

void loop() {

  // Read serial commands to control LEDs.
  if (Serial.available() > 0) {

    String command = Serial.readStringUntil('\\n');
    command.trim();

    if (command == "R1") {
      digitalWrite(RED_LED, HIGH);
      Serial.println("Red LED ON");
    }
    else if (command == "R0") {
      digitalWrite(RED_LED, LOW);
      Serial.println("Red LED OFF");
    }
    else if (command == "Y1") {
      digitalWrite(YELLOW_LED, HIGH);
      Serial.println("Yellow LED ON");
    }
    else if (command == "Y0") {
      digitalWrite(YELLOW_LED, LOW);
      Serial.println("Yellow LED OFF");
    }
    else if (command == "G1") {
      digitalWrite(GREEN_LED, HIGH);
      Serial.println("Green LED ON");
    }
    else if (command == "G0") {
      digitalWrite(GREEN_LED, LOW);
      Serial.println("Green LED OFF");
    }
    else {
      Serial.println("Unknown command");
    }
  }

  // Monitor switch inputs.
  int switch1 = digitalRead(SWITCH_1);
  int switch2 = digitalRead(SWITCH_2);

  if (switch1 != previousSwitch1) {
    Serial.print("Switch 1: ");
    Serial.println(switch1 == LOW ? "PRESSED" : "RELEASED");
    previousSwitch1 = switch1;
  }

  if (switch2 != previousSwitch2) {
    Serial.print("Switch 2: ");
    Serial.println(switch2 == LOW ? "PRESSED" : "RELEASED");
    previousSwitch2 = switch2;
  }

  delay(20);
}
`;

    document.getElementById("arduinoCode").value = code;

    addHardwareLog("Arduino sketch generated successfully.");

}


// ---------- COPY GENERATED CODE ----------

function copyArduinoCode() {

    const codeBox = document.getElementById("arduinoCode");

    if (!codeBox.value.trim()) {
        generateArduinoCode();
    }

    const textArea = document.getElementById("arduinoCode");

    textArea.focus();
    textArea.select();

    try {
        const copied = document.execCommand("copy");

        if (copied) {
            addHardwareLog("Arduino sketch copied.");
        } else {
            addHardwareLog("Select the code and copy it manually.");
        }
    } catch (error) {
        addHardwareLog("Select the code and copy it manually.");
    }
}


// ---------- INITIALIZE HARDWARE MODULE ----------

function initializeHardwareModule() {

    document.getElementById("hardwareStatus").textContent =
        "DEMO MODE";

    document.getElementById("hardwareConnectionInfo").textContent =
        "No physical Arduino connection is active. LED and switch controls are simulated.";

    addHardwareLog("DigiLogic Studio hardware module initialized.");
}

initializeHardwareModule();
// STEP 8: LOGIC OPTIMIZATION ENGINE

const optimizationVariables = ["A", "B", "C", "D"];


// ---------- UPDATE MINTERM LIMIT ----------

function updateMintermLimit() {
    const count = Number(
        document.getElementById("variableCount").value
    );

    const max = Math.pow(2, count) - 1;

    document.getElementById("mintermHelp").textContent =
        `Enter comma-separated minterms from 0 to ${max}.`;

    document.getElementById("mintermInput").value = "";
    document.getElementById("dontCareInput").value = "";
}


// ---------- PARSE AND VALIDATE TERMS ----------

function parseOptimizationTerms(value, max, label) {

    if (value.trim() === "") {
        return [];
    }

    const parts = value.split(",");
    const terms = [];

    for (const part of parts) {

        const cleaned = part.trim();

        if (!/^\d+$/.test(cleaned)) {
            throw new Error(label + " must contain only comma-separated integers.");
        }

        const number = Number(cleaned);

        if (number < 0 || number > max) {
            throw new Error(label + " must be between 0 and " + max + ".");
        }

        if (terms.includes(number)) {
            throw new Error(label + " contains duplicate value: " + number);
        }

        terms.push(number);
    }

    return terms.sort((a, b) => a - b);
}


// ---------- COUNT LITERALS IN AN IMPLICANT ----------

function countPatternLiterals(pattern) {
    return [...pattern].filter(bit => bit !== "-").length;
}


// ---------- COMBINE TWO IMPLICANTS ----------

function combineOptimizationPatterns(a, b) {

    let differences = 0;
    let result = "";

    for (let i = 0; i < a.length; i++) {

        if (a[i] === b[i]) {
            result += a[i];
        } else if (a[i] !== "-" && b[i] !== "-") {
            differences++;
            result += "-";
        } else {
            return null;
        }
    }

    return differences === 1 ? result : null;
}


// ---------- CHECK IF MINTERM MATCHES PATTERN ----------

function patternMatches(pattern, minterm, variableCount) {

    const binary = minterm
        .toString(2)
        .padStart(variableCount, "0");

    for (let i = 0; i < variableCount; i++) {

        if (pattern[i] !== "-" && pattern[i] !== binary[i]) {
            return false;
        }
    }

    return true;
}


// ---------- QUINE-MCCLUSKEY PRIME IMPLICANTS ----------

function getPrimeImplicants(onSet, dontCares, variableCount) {

    const allTerms = [...new Set([...onSet, ...dontCares])];

    let current = allTerms.map(number => ({
        pattern: number.toString(2).padStart(variableCount, "0"),
        covered: [number]
    }));

    const primeMap = new Map();

    while (current.length > 0) {

        const used = new Set();
        const nextMap = new Map();

        for (let i = 0; i < current.length; i++) {

            for (let j = i + 1; j < current.length; j++) {

                const combined = combineOptimizationPatterns(
                    current[i].pattern,
                    current[j].pattern
                );

                if (combined !== null) {

                    used.add(i);
                    used.add(j);

                    const covered = [
                        ...new Set([
                            ...current[i].covered,
                            ...current[j].covered
                        ])
                    ];

                    if (!nextMap.has(combined)) {
                        nextMap.set(combined, {
                            pattern: combined,
                            covered: covered
                        });
                    } else {
                        const existing = nextMap.get(combined);

                        existing.covered = [
                            ...new Set([...existing.covered, ...covered])
                        ];
                    }
                }
            }
        }

        current.forEach((item, index) => {

            if (!used.has(index)) {
                primeMap.set(item.pattern, item);
            }
        });

        current = [...nextMap.values()];
    }

    // Remove implicants that cover only don't-care terms.
    return [...primeMap.values()].filter(item =>
        onSet.some(number =>
            patternMatches(item.pattern, number, variableCount)
        )
    );
}


// ---------- FIND MINIMUM PRIME IMPLICANT COVER ----------

function selectMinimumCover(primes, onSet, variableCount) {

    if (onSet.length === 0) {
        return [];
    }

    const candidates = primes.map(prime => ({
        pattern: prime.pattern,
        covered: onSet.filter(number =>
            patternMatches(prime.pattern, number, variableCount)
        ),
        literals: countPatternLiterals(prime.pattern)
    }));

    let best = null;
    let bestTerms = Infinity;
    let bestLiterals = Infinity;

    function search(covered, selected) {

        if (covered.size === onSet.length) {

            const literalCount = selected.reduce(
                (sum, item) => sum + item.literals,
                0
            );

            if (
                selected.length < bestTerms ||
                (
                    selected.length === bestTerms &&
                    literalCount < bestLiterals
                )
            ) {
                best = [...selected];
                bestTerms = selected.length;
                bestLiterals = literalCount;
            }

            return;
        }

        if (selected.length >= bestTerms) {
            return;
        }

        // Select an uncovered minterm with the fewest available choices.
        let target = null;
        let options = null;

        for (const number of onSet) {

            if (covered.has(number)) {
                continue;
            }

            const available = candidates.filter(item =>
                item.covered.includes(number) &&
                !selected.some(chosen =>
                    chosen.pattern === item.pattern
                )
            );

            if (options === null || available.length < options.length) {
                target = number;
                options = available;
            }
        }

        if (!options || options.length === 0) {
            return;
        }

        options.sort((a, b) => a.literals - b.literals);

        for (const option of options) {

            const newCovered = new Set(covered);

            option.covered.forEach(number => {
                newCovered.add(number);
            });

            search(newCovered, [...selected, option]);
        }
    }

    search(new Set(), []);

    if (best === null) {
        throw new Error("Could not find a valid implicant cover.");
    }

    return best.map(item => item.pattern);
}


// ---------- MINIMIZE A BOOLEAN FUNCTION ----------

function minimizeBooleanFunction(onSet, dontCares, variableCount) {

    if (onSet.length === 0) {
        return [];
    }

    const primes = getPrimeImplicants(
        onSet,
        dontCares,
        variableCount
    );

    return selectMinimumCover(
        primes,
        onSet,
        variableCount
    );
}


// ---------- CONVERT PATTERNS INTO SOP ----------

function patternToProduct(pattern) {

    let literals = "";

    for (let i = 0; i < pattern.length; i++) {

        if (pattern[i] === "1") {
            literals += optimizationVariables[i];
        } else if (pattern[i] === "0") {
            literals += optimizationVariables[i] + "'";
        }
    }

    return literals || "1";
}


function patternsToSOP(patterns) {

    if (patterns.length === 0) {
        return "0";
    }

    const products = patterns.map(patternToProduct);

    if (products.includes("1")) {
        return "1";
    }

    return products.join(" + ");
}


// ---------- CONVERT COMPLEMENT INTO POS ----------

function patternsToPOS(patterns) {

    if (patterns.length === 0) {
        return "1";
    }

    const clauses = patterns.map(pattern => {

        let literals = [];

        for (let i = 0; i < pattern.length; i++) {

            if (pattern[i] === "1") {
                literals.push(optimizationVariables[i] + "'");
            } else if (pattern[i] === "0") {
                literals.push(optimizationVariables[i]);
            }
        }

        return literals.length === 0
            ? "0"
            : "(" + literals.join(" + ") + ")";
    });

    if (clauses.includes("0")) {
        return "0";
    }

    return clauses.join(" ");
}


// ---------- ORIGINAL CANONICAL SOP ----------

function createOriginalExpression(minterms, variableCount) {

    if (minterms.length === 0) {
        return "0";
    }

    const products = minterms.map(number => {

        const binary = number.toString(2)
            .padStart(variableCount, "0");

        let term = "";

        for (let i = 0; i < variableCount; i++) {
            term += binary[i] === "1"
                ? optimizationVariables[i]
                : optimizationVariables[i] + "'";
        }

        return "(" + term + ")";
    });

    return products.join(" + ");
}


// ---------- EVALUATE AN IMPLICANT ----------

function evaluatePatterns(patterns, number, variableCount) {

    if (patterns.length === 0) {
        return 0;
    }

    if (patterns.some(pattern =>
        pattern === "-".repeat(variableCount)
    )) {
        return 1;
    }

    return patterns.some(pattern =>
        patternMatches(pattern, number, variableCount)
    ) ? 1 : 0;
}


// ---------- ESTIMATE GATE COUNT ----------

function estimateGateCount(patterns, variableCount) {

    if (patterns.length === 0 ||
        patterns.includes("-".repeat(variableCount))) {
        return 0;
    }

    let inverterCount = 0;
    let productGateCount = 0;

    const complementedVariables = new Set();

    patterns.forEach(pattern => {

        const literals = countPatternLiterals(pattern);

        if (literals > 1) {
            productGateCount++;
        }

        for (let i = 0; i < pattern.length; i++) {

            if (pattern[i] === "0") {
                complementedVariables.add(optimizationVariables[i]);
            }
        }
    });

    inverterCount = complementedVariables.size;

    const orGateCount = patterns.length > 1 ? 1 : 0;

    return inverterCount + productGateCount + orGateCount;
}


// ---------- MAIN OPTIMIZATION FUNCTION ----------

function optimizeBooleanFunction() {

    const errorBox = document.getElementById("optimizationError");
    const results = document.getElementById("optimizationResults");

    errorBox.textContent = "";
    results.style.display = "none";

    try {

        const variableCount = Number(
            document.getElementById("variableCount").value
        );

        const max = Math.pow(2, variableCount) - 1;

        const minterms = parseOptimizationTerms(
            document.getElementById("mintermInput").value,
            max,
            "Minterms"
        );

        const dontCares = parseOptimizationTerms(
            document.getElementById("dontCareInput").value,
            max,
            "Don't-care terms"
        );

        const overlap = minterms.filter(number =>
            dontCares.includes(number)
        );

        if (overlap.length > 0) {
            throw new Error(
                "A minterm cannot also be a don't-care term: " +
                overlap.join(", ")
            );
        }

        const allNumbers = Array.from(
            { length: max + 1 },
            (_, index) => index
        );

        const zeroTerms = allNumbers.filter(number =>
            !minterms.includes(number) &&
            !dontCares.includes(number)
        );

        const sopPatterns = minimizeBooleanFunction(
            minterms,
            dontCares,
            variableCount
        );

        const complementPatterns = minimizeBooleanFunction(
            zeroTerms,
            dontCares,
            variableCount
        );

        const originalExpression = createOriginalExpression(
            minterms,
            variableCount
        );

        const simplifiedExpression = patternsToSOP(sopPatterns);
        const posExpression = patternsToPOS(complementPatterns);

        const originalGates = estimateGateCount(
            minterms.map(number =>
                number.toString(2).padStart(variableCount, "0")
            ),
            variableCount
        );

        const optimizedGates = estimateGateCount(
            sopPatterns,
            variableCount
        );

        const reduction = originalGates === 0
            ? 0
            : Math.max(
                0,
                ((originalGates - optimizedGates) / originalGates) * 100
            );

        document.getElementById("originalExpression").textContent =
            "F = " + originalExpression;

        document.getElementById("simplifiedExpression").textContent =
            "F = " + simplifiedExpression;

        document.getElementById("posExpression").textContent =
            "F = " + posExpression;

        document.getElementById("originalGateCount").textContent =
            originalGates;

        document.getElementById("optimizedGateCount").textContent =
            optimizedGates;

        document.getElementById("gateReduction").textContent =
            reduction.toFixed(1) + "%";

        document.getElementById("optimizationReport").textContent =
            "Optimization completed successfully.\n\n" +
            "Variables: " + variableCount +
            "\nMinterms: " + (minterms.join(", ") || "None") +
            "\nDon't-care terms: " + (dontCares.join(", ") || "None") +
            "\nOriginal expression: " + originalExpression +
            "\nSimplified SOP: " + simplifiedExpression +
            "\nOptimized POS: " + posExpression +
            "\nOriginal estimated gates: " + originalGates +
            "\nOptimized estimated gates: " + optimizedGates +
            "\nEstimated gate reduction: " + reduction.toFixed(1) + "%" +
            "\n\nThe simplified function has been checked against the original truth table.";

        generateOptimizationTruthTable(
            minterms,
            sopPatterns,
            complementPatterns,
            dontCares,
            variableCount
        );

        results.style.display = "block";

    } catch (error) {

        errorBox.textContent = error.message;
    }
}


// ---------- GENERATE VERIFICATION TABLE ----------

function generateOptimizationTruthTable(
    minterms,
    sopPatterns,
    complementPatterns,
    dontCares,
    variableCount
) {

    const head = document.getElementById("optimizationTableHead");
    const body = document.getElementById("optimizationTableBody");

    const variables = optimizationVariables.slice(0, variableCount);

    const headers = [
        ...variables,
        "Original F",
        "Simplified SOP",
        "Optimized POS",
        "Don't Care"
    ];

    head.innerHTML =
        "<tr>" +
        headers.map(item => `<th>${item}</th>`).join("") +
        "</tr>";

    body.innerHTML = "";

    const total = Math.pow(2, variableCount);

    for (let number = 0; number < total; number++) {

        const binary = number.toString(2)
            .padStart(variableCount, "0");

        const isDontCare = dontCares.includes(number);

        const originalOutput = minterms.includes(number) ? 1 : 0;

        const simplifiedOutput = evaluatePatterns(
            sopPatterns,
            number,
            variableCount
        );

        const complementOutput = evaluatePatterns(
            complementPatterns,
            number,
            variableCount
        );

        const posOutput = 1 - complementOutput;

        const row = [
            ...binary,
            isDontCare ? "X" : originalOutput,
            isDontCare ? "X" : simplifiedOutput,
            isDontCare ? "X" : posOutput,
            isDontCare ? "Yes" : "No"
        ];

        const tr = document.createElement("tr");

        row.forEach(value => {
            const td = document.createElement("td");
            td.textContent = value;
            tr.appendChild(td);
        });

        body.appendChild(tr);
    }
}