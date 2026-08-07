<?php

namespace App\Controllers\Api;

use App\Controllers\BaseController;
use App\Models\ApplicationModel;
use App\Models\JobModel;

class ApplicationApi extends BaseController
{
    public function store()
    {
        header('Access-Control-Allow-Origin: *');
        header('Access-Control-Allow-Headers: Origin, X-Requested-With, Content-Type, Accept, Authorization');
        header('Access-Control-Allow-Methods: POST, OPTIONS');

        $data = [
            'job_id' => $this->request->getPost('job_id'),
            'name' => $this->request->getPost('name'),
            'email' => $this->request->getPost('email'),
            'phone' => $this->request->getPost('phone'),
            'message' => $this->request->getPost('message'),
            'status' => 'pending',
        ];

        $jobModel = new JobModel();
        $job = $jobModel->find($data['job_id']);
        if (!$job) {
            return $this->response->setStatusCode(404)->setJSON([
                'status' => false,
                'message' => 'Job not found',
            ]);
        }

        $applicationModel = new ApplicationModel();
        $applicationModel->insert($data);

        return $this->response->setJSON([
            'status' => true,
            'message' => 'Application sent successfully',
        ]);
    }
}