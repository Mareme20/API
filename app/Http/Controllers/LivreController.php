<?php

namespace App\Http\Controllers;
use App\Models\Livre;
use App\Http\Requests\StoreLivreRequest;
use Illuminate\Http\Request;
use App\Http\Resources\LivreResource;

class LivreController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return LivreResource::collection(Livre::all());

    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreLivreRequest $request) {
        $livre = Livre::create($request->validated());
        return response()->json($livre, 201);
}

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $livre = Livre::find($id);
        if (!$livre) {
            return response()->json(['message' => 'Livre non trouvé'], 404);
        }
         return new LivreResource($livre);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(StoreLivreRequest $request, string $id)
    {
        $livre = Livre::find($id);
        if (!$livre) {
            return response()->json(['message' => 'Livre non trouvé'], 404);
        }

        $livre->update($request->validated());

        return new LivreResource($livre);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $livre = Livre::find($id);
        if (!$livre) {
            return response()->json(['message' => 'Livre non trouvé'], 404);
        }
        
        $livre->delete();
        return response()->json(['message' => 'Livre supprimé'], 200);
    }
}
