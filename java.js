// VALIDAR INPUT
function validarInput(input) {
    input.value = input.value.replace(/[^0-7]/g, '');

    if (input.value.length > 3) {
        input.value = input.value.slice(0, 3);
    }

    if(input.value.length === 3){
        input.classList.remove("error");
    } else {
        input.classList.add("error");
    }
}


// CALCULAR DESDE CHECKBOX
function calcular() {
    let grupos = document.querySelectorAll(".grupo");
    let resultado = "";

    grupos.forEach(grupo => {
        let suma = 0;
        let checks = grupo.querySelectorAll("input");

        checks.forEach(check => {
            if(check.checked){
                suma += parseInt(check.value);
            }
        });

        resultado += suma;
    });

    document.getElementById("resultado").textContent = resultado;
    document.getElementById("numero").value = resultado;

    mostrarTexto();
}


// DESDE NÚMERO
function desdeNumero() {
    let valor = document.getElementById("numero").value;

    if(valor.length !== 3){
        document.getElementById("resultado").textContent = "000";
        return;
    }

    let grupos = document.querySelectorAll(".grupo");

    valor.split("").forEach((num, i) => {
        num = parseInt(num);
        let checks = grupos[i].querySelectorAll("input");

        checks.forEach(check => {
            check.checked = false;

            if(num >= check.value){
                check.checked = true;
                num -= check.value;
            }
        });
    });

    document.getElementById("resultado").textContent = valor;
    mostrarTexto();
}


// MOSTRAR rwx
function mostrarTexto() {
    let grupos = document.querySelectorAll(".grupo");
    let textoFinal = "";

    grupos.forEach(grupo => {
        let checks = grupo.querySelectorAll("input");
        let texto = "";

        checks.forEach(check => {
            if(check.checked){
                if(check.value == 4) texto += "r";
                if(check.value == 2) texto += "w";
                if(check.value == 1) texto += "x";
            } else {
                texto += "-";
            }
        });

        textoFinal += texto + " ";
    });

    document.getElementById("textoPermisos").textContent = textoFinal.trim();
}


// LIMPIAR
function limpiar() {
    document.getElementById("numero").value = "";
    document.getElementById("resultado").textContent = "000";
    document.getElementById("textoPermisos").textContent = "--- --- ---";

    let checks = document.querySelectorAll("input[type=checkbox]");
    checks.forEach(check => check.checked = false);
}