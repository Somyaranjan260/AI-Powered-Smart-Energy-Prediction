function predictEnergy() {
  const data = {
    household_size: Number(document.getElementById("household_size").value),
    temperature: Number(document.getElementById("temperature").value),
    has_ac: Number(document.getElementById("has_ac").value),
    peak_usage: Number(document.getElementById("peak_usage").value)
  };

  fetch("http://127.0.0.1:5000/predict", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  })
    .then(response => response.json())
    .then(result => {
      document.getElementById("result").innerText =
        "Predicted Energy Consumption: " + result.predicted_energy + " kWh";
    })
    .catch(error => {
      document.getElementById("result").innerText =
        "Error: " + error;
    });
}