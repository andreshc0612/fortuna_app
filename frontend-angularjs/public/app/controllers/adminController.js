app.controller('AdminController', function ($scope, $http, $location, NotificationService, ConfirmService) {
    // Verificar que sea admin
    if (localStorage.getItem("user_role") !== "admin") {
        alert("Acceso denegado. Solo administradores.");
        $location.path("/home");
        return;
    }

    $scope.userName = localStorage.getItem("user_name");
    $scope.fortunes = [];
    $scope.stats = {};
    $scope.history = [];
    $scope.currentView = "dashboard"; // dashboard, fortunes, history

    $scope.newFortune = { message: "", language: "es" };
    $scope.editingFortune = null;
    $scope.users = [];

    // Headers con User-Id para todas las peticiones
    const headers = {
        "User-Id": localStorage.getItem("user_id"),
    };

    /* ===========================
            CARGAR ESTADÍSTICAS
      ============================ */
    $scope.loadStats = function () {
        $http
            .get("http://backend-laravel.test/api/admin/stats", { headers: headers })
            .then(function (response) {
                if (response.data.success) {
                    $scope.stats = response.data.stats;
                }
            })
            .catch(function (error) {
                console.error("Error al cargar estadísticas:", error);
            });
    };

    /* ===========================
            CARGAR MENSAJES
      ============================ */
    $scope.loadFortunes = function () {
        $http
            .get("http://backend-laravel.test/api/admin/fortunes", {
                headers: headers,
            })
            .then(function (response) {
                if (response.data.success) {
                    $scope.fortunes = response.data.fortunes;
                }
            })
            .catch(function (error) {
                console.error("Error al cargar mensajes:", error);
            });
    };

    /* ===========================
            CREAR MENSAJE
      ============================ */
    $scope.createFortune = function () {
        if (!$scope.newFortune.message || $scope.newFortune.message.length < 10) {
            NotificationService.warning('El mensaje debe tener al menos 10 caracteres');
            return;
        }

        $http.post('http://backend-laravel.test/api/admin/fortunes', $scope.newFortune, { headers: headers })
            .then(function (response) {
                if (response.data.success) {
                    NotificationService.success('Mensaje creado correctamente');
                    $scope.newFortune = { message: '', language: 'es' };
                    $scope.loadFortunes();
                }
            })
            .catch(function (error) {
                console.error('Error al crear mensaje:', error);
                NotificationService.error('Error al crear mensaje');
            });
    };

    /* ===========================
            EDITAR MENSAJE
      ============================ */
    $scope.startEdit = function (fortune) {
        $scope.editingFortune = angular.copy(fortune);
    };

    $scope.cancelEdit = function () {
        $scope.editingFortune = null;
    };

    $scope.updateFortune = function () {
        if (!$scope.editingFortune.message || $scope.editingFortune.message.length < 10) {
            NotificationService.warning('El mensaje debe tener al menos 10 caracteres');
            return;
        }

        $http.put('http://backend-laravel.test/api/admin/fortunes/' + $scope.editingFortune.id,
            $scope.editingFortune,
            { headers: headers })
            .then(function (response) {
                if (response.data.success) {
                    NotificationService.success('Mensaje actualizado correctamente');
                    $scope.editingFortune = null;
                    $scope.loadFortunes();
                }
            })
            .catch(function (error) {
                console.error('Error al actualizar mensaje:', error);
                NotificationService.error('Error al actualizar mensaje');
            });
    };

    /* ===========================
            ELIMINAR MENSAJE
      ============================ */
    $scope.deleteFortune = function (id) {
        ConfirmService.show(
            '¿Estás seguro de eliminar este mensaje?',
            function () {
                // Confirmar
                $http.delete('http://backend-laravel.test/api/admin/fortunes/' + id, { headers: headers })
                    .then(function (response) {
                        if (response.data.success) {
                            NotificationService.success('Mensaje eliminado correctamente');
                            $scope.loadFortunes();
                        }
                    })
                    .catch(function (error) {
                        console.error('Error al eliminar mensaje:', error);
                        NotificationService.error('Error al eliminar mensaje');
                    });
            }
        );
    };

// Variables de paginación
$scope.currentPage = 1;
$scope.lastPage = 1;
$scope.totalRecords = 0;
$scope.perPage = 20;

/* ===========================
        CARGAR HISTORIAL GLOBAL CON PAGINACIÓN
  ============================ */
$scope.loadHistory = function(page) {
    page = page || 1;
    
    $http.get("http://backend-laravel.test/api/admin/history?page=" + page, {
        headers: headers,
    })
    .then(function(response) {
        if (response.data.success) {
            $scope.history = response.data.history;
            $scope.currentPage = response.data.pagination.current_page;
            $scope.lastPage = response.data.pagination.last_page;
            $scope.totalRecords = response.data.pagination.total;
            $scope.perPage = response.data.pagination.per_page;
        }
    })
    .catch(function(error) {
        console.error("Error al cargar historial:", error);
    });
};

/* ===========================
        FUNCIONES DE PAGINACIÓN
  ============================ */
$scope.nextPage = function() {
    if ($scope.currentPage < $scope.lastPage) {
        $scope.loadHistory($scope.currentPage + 1);
    }
};

$scope.prevPage = function() {
    if ($scope.currentPage > 1) {
        $scope.loadHistory($scope.currentPage - 1);
    }
};

$scope.goToPage = function(page) {
    if (page >= 1 && page <= $scope.lastPage) {
        $scope.loadHistory(page);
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
            CAMBIAR VISTA
      ============================ */
    $scope.changeView = function (view) {
        $scope.currentView = view;

        if (view === 'dashboard') {
            $scope.loadStats();
        } else if (view === 'fortunes') {
            $scope.loadFortunes();
        } else if (view === 'users') {
            $scope.loadUsers();
        } else if (view === 'history') {
            $scope.loadHistory();
        }
    };

    /* ===========================
            CARGAR USUARIOS
    ============================ */
    $scope.loadUsers = function () {
        $http.get('http://backend-laravel.test/api/admin/users', { headers: headers })
            .then(function (response) {
                if (response.data.success) {
                    $scope.users = response.data.users;
                }
            })
            .catch(function (error) {
                console.error('Error al cargar usuarios:', error);
            });
    };

    /* ===========================
            CAMBIAR ROL DE USUARIO
    ============================ */
    $scope.changeUserRole = function (userId, newRole) {
        var confirmMsg = newRole === 'admin'
            ? '¿Convertir este usuario en administrador?'
            : '¿Quitar privilegios de administrador?';

        ConfirmService.show(
            confirmMsg,
            function () {
                // Confirmar
                $http.put('http://backend-laravel.test/api/admin/users/' + userId + '/role',
                    { role: newRole },
                    { headers: headers })
                    .then(function (response) {
                        if (response.data.success) {
                            NotificationService.success('Rol actualizado correctamente');
                            $scope.loadUsers();
                        }
                    })
                    .catch(function (error) {
                        console.error('Error al cambiar rol:', error);
                        if (error.data && error.data.message) {
                            NotificationService.error(error.data.message);
                        } else {
                            NotificationService.error('Error al cambiar el rol');
                        }
                    });
            }
        );
    };

    /* ===========================
            ELIMINAR USUARIO
    ============================ */
    $scope.deleteUser = function (userId) {
        ConfirmService.show(
            '¿Estás seguro de eliminar este usuario? Esta acción no se puede deshacer.',
            function () {
                // Confirmar
                $http.delete('http://backend-laravel.test/api/admin/users/' + userId, { headers: headers })
                    .then(function (response) {
                        if (response.data.success) {
                            NotificationService.success('Usuario eliminado correctamente');
                            $scope.loadUsers();
                        }
                    })
                    .catch(function (error) {
                        console.error('Error al eliminar usuario:', error);
                        if (error.data && error.data.message) {
                            NotificationService.error(error.data.message);
                        } else {
                            NotificationService.error('Error al eliminar usuario');
                        }
                    });
            }
        );
    };

    /* ===========================
            ESTADÍSTICAS DE USUARIOS
    ============================ */
    $scope.getAdminCount = function () {
        return $scope.users.filter(u => u.role === 'admin').length;
    };

    $scope.getUserCount = function () {
        return $scope.users.filter(u => u.role === 'usuario').length;
    };


    /* ===========================
            volver a la galleta
      ============================ */

    $scope.goToHome = function() {
        $location.path('/home');
    };


    /* ===========================
            CERRAR SESIÓN
      ============================ */
    $scope.logout = function () {
        localStorage.removeItem("user_id");
        localStorage.removeItem("user_role");
        localStorage.removeItem("user_name");
        $location.path("/login");
    };

    // Cargar estadísticas al iniciar
    $scope.loadStats();
});
