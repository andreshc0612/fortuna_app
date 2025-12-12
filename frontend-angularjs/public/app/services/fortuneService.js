app.factory('FortuneService', function() {
    var service = {
        fortuneMessage: '',
        setFortune: function(message) {
            this.fortuneMessage = message;
        },
        getFortune: function() {
            return this.fortuneMessage;
        }
    };
    return service;
});