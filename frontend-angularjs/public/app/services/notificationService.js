app.factory('NotificationService', function($timeout) {
    
    var service = {
        notifications: [],
        
        // Mostrar notificación
        show: function(message, type, duration) {
            var notification = {
                message: message,
                type: type || 'info', // success, error, warning, info
                id: Date.now()
            };
            
            this.notifications.push(notification);
            
            // Auto-cerrar después de X segundos
            var self = this;
            $timeout(function() {
                self.remove(notification.id);
            }, duration || 4000);
        },
        
        // Remover notificación
        remove: function(id) {
            var index = this.notifications.findIndex(n => n.id === id);
            if (index !== -1) {
                this.notifications.splice(index, 1);
            }
        },
        
        // Métodos de atajo
        success: function(message) {
            this.show(message, 'success');
        },
        
        error: function(message) {
            this.show(message, 'error');
        },
        
        warning: function(message) {
            this.show(message, 'warning');
        },
        
        info: function(message) {
            this.show(message, 'info');
        }
    };
    
    return service;
});