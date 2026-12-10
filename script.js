/* =====================================================
   ONCOGUARD AI
   Complete Frontend JavaScript
===================================================== */


/* =====================================================
   GLOBAL DATA
===================================================== */

let sensorData = {

    sensor1: 0.00,
    sensor2: 0.00,
    sensor3: 0.00

};


let currentPatient = {

    name: "",
    age: "",
    id: "",
    sex: ""

};


let currentResult = {

    level: "Waiting for Analysis",
    description: ""

};


let graphHistory = {

    sensor1: [],
    sensor2: [],
    sensor3: []

};


const MAX_GRAPH_POINTS = 20;


/* =====================================================
   DOM ELEMENTS
===================================================== */

const canvas =
    document.getElementById("sensorGraph");

const ctx =
    canvas.getContext("2d");


/* =====================================================
   PAGE NAVIGATION
===================================================== */

function showSection(sectionId, button) {

    const sections =
        document.querySelectorAll(".section");


    sections.forEach(function(section) {

        section.classList.remove("active");

    });


    const selectedSection =
        document.getElementById(sectionId);


    if (selectedSection) {

        selectedSection.classList.add("active");

    }


    const buttons =
        document.querySelectorAll(".nav-button");


    buttons.forEach(function(btn) {

        btn.classList.remove("active");

    });


    if (button) {

        button.classList.add("active");

    }


    /*
       Important:
       When Sensors becomes visible,
       redraw the SAME graph.
       We do not create another canvas.
    */

    if (sectionId === "sensors") {

        setTimeout(function() {

            resizeCanvas();

            drawGraph();

        }, 100);

    }


    if (sectionId === "history") {

        loadHistoryTable();

    }

}


/* =====================================================
   PATIENT INFORMATION
===================================================== */

function getPatientInformation() {

    currentPatient.name =
        document.getElementById("patientName").value.trim();


    currentPatient.age =
        document.getElementById("patientAge").value.trim();


    currentPatient.id =
        document.getElementById("patientId").value.trim();


    currentPatient.sex =
        document.getElementById("patientSex").value;


}


/* =====================================================
   START SCAN
===================================================== */

function startScan() {

    getPatientInformation();


    if (
        currentPatient.name === "" ||
        currentPatient.age === "" ||
        currentPatient.id === "" ||
        currentPatient.sex === ""
    ) {

        alert(
            "Please enter Patient Name, Age, Patient ID and Sex before starting the scan."
        );

        return;

    }


    /*
       Reset graph for the new patient.
       This is important:
       Each patient gets a fresh graph.
    */

    graphHistory = {

        sensor1: [],
        sensor2: [],
        sensor3: []

    };


    sensorData = {

        sensor1: 0.00,
        sensor2: 0.00,
        sensor3: 0.00

    };


    updateSensorDisplay();


    document.getElementById(
        "sensorPatientName"
    ).textContent = currentPatient.name;


    document.getElementById(
        "dashboardSystemStatus"
    ).textContent = "Running";


    document.getElementById(
        "systemStatus"
    ).textContent = "Running";


    document.getElementById(
        "dashboardSensorStatus"
    ).textContent = "Ready";


    document.getElementById(
        "scanMessage"
    ).textContent =
        "Patient registered successfully. You can now read sensor data.";


    document.getElementById(
        "resultBox"
    ).className = "result-box neutral";


    document.getElementById(
        "riskLevel"
    ).textContent =
        "Waiting for Analysis";


    document.getElementById(
        "riskDescription"
    ).textContent =
        "Read sensor data and then perform AI screening analysis.";


    currentResult = {

        level: "Waiting for Analysis",
        description: ""

    };


    resizeCanvas();

    drawGraph();

}


/* =====================================================
   READ SENSOR DATA
===================================================== */

function readSensorData() {

    getPatientInformation();


    if (
        currentPatient.name === "" ||
        currentPatient.age === "" ||
        currentPatient.id === "" ||
        currentPatient.sex === ""
    ) {

        alert(
            "Please enter patient information first."
        );

        return;

    }


    /*
       Generate prototype sensor values.

       Later these values can be replaced with
       real ESP32 sensor readings.
    */

    sensorData.sensor1 =
        Number((Math.random() * 2).toFixed(2));


    sensorData.sensor2 =
        Number((Math.random() * 2).toFixed(2));


    sensorData.sensor3 =
        Number((Math.random() * 2).toFixed(2));


    updateSensorDisplay();


    /*
       Add new reading to the SAME graph.
    */

    graphHistory.sensor1.push(
        sensorData.sensor1
    );

    graphHistory.sensor2.push(
        sensorData.sensor2
    );

    graphHistory.sensor3.push(
        sensorData.sensor3
    );


    /*
       Keep only the latest 20 readings.
    */

    if (
        graphHistory.sensor1.length >
        MAX_GRAPH_POINTS
    ) {

        graphHistory.sensor1.shift();
        graphHistory.sensor2.shift();
        graphHistory.sensor3.shift();

    }


    document.getElementById(
        "dashboardSensorStatus"
    ).textContent = "Data Available";


    document.getElementById(
        "sensorMessage"
    ).textContent =
        "Sensor data received successfully. Graph updated.";


    document.getElementById(
        "systemStatus"
    ).textContent =
        "Data Received";


    /*
       Draw the existing graph.

       IMPORTANT:
       This does NOT create a new graph.
       It only redraws the existing canvas.
    */

    resizeCanvas();

    drawGraph();


    /*
       Move to Sensors page so the user
       can immediately see the graph.
    */

    showSectionById("sensors");

}


/* =====================================================
   UPDATE SENSOR DISPLAY
===================================================== */

function updateSensorDisplay() {

    const values = {

        sensor1:
            sensorData.sensor1.toFixed(2),

        sensor2:
            sensorData.sensor2.toFixed(2),

        sensor3:
            sensorData.sensor3.toFixed(2)

    };


    const elements = [

        ["sensor1", values.sensor1],
        ["sensor2", values.sensor2],
        ["sensor3", values.sensor3],

        ["sensorPage1", values.sensor1],
        ["sensorPage2", values.sensor2],
        ["sensorPage3", values.sensor3]

    ];


    elements.forEach(function(item) {

        const element =
            document.getElementById(item[0]);


        if (element) {

            element.textContent =
                item[1];

        }

    });

}


/* =====================================================
   SHOW SECTION WITHOUT BUTTON
===================================================== */

function showSectionById(sectionId) {

    const sections =
        document.querySelectorAll(".section");


    sections.forEach(function(section) {

        section.classList.remove("active");

    });


    const selected =
        document.getElementById(sectionId);


    if (selected) {

        selected.classList.add("active");

    }


    const buttons =
        document.querySelectorAll(".nav-button");


    buttons.forEach(function(button) {

        button.classList.remove("active");

        const onclickText =
            button.getAttribute("onclick") || "";


        if (
            onclickText.includes(
                "'" + sectionId + "'"
            )
        ) {

            button.classList.add("active");

        }

    });


    if (sectionId === "sensors") {

        setTimeout(function() {

            resizeCanvas();

            drawGraph();

        }, 100);

    }

}


/* =====================================================
   CANVAS RESIZE
===================================================== */

function resizeCanvas() {

    if (!canvas) {

        return;

    }


    const container =
        canvas.parentElement;


    if (!container) {

        return;

    }


    const width =
        container.clientWidth - 30;


    const height =
        container.clientHeight - 30;


    if (
        width <= 0 ||
        height <= 0
    ) {

        return;

    }


    const ratio =
        window.devicePixelRatio || 1;


    canvas.width =
        width * ratio;


    canvas.height =
        height * ratio;


    canvas.style.width =
        width + "px";


    canvas.style.height =
        height + "px";


    ctx.setTransform(
        ratio,
        0,
        0,
        ratio,
        0,
        0
    );

}


/* =====================================================
   DRAW GRAPH
===================================================== */

function drawGraph() {

    if (!canvas || !ctx) {

        return;

    }


    const width =
        canvas.clientWidth;


    const height =
        canvas.clientHeight;


    if (
        width <= 0 ||
        height <= 0
    ) {

        return;

    }


    /*
       Clear previous graph.

       This is the key fix:
       We clear the canvas instead of
       creating another graph.
    */

    ctx.clearRect(
        0,
        0,
        width,
        height
    );


    /*
       Background
    */

    ctx.fillStyle = "#ffffff";

    ctx.fillRect(
        0,
        0,
        width,
        height
    );


    /*
       Graph margins
    */

    const left =
        55;

    const right =
        25;

    const top =
        30;

    const bottom =
        50;


    const graphWidth =
        width -
        left -
        right;


    const graphHeight =
        height -
        top -
        bottom;


    /*
       Determine maximum value.
    */

    let maxValue = 2;


    const allValues = [

        ...graphHistory.sensor1,
        ...graphHistory.sensor2,
        ...graphHistory.sensor3

    ];


    if (allValues.length > 0) {

        const highest =
            Math.max(...allValues);


        maxValue =
            Math.max(
                2,
                Math.ceil(
                    highest * 1.2
                )
            );

    }


    /*
       Grid
    */

    ctx.strokeStyle =
        "#e5e7eb";

    ctx.lineWidth =
        1;


    const gridLines =
        5;


    for (
        let i = 0;
        i <= gridLines;
        i++
    ) {

        const y =
            top +
            (
                graphHeight /
                gridLines
            ) * i;


        ctx.beginPath();

        ctx.moveTo(
            left,
            y
        );

        ctx.lineTo(
            left + graphWidth,
            y
        );

        ctx.stroke();


        /*
           Y-axis labels
        */

        const value =
            maxValue -
            (
                maxValue /
                gridLines
            ) * i;


        ctx.fillStyle =
            "#6b7280";

        ctx.font =
            "12px Arial";

        ctx.textAlign =
            "right";

        ctx.fillText(
            value.toFixed(1),
            left - 8,
            y + 4
        );

    }


    /*
       Axis
    */

    ctx.strokeStyle =
        "#6b7280";

    ctx.lineWidth =
        1;


    ctx.beginPath();

    ctx.moveTo(
        left,
        top
    );

    ctx.lineTo(
        left,
        top + graphHeight
    );

    ctx.lineTo(
        left + graphWidth,
        top + graphHeight
    );

    ctx.stroke();


    /*
       No data message
    */

    if (
        graphHistory.sensor1.length === 0
    ) {

        ctx.fillStyle =
            "#6b7280";

        ctx.font =
            "16px Arial";

        ctx.textAlign =
            "center";

        ctx.fillText(
            "Click \"Read Sensor Data\" to display sensor readings",
            width / 2,
            height / 2
        );

        return;

    }


    /*
       Draw the three sensor lines.
    */

    drawLine(
        graphHistory.sensor1,
        "#2563eb",
        left,
        top,
        graphWidth,
        graphHeight,
        maxValue
    );


    drawLine(
        graphHistory.sensor2,
        "#16a34a",
        left,
        top,
        graphWidth,
        graphHeight,
        maxValue
    );


    drawLine(
        graphHistory.sensor3,
        "#d97706",
        left,
        top,
        graphWidth,
        graphHeight,
        maxValue
    );


    /*
       X-axis title
    */

    ctx.fillStyle =
        "#6b7280";

    ctx.font =
        "12px Arial";

    ctx.textAlign =
        "center";

    ctx.fillText(
        "Reading History",
        width / 2,
        height - 12
    );


    /*
       Legend
    */

    drawLegend(
        width,
        top
    );

}


/* =====================================================
   DRAW ONE SENSOR LINE
===================================================== */

function drawLine(
    data,
    lineColor,
    left,
    top,
    graphWidth,
    graphHeight,
    maxValue
) {

    if (data.length === 0) {

        return;

    }


    ctx.strokeStyle =
        lineColor;

    ctx.fillStyle =
        lineColor;

    ctx.lineWidth =
        3;


    ctx.beginPath();


    data.forEach(function(value, index) {

        let x;


        if (data.length === 1) {

            x =
                left +
                graphWidth / 2;

        } else {

            x =
                left +
                (
                    index /
                    (data.length - 1)
                ) *
                graphWidth;

        }


        const y =
            top +
            graphHeight -
            (
                value /
                maxValue
            ) *
            graphHeight;


        if (index === 0) {

            ctx.moveTo(
                x,
                y
            );

        } else {

            ctx.lineTo(
                x,
                y
            );

        }

    });


    ctx.stroke();


    /*
       Draw points
    */

    data.forEach(function(value, index) {

        let x;


        if (data.length === 1) {

            x =
                left +
                graphWidth / 2;

        } else {

            x =
                left +
                (
                    index /
                    (data.length - 1)
                ) *
                graphWidth;

        }


        const y =
            top +
            graphHeight -
            (
                value /
                maxValue
            ) *
            graphHeight;


        ctx.beginPath();

        ctx.arc(
            x,
            y,
            4,
            0,
            Math.PI * 2
        );

        ctx.fill();

    });

}


/* =====================================================
   GRAPH LEGEND
===================================================== */

function drawLegend(
    width,
    top
) {

    const items = [

        {
            name: "Sensor 1",
            color: "#2563eb"
        },

        {
            name: "Sensor 2",
            color: "#16a34a"
        },

        {
            name: "Sensor 3",
            color: "#d97706"
        }

    ];


    let x =
        70;


    items.forEach(function(item) {

        ctx.fillStyle =
            item.color;


        ctx.beginPath();

        ctx.arc(
            x,
            top,
            5,
            0,
            Math.PI * 2
        );

        ctx.fill();


        ctx.fillStyle =
            "#374151";

        ctx.font =
            "12px Arial";

        ctx.textAlign =
            "left";


        ctx.fillText(
            item.name,
            x + 10,
            top + 4
        );


        x += 95;

    });

}


/* =====================================================
   AI ANALYSIS
===================================================== */

function analyzeData() {

    getPatientInformation();


    if (
        currentPatient.name === "" ||
        currentPatient.age === "" ||
        currentPatient.id === "" ||
        currentPatient.sex === ""
    ) {

        alert(
            "Please enter patient information first."
        );

        return;

    }


    if (
        graphHistory.sensor1.length === 0
    ) {

        alert(
            "Please click Read Sensor Data before analysis."
        );

        return;

    }


    /*
       Prototype calculation.

       IMPORTANT:
       This is NOT a clinically validated model.
    */

    const average =

        (
            sensorData.sensor1 +
            sensorData.sensor2 +
            sensorData.sensor3
        ) / 3;


    let level;

    let description;


    if (average < 0.70) {

        level =
            "Lower Prototype Range";

        description =
            "The current sensor readings fall within the lower range of this prototype demonstration.";

    }

    else if (average < 1.40) {

        level =
            "Moderate Prototype Range";

        description =
            "The current sensor readings fall within the moderate range of this prototype demonstration.";

    }

    else {

        level =
            "Higher Prototype Range";

        description =
            "The current sensor readings fall within the higher range of this prototype demonstration.";

    }


    currentResult = {

        level: level,

        description: description

    };


    /*
       Display result
    */

    document.getElementById(
        "riskLevel"
    ).textContent =
        level;


    document.getElementById(
        "riskDescription"
    ).textContent =
        description;


    const resultBox =
        document.getElementById(
            "resultBox"
        );


    resultBox.className =
        "result-box";


    if (average < 0.70) {

        resultBox.classList.add(
            "low"
        );

    }

    else if (average < 1.40) {

        resultBox.classList.add(
            "moderate"
        );

    }

    else {

        resultBox.classList.add(
            "high"
        );

    }


    document.getElementById(
        "analysisMessage"
    ).textContent =
        "Analysis completed successfully.";


    const now =
        new Date();


    document.getElementById(
        "lastAnalysis"
    ).textContent =
        now.toLocaleTimeString();


    document.getElementById(
        "dashboardSystemStatus"
    ).textContent =
        "Analysis Complete";


    /*
       Save the patient record.

       One Analyze click = one history record.
    */

    savePatientRecord();


    /*
       Show result on dashboard.
    */

    showSectionById(
        "dashboard"
    );


    setTimeout(function() {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }, 100);

}


/* =====================================================
   SAVE PATIENT RECORD
===================================================== */

function savePatientRecord() {

    const records =
        getHistory();


    const record = {

        patientName:
            currentPatient.name,

        patientAge:
            currentPatient.age,

        patientId:
            currentPatient.id,

        patientSex:
            currentPatient.sex,

        sensor1:
            sensorData.sensor1,

        sensor2:
            sensorData.sensor2,

        sensor3:
            sensorData.sensor3,

        result:
            currentResult.level,

        description:
            currentResult.description,

        average:
            (
                (
                    sensorData.sensor1 +
                    sensorData.sensor2 +
                    sensorData.sensor3
                ) / 3
            ).toFixed(2),

        dateTime:
            new Date().toLocaleString()

    };


    records.push(record);


    localStorage.setItem(
        "oncoguard_patient_history",
        JSON.stringify(records)
    );


    loadHistoryTable();

}


/* =====================================================
   GET HISTORY
===================================================== */

function getHistory() {

    try {

        const saved =
            localStorage.getItem(
                "oncoguard_patient_history"
            );


        if (!saved) {

            return [];

        }


        const records =
            JSON.parse(saved);


        if (Array.isArray(records)) {

            return records;

        }


        return [];

    }

    catch (error) {

        console.error(
            "History error:",
            error
        );

        return [];

    }

}


/* =====================================================
   LOAD HISTORY TABLE
===================================================== */

function loadHistoryTable() {

    const table =
        document.getElementById(
            "historyTable"
        );


    if (!table) {

        return;

    }


    const records =
        getHistory();


    table.innerHTML = "";


    if (records.length === 0) {

        table.innerHTML = `

            <tr>

                <td
                    colspan="11"
                    class="empty-history">

                    No patient records available.

                </td>

            </tr>

        `;

        return;

    }


    records.forEach(
        function(record, index) {


            const row =
                document.createElement(
                    "tr"
                );


            row.innerHTML = `

                <td>
                    ${index + 1}
                </td>

                <td>
                    <strong>
                        ${escapeHTML(record.patientName)}
                    </strong>
                </td>

                <td>
                    ${escapeHTML(record.patientId)}
                </td>

                <td>
                    ${escapeHTML(record.patientAge)}
                </td>

                <td>
                    ${escapeHTML(record.patientSex)}
                </td>

                <td>
                    ${escapeHTML(record.dateTime)}
                </td>

                <td>
                    ${Number(record.sensor1).toFixed(2)}
                </td>

                <td>
                    ${Number(record.sensor2).toFixed(2)}
                </td>

                <td>
                    ${Number(record.sensor3).toFixed(2)}
                </td>

                <td>
                    ${escapeHTML(record.result)}
                </td>

                <td>

                    <button
                        class="view-button"
                        onclick="viewPatientRecord(${index})">

                        View

                    </button>

                </td>

            `;


            table.appendChild(row);

        }
    );

}


/* =====================================================
   VIEW ONE PATIENT RECORD
===================================================== */

function viewPatientRecord(index) {

    const records =
        getHistory();


    if (
        index < 0 ||
        index >= records.length
    ) {

        return;

    }


    const record =
        records[index];


    const details =
        document.getElementById(
            "selectedPatientDetails"
        );


    const panel =
        document.getElementById(
            "historyDetails"
        );


    details.innerHTML = `

        <div class="patient-detail-grid">

            <div class="detail-item">

                <span>
                    Patient Name
                </span>

                <strong>
                    ${escapeHTML(record.patientName)}
                </strong>

            </div>


            <div class="detail-item">

                <span>
                    Patient ID
                </span>

                <strong>
                    ${escapeHTML(record.patientId)}
                </strong>

            </div>


            <div class="detail-item">

                <span>
                    Age
                </span>

                <strong>
                    ${escapeHTML(record.patientAge)}
                </strong>

            </div>


            <div class="detail-item">

                <span>
                    Sex
                </span>

                <strong>
                    ${escapeHTML(record.patientSex)}
                </strong>

            </div>


            <div class="detail-item">

                <span>
                    Scan Date & Time
                </span>

                <strong>
                    ${escapeHTML(record.dateTime)}
                </strong>

            </div>


            <div class="detail-item">

                <span>
                    Sensor 1
                </span>

                <strong>
                    ${Number(record.sensor1).toFixed(2)}
                </strong>

            </div>


            <div class="detail-item">

                <span>
                    Sensor 2
                </span>

                <strong>
                    ${Number(record.sensor2).toFixed(2)}
                </strong>

            </div>


            <div class="detail-item">

                <span>
                    Sensor 3
                </span>

                <strong>
                    ${Number(record.sensor3).toFixed(2)}
                </strong>

            </div>


            <div class="detail-item">

                <span>
                    Average
                </span>

                <strong>
                    ${record.average}
                </strong>

            </div>


            <div class="detail-item">

                <span>
                    Screening Result
                </span>

                <strong>
                    ${escapeHTML(record.result)}
                </strong>

            </div>

        </div>


        <div class="disclaimer">

            <strong>Prototype result:</strong>

            ${escapeHTML(record.description)}

            This result is for demonstration only and
            does not confirm a cyst or disease.

        </div>

    `;


    panel.style.display =
        "block";


    panel.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}


/* =====================================================
   CLEAR HISTORY
===================================================== */

function clearHistory() {

    const records =
        getHistory();


    if (records.length === 0) {

        alert(
            "There is no history to clear."
        );

        return;

    }


    const confirmed =
        confirm(
            "Are you sure you want to delete all patient history?"
        );


    if (!confirmed) {

        return;

    }


    localStorage.removeItem(
        "oncoguard_patient_history"
    );


    loadHistoryTable();


    document.getElementById(
        "historyDetails"
    ).style.display =
        "none";

}


/* =====================================================
   RESET PATIENT
===================================================== */

function resetPatient() {

    document.getElementById(
        "patientName"
    ).value = "";


    document.getElementById(
        "patientAge"
    ).value = "";


    document.getElementById(
        "patientId"
    ).value = "";


    document.getElementById(
        "patientSex"
    ).value = "";


    currentPatient = {

        name: "",
        age: "",
        id: "",
        sex: ""

    };


    sensorData = {

        sensor1: 0,
        sensor2: 0,
        sensor3: 0

    };


    graphHistory = {

        sensor1: [],
        sensor2: [],
        sensor3: []

    };


    currentResult = {

        level: "Waiting for Analysis",
        description: ""

    };


    updateSensorDisplay();


    document.getElementById(
        "sensorPatientName"
    ).textContent =
        "No patient selected";


    document.getElementById(
        "dashboardSystemStatus"
    ).textContent =
        "Ready";


    document.getElementById(
        "dashboardSensorStatus"
    ).textContent =
        "Waiting";


    document.getElementById(
        "systemStatus"
    ).textContent =
        "Ready";


    document.getElementById(
        "lastAnalysis"
    ).textContent =
        "Not analyzed yet";


    document.getElementById(
        "scanMessage"
    ).textContent =
        "";


    document.getElementById(
        "sensorMessage"
    ).textContent =
        "";


    document.getElementById(
        "analysisMessage"
    ).textContent =
        "";


    document.getElementById(
        "riskLevel"
    ).textContent =
        "Waiting for Analysis";


    document.getElementById(
        "riskDescription"
    ).textContent =
        "Start a sensor scan and analyze the collected sensor readings.";


    document.getElementById(
        "resultBox"
    ).className =
        "result-box neutral";


    resizeCanvas();

    drawGraph();

}


/* =====================================================
   SECURITY / TEXT SAFETY
===================================================== */

function escapeHTML(value) {

    return String(value)

        .replace(/&/g, "&amp;")

        .replace(/</g, "&lt;")

        .replace(/>/g, "&gt;")

        .replace(/"/g, "&quot;")

        .replace(/'/g, "&#039;");

}


/* =====================================================
   WINDOW RESIZE
===================================================== */

window.addEventListener(
    "resize",
    function() {

        /*
           Redraw the SAME graph after resizing.
        */

        setTimeout(function() {

            resizeCanvas();

            drawGraph();

        }, 100);

    }
);


/* =====================================================
   PAGE LOAD
===================================================== */

window.addEventListener(
    "load",
    function() {

        updateSensorDisplay();

        loadHistoryTable();

        resizeCanvas();

        drawGraph();

        console.log(
            "ONCOGUARD AI loaded successfully."
        );

    }
);

