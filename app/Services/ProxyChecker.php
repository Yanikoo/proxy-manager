<?php

namespace App\Services;

use App\Models\Proxy;
use Illuminate\Support\Facades\Http;
use Throwable;

class ProxyChecker
{
    public function check(Proxy $proxy): Proxy
    {
        try {
            $response = Http::withOptions([
                'proxy' => $this->buildProxyUrl($proxy),
                'timeout' => 10,
            ])->get('https://httpbin.org/ip');

            $proxy->update([
                'status' => $response->successful() ? 'working' : 'failed',
                'checked_at' => now(),
            ]);
        } catch (Throwable) {
            $proxy->update([
                'status' => 'failed',
                'checked_at' => now(),
            ]);
        }

        return $proxy->refresh();
    }

    private function buildProxyUrl(Proxy $proxy): string
    {
        $auth = '';

        if ($proxy->username && $proxy->password) {
            $auth = "{$proxy->username}:{$proxy->password}@";
        }

        return "http://{$auth}{$proxy->host}:{$proxy->port}";
    }
}
