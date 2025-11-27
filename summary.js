let weatherPieChartInstance = null;
let roadPieChartInstance = null;
let trafficPieChartInstance = null;
let speedPieChartInstance = null;

let weatherBarChartInstance = null;
let roadBarChartInstance = null;
let trafficBarChartInstance = null;
let speedBarChartInstance = null;

const phoneAspectRatio = window.matchMedia("(max-width: 768px)");

document.onreadystatechange = function () {
  if (document.readyState === "complete") {
      initApplication();
  }
};


function initApplication() {
  if (!localStorage.getItem("weatherCondList")){
    let weathers = [
        { idWeatherType: 1, weatherType: "sunny" },
        { idWeatherType: 2, weatherType: "cloudy" },
        { idWeatherType: 3, weatherType: "windy" },
        { idWeatherType: 4, weatherType: "rainy" },
        { idWeatherType: 5, weatherType: "snowy" },
        { idWeatherType: 6, weatherType: "cold" },
        { idWeatherType: 7, weatherType: "stormy" },
        { idWeatherType: 8, weatherType: "foggy" },
        { idWeatherType: 9, weatherType: "misty" },
        { idWeatherType: 10, weatherType: "cool" },
        { idWeatherType: 11, weatherType: "chilly" }
    ];

    let roadConds = [
        { idRoadCond: 1, roadCondition: "dry road" },
        { idRoadCond: 2, roadCondition: "wet road" },
        { idRoadCond: 3, roadCondition: "muddy road" },
        { idRoadCond: 4, roadCondition: "dirt road" },
        { idRoadCond: 5, roadCondition: "icy road" },
        { idRoadCond: 6, roadCondition: "snow-covered road" },
        { idRoadCond: 7, roadCondition: "sand-covered road" }
    ];

    let traffics = [
        { idTraffic: 1, traffic: "free-flow" },
        { idTraffic: 2, traffic: "light" },
        { idTraffic: 3, traffic: "moderate" },
        { idTraffic: 4, traffic: "heavy" },
        { idTraffic: 5, traffic: "stop-and-go" },
        { idTraffic: 6, traffic: "rush hour" }
    ];

    let speedLimits = [
        { idSpeedLimit: 1, speed_limit_in_km: 20 },
        { idSpeedLimit: 2, speed_limit_in_km: 40 },
        { idSpeedLimit: 3, speed_limit_in_km: 60 },
        { idSpeedLimit: 4, speed_limit_in_km: 80 },
        { idSpeedLimit: 5, speed_limit_in_km: 100 }
    ];

    let weatherListString = JSON.stringify(weathers);
    let roadCondListString = JSON.stringify(roadConds);
    let trafficListString = JSON.stringify(traffics);
    let speedLimitListString = JSON.stringify(speedLimits);

    localStorage.setItem("weatherCondList", weatherListString);
    localStorage.setItem("roadCondsList", roadCondListString);
    localStorage.setItem("trafficList", trafficListString);
    localStorage.setItem("speedLimitList", speedLimitListString);
  }

  populateDrivingExperienceTable();
  populateConditionTables();
  populateCharts();
  displayTotalDistance();
}


function displayTotalDistance() {
  let dataString = localStorage.getItem('driveExpList');
  let totalDistance = 0;

  if (dataString != null) {
      let drivingExperienceList = JSON.parse(dataString);
      console.log(drivingExperienceList);
      drivingExperienceList.forEach(function (experience) {
          totalDistance += parseFloat(experience.distance) || 0;
      });
  }

  document.getElementById("totalDistance").innerText = "Total Distance Traveled: " + totalDistance.toFixed(1) + " km";
}


function populateDrivingExperienceTable() {
  const drivingExperienceList =
      JSON.parse(localStorage.getItem("driveExpList")) || [];

  const weatherConditions =
      JSON.parse(localStorage.getItem("weatherCondList")) || [];
  const roadConditions =
      JSON.parse(localStorage.getItem("roadCondsList")) || [];
  const trafficConditions =
      JSON.parse(localStorage.getItem("trafficList")) || [];
  const speedLimits =
      JSON.parse(localStorage.getItem("speedLimitList")) || [];

  const tbody = document.querySelector("#drivingExperienceTable tbody");

  tbody.innerHTML = "";

  drivingExperienceList.forEach((experience, index) => {
      const weatherCondition =
          weatherConditions.find(
              (item) => item.idWeatherType == experience.idWeatherType
          )?.weatherType || "Unknown";

      const roadCondition =
          roadConditions.find(
              (item) => item.idRoadCond == experience.idRoadCond
          )?.roadCondition || "Unknown";

      const trafficCondition =
          trafficConditions.find(
              (item) => item.idTraffic == experience.idTraffic
          )?.traffic || "Unknown";

      const speedLimit =
          speedLimits.find(
              (item) => item.idSpeedLimit == experience.idSpeedLimit
          )?.speed_limit_in_km || "Unknown";

      const tr = document.createElement("tr");

      tr.innerHTML = `
          <td>${index + 1}</td>
          <td>${experience.date}</td>
          <td>${experience.start_time}</td>
          <td>${experience.end_time}</td>
          <td>${parseFloat(experience.distance).toFixed(1)} km</td>
          <td>${weatherCondition}</td>
          <td>${roadCondition}</td>
          <td>${trafficCondition}</td>
          <td>${speedLimit} km/h</td>
      `;

      tbody.appendChild(tr);
  });
}

function populateTable(tableId, occurrences, conditions, idKey, nameKey) {

  const tableBody = document.querySelector(`#${tableId} tbody`);
  tableBody.innerHTML = ""; 

  const countsRow = document.createElement("tr");

  conditions.forEach((condition) => {    
    const countCell = document.createElement("td");
    countCell.textContent = occurrences[condition[idKey]] || 0;
    countsRow.appendChild(countCell);
  });

  tableBody.appendChild(countsRow);
}



function populateConditionTables() {

  let weatherCondList = JSON.parse(localStorage.getItem("weatherCondList")) || [];
  let roadCondList = JSON.parse(localStorage.getItem("roadCondsList")) || [];
  let trafficList = JSON.parse(localStorage.getItem("trafficList")) || [];
  let speedLimitList = JSON.parse(localStorage.getItem("speedLimitList")) || [];
  
  let driveExpList = JSON.parse(localStorage.getItem("driveExpList")) || [];
  
  function countOccurrences(list, idField) {
    let counts = {};
    driveExpList.forEach((exp) => {
      let id = exp[idField];
      counts[id] = (counts[id] || 0) + 1;
    });
    return counts;
  }
  
  
  let weatherOccurrences = countOccurrences(weatherCondList, "idWeatherType");
  let roadOccurrences = countOccurrences(roadCondList, "idRoadCond");
  let trafficOccurrences = countOccurrences(trafficList, "idTraffic");
  let speedOccurrences = countOccurrences(speedLimitList, "idSpeedLimit");


  populateTable("weatherStatsTable", weatherOccurrences, weatherCondList, "idWeatherType", "weatherType");
  populateTable("roadStatsTable", roadOccurrences, roadCondList, "idRoadCond", "roadCondition");
  populateTable("trafficStatsTable", trafficOccurrences, trafficList, "idTraffic", "traffic");
  populateTable("speedStatsTable", speedOccurrences, speedLimitList, "idSpeedLimit", "speed_limit_in_km");
}



function addPieChart(chartId, data, labels, chartInstanceRef) {
  const ctx = document.getElementById(chartId).getContext("2d");

  if (chartInstanceRef) {
    chartInstanceRef.destroy();
  }

  chartInstanceRef = new Chart(ctx, {
    type: 'pie',
    data: {
      labels: labels,
      datasets: [{
        data: data,
        backgroundColor: [
          "#A3D8F4", "#B6E3C4", "#F7E3AF", "#F9C8C2", "#E5D9F2", 
          "#F5E4CB", "#C3E8F2", "#D5F2A4", "#F2C1A4", "#E6E7E8", "#CCE2CB"
        ],
        borderColor: 'rgba(255, 255, 255, 1)',
        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            color: '#000000'
          }
        }
      }
    }
  });

  return chartInstanceRef;
}


function addBarChart(chartId, data, labels, chartInstanceRef) {
  const ctx = document.getElementById(chartId).getContext("2d");

  if (chartInstanceRef) {
    chartInstanceRef.destroy();
  }

  const colors = [
    "#A3D8F4", "#B6E3C4", "#F7E3AF", "#F9C8C2", "#E5D9F2",
    "#F5E4CB", "#C3E8F2", "#D5F2A4", "#F2C1A4", "#E6E7E8", "#CCE2CB"
  ];

  const maxValue = Math.max(...data);
  const dynamicMax = Math.ceil(maxValue * 1.2);


  chartInstanceRef = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: labels,
      datasets: [{
        data: data,
        backgroundColor: colors.slice(0, data.length),
        borderColor: colors.slice(0, data.length),
        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: { display: false } 
      },
      scales: {
        x: { beginAtZero: true },
        y: {
          beginAtZero: true,
          max: dynamicMax
        }
      }
    }
  });

  return chartInstanceRef;
}


function populateCharts() {
  const drivingExperienceList = JSON.parse(localStorage.getItem("driveExpList")) || [];
  const weatherConditions = JSON.parse(localStorage.getItem("weatherCondList")) || [];
  const roadConditions = JSON.parse(localStorage.getItem("roadCondsList")) || [];
  const trafficConditions = JSON.parse(localStorage.getItem("trafficList")) || [];
  const speedLimits = JSON.parse(localStorage.getItem("speedLimitList")) || [];

  // Hide all chart containers initially if no data
  const chartContainers = document.querySelectorAll('.chart-container');
  if (drivingExperienceList.length === 0) {
    chartContainers.forEach(container => {
      container.style.display = 'none';
    });
    return;
  } else {
    chartContainers.forEach(container => {
      container.style.display = '';
    });
  }

  let stats = {
    weather: {},
    road: {},
    traffic: {},
    speedLimit: {},
  };

  drivingExperienceList.forEach((item) => {
    stats.weather[item.idWeatherType] = (stats.weather[item.idWeatherType] || 0) + 1;
    stats.road[item.idRoadCond] = (stats.road[item.idRoadCond] || 0) + 1;
    stats.traffic[item.idTraffic] = (stats.traffic[item.idTraffic] || 0) + 1;
    stats.speedLimit[item.idSpeedLimit] = (stats.speedLimit[item.idSpeedLimit] || 0) + 1;
  });

  const weatherData = Object.values(stats.weather);
  const weatherLabels = Object.keys(stats.weather).map(
    (id) => weatherConditions.find((condition) => condition.idWeatherType == id).weatherType
  );

  const roadData = Object.values(stats.road);
  const roadLabels = Object.keys(stats.road).map(
    (id) => roadConditions.find((condition) => condition.idRoadCond == id).roadCondition
  );

  const trafficData = Object.values(stats.traffic);
  const trafficLabels = Object.keys(stats.traffic).map(
    (id) => trafficConditions.find((condition) => condition.idTraffic == id).traffic
  );

  const speedData = Object.values(stats.speedLimit);
  const speedLabels = Object.keys(stats.speedLimit).map(
    (id) => speedLimits.find((condition) => condition.idSpeedLimit == id).speed_limit_in_km
  );

  weatherPieChartInstance = addPieChart("weatherChart", weatherData, weatherLabels, weatherPieChartInstance);
  roadPieChartInstance = addPieChart("roadChart", roadData, roadLabels, roadPieChartInstance);
  trafficPieChartInstance = addPieChart("trafficChart", trafficData, trafficLabels, trafficPieChartInstance);
  speedPieChartInstance = addPieChart("speedChart", speedData, speedLabels, speedPieChartInstance);

  const isPhone = window.matchMedia("(max-width: 768px)").matches;

  if (!isPhone) {
    if (!weatherBarChartInstance) {
      weatherBarChartInstance = addBarChart("weatherBarChart", weatherData, weatherLabels, weatherBarChartInstance);
    }

    if (!roadBarChartInstance) {
      roadBarChartInstance = addBarChart("roadBarChart", roadData, roadLabels, roadBarChartInstance);
    }

    if (!trafficBarChartInstance) {
      trafficBarChartInstance = addBarChart("trafficBarChart", trafficData, trafficLabels, trafficBarChartInstance);
    }

    if (!speedBarChartInstance) {
      speedBarChartInstance = addBarChart("speedBarChart", speedData, speedLabels, speedBarChartInstance);
    }
  } else {
    destroyBarCharts();
  }
}

function destroyBarCharts() {
  if (weatherBarChartInstance) {
    weatherBarChartInstance.destroy();
    weatherBarChartInstance = null;
  }

  if (roadBarChartInstance) {
    roadBarChartInstance.destroy();
    roadBarChartInstance = null;
  }

  if (trafficBarChartInstance) {
    trafficBarChartInstance.destroy();
    trafficBarChartInstance = null;
  }

  if (speedBarChartInstance) {
    speedBarChartInstance.destroy();
    speedBarChartInstance = null;
  }
}

window.addEventListener("resize", function () {
  const isPhone = window.matchMedia("(max-width: 768px)").matches;
  if (isPhone) {
    destroyBarCharts();
  } else {
    if (!weatherBarChartInstance) {
      populateCharts();
    }
  }
});