<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\ProxyRequest;
use App\Models\Proxy;
use App\Services\ProxyChecker;

class ProxyController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return Proxy::query()
            ->latest()
            ->get();
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(ProxyRequest $request)
    {
        $proxy = Proxy::query()->create([
            ...$request->validated(),
            'status' => 'unchecked',
        ]);

        return response()->json($proxy, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(Proxy $proxy)
    {
        return $proxy;
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(ProxyRequest $request, Proxy $proxy)
    {
        $validated = $request->validated();

        if (empty($validated['password'])) {
            unset($validated['password']);
        }

        $proxy->update($validated);

        return $proxy;
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Proxy $proxy)
    {
        $proxy->delete();

        return response()->noContent();
    }

    public function check(Proxy $proxy, ProxyChecker $checker)
    {
        return $checker->check($proxy);
    }
}
