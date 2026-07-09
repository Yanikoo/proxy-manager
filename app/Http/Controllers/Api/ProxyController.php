<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Proxy;
use Illuminate\Http\Request;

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
    public function store(Request $request)
    {
        $validated = $request->validate([
            'host' => ['required', 'string', 'max:255'],
            'port' => ['required', 'integer', 'min:1', 'max:65535'],
            'username' => ['nullable', 'string', 'max:255'],
            'password' => ['nullable', 'string', 'max:255'],
        ]);

        $proxy = Proxy::query()->create([
            ...$validated,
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
    public function update(Request $request, Proxy $proxy)
    {
        $validated = $request->validate([
            'host' => ['required', 'string', 'max:255'],
            'port' => ['required', 'integer', 'min:1', 'max:65535'],
            'username' => ['nullable', 'string', 'max:255'],
            'password' => ['nullable', 'string', 'max:255'],
        ]);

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
}
