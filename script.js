let alumno = new Alumno("Jesus", "Alcantara Garcia", "12-09-2006", "jeahsjd@akg.com", 7);
console.log(alumno);
let alumnos = [];

alumnos.push(alumno);

let convenio = new Convenio("02-11-2026", "10-11-2026", alumnos, 5);
let convenios = [convenio];
let empresa = new Empresa("urende", 8, convenios);


console.log(JSON.stringify(empresa));