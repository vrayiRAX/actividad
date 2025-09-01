 document.addEventListener('DOMContentLoaded', function() {
            const form = document.getElementById('reflexionForm');
            const alertDiv = document.getElementById('alert');
            const reflexionesList = document.getElementById('reflexiones-list');
            const borrarBtn = document.getElementById('borrar-mensajes');
            
            // Cargar reflexiones existentes al iniciar
            cargarReflexiones();
            
            // Manejar envío del formulario
            form.addEventListener('submit', function(e) {
                e.preventDefault();
                
                const nombre = document.getElementById('nombre').value.trim();
                const correo = document.getElementById('correo').value.trim();
                const mensaje = document.getElementById('mensaje').value.trim();
                
                // Validar campos
                if (!nombre || !correo || !mensaje) {
                    mostrarAlerta('Por favor, completa todos los campos', 'error');
                    return;
                }
                
                if (!validarEmail(correo)) {
                    mostrarAlerta('Por favor, ingresa un correo electrónico válido', 'error');
                    return;
                }
                
                // Guardar reflexión
                guardarReflexion(nombre, correo, mensaje);
                
                // Mostrar mensaje de éxito
                mostrarAlerta('¡Tu reflexión ha sido enviada con éxito!', 'success');
                
                // Limpiar formulario
                form.reset();
                
                // Recargar reflexiones
                cargarReflexiones();
            });
            
            // Manejar borrado de mensajes
            borrarBtn.addEventListener('click', function() {
                if (confirm('¿Estás seguro de que quieres borrar todas las reflexiones? Esta acción no se puede deshacer.')) {
                    localStorage.removeItem('reflexionesIA');
                    cargarReflexiones();
                    mostrarAlerta('Todas las reflexiones han sido eliminadas', 'success');
                }
            });
            
            // Función para validar email
            function validarEmail(email) {
                const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                return re.test(email);
            }
            
            // Función para mostrar alertas
            function mostrarAlerta(mensaje, tipo) {
                alertDiv.textContent = mensaje;
                alertDiv.style.display = 'block';
                alertDiv.className = tipo === 'error' ? 'alert error' : 'alert success';
                
                // Ocultar alerta después de 5 segundos
                setTimeout(() => {
                    alertDiv.style.display = 'none';
                }, 5000);
            }
            
            // Función para guardar reflexión en localStorage
            function guardarReflexion(nombre, correo, mensaje) {
                const reflexiones = obtenerReflexiones();
                
                // Crear nueva reflexión
                const nuevaReflexion = {
                    id: Date.now(), // Usar timestamp como ID único
                    nombre,
                    correo,
                    mensaje,
                    fecha: new Date().toLocaleString('es-ES')
                };
                
                // Agregar a la lista
                reflexiones.push(nuevaReflexion);
                
                // Guardar en localStorage
                localStorage.setItem('reflexionesIA', JSON.stringify(reflexiones));
            }
            
            // Función para obtener reflexiones desde localStorage
            function obtenerReflexiones() {
                const reflexionesJSON = localStorage.getItem('reflexionesIA');
                return reflexionesJSON ? JSON.parse(reflexionesJSON) : [];
            }
            
            // Función para cargar y mostrar reflexiones
            function cargarReflexiones() {
                const reflexiones = obtenerReflexiones();
                
                if (reflexiones.length === 0) {
                    reflexionesList.innerHTML = '<p class="empty-message">Aún no hay reflexiones. ¡Sé el primero en compartir!</p>';
                    borrarBtn.style.display = 'none';
                    return;
                }
                
                borrarBtn.style.display = 'block';
                
                // Generar HTML para las reflexiones
                reflexionesList.innerHTML = reflexiones.map(reflexion => `
                    <div class="reflexion">
                        <div class="reflexion-header">
                            <span class="reflexion-name">${escapeHTML(reflexion.nombre)}</span>
                            <span class="reflexion-date">${reflexion.fecha}</span>
                        </div>
                        <div class="reflexion-email">${escapeHTML(reflexion.correo)}</div>
                        <div class="reflexion-text">${escapeHTML(reflexion.mensaje)}</div>
                    </div>
                `).join('');
            }
            
            // Función para escapar HTML y prevenir XSS
            function escapeHTML(text) {
                const div = document.createElement('div');
                div.textContent = text;
                return div.innerHTML;
            }
        });