<?php

namespace App\Controllers\Api;

use App\Controllers\BaseController;
use App\Models\JobModel;

class JobApi extends BaseController
{
    public function index()
    {
        header("Access-Control-Allow-Origin: *");
        header("Access-Control-Allow-Headers: Origin, X-Requested-With, Content-Type, Accept, Authorization");
        header("Access-Control-Allow-Methods: GET, POST, OPTIONS");

        $jobModel = new JobModel();

        $builder = $jobModel
            ->select('jobs.*, categories.name as category_name')
            ->join('categories', 'categories.id = jobs.category_id')
            ->where('jobs.status', 1);

        // Filters
        $search   = $this->request->getGet('search');
        $category = $this->request->getGet('category');
        $state    = $this->request->getGet('state');
        $city     = $this->request->getGet('city');
        $type     = $this->request->getGet('type');

        // Search
        if (!empty($search)) {
            $builder->groupStart()
                ->like('jobs.title', $search)
                ->orLike('jobs.company_name', $search)
                ->orLike('jobs.skills', $search)
                ->orLike('jobs.description', $search)
                ->groupEnd();
        }

        // Category
        if (!empty($category)) {
            $builder->where('jobs.category_id', $category);
        }

        // State
        if (!empty($state)) {
            $builder->where('jobs.state', $state);
        }

        // City
        if (!empty($city)) {
            $builder->where('jobs.city', $city);
        }

        // Job Type
        if (!empty($type)) {
            $builder->where('jobs.job_type', $type);
        }

        $jobs = $builder
            ->orderBy('jobs.id', 'DESC')
            ->findAll();

        return $this->response->setJSON([
            "status" => true,
            "jobs" => $jobs
        ]);
    }

    public function show($id)
    {
        header("Access-Control-Allow-Origin: *");
        header("Access-Control-Allow-Headers: Origin, X-Requested-With, Content-Type, Accept, Authorization");
        header("Access-Control-Allow-Methods: GET, POST, OPTIONS");

        $jobModel = new JobModel();

        $job = $jobModel
            ->select('jobs.*, categories.name as category_name')
            ->join('categories', 'categories.id = jobs.category_id')
            ->where('jobs.id', $id)
            ->where('jobs.status', 1)
            ->first();

        if (!$job) {
            return $this->response->setStatusCode(404)->setJSON([
                "status" => false,
                "message" => "Job Not Found"
            ]);
        }

        return $this->response->setJSON([
            "status" => true,
            "job" => $job
        ]);
    }
}