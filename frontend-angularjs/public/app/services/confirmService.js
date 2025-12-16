app.factory('ConfirmService', function($timeout) {
    
    var service = {
        modal: null,
        
        // Mostrar modal de confirmación
        show: function(message, onConfirm, onCancel) {
            this.modal = {
                message: message,
                visible: true,
                onConfirm: onConfirm,
                onCancel: onCancel
            };
        },
        
        // Confirmar
        confirm: function() {
            if (this.modal && this.modal.onConfirm) {
                this.modal.onConfirm();
            }
            this.hide();
        },
        
        // Cancelar
        cancel: function() {
            if (this.modal && this.modal.onCancel) {
                this.modal.onCancel();
            }
            this.hide();
        },
        
        // Ocultar modal
        hide: function() {
            if (this.modal) {
                this.modal.visible = false;
            }
        }
    };
    
    return service;
});