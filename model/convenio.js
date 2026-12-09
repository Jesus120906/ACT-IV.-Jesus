class Convenio{
    constructor(fecha_inicio, fecha_fin, alumnos, num_horas){
        this.fecha_inicio = fecha_inicio;
        this.fecha_fin = fecha_fin;
        this.alumnos = alumnos;
        this.num_horas = num_horas;
    }

    num_Sesiones(){
        const ini = this.fecha_inicio;
        const fin = this.fecha_fin;
        let contador = 0;
        for(let i = ini; i < fin; i.setDate(i.getDate() + 1)){
            if(i.getDay() === 0 && i.getDay() === 6){
                console.log(contador);
            } else {
                contador++;
            }
        }
        return contador;
    }

    es_finde(fecha_ini, fecha_fin){
        const ini = this.fecha_inicio;
        const fin = this.fecha_fin;
        for(let i = ini; i < fin; i.setDate(i.getDate() + 1)){
            if(i.getDay() === 0 && i.getDay() === 6){
                es_finde = false;
            } else {
                es_finde = true;
            }
        }
    }
}