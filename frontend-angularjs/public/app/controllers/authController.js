
app.controller('AuthController', function($scope, $http, $location, NotificationService) {
        $scope.loginData = {};
        $scope.registerData = {};
        $scope.showLogin = true; // Por defecto mostrar login

        /* ===========================
                        LOGIN
          ============================ */
        $scope.login = function () {
            console.log("Enviando datos de LOGIN:", $scope.loginData);

            $http
                .post("http://backend-laravel.test/api/login", $scope.loginData)
                .then(function (response) {
                    console.log("Respuesta del LOGIN:", response.data);

                    if (response.data.success) {
                        localStorage.setItem("user_id", response.data.user_id);
                        localStorage.setItem("user_role", response.data.role);
                        localStorage.setItem("user_name", response.data.name);

                        NotificationService.success(
                            "¡Bienvenido " + response.data.name + "!"
                        );
                        $location.path("/home");
                    } else {
                        NotificationService.error(
                            response.data.message || "Credenciales incorrectas"
                        );
                    }
                })
                .catch(function (error) {
                    console.error("Error en LOGIN:", error);

                    if (error.status === 401) {
                        NotificationService.error(
                            "Credenciales incorrectas. Verifica tu email y contraseña."
                        );
                    } else {
                        NotificationService.error(
                            "Error al intentar iniciar sesión. Intenta de nuevo."
                        );
                    }
                });
        };

        /* ===========================
                    REGISTER
          ============================ */
        $scope.register = function () {
            console.log("Enviando datos de REGISTER:", $scope.registerData);

            $http
                .post("http://backend-laravel.test/api/register", $scope.registerData)
                .then(function (response) {
                    console.log("Respuesta de REGISTER:", response.data);

                    if (response.data.success) {
                        NotificationService.success(
                            "¡Cuenta creada con éxito! Ahora puedes iniciar sesión."
                        );
                        $scope.registerData = {};
                        $scope.showLogin = true;
                    } else {
                        NotificationService.error(
                            response.data.message || "Error al registrar el usuario."
                        );
                    }
                })
                .catch(function (error) {
                    console.error("Error en REGISTER:", error);

                    // Errores de validación (HTTP 422)
                    if (error.status === 422 && error.data && error.data.errors) {
                        let errores = Object.values(error.data.errors)
                            .map((arr) => arr[0])
                            .join("\n");

                        alert(errores);
                    } else {
                        alert("Error inesperado al registrar. Intenta de nuevo.");
                    }
                });
        };
    }
);
