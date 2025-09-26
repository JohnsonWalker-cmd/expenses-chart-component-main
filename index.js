async function fetchChart(){
  try{
    const response = await fetch("./data.json")
    if(!response.ok) throw new Error("Failed to load data")

    const data = await response.json()
    getChart(data)
  } catch(error){
    console.log("Error from getting data" , error)
  }
}

function getChart(data){
  const ctx = document.getElementById("myChart")

  new Chart( ctx , {
    type : 'bar',
    data : {
      labels : data.map(item => item.day),
      datasets : [{
        data : data.map(item => item.amount),
        backgroundColor : data.map( () => 'hsl(10, 79%, 65%)'),
        borderRadius: 5,
        borderWidth: 1
      }]
    },
    options: {
      onClick: (e, elements, chart) => {
        const dataSet = chart.data.datasets[0];
        dataSet.backgroundColor = dataSet.data.map(() => 'hsl(10, 79%, 65%)')


        if(elements.length > 0){
          dataSet.backgroundColor[elements[0].index] = 'hsl(186, 34%, 60%)';
        }
        chart.update();
      },
      
      plugins:{
        legend: {
          display: false
        },
        tooltip: {
          backgroundColor: 'hsl(25, 47%, 15%)',
          titleAlign: 'center',
          titleFont: {
            size: 0
          },
          bodyFont: {
            family: 'DM Sans',
            size: 16,
          },
          padding: 8,
          displayColors: false,
          callbacks: {
            label: function(context) {
              return `$${context.parsed.y}`;
            }
          },
          position: 'nearest',
          caretSize: 0,
          caretPadding: 5,
          bodyAlign: 'center'
        }
      },
      scales: {
        y: {
          display: false,
          grid: {
            display: false,
          }
        },
        x: {
          grid: {
            display: false,
          },
          border:{
            display: false,
          },
          ticks: {
            color: 'hsl(28, 10%, 53%)',
            font: {
              family: 'DM Sans',
              size: 12
            }
          }
        }
      }
    }
    
  });
}
fetchChart();