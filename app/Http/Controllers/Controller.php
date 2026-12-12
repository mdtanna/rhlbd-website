<?php

namespace App\Http\Controllers;

use Illuminate\Http\UploadedFile;
use RuntimeException;

abstract class Controller
{
    /**
     * Save an uploaded file to storage/app/public/{folder} and return its path.
     *
     * store() returns false when the disk refuses the file (full disk, wrong
     * permissions); stop here instead of saving "false" as the path.
     */
    protected function storePublicUpload(UploadedFile $file, string $folder): string
    {
        $path = $file->store($folder, 'public');

        if ($path === false) {
            throw new RuntimeException("Could not save the uploaded file to storage/app/public/{$folder}.");
        }

        return $path;
    }
}
