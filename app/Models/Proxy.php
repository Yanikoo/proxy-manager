<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Proxy extends Model
{
    protected $fillable = [
        'host',
        'port',
        'username',
        'password',
        'status',
        'checked_at',
    ];

    protected $hidden = [
        'password',
    ];

    protected $casts = [
        'checked_at' => 'datetime',
        'port' => 'integer',
    ];
}
