var app = angular.module('fortunaApp', ['ngRoute']);

app.config(function($routeProvider) {

    $routeProvider
    .when('/login', {
        templateUrl: 'app/templates/login.html',
        controller: 'AuthController'
    })
    .when('/home', {
        templateUrl: 'app/templates/home.html',
        controller: 'FortuneController'
    })
    .when('/fortune', {
        templateUrl: 'app/templates/fortune.html',
        controller: 'FortuneController'
    })
    .when('/user/history', {
        templateUrl: 'app/templates/user-history.html',
        controller: 'FortuneController'
    })
    .when('/admin/dashboard', {
        templateUrl: 'app/templates/admin-dashboard.html',
        controller: 'AdminController'
    })
    .otherwise({
        redirectTo: '/login'
    });
});

// Controlador para notificaciones
app.controller('NotificationController', function($scope, NotificationService) {
    $scope.notifications = NotificationService.notifications;
    
    $scope.removeNotification = function(id) {
        NotificationService.remove(id);
    };
});

// Controlador para confirmación
app.controller('ConfirmController', function($scope, ConfirmService) {
    // Usar función para mantener referencia actualizada
    $scope.getConfirmModal = function() {
        return ConfirmService.modal;
    };
    
    $scope.confirm = function() {
        ConfirmService.confirm();
        if (!$scope.$$phase) {
            $scope.$apply();
        }
    };
    
    $scope.cancel = function() {
        ConfirmService.cancel();
        if (!$scope.$$phase) {
            $scope.$apply();
        }
    };
});