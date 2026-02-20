const inst = Vue.createApp({
    created(){
        this.cargarPersonajes();
        this.personajesFiltrados=this.personajes;
    },
    
    data(){
        return{
            personajes:[],
            personajesFiltrados:[],
            seleccionarCategoria:'Todos',

            
        }
    },
   methods:{
    cargarPersonajes(){
        axios.get("https://dragonball-api.com/api/characters?limit=10").then(respuesta =>{
            this.personajes = respuesta.data.items;
            console.log(respuesta);
        });
    },
    filtrarPorCategoria(categoria){
        this.seleccionarCategoria=categoria;
        if(this.seleccionarCategoria=='Todos'){
            this.personajesFiltrados=this.personajes;
        }
        else{
            this.personajesFiltrados=this.personajes.filter(personajes=>personajes.race.includes(categoria));
        }
    }
   }
        
});

const app = inst.mount("#contenedor")
