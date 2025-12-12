app.controller('AuthController', function($scope, $http, $location) {

    $scope.loginData = {};
    $scope.registerData = {};

    /* ===========================
                 LOGIN
    ============================ */
    $scope.login = function() {

        console.log("Enviando datos de LOGIN:", $scope.loginData);

        $http.post('http://backend-laravel.test/api/login', $scope.loginData)
            .then(function(response) {

                console.log("Respuesta del LOGIN:", response.data);

                if (response.data.success) {
                    localStorage.setItem("user_id", response.data.user_id);
                    $location.path('/home');
                } else {
                    alert(response.data.message || "Credenciales incorrectas");
                }

            })
            .catch(function(error) {
                console.error("Error en LOGIN:", error);
                alert("Error al intentar iniciar sesión.");
            });
    };

    /* ===========================
              REGISTER
    ============================ */
    $scope.register = function() {

        console.log("Enviando datos de REGISTER:", $scope.registerData);

        $http.post('http://backend-laravel.test/api/register', $scope.registerData)
            .then(function(response) {

                console.log("Respuesta de REGISTER:", response.data);

                if (response.data.success) {
                    alert("Usuario creado correctamente. Ahora podés iniciar sesión.");
                } else {
                    alert(response.data.message || "Error al registrar el usuario.");
                }

            })
            .catch(function(error) {

                console.error("Error en REGISTER:", error);

                // Errores de validación (HTTP 422)
                if (error.status === 422 && error.data && error.data.errors) {

                    let errores = Object.values(error.data.errors)
                                        .map(arr => arr[0])
                                        .join("\n");

                    alert(errores);

                } else {
                    alert("Error inesperado al registrar.");
                }

            });
    };

});


