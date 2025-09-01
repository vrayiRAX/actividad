 document.addEventListener('DOMContentLoaded', function() {
            const consejosAdicionales = [
                "Supervisión humana: Mantener siempre el control humano sobre las decisiones importantes tomadas por IA.",
                "Seguridad: Garantizar que los sistemas de IA sean robustos, seguros y protegidos contra usos malintencionados.",
                "Colaboración: Fomentar la cooperación multidisciplinaria entre tecnólogos, éticos, legisladores y la sociedad.",
                "Educación: Promover la alfabetización en IA para que todos comprendan sus implicaciones y puedan participar en el debate.",
                "Sostenibilidad: Desarrollar IA que contribuya a los objetivos medioambientales y no dañe el planeta."
            ];
            
            let consejosMostrados = 0;
            const listaConsejos = document.getElementById('lista-consejos');
            const botonMostrarMas = document.getElementById('mostrar-mas');
            
            botonMostrarMas.addEventListener('click', function() {
                if (consejosMostrados < consejosAdicionales.length) {
                    const nuevoConsejo = document.createElement('li');
                    nuevoConsejo.textContent = consejosAdicionales[consejosMostrados];
                    listaConsejos.appendChild(nuevoConsejo);
                    consejosMostrados++;
                    
                    if (consejosMostrados === consejosAdicionales.length) {
                        botonMostrarMas.style.display = 'none';
                    }
                }
            });
        });