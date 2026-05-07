<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Livre extends Model
{
    protected $fillable = [
'titre', 'auteur', 'genre', 'prix', 'stock', 'disponible'
];
protected $casts = [
'prix' => 'float',
'disponible' => 'boolean',
];
    use HasFactory;
}
