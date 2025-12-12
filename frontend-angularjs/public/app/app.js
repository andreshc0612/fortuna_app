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
    .otherwise({
        redirectTo: '/login'
    });
});

