document.onreadystatechange = function () {
    if (document.readyState === "complete") {
        initApplication();
    }
  };
  
  function initApplication() {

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

    if (!localStorage.getItem("weatherConditionList")){
        let weatherListString = JSON.stringify(weathers);
        let roadCondListString = JSON.stringify(roadConds);
        let trafficListString = JSON.stringify(traffics);
        let speedLimitListString = JSON.stringify(speedLimits);
    
        localStorage.setItem("weatherCondList", weatherListString);
        localStorage.setItem("roadCondsList", roadCondListString);
        localStorage.setItem("trafficList", trafficListString);
        localStorage.setItem("speedLimitList", speedLimitListString);
    }


    if (!localStorage.getItem("driveExpList")){
        localStorage.setItem("driveExpList", JSON.stringify([]));
    }
  
    weathers.forEach(weatherType => {
        let selectedWeather = `<option value="${weatherType.idWeatherType}">${weatherType.weatherType}</option>`;
        document.getElementById('idWeatherType').insertAdjacentHTML('beforeend', selectedWeather);
    });
  
    roadConds.forEach(roadCond => {
        let selectedRoadCond = `<option value="${roadCond.idRoadCond}">${roadCond.roadCondition}</option>`;
        document.getElementById('idRoadCond').insertAdjacentHTML('beforeend', selectedRoadCond);
    });
  
    traffics.forEach(trafficType => {
        let selectedTraffic = `<option value="${trafficType.idTraffic}">${trafficType.traffic}</option>`;
        document.getElementById('idTraffic').insertAdjacentHTML('beforeend', selectedTraffic);
    });
  
    speedLimits.forEach(speedLim => {
        let selectedSpeedLimit = `<option value="${speedLim.idSpeedLimit}">${speedLim.speed_limit_in_km}</option>`;
        document.getElementById('idSpeedLimit').insertAdjacentHTML('beforeend', selectedSpeedLimit);
    });

    // Add real-time validation for distance input
    document.getElementById('distance').addEventListener('input', function(e) {
        let value = parseFloat(e.target.value);
        if (value < 0) {
            e.target.value = '';
        }
    });

    displayTotalDistance();
  }
  
    function displayTotalDistance() {

    console.log("displayTotalDistance() called");
    let dataString = localStorage.getItem('driveExpList');
    let totalDistance = 0;
  
    if (dataString != null) {
        let drivingExperienceList = JSON.parse(dataString);
        console.log(drivingExperienceList);
        drivingExperienceList.forEach(function (experience) {
            totalDistance += parseFloat(experience.distance) || 0;
        });
    }
  
    document.getElementById("totalDistance").innerText = "Total Distance Driven: " + totalDistance.toFixed(1) + " km";
  }
  
  function saveExperience() {
    var theDate = document.getElementById('date').value;
    var startTime = document.getElementById('startTime').value;
    var endTime = document.getElementById('endTime').value;
    var theDistance = document.getElementById('distance').value;
    var theIdWeather = document.getElementById('idWeatherType').value;
    var theIdRoadCondition = document.getElementById('idRoadCond').value;
    var theIdTraffic = document.getElementById('idTraffic').value;
    var theIdSpeedLimit = document.getElementById('idSpeedLimit').value;

  
    if (!theDate || !startTime || !endTime || !theDistance ||
        theIdWeather === "" || theIdRoadCondition === "" ||
        theIdTraffic === "" || theIdSpeedLimit === "") {
        alert("Please fill in all fields!");
        return;
    }

    // Validate that distance is positive
    var distanceValue = parseFloat(theDistance);
    if (isNaN(distanceValue) || distanceValue <= 0) {
        alert("Please enter a valid positive distance!");
        return;
    }

    // Validate that end time is after start time
    if (startTime >= endTime) {
        alert("End time must be after start time!");
        return;
    }
  
    let drivingExpList = JSON.parse(localStorage.getItem('driveExpList')) || [];
    var newExperienceId = drivingExpList.length + 1;
  
    let newExperience = {
        id_driving_exp: newExperienceId,
        date: theDate,
        start_time: startTime,
        end_time: endTime,
        distance: distanceValue,
        idWeatherType: theIdWeather,
        idRoadCond: theIdRoadCondition,
        idTraffic: theIdTraffic,
        idSpeedLimit: theIdSpeedLimit
    };
  
    drivingExpList.push(newExperience);
  
    let drivingExpListString = JSON.stringify(drivingExpList);
    localStorage.setItem('driveExpList', drivingExpListString);
  
    displayTotalDistance();
    alert("Experience saved successfully!");
    document.getElementById('drivingExperienceForm').reset();
}