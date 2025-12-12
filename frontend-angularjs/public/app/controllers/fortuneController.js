app.controller('FortuneController', function($scope, $http, $location, FortuneService) {

    $scope.isOpen = false;
    $scope.fortuneMessage = "";
    $scope.loading = false;

    // abrir la galleta (desde home)
    $scope.openCookie = function() {
        $scope.loading = true;
        
        $http.get('http://backend-laravel.test/api/fortune')
        .then(function(response) {
            $scope.loading = false;
            
            if (response.data.success) {
                // Guardar en el servicio
                FortuneService.setFortune(response.data.fortune);
                $scope.isOpen = true;
                $location.path('/fortune');
            } else {
                console.error('Backend respondió sin éxito:', response.data);
                alert('No se pudo obtener el mensaje de la fortuna');
            }
        })
        .catch(function(error) {
            $scope.loading = false;
            
            // Solo mostrar error si realmente falló
            console.error('Error detallado:', error);
            
            if (error.status === -1) {
                console.warn('⚠️ Posible problema de conexión, pero puede funcionar');
                
                if ($location.path() !== '/fortune') {
                    alert('Problema de conexión con el servidor. Verifica que Laravel esté corriendo.');
                }
            } else {
                alert('Error: ' + (error.statusText || 'No se pudo conectar con el servidor'));
            }
        });
    };

    // Carga el mensaje cuando estamos en /fortune
    if ($location.path() === '/fortune') {
        $scope.fortuneMessage = FortuneService.getFortune();
        $scope.isOpen = true;
        
        // Si no hay mensaje, volver a home
        if (!$scope.fortuneMessage) {
            console.warn('No hay mensaje en el servicio, volviendo a home');
            $location.path('/home');
        }
    }

    // volver a home
    $scope.resetCookie = function() {
        $scope.isOpen = false;
        FortuneService.setFortune(''); // Limpiar el mensaje
        $location.path('/home');
    };

});

