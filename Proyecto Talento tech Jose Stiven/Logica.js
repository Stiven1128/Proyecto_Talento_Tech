//caraga el historia de datos generalizado

const doc_02="./02_modern-renewable-energy-consumption.csv";


async function carga_documento( ) {


   const tbody = document.getElementById("cuerpo") // obtiene el cuerpo de la tabla
   const titulos = document.querySelector("#encabezado")

   
   const datos = await fetch(doc_02)
   const texto= await datos.text() 

   const separador = texto.split("\n")
   const cuerpo = separador.slice(1039,1095)

   

   //crea los encabezados

   titulos.replaceChildren("")
   const encabezado = separador[0].split(",") // toma la primela linea del archivo y separa los datos cade que encuentra una ","

   for(var i=0; i<= encabezado.length;i++){

      if(i!= encabezado.length){
         const columnas = document.createElement("th")

         const nodo = document.createTextNode(encabezado[i])

         columnas.appendChild(nodo)

         titulos.appendChild(columnas)


      }
        
   }

   // recorre los datos y los inserta

   tbody.replaceChildren("")

   cuerpo.forEach((separador)=>{
      const columnas = separador.split(",")// esto separa cada columna de cada linea del archivo

      const fila= document.createElement("tr")

      columnas.forEach((dato)=>{

         const celda = document.createElement("th");
         celda.textContent = dato.trim(); 
         fila.appendChild(celda);

      })

      tbody.appendChild(fila)
   })

}

carga_documento()


function grafico_barra(){

    //  donde se va a representar nuestro grafico
    const ctx = document.getElementById('barra');
    const colores = ['#0e44b9ff','#808080ff','#ffea04ff','#32f800ff']
   // inico de nuestro grafico
  new Chart(ctx, {
    type: 'bar',
    // toda la informacion para representar el grafico
    data: {
        // titulos de cada barra
      labels: ['Hidrica','Heolica', 'Solar', 'Geo'],
      datasets: [{

        label: 'Hidro',
        // los datos segun los titulos establecidos
        data: [59.858196,2.8208168, 0.31732163, 2.8208168],
        borderWidth: 3,
        backgroundColor: colores,
        borderColor: ['#000000ff'],
      }]
    },

    options: {
      scales: {
        y: {
          beginAtZero: true
        }
      }
    }
  });

}


grafico_barra() /* inicialización del js una vez se cargue la pagina html*/




function grafico_torta(){

    const ctx = document.getElementById('torta')
    const titulos=['Hidrica','Heolica', 'Solar', 'Geo']
    const valores=[59.858196,2.8208168, 0.31732163, 2.8208168]
    const colores=['#0e44b9ff','#808080ff','#ffea04ff','#32f800ff']
    const bordes=['#ada799']

    const mychart = new Chart(ctx,{
        type:'pie',
        data:{
            labels: titulos,//titulos de cada porcion
            datasets:[{
                label:'valores',// valores de cada porcion
                data: valores,
                backgroundColor:colores,// da color a las porciones
                borderColor:bordes,
            }],
            options:{
                responsive:'true',
                maintainAspectRatio:'false'
            }
            
        },
        
    })

}

grafico_torta()


function resultado(){

    const valor = document.getElementById("kwh").value;

    const cov= parseFloat(valor)

    const twh= convierte_twh(cov)

    const porcent=58.19

    const porcentaje= ((twh*100)/porcent).toFixed(4)

    const res="Su consumo promedio mensual fue de "+valor+"kwh, lo cual es quivalente al "+ porcentaje+"% a la totalidad connsumida de la fuente hidrica producida en el pais Colombiano con respecto al año 2021";


    if(valor != ""){

        Swal.fire({
            title: 'excelente',
            text: res,
            icon: 'success',
            confirmButtonText: 'Cool'
        })

        limpia()

    }else{

        Swal.fire({
            title: '¡Error!',
            text: 'no hay datos ingresados',
            icon: 'error',
            confirmButtonText: 'Close'
        })

    }
    
}

function convierte_twh(dato){

    return (dato/1000)*12

}

function limpia(){

    document.getElementById("kwh").value=""

}