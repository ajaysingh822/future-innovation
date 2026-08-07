<?php

namespace App\Controllers\Api;

use App\Controllers\BaseController;
use Config\Database;

class JobFilterApi extends BaseController
{
    public function index()
    {
        header("Access-Control-Allow-Origin: *");
        header("Access-Control-Allow-Headers: Origin, X-Requested-With, Content-Type, Accept");
        header("Access-Control-Allow-Methods: GET");

        $db = Database::connect();

        // Categories
        $categories = $db->table('categories')
            ->select('id, name')
            ->where('status', 1)
            ->orderBy('name', 'ASC')
            ->get()
            ->getResultArray();

        // States
        $states = $db->table('jobs')
            ->select('state')
            ->distinct()
            ->where('status', 1)
            ->where('state !=', '')
            ->orderBy('state', 'ASC')
            ->get()
            ->getResultArray();

        // Cities
        $cities = $db->table('jobs')
            ->select('city')
            ->distinct()
            ->where('status', 1)
            ->where('city !=', '')
            ->orderBy('city', 'ASC')
            ->get()
            ->getResultArray();

        // Job Types
        $jobTypes = $db->table('jobs')
            ->select('job_type')
            ->distinct()
            ->where('status', 1)
            ->where('job_type !=', '')
            ->orderBy('job_type', 'ASC')
            ->get()
            ->getResultArray();

        return $this->response->setJSON([
            "status" => true,
            "categories" => $categories,
            "states" => array_column($states, "state"),
            "cities" => array_column($cities, "city"),
            "job_types" => array_column($jobTypes, "job_type"),
        ]);
    }
}