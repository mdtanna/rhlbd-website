<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\App;
use Symfony\Component\HttpFoundation\Response;

/**
 * Picks the website language (English or Bangla) for every request.
 *
 * The visitor's choice is stored in the "locale" cookie by the
 * /language/{locale} route (see routes/web.php). Without a cookie the
 * site uses the default from config/app.php (APP_LOCALE).
 */
class SetLocale
{
    /** Languages the website supports. */
    public const SUPPORTED = ['en', 'bn'];

    /**
     * @param  Closure(Request): (Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $locale = $request->cookie('locale');

        if (in_array($locale, self::SUPPORTED, true)) {
            App::setLocale($locale);
        }

        return $next($request);
    }
}
