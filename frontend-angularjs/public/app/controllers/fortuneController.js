app.controller('FortuneController', function($scope, $http, $location, $timeout, FortuneService) {

    $scope.isOpen = false;
    $scope.fortuneMessage = "";
    $scope.loading = false;
    $scope.userName = localStorage.getItem("user_name");
    $scope.userHistory = [];
    $scope.isCracking = false;
    $scope.isAdmin = localStorage.getItem("user_role") === 'admin';

    // Verificar si el usuario está autenticado
    if (!localStorage.getItem("user_id")) {
        $location.path('/login');
        return;
    }

    // Headers con User-Id
    const headers = {
        'User-Id': localStorage.getItem("user_id")
    };

    /* ===========================
          ABRIR GALLETA CON ANIMACIÓN
    ============================ */
    $scope.openCookie = function() {
        // Animación de "crack"
        $scope.isCracking = true;
        
        $timeout(function() {
            $scope.isCracking = false;
            $scope.loading = true;
            
            $http.get('http://backend-laravel.test/api/fortune', { headers: headers })
            .then(function(response) {
                
                if (response.data.success) {
                    // Guardar en el servicio
                    FortuneService.setFortune(response.data.fortune);
                    $scope.isOpen = true;
                    
                    // Pequeño delay para que se vea el loading y luego transición suave
                    $timeout(function() {
                        $scope.loading = false;
                        // Cambio de página con fade automático
                        $location.path('/fortune');
                    }, 800); // 800ms para que se vea el "Abriendo tu galleta..."
                    
                } else {
                    $scope.loading = false;
                    console.error('Backend respondió sin éxito:', response.data);
                    alert('No se pudo obtener el mensaje de la fortuna');
                }
            })
            .catch(function(error) {
                $scope.loading = false;
                $scope.isCracking = false;
                console.error('Error detallado:', error);
                alert('Error: ' + (error.statusText || 'No se pudo conectar con el servidor'));
            });
        }, 400);
    };

    /* ===========================
          CARGAR MENSAJE EN /fortune
    ============================ */
    if ($location.path() === '/fortune') {
        $scope.fortuneMessage = FortuneService.getFortune();
        $scope.isOpen = true;
        
        // Si no hay mensaje, volver a home
        if (!$scope.fortuneMessage) {
            console.warn('No hay mensaje en el servicio, volviendo a home');
            $location.path('/home');
        }
    }

    /* ===========================
          VOLVER A HOME
    ============================ */
    $scope.resetCookie = function() {
        $scope.isOpen = false;
        FortuneService.setFortune('');
        $location.path('/home');
    };

    
    // Variables de paginación para historial personal
    $scope.currentPage = 1;
    $scope.lastPage = 1;
    $scope.totalRecords = 0;
    $scope.perPage = 20;

    /* ===========================
            CARGAR HISTORIAL PERSONAL CON PAGINACIÓN
      ============================ */
    $scope.loadUserHistory = function(page) {
        page = page || 1;
        
        $http.get('http://backend-laravel.test/api/user/history?page=' + page, {
            headers: { 'User-Id': localStorage.getItem('user_id') }
        })
        .then(function(response) {
            if (response.data.success) {
                $scope.userHistory = response.data.history;
                $scope.currentPage = response.data.pagination.current_page;
                $scope.lastPage = response.data.pagination.last_page;
                $scope.totalRecords = response.data.pagination.total;
                $scope.perPage = response.data.pagination.per_page;
            }
        })
        .catch(function(error) {
            console.error('Error al cargar historial:', error);
        });
    };

    /* ===========================
            FUNCIONES DE PAGINACIÓN
      ============================ */
    $scope.nextPage = function() {
        if ($scope.currentPage < $scope.lastPage) {
            $scope.loadUserHistory($scope.currentPage + 1);
        }
    };

    $scope.prevPage = function() {
        if ($scope.currentPage > 1) {
            $scope.loadUserHistory($scope.currentPage - 1);
        }
    };

    $scope.goToPage = function(page) {
        if (page >= 1 && page <= $scope.lastPage) {
            $scope.loadUserHistory(page);
        }
    };

    $scope.getPageNumbers = function() {
        var pages = [];
        var start = Math.max(1, $scope.currentPage - 2);
        var end = Math.min($scope.lastPage, $scope.currentPage + 2);
        
        for (var i = start; i <= end; i++) {
            pages.push(i);
        }
        return pages;
    };

    /* ===========================
          NAVEGACIÓN
    ============================ */
    $scope.goToHistory = function() {
        $location.path('/user/history');
    };

    $scope.goToHome = function() {
        $location.path('/home');
    };

    $scope.goToAdmin = function() {
        $location.path('/admin/dashboard');
    };

    /* ===========================
          CERRAR SESIÓN
    ============================ */
    $scope.logout = function() {
        localStorage.removeItem("user_id");
        localStorage.removeItem("user_role");
        localStorage.removeItem("user_name");
        $location.path('/login');
    };

    // ✅ Cargar historial si estamos en la vista de historial
    if ($location.path() === '/user/history') {
        $scope.loadUserHistory();
    }

});