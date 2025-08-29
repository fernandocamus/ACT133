function validacionCorreo(correo) {
    var gm = /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return gm.test(correo);
}

function validacionVacio(campo) {
    return campo.val().trim() !== "";
}

function validacion() {
    $("#resultado").empty(); // Limpiar resultado anterior
    
    // Obtener los campos
    var nombre = $("#nombre");
    var correo = $("#correo");
    var mensaje = $("#mensaje");

    // Arrays para almacenar errores
    var camposVacios = [];
    var erroresFormato = [];

    // Verificar campos vacíos
    if (!validacionVacio(nombre)) {
        camposVacios.push("Nombre");
    }

    if (!validacionVacio(correo)) {
        camposVacios.push("Email");
    }

    if (!validacionVacio(mensaje)) {
        camposVacios.push("Mensaje");
    }

    // Verificar formato de correo (solo si no está vacío)
    if (validacionVacio(correo) && !validacionCorreo(correo.val().trim())) {
        erroresFormato.push("El formato del email no es válido");
    }

    // Mostrar resultado
    var hayErrores = camposVacios.length > 0 || erroresFormato.length > 0;
    
    if (hayErrores) {
        var mensajeError = "<div class='alert alert-danger'>";
        
        // Mostrar campos vacíos
        if (camposVacios.length > 0) {
            mensajeError += "<strong>Campos vacíos:</strong><br>";
            mensajeError += "• " + camposVacios.join("<br>• ") + "<br>";
        }
        
        // Mostrar errores de formato
        if (erroresFormato.length > 0) {
            if (camposVacios.length > 0) mensajeError += "<br>";
            mensajeError += "<strong>Errores de formato:</strong><br>";
            mensajeError += "• " + erroresFormato.join("<br>• ");
        }
        
        mensajeError += "</div>";
        $("#resultado").html(mensajeError);
        
    } else {
        // Todo está correcto
        $("#resultado").html(
            "<div class='alert alert-success'>" +
            "<strong>¡Perfecto!</strong> Todos los campos están completos y el formato es correcto." +
            "</div>"
        );
    }

    return false;
}

$(document).ready(function() {
    $("#validacion").bind("click", validacion);
});