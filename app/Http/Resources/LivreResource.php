<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class LivreResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array {
        return [
        'id' => $this->id,
        'titre' => $this->titre,
        'auteur' => $this->auteur,
        'genre' => $this->genre ?? 'Non classe',
        'prix' => number_format($this->prix, 2).' FCFA',
        'stock' => (int) $this->stock,
        'en_stock' => $this->stock > 0,
        'disponible' => $this->disponible,
        'cree_le' => $this->created_at->format('d/m/Y'),
        ];
}
}
