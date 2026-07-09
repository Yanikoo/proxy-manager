<?php

namespace App\Console\Commands;

use App\Models\Proxy;
use App\Services\ProxyChecker;
use Illuminate\Console\Command;

class CheckProxiesCommand extends Command
{
    protected $signature = 'proxies:check';

    protected $description = 'Check all proxies status';

    public function handle(ProxyChecker $checker): int
    {
        Proxy::query()
            ->orderBy('id')
            ->each(function (Proxy $proxy) use ($checker): void {
                $checker->check($proxy);

                $this->info("Proxy {$proxy->id} checked");
            });

        return self::SUCCESS;
    }
}
