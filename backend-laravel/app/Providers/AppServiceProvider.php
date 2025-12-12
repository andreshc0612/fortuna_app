<?php

namespace App\Providers;

use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        $this->app->bind(\App\DAO\FortuneDAO::class);
        $this->app->bind(\App\Repositories\FortuneRepository::class);
        $this->app->bind(\App\Services\FortuneService::class);
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        //
    }
}
?>
