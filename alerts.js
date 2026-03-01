class ToastLibrary {
    constructor() {
        this.container = document.getElementById('toast-container');
    }

    /**
     * @param {string} message - Texto a mostrar
     * @param {Object} options - Configuración: { type: 'ios'|'android', status: 'success'|'error'..., duration: ms }
     */
    show(message, { type = 'ios', status = 'info', duration = 3000 } = {}) {
        const toast = document.createElement('div');
        
        // Clases base y de estilo
        toast.classList.add('toast');
        toast.classList.add(`toast-${type}`);
        toast.classList.add(status);
        
        toast.textContent = message;
        
        // Insertar al inicio para que las nuevas aparezcan arriba
        this.container.prepend(toast);

        // Lógica de borrado
        setTimeout(() => {
            toast.classList.add('hide');
            toast.addEventListener('transitionend', () => toast.remove());
        }, duration);
    }
}

const Toast = new ToastLibrary();

// Éxito estilo iOS
// Toast.show("¡Guardado correctamente!", { 
//     type: 'ios', 
//     status: 'success' 
// });

// // Error estilo Android
// Toast.show("Esta es una alerta", { 
//     type: 'android', 
//     status: 'success', 
//     duration: 5000, 
// });

// Advertencia
// Toast.show("Tu batería está baja", { 
//     type: 'ios', 
//     status: 'warning' 
// });